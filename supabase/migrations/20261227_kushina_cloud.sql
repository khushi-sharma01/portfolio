-- Kushina Cloud: guest progress stays in browser; authenticated user data is private.
-- Competitive points are never derived from client XP. The separate question bank is private.
begin;
create schema if not exists kushina_private;
revoke all on schema kushina_private from public, anon, authenticated;

create table if not exists public.kushina_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  nickname text not null check (nickname ~ '^[A-Za-z0-9_-]{3,24}$'),
  avatar text not null default 'maple' check (avatar in ('maple','moon','river','owl','flame')),
  ranked_opt_in boolean not null default false,
  updated_at timestamptz not null default now()
);
create table if not exists public.kushina_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  snapshot jsonb not null check (jsonb_typeof(snapshot)='object' and octet_length(snapshot::text)<=524288),
  revision bigint not null default 1 check (revision>0),
  updated_at timestamptz not null default now()
);
alter table public.kushina_profiles enable row level security;
alter table public.kushina_progress enable row level security;
revoke all on public.kushina_profiles,public.kushina_progress from public,anon,authenticated;
grant select on public.kushina_profiles,public.kushina_progress to authenticated;
create policy kushina_profile_own on public.kushina_profiles for select to authenticated using (user_id=(select auth.uid()));
create policy kushina_progress_own on public.kushina_progress for select to authenticated using (user_id=(select auth.uid()));

create table if not exists kushina_private.questions (
 id integer generated always as identity primary key,
 prompt text not null,
 options text[] not null check (cardinality(options)=3),
 answer integer not null check (answer between 1 and 3)
);
create table if not exists kushina_private.ranked_attempts (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 day date not null,
 created_at timestamptz not null default now(),
 expires_at timestamptz not null default now()+interval '15 minutes',
 questions integer[] not null check (cardinality(questions)=10),
 score integer check (score between 0 and 100),
 submitted_at timestamptz,
 unique(user_id,day)
);
create index if not exists kushina_ranked_date_idx on kushina_private.ranked_attempts(day, user_id) where score is not null;
alter table kushina_private.questions enable row level security;
alter table kushina_private.ranked_attempts enable row level security;
revoke all on all tables in schema kushina_private from public,anon,authenticated;

-- The title/nickname is user selected; email, diary, profile ID and personal mastery are never returned.
create or replace function kushina_private.kushina_set_profile(p_nickname text,p_avatar text,p_opt_in boolean)
returns public.kushina_profiles language plpgsql security definer set search_path='' as $$
declare u uuid := auth.uid(); out_row public.kushina_profiles;
begin
 if u is null then raise exception 'Sign in required'; end if;
 if p_nickname is null or p_nickname !~ '^[A-Za-z0-9_-]{3,24}$' or p_avatar is null or p_avatar not in ('maple','moon','river','owl','flame') or p_opt_in is null then raise exception 'Invalid profile'; end if;
 insert into public.kushina_profiles(user_id,nickname,avatar,ranked_opt_in) values(u,p_nickname,p_avatar,p_opt_in)
 on conflict(user_id) do update set nickname=excluded.nickname,avatar=excluded.avatar,ranked_opt_in=excluded.ranked_opt_in,updated_at=now()
 returning * into out_row;
 return out_row;
end $$;

-- Optimistic revision check; no cross-account access and no last-writer-wins without consent.
create or replace function kushina_private.kushina_save_progress(p_snapshot jsonb,p_expected_revision bigint)
returns jsonb language plpgsql security definer set search_path='' as $$
declare u uuid := auth.uid(); out_row public.kushina_progress;
begin
 if u is null then raise exception 'Sign in required'; end if;
 if p_snapshot is null or jsonb_typeof(p_snapshot) <> 'object' or octet_length(p_snapshot::text)>524288 or p_expected_revision is null or p_expected_revision<0 then raise exception 'Invalid progress snapshot'; end if;
 if p_expected_revision=0 then
   insert into public.kushina_progress(user_id,snapshot) values (u,p_snapshot) on conflict(user_id) do nothing returning * into out_row;
 else
   update public.kushina_progress set snapshot=p_snapshot,revision=revision+1,updated_at=now()
     where user_id=u and revision=p_expected_revision returning * into out_row;
 end if;
 if out_row.user_id is not null then return jsonb_build_object('ok',true,'revision',out_row.revision,'updated_at',out_row.updated_at); end if;
 select * into out_row from public.kushina_progress where user_id=u;
 return jsonb_build_object('ok',false,'revision',coalesce(out_row.revision,0),'snapshot',out_row.snapshot,'updated_at',out_row.updated_at);
end $$;

-- One randomized scored challenge per UTC date, with resume permitted before expiry.
-- This returns prompts/options only, not correct answers. Unique constraint serializes simultaneous starts.
create or replace function kushina_private.kushina_start_ranked()
returns jsonb language plpgsql security definer set search_path='' as $$
declare u uuid:=auth.uid(); a kushina_private.ranked_attempts; q jsonb; d date:=(now() at time zone 'UTC')::date; ids integer[];
begin
 if u is null then raise exception 'Sign in required'; end if;
 if not exists(select 1 from public.kushina_profiles where user_id=u and ranked_opt_in) then raise exception 'Enable public rankings first'; end if;
 select array_agg(id) into ids from (select id from kushina_private.questions order by random() limit 10) t;
 if cardinality(ids) is distinct from 10 then raise exception 'Ranked questions unavailable'; end if;
 insert into kushina_private.ranked_attempts(user_id,day,questions) values(u,d,ids) on conflict(user_id,day) do nothing;
 select * into a from kushina_private.ranked_attempts where user_id=u and day=d;
 if a.score is not null then return jsonb_build_object('status','completed','score',a.score); end if;
 if a.expires_at <= now() then return jsonb_build_object('status','expired'); end if;
 select jsonb_agg(jsonb_build_object('prompt',x.prompt,'options',x.options) order by o.ord) into q
 from unnest(a.questions) with ordinality o(id,ord) join kushina_private.questions x on x.id=o.id;
 return jsonb_build_object('status','active','attempt_id',a.id,'expires_at',a.expires_at,'questions',q);
