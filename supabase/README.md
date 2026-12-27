# Free Supabase setup — Kushina

The GitHub Pages frontend remains fully playable as a guest. A configured public URL/key enables real leaderboard reads; `googleEnabled: true` enables the Google sign-in button only after OAuth setup.
Keep the Supabase organization/project on the **Free plan**; do not enable paid upgrades.

1. Provision a new free project (e.g. `kushina-academy`) in your own Supabase organization.
2. Apply `migrations/20261227_kushina_cloud.sql` using Supabase migrations or its SQL Editor. This migration is for a fresh project, not intended to be run twice.
3. Privately seed at least 10 original ranked question rows in `kushina_private.questions(prompt,options,answer)` via SQL. Use a larger bank for repeat play. Options are a PostgreSQL array of 3 choices, and answer is a 1-based index. **Do not commit ranked answers to GitHub.** The client receives only prompts and options. No actual competitive question answer bank is included here.
4. In Google Cloud Console create a Web application OAuth client. Configure Google Auth branding and audience for the site; choose appropriate authorized domain/redirect URI configured by Supabase. Use Supabase Authentication > Providers > Google to copy the exact callback URL (usually `https://<project-ref>.supabase.co/auth/v1/callback`) into authorized redirect URIs. Configure authorized JavaScript origin `https://kushina.in` as appropriate. Put Google OAuth client ID and client secret in Supabase's Google provider console, not the public repository or chat. Complete Google's production publishing / verification requirements if required. No additional Google scopes beyond basic sign-in are requested.
5. Supabase Auth URL Configuration: Site URL `https://kushina.in/`; allowed redirect URL `https://kushina.in/`. Add an explicit localhost redirect only for local development.
6. Set `public/cloud-config.json` to the project's HTTPS Supabase URL and **publishable key** (legacy anon key also supported). Keep `googleEnabled: false` until Google OAuth is configured, then change it to true. Never use a service-role or secret key, database password, or OAuth secret. Commit the public config and allow GitHub Pages workflow to publish.
7. Test Google sign-in (using an authorized test account), save and resume on two devices, opt-in profile, ranked attempt, opt-out, and sign-out. Keep the current free-tier usage limits in mind.

## Architecture
- Separate browser caches for guest and authenticated accounts. Explicit transfer replaces the account snapshot, not the guest save. Snapshot writes debounce and compare revision so two devices cannot silently overwrite one another. Conflicts require choosing a version; no automatic field-level merge.
- Private own-row profile and snapshot reads. Only authenticated RPCs can write the caller's progress/profile. Private ranked answer/attempt tables have no grants or RLS policies for client roles. Ranked attempts use a separate question bank, one attempt per UTC day, 15-minute expiry, idempotent scoring, no browser-provided points. Rankings show opt-in nickname/avatar and point totals only. Users may still look up answers externally; not a proctored exam.
- Snapshot includes N5 diary and personal progress, but does not include Google token or email. Classic game remains separately local. Auth session handled by Supabase SDK (browser storage); no service/admin key.
- SQL and live database RPCs have been tested with a rolled-back synthetic auth user. Google OAuth itself still requires live verification through the real Google provider. Exposed RPCs are security-invoker wrappers; guarded security-definer implementations are in the unexposed private schema.
- No charge or billing upgrade was authorized. Before changing an organization/project plan, stop and confirm.

## Current deployment
The Free project `kushina-academy` in Mumbai has been provisioned; the migration and 50 private ranked questions are installed. The public leaderboard is connected. Google sign-in is enabled. The provider authorization endpoint redirects to Google; a real account sign-in and callback test are still needed.
