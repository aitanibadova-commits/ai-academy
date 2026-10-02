/* core/store.js — Состояние пользователя (Store): хранение, подписки, сброс. */
/* ---------- Store (Zustand-like): state + subscribe + persist ---------- */
const Store=(()=>{
  const P='aia:state:'; let uid=null; try{ uid=localStorage.getItem('aia:session') }catch(e){}
  const initial=()=>({name:'',xp:0,done:{},quiz:{},notes:{},bookmarks:[],savedPrompts:[],portfolio:[],practice:{},activity:{},projectsProgress:{},
    customCourses:[],customLessons:{},posts:[],lastLesson:null,theme:'dark',notifsRead:false,achievements:[],plan:null,tasks:{},textSize:1,labs:{},exams:{},review:{},enrolled:{},phases:{},qAns:{},setup:0,lastPhase:{}});
  const mem={}; let s; const key=()=>P+(uid||'guest');
  const load=()=>{ let raw=mem[key()]; try{ raw=localStorage.getItem(key())||raw }catch(e){} try{ s={...initial(),...JSON.parse(raw||'{}')} }catch(e){ s=initial() } };
  const save=()=>{ const v=JSON.stringify(s); mem[key()]=v; try{ localStorage.setItem(key(),v) }catch(e){} if(api.remote) api.remote(s) };
  load(); const subs=new Set();
  const api={remote:null,get:()=>s,set(patch){ s={...s,...(typeof patch==='function'?patch(s):patch),_ts:Date.now()}; save(); subs.forEach(f=>f(s)) },
    sub(f){subs.add(f);return()=>subs.delete(f)}, switchUser(id,preload){ uid=id; load(); if(preload) s={...initial(),...preload}; save() },
    reset(){ const keep={name:s.name,registered:s.registered,createdAt:s.createdAt,theme:s.theme}; s={...initial(),...keep}; save(); location.hash='#/dashboard'; (api.remote&&typeof Vault!=='undefined'?Vault.flushNow().catch(()=>{}):Promise.resolve()).then(()=>location.reload()) }};
  return api;
})();
