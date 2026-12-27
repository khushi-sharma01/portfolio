import {useCallback,useEffect,useRef,useState} from 'react';
import {loadSave} from '../n5/engine.js';
import {GUEST_KEY,freshSave,normalizeSave,readCache,writeCache,resolveLoad,validPublicConfig} from './sync.js';
let clientPromise, googleSignInEnabled=false;
export function getCloudClient(){if(!clientPromise)clientPromise=(async()=>{let config={url:import.meta.env?.VITE_SUPABASE_URL||'',publishableKey:import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY||'',googleEnabled:import.meta.env?.VITE_GOOGLE_ENABLED==='true'};if(!validPublicConfig(config)){try{const r=await fetch(import.meta.env.BASE_URL+'cloud-config.json',{cache:'no-store'});if(r.ok)config=await r.json()}catch{}}if(!validPublicConfig(config))return null;googleSignInEnabled=config.googleEnabled===true;const {createClient}=await import('@supabase/supabase-js');return createClient(config.url,config.publishableKey,{auth:{flowType:'pkce',persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}})})();return clientPromise}
const errorText=e=>e?.message||'Cloud request failed.';
export default function useCloud(){
 const [guest,setGuest]=useState(loadSave),[account,setAccount]=useState(null),[client,setClient]=useState(null),[user,setUser]=useState(null),[profile,setProfile]=useState(null),[status,setStatus]=useState('checking'),[error,setError]=useState(''),[conflict,setConflict]=useState(null),[busy,setBusy]=useState(false),[serverLoaded,setServerLoaded]=useState(false);
 const guestRef=useRef(guest),aRef=useRef(null),userRef=useRef(null),generation=useRef(0),inflight=useRef(null),timer=useRef(null),clientRef=useRef(null),conflictRef=useRef(null),loadedRef=useRef(false);
 const put=(v)=>{aRef.current=v;setAccount(v);if(userRef.current&&v&&!writeCache(localStorage,userRef.current.id,v))setError('This browser could not cache account progress. Keep the page open until cloud sync finishes.')};
 const setConflictBoth=c=>{conflictRef.current=c;setConflict(c)};
 const setLoaded=v=>{loadedRef.current=v;setServerLoaded(v)};
 useEffect(()=>{guestRef.current=guest;try{localStorage.setItem(GUEST_KEY,JSON.stringify(guest))}catch{setError('Local progress could not be saved. Export your progress.')}},[guest]);
 const switchUser=async(c,next)=>{
  const same=userRef.current?.id===next?.id;if(same&&next)return;
  const gen=++generation.current;clearTimeout(timer.current);inflight.current=null;setConflictBoth(null);setLoaded(false);setError('');setProfile(null);userRef.current=next;setUser(next);
  if(!next){aRef.current=null;setAccount(null);setStatus('guest');return}
  const cache=readCache(localStorage,next.id);put(cache||{snapshot:freshSave(),revision:0,dirty:false});setStatus('loading');
  try{
   const [p,r]=await Promise.all([c.from('kushina_profiles').select('*').eq('user_id',next.id).maybeSingle(),c.from('kushina_progress').select('snapshot,revision,updated_at').eq('user_id',next.id).maybeSingle()]);
   if(gen!==generation.current)return;if(p.error)throw p.error;if(r.error)throw r.error;setProfile(p.data);
   const local=aRef.current;const resolved=resolveLoad(local,r.data);put({snapshot:resolved.snapshot,revision:resolved.revision,dirty:resolved.dirty});setConflictBoth(resolved.conflict);setLoaded(true);setStatus(resolved.conflict?'conflict':resolved.dirty?'pending':'synced');
  }catch(e){if(gen===generation.current){setError(errorText(e));setStatus('offline')}}
 };
 useEffect(()=>{let alive=true,sub=null;getCloudClient().then(async c=>{if(!alive)return;clientRef.current=c;setClient(c);if(!c){setStatus('unconfigured');return}const listener=c.auth.onAuthStateChange((event,session)=>{if(!alive)return;setTimeout(()=>{if(alive)switchUser(c,session?.user||null)},0)});sub=listener.data.subscription;const {data,error:e}=await c.auth.getSession();if(!alive)return;if(e){setError(errorText(e));setStatus('guest')}else await switchUser(c,data.session?.user||null)}).catch(e=>{if(alive){setError(errorText(e));setStatus('unconfigured')}});return()=>{alive=false;sub?.unsubscribe();generation.current++;clearTimeout(timer.current)}},[]);
 const syncNow=useCallback(async()=>{
  const c=clientRef.current,u=userRef.current,a=aRef.current;if(!c||!u||!a||!a.dirty||!loadedRef.current||conflictRef.current)return true;
  if(inflight.current)return inflight.current;
  const gen=generation.current,snapshot=a.snapshot,revision=a.revision;setStatus('saving');
  const job=(async()=>{try{const {data,error:e}=await c.rpc('kushina_save_progress',{p_snapshot:snapshot,p_expected_revision:revision});if(e)throw e;if(gen!==generation.current)return false;if(!data?.ok){setConflictBoth({revision:Number(data?.revision||0),snapshot:normalizeSave(data?.snapshot)});setStatus('conflict');setError('Another device saved progress. Choose which version to keep.');return false}
   const latest=aRef.current||a;const dirty=latest.snapshot!==snapshot;put({snapshot:latest.snapshot,revision:Number(data.revision),dirty});setStatus(dirty?'pending':'synced');setError('');return !dirty;
  }catch(e){if(gen===generation.current){setStatus('offline');setError(errorText(e))}return false}finally{if(gen===generation.current)inflight.current=null}})();
  inflight.current=job;return job;
 },[]);
 useEffect(()=>{if(!user||!account?.dirty||!serverLoaded||conflict||status==='offline'||status==='saving')return;clearTimeout(timer.current);timer.current=setTimeout(syncNow,1800);return()=>clearTimeout(timer.current)},[account,user,serverLoaded,conflict,status,syncNow]);
 useEffect(()=>{const online=()=>{if(userRef.current&&loadedRef.current){setStatus('pending');syncNow()}};window.addEventListener('online',online);return()=>window.removeEventListener('online',online)},[syncNow]);
 const setSave=useCallback(update=>{if(!userRef.current){setGuest(update);return}const a=aRef.current||{snapshot:freshSave(),revision:0,dirty:false};const snapshot=typeof update==='function'?update(a.snapshot):update;put({...a,snapshot,dirty:true});if(!conflictRef.current&&loadedRef.current)setStatus('pending')},[]);
 const login=async()=>{if(!clientRef.current||!googleSignInEnabled)return;setBusy(true);setError('');try{const {error:e}=await clientRef.current.auth.signInWithOAuth({provider:'google',options:{redirectTo:window.location.origin+'/'}});if(e)throw e}catch(e){setError(errorText(e));setBusy(false)}};
 const logout=async()=>{setBusy(true);try{if(aRef.current?.dirty&&loadedRef.current&&!conflictRef.current)await syncNow();const {error:e}=await clientRef.current.auth.signOut({scope:'local'});if(e)throw e;await switchUser(clientRef.current,null)}catch(e){setError(errorText(e))}finally{setBusy(false)}};
 const retry=async()=>{if(!userRef.current||!clientRef.current)return;if(loadedRef.current){setStatus('pending');await syncNow();return}const u=userRef.current;userRef.current=null;await switchUser(clientRef.current,u)};
 const resolve=mode=>{const remote=conflictRef.current,a=aRef.current;if(!remote||!a)return;put({snapshot:mode==='cloud'?remote.snapshot:a.snapshot,revision:remote.revision,dirty:mode==='local'});setConflictBoth(null);setStatus(mode==='cloud'?'synced':'pending');setError('')};
 const importGuest=()=>{if(!userRef.current||!loadedRef.current||conflictRef.current)return;setSave(normalizeSave(guestRef.current));setStatus('pending')};
 const updateProfile=async(p)=>{setBusy(true);try{const {data,error:e}=await clientRef.current.rpc('kushina_set_profile',{p_nickname:p.nickname,p_avatar:p.avatar,p_opt_in:p.ranked_opt_in});if(e)throw e;setProfile(data);setError('');return true}catch(e){setError(errorText(e));return false}finally{setBusy(false)}};
 return {save:user?(account?.snapshot||freshSave()):guest,setSave,client,user,profile,status,error,busy,serverLoaded,conflict,dirty:!!account?.dirty,configured:!!client,googleEnabled:!!client&&googleSignInEnabled,login,logout,retry,resolve,importGuest,updateProfile,syncNow,guest};
}