end $$;

-- The client sends only ten answer indices. The authoritative score is computed inside PostgreSQL.
create or replace function kushina_private.kushina_submit_ranked(p_attempt uuid,p_answers integer[])
returns jsonb language plpgsql security definer set search_path='' as $$
declare u uuid:=auth.uid(); a kushina_private.ranked_attempts; points integer;
begin
 if u is null then raise exception 'Sign in required'; end if;
 select * into a from kushina_private.ranked_attempts where id=p_attempt and user_id=u for update;
 if a.id is null then raise exception 'Attempt not found'; end if;
 if a.score is not null then return jsonb_build_object('score',a.score,'status','completed'); end if;
 if a.expires_at<=now() then raise exception 'Attempt expired'; end if;
 if cardinality(p_answers) is distinct from 10 or exists(select 1 from unnest(p_answers) x where x is null or x<0 or x>3) then raise exception 'Invalid answers'; end if;
 select (count(*) filter (where q.answer=p_answers[o.ord::integer+coalesce(array_lower(p_answers,1),1)-1])*10)::integer into points
 from unnest(a.questions) with ordinality o(id,ord) join kushina_private.questions q on q.id=o.id;
 update kushina_private.ranked_attempts set score=points,submitted_at=now() where id=a.id;
 return jsonb_build_object('score',points,'status','completed');
end $$;

create or replace function kushina_private.kushina_leaderboard(p_period text default 'weekly')
returns table(rank bigint,nickname text,avatar text,points bigint,attempts bigint,is_me boolean)
language plpgsql stable security definer set search_path='' as $$
declare start_day date;
begin
 if p_period not in ('weekly','monthly','all') or p_period is null then raise exception 'Invalid period'; end if;
 start_day:=case p_period when 'weekly' then date_trunc('week',now() at time zone 'UTC')::date when 'monthly' then date_trunc('month',now() at time zone 'UTC')::date else date '2000-01-01' end;
 return query
 with totals as (
 select p.user_id,p.nickname,p.avatar,sum(a.score)::bigint as points,count(*) as attempts
 from public.kushina_profiles p join kushina_private.ranked_attempts a on a.user_id=p.user_id
 where p.ranked_opt_in and a.score is not null and a.day>=start_day
 group by p.user_id,p.nickname,p.avatar
 ), ranked as (select row_number() over(order by t.points desc,t.attempts asc,t.user_id) as ranking,t.* from totals t)
 select r.ranking,r.nickname,r.avatar,r.points,r.attempts,coalesce(r.user_id=auth.uid(),false) from ranked r order by r.ranking limit 50;
end $$;
-- The exposed API wrappers run with caller privileges. Only the guarded implementation
-- functions are security definers, and their schema is not exposed through PostgREST.
grant usage on schema kushina_private to anon,authenticated;
revoke all on all functions in schema kushina_private from public,anon,authenticated;
grant execute on function kushina_private.kushina_set_profile(text,text,boolean),kushina_private.kushina_save_progress(jsonb,bigint),kushina_private.kushina_start_ranked(),kushina_private.kushina_submit_ranked(uuid,integer[]) to authenticated;
grant execute on function kushina_private.kushina_leaderboard(text) to anon,authenticated;
create function public.kushina_set_profile(p_nickname text,p_avatar text,p_opt_in boolean)
returns public.kushina_profiles language sql security invoker set search_path='' as $$
 select kushina_private.kushina_set_profile(p_nickname,p_avatar,p_opt_in);
$$;
create function public.kushina_save_progress(p_snapshot jsonb,p_expected_revision bigint)
returns jsonb language sql security invoker set search_path='' as $$
 select kushina_private.kushina_save_progress(p_snapshot,p_expected_revision);
$$;
create function public.kushina_start_ranked()
returns jsonb language sql security invoker set search_path='' as $$
 select kushina_private.kushina_start_ranked();
$$;
create function public.kushina_submit_ranked(p_attempt uuid,p_answers integer[])
returns jsonb language sql security invoker set search_path='' as $$
 select kushina_private.kushina_submit_ranked(p_attempt,p_answers);
$$;
create function public.kushina_leaderboard(p_period text default 'weekly')
returns table(rank bigint,nickname text,avatar text,points bigint,attempts bigint,is_me boolean)
language sql stable security invoker set search_path='' as $$
 select * from kushina_private.kushina_leaderboard(p_period);
$$;

-- Access restrictions are explicit because newly created PostgreSQL functions default to PUBLIC execute.
revoke all on function public.kushina_set_profile(text,text,boolean),public.kushina_save_progress(jsonb,bigint),public.kushina_start_ranked(),public.kushina_submit_ranked(uuid,integer[]),public.kushina_leaderboard(text) from public,anon,authenticated;
grant execute on function public.kushina_set_profile(text,text,boolean),public.kushina_save_progress(jsonb,bigint),public.kushina_start_ranked(),public.kushina_submit_ranked(uuid,integer[]) to authenticated;
grant execute on function public.kushina_leaderboard(text) to anon,authenticated;

-- PRIVATELY seed the competitive bank separately. Never put correct answers in the public GitHub repo.
commit;
