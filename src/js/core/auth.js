/* =========================================================
   AUTH v4 — регистрация по email и паролю, как на крупных сайтах.
   • В среде Claude: аккаунт хранится в приватном облачном разделе пользователя
     (пароль — только PBKDF2-хэш с солью), данные доступны на любом устройстве.
   • Вне среды Claude: те же формы, данные в этом браузере.
   • Свой хостинг (core/hosted.js, HOSTED): пароль, сеанс и 2FA проверяет сервер (cookie сеанса — HttpOnly),
     данные — в личном разделе на сервере. Дальше работает тот же облачный путь, что и в Claude (startCloud).
   ========================================================= */
const Auth=(()=>{
  const REG='aia:users', SESS='aia:sess';
  const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
  const ITER=310000; /* OWASP 2023: PBKDF2-SHA256 ≥ 310 000; старые хэши (150 000) пересчитываются при входе */
  async function derive(pw,salt,iter=ITER){ try{ const km=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveBits']); return hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(salt),iterations:iter,hash:'SHA-256'},km,256)) }catch(e){ return 'x'+hash(salt+pw)+hash(pw+salt) } }
  async function makePw(pw){ const salt=[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join(''); return {alg:'pbkdf2',iter:ITER,salt,hash:await derive(pw,salt,ITER)} }
  async function checkPw(pw,rec){ if(!rec) return false; if(rec.alg==='pbkdf2') return await derive(pw,rec.salt,rec.iter)===rec.hash;
    try{ const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(rec.salt+':'+pw)); return hex(b)===rec.hash }catch(e){ return false } }
  const reg=()=>{ try{ return JSON.parse(localStorage.getItem(REG)||'{}') }catch(e){ return {} } };
  const saveReg=r=>{ try{ localStorage.setItem(REG,JSON.stringify(r)) }catch(e){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ } };
  const readSess=()=>{ try{ return JSON.parse(localStorage.getItem(SESS)||sessionStorage.getItem(SESS)||'null') }catch(e){ return null } };
  const writeSess=(o,remember)=>{ try{ localStorage.removeItem(SESS); sessionStorage.removeItem(SESS); (remember?localStorage:sessionStorage).setItem(SESS,JSON.stringify({...o,tok:(typeof Sec!=='undefined'&&Sec.tok)||undefined,remember:!!remember,exp:Date.now()+(remember?30:1)*864e5})) }catch(e){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ } };
  const cloudSave=async a=>{ platform.account=a; try{ await platform.db.doc(`data/users/${platform.id}/account`).set(a) }catch(e){ ErrorLog.add('auth',e,{warn:true}) } try{ localStorage.setItem(`aia:v:${platform.id}:account`,JSON.stringify(a)) }catch(e){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ } return a };
  const localSave=id=>async a=>{ const r=reg(); r[id]={...r[id],...a}; saveReg(r); return r[id] };
  const HOSTED=!!(window.claude&&window.claude.__hosted&&typeof Hosted!=='undefined'&&Hosted);
  let cur=null, platform=null, hostedCaps=null, readyRes; const ready=new Promise(r=>readyRes=r);
  const api={ isReady:false, ready, get user(){ return cur }, get platform(){ return platform }, get cloud(){ return !!(cur&&cur.provider==='cloud') } };
  api.finish=()=>{ if(api.isReady) return; api.isReady=true; readyRes() };

  async function startCloud(acc){ Vault.use({db:platform.db,uid:platform.id}); try{ await Promise.race([Vault.ready,new Promise(r=>setTimeout(r,3000))]) }catch(e){ ErrorLog.add('auth',e,{warn:true}) } if(typeof SecureStore!=='undefined') await SecureStore.restore();
    let st=await Vault.get('state'); if(!st&&platform.legacy) st=platform.legacy; if(typeof StorageMgr!=='undefined') st=StorageMgr.mergeState(st,'p:'+platform.id);
    Store.switchUser('p:'+platform.id,st||{name:acc.name,registered:true,createdAt:acc.created}); if(!st) await Store.hydrate(); Store.remote=s=>Vault.put('state',s);
    if(!st) Vault.put('state',Store.get());
    cur={id:'p:'+platform.id,name:Store.get().name||acc.name,email:acc.email,provider:'cloud',avatar:acc.avatar||null};
    await Promise.all([Work.loadAll(),Files.loadAll()]); migrateLabs(); migrateUser(); if(typeof Sec!=='undefined') Sec.afterStart() }
  async function startLocal(u){ Vault.use({uid:'l:'+u.id}); if(typeof SecureStore!=='undefined') await SecureStore.restore(); Store.remote=null; Store.switchUser(u.id); await Store.hydrate(); if(!Store.get().name) Store.set({name:u.name,registered:true,createdAt:u.created});
    cur={id:u.id,name:Store.get().name||u.name,email:u.email,provider:'local',avatar:u.avatar||null};
    await Promise.all([Work.loadAll(),Files.loadAll()]); migrateLabs(); migrateUser(); if(typeof Sec!=='undefined') Sec.afterStart() }

  /* ---------- свой хостинг ---------- */
  const accCacheGet=id=>{ try{ return JSON.parse(localStorage.getItem(`aia:v:${id}:account`)||'null') }catch(e){ return null } };
  /* после входа на сервере: подключаем раздел пользователя и читаем документ аккаунта (нет связи — берём копию на устройстве) */
  async function hostedAttach(me){ platform={...hostedCaps,me,id:me.id}; let acc=null, missing=false; await Hosted.prefetch(me.id);
    try{ const s=await platform.db.doc(`data/users/${me.id}/account`).get(); acc=s.exists?s.data():null; missing=!s.exists }catch(e){ ErrorLog.add('auth',e,{warn:true}); acc=accCacheGet(me.id) }
    platform.account=acc; return {acc,missing} }
  /* ответ сервера → понятная ошибка формы */
  function hostedErr(e){ const c=e&&e.code;
    if(c==='exists') return {field:'email',msg:$t('auth.akkaunt_s_etim')};
    if(c==='bad_email') return {field:'email',msg:$t('auth.vvedite_email_v')};
    if(c==='weak_password') return {field:'password',msg:$t('auth.parol_slishkom_prostoy')};
    if(c==='too_many') return {field:'password',msg:$t('host.too_many')};
    if(c==='offline') return {field:'email',msg:$t('host.offline')};
    ErrorLog.add('auth',e,{warn:true}); return {field:'email',msg:$t('host.server_error')} }
  async function hostedInit(){
    let me=null, offline=false; try{ me=await hostedCaps.u.me() }catch(e){ offline=e&&e.code==='offline'; if(!offline) ErrorLog.add('auth',e,{warn:true}) }
    if(me&&me.id){ const {acc,missing}=await hostedAttach(me);
      if(acc){ await startCloud(acc); return }
      /* регистрация оборвалась до записи аккаунта — закрываем сеанс; при следующем входе аккаунт создастся заново */
      platform=null; if(missing) Hosted.logout().catch(()=>{}); return }
    /* сервер недоступен: продолжаем по копии на этом устройстве, изменения уйдут на сервер, когда связь вернётся */
    if(offline){ const ss=readSess(); const acc=ss&&ss.mode==='cloud'&&ss.exp>Date.now()?accCacheGet(ss.uid):null;
      if(acc){ platform={...hostedCaps,me:{id:ss.uid,name:acc.name},id:ss.uid,account:acc}; await startCloud(acc) } } }

  api.init=async()=>{
    try{
      if(window.claude&&window.claude.use){
        const t=new Promise(r=>setTimeout(()=>r([null,null]),8000));
        const [u,db]=await Promise.race([Promise.all([window.claude.use('user'),window.claude.use('db')]),t]);
        if(u&&db&&HOSTED){ hostedCaps={u,db}; await hostedInit() }
        else if(u&&db){ const me=await u.me(); if(me&&me.id){ platform={u,db,me,id:me.id};
          let acc=null; try{ const s=await db.doc(`data/users/${me.id}/account`).get(); acc=s.exists?s.data():null }catch(e){ ErrorLog.add('auth',e,{warn:true}) }
          if(!acc){ try{ acc=JSON.parse(localStorage.getItem(`aia:v:${me.id}:account`)||'null') }catch(e){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ } }
          platform.account=acc;
          if(!acc){ try{ const s=await db.doc(`data/users/${me.id}/state`).get(); if(s.exists&&s.data().registered) platform.legacy=s.data() }catch(e){ ErrorLog.add('auth',e,{warn:true}) } }
          const ss=readSess(); if(acc&&ss&&ss.mode==='cloud'&&ss.uid===me.id&&ss.exp>Date.now()&&(typeof Sec==='undefined'||Sec.sessOk(acc,ss))) await startCloud(acc) } } }
      if(!cur){ const ss=readSess(); if(ss&&ss.mode==='local'&&ss.exp>Date.now()){ const u=reg()[ss.uid]; if(u&&(typeof Sec==='undefined'||Sec.sessOk(u,ss))) await startLocal(u) } }
    }catch(e){ console.warn('auth init',e) }
    if(cur) Signals.log('visit'); api.finish(); renderNavAuth(); Router.render.keepScroll=true; Router.render() };

  api.register=async({name,email,password,remember})=>{ email=email.trim().toLowerCase(); name=name.trim();
    if(HOSTED&&!platform){ let r; try{ r=await Hosted.signup({name,email,password,remember:!!remember}) }catch(e){ throw hostedErr(e) } await hostedAttach(r.user); if(r.verify==='sent') setTimeout(()=>toast(`${$t('mail.check_inbox')} ${email}`),1600) }
    if(platform){ if(platform.account) throw {field:'email',msg:`${$t('auth.na_etom_vhode')} ${platform.account.email}${$t('auth.voydite_v_nego')}`};
      let acc={name,email,pw:await makePw(password),created:today()}; platform.account=acc;
      try{ await platform.db.doc(`data/users/${platform.id}/account`).set(acc) }catch(e){ platform.account=null; throw {field:'email',msg:$t('auth.ne_udalos_sohranit')} }
      try{ localStorage.setItem(`aia:v:${platform.id}:account`,JSON.stringify(acc)) }catch(e){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ }
      if(typeof Sec!=='undefined') acc=await Sec.onPassword(acc,password,cloudSave,{register:true});
      writeSess({mode:'cloud',uid:platform.id},remember); await startCloud(acc); Store.set({name,registered:true,createdAt:today(),setup:2}); return cur }
    const pw=await makePw(password); const r=reg(); if(Object.values(r).some(u=>u.email===email)) throw {field:'email',msg:$t('auth.akkaunt_s_etim')};
    const id='u_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6); r[id]={id,name,email,pw,created:today()}; saveReg(r);
    if(typeof Sec!=='undefined') await Sec.onPassword(r[id],password,localSave(id),{register:true});
    writeSess({mode:'local',uid:id},remember); await startLocal(r[id]); Store.set({name,registered:true,createdAt:today(),setup:2}); return cur };

  api.login=async({email,password,remember,totp})=>{ email=email.trim().toLowerCase(); if(typeof Sec!=='undefined') Sec.checkLock(email);
    const bad=()=>{ if(typeof Sec!=='undefined') Sec.fail(email); return {field:'password',msg:$t('auth.nevernyy_parol_provert')} };
    if(HOSTED) return hostedLogin({email,password,remember,totp},bad);
    if(platform&&platform.account&&platform.account.email===email){ if(!await checkPw(password,platform.account.pw)) throw bad();
      let acc=platform.account; if((acc.pw.iter||0)<ITER) acc=await cloudSave({...acc,pw:await makePw(password)});
      if(typeof Sec!=='undefined') acc=await Sec.onPassword(acc,password,cloudSave,{totp});
      writeSess({mode:'cloud',uid:platform.id},remember); await startCloud(acc); return cur }
    const u=Object.values(reg()).find(x=>x.email===email);
    if(u){ const ok=await checkPw(password,u.pw.alg?u.pw:{salt:u.salt,hash:u.pw}); if(!ok) throw bad();
      if(!u.pw.alg||(u.pw.iter||0)<ITER){ const r=reg(); r[u.id].pw=await makePw(password); saveReg(r) }
      if(typeof Sec!=='undefined') await Sec.onPassword(reg()[u.id],password,localSave(u.id),{totp});
      writeSess({mode:'local',uid:u.id},remember); await startLocal(reg()[u.id]); return cur }
    throw {field:'email',msg:platform&&platform.account?`${$t('auth.dlya_etogo_vhoda')}${platform.account.email.replace(/(.).+(@.+)/,'$1•••$2')}).`:$t('auth.akkaunt_s_etim_2')} };

  /* пароль (и код 2FA) проверил сервер; здесь — то же, что после входа в Claude: ключ шифрования, устройство, журнал */
  async function hostedLogin({email,password,remember,totp},bad){
    let r; try{ r=await Hosted.login({email,password,remember:!!remember,totp:totp||''}) }
    catch(e){ if(e.code==='bad_credentials') throw bad();
      if(e.code==='need_2fa') throw {field:'totp',need2fa:true,msg:$t('crypt.vvedite_6_znachnyy')};
      if(e.code==='bad_2fa'){ if(typeof Sec!=='undefined') Sec.fail(email); throw {field:'totp',need2fa:true,msg:$t('crypt.kod_ne_podoshel')} }
      throw hostedErr(e) }
    let {acc}=await hostedAttach(r.user);
    /* аккаунта ещё нет (регистрация оборвалась) — создаём; хэш пароля в документе нужен для разблокировки заметок на устройстве */
    if(!acc) acc={name:r.user.name||email.split('@')[0],email,pw:await makePw(password),created:today()};
    else if(!acc.pw||(acc.pw.iter||0)<ITER||!await checkPw(password,acc.pw)) acc={...acc,pw:await makePw(password)};
    if(typeof Sec!=='undefined'){ if(r.backupUsed) Sec.pendLog.push(['backup_code_used',{}]); acc=await Sec.onPassword(acc,password,cloudSave,{verified:true}) } else acc=await cloudSave(acc);
    writeSess({mode:'cloud',uid:platform.id},remember); await startCloud(acc); return cur }
  /* сброс на своём хостинге: личность подтверждает ключ восстановления (сервер проверяет его, разворачивая ключ данных) */
  async function hostedReset(newPw,email,link){ const code=typeof Sec!=='undefined'?Sec.resetRecovery:null; if(!code&&!link) throw {msg:$t('host.need_recovery')};
    let r; try{ r=link?await Hosted.resetLink({t:link,password:newPw}):await Hosted.reset({email:(email||'').trim().toLowerCase(),code,password:newPw}) }
    catch(e){ if(typeof Sec!=='undefined') Sec.resetRecovery=null; if(e.code==='bad_recovery') throw {msg:$t('host.bad_recovery')}; if(e.code==='bad_token') throw {msg:$t('mail.link_bad')}; throw {msg:hostedErr(e).msg} }
    /* по ссылке из письма ключ восстановления необязателен: если его ввели — заметки, чаты и файлы расшифруются новым паролем;
       если нет — Sec.onReset создаст новый ключ шифрования (старые зашифрованные данные прочитать будет нельзя, прогресс и курсы сохранятся) */
    const {acc:a0}=await hostedAttach(r.user); if(!a0){ if(typeof Sec!=='undefined') Sec.resetRecovery=null; throw {msg:$t('host.server_error')} }
    let acc={...a0,pw:await makePw(newPw)}; if(typeof Sec!=='undefined') acc=await Sec.onReset(acc,newPw);
    acc=await cloudSave(acc); if(typeof Sec!=='undefined') acc=await Sec.onPassword(acc,newPw,cloudSave,{reset:true});
    writeSess({mode:'cloud',uid:platform.id},true); await startCloud(acc); return cur }

  /* восстановление: личность уже подтверждена входом в Claude — можно задать новый пароль без письма */
  api.hosted=HOSTED;
  api.canReset=()=>HOSTED||!!(platform&&(platform.account||platform.legacy));
  api.resetByLink=(t,newPw)=>hostedReset(newPw,null,t);
  api.forgot=email=>Hosted.forgot(String(email||'').trim().toLowerCase());
  api.mailOn=()=>!!(HOSTED&&Hosted.mailOn);
  api.verified=()=>!HOSTED||!platform||!platform.me||platform.me.verified!==false;
  api.verifyEmail=async t=>{ const r=await Hosted.verify(t); if(platform&&platform.me&&r&&r.email===platform.me.email) platform.me.verified=true; return r };
  api.resendVerify=()=>Hosted.verifyResend();
  api.resetPassword=async(newPw,name,email)=>{ if(HOSTED) return hostedReset(newPw,email); if(!platform) throw {msg:$t('auth.vosstanovlenie_dostupn')};
    let acc=platform.account; if(!acc){ acc={name:name||platform.legacy?.name||platform.me.name||$t('auth.uchenik'),email:(email||'').trim().toLowerCase(),created:platform.legacy?.createdAt||today()} }
    acc={...acc,pw:await makePw(newPw)}; if(typeof Sec!=='undefined') acc=await Sec.onReset(acc,newPw); platform.account=acc; await platform.db.doc(`data/users/${platform.id}/account`).set(acc); try{ localStorage.setItem(`aia:v:${platform.id}:account`,JSON.stringify(acc)) }catch(e){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ }
    if(typeof Sec!=='undefined') acc=await Sec.onPassword(acc,newPw,cloudSave,{reset:true});
    writeSess({mode:'cloud',uid:platform.id},true); await startCloud(acc); return cur };
  api.changePassword=async(oldPw,newPw)=>{ const rw=async a=>typeof Sec!=='undefined'?await Sec.rewrap(a,oldPw,newPw):a;
    if(cur.provider==='cloud'&&HOSTED){ try{ await Hosted.password(oldPw,newPw) }catch(e){ throw {msg:e.code==='bad_credentials'?$t('auth.tekuschiy_parol_nevern'):hostedErr(e).msg} }
      platform.account=await rw({...platform.account,pw:await makePw(newPw)}); await cloudSave(platform.account) }
    else if(cur.provider==='cloud'){ if(!await checkPw(oldPw,platform.account.pw)) throw {msg:$t('auth.tekuschiy_parol_nevern')}; platform.account=await rw({...platform.account,pw:await makePw(newPw)}); Vault.put('account',platform.account) }
    else { const r=reg(); const u=r[cur.id]; if(!await checkPw(oldPw,u.pw.alg?u.pw:{salt:u.salt,hash:u.pw})) throw {msg:$t('auth.tekuschiy_parol_nevern')}; r[cur.id]=await rw({...u,pw:await makePw(newPw)}); saveReg(r) }
    if(typeof Sec!=='undefined') Sec.log('password_change') };
  api.checkPassword=async pw=>{ const a=api.account(); return !!a&&await checkPw(pw,a.pw.alg?a.pw:{salt:a.salt,hash:a.pw}) };
  api.account=()=>!cur?null:cur.provider==='cloud'?platform.account:reg()[cur.id];
  api.saveAccount=async a=>cur.provider==='cloud'?await cloudSave(a):await localSave(cur.id)(a);
  api.endSessions=async()=>{ if(HOSTED) await Hosted.endOthers(); const a=api.account(); const tok=typeof Sec!=='undefined'?(Sec.tok||readSess()?.tok):null; const dev=typeof Sec!=='undefined'?Sec.device():null; await api.saveAccount({...a,sessAll:1,sess:tok&&dev?{[dev]:tok}:{}}) };
  api.deleteAccount=async()=>{ const was=cur; Store.flush(); /* отложенные записи — до удаления, чтобы они не вернули данные */ await Vault.flushNow().catch(()=>{}); await Vault.removeAll(); try{ const pre=['aia:state:'+was.id,'aia:corrupt:aia:state:'+was.id];   /* + отложенные копии испорченных данных (core/store.js) */ Object.keys(localStorage).filter(k=>pre.some(p=>k.startsWith(p))).forEach(k=>localStorage.removeItem(k)) }catch(e){ ErrorLog.add('auth',e,{warn:true}) }
    if(was.provider==='cloud'){ try{ await platform.db.doc(`data/users/${platform.id}/account`).delete() }catch(e){ ErrorLog.add('auth',e,{warn:true}) }
      /* свой хостинг: сервер удаляет учётную запись, все сеансы и всё, что осталось в разделе; без связи — не делаем вид, что удалили */
      if(HOSTED){ try{ await Hosted.remove() }catch(e){ throw new Error($t('host.delete_failed')) } }
      try{ localStorage.removeItem(`aia:v:${platform.id}:account`) }catch(e){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ } platform.account=null; if(HOSTED) platform=null }
    else { const r=reg(); delete r[was.id]; saveReg(r) }
    if(typeof SecureStore!=='undefined') await SecureStore.lock(); try{ localStorage.removeItem(SESS); sessionStorage.removeItem(SESS) }catch(e){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ } cur=null; Store.remote=null; Vault.use({}); Store.switchUser(null); Work.cache={}; Files.cache={}; Chats.cache={}; const ap=document.getElementById('aiPanel'); if(ap){ ap.hidden=true; delete ap.dataset.key } };
  api.setAvatar=(dataUrl)=>{ cur.avatar=dataUrl; if(cur.provider==='cloud'){ platform.account={...platform.account,avatar:dataUrl}; Vault.put('account',platform.account) } else { const r=reg(); r[cur.id].avatar=dataUrl; saveReg(r) } };
  api.logout=async()=>{ Store.flush(); await Vault.flushNow(); if(typeof Sec!=='undefined'){ Sec.log('logout'); await Vault.flushNow().catch(()=>{}) } if(typeof SecureStore!=='undefined') await SecureStore.lock();
    if(HOSTED){ try{ await Hosted.logout() }catch(e){ ErrorLog.add('auth',e,{warn:true}) } platform=null } try{ localStorage.removeItem(SESS); sessionStorage.removeItem(SESS) }catch(e){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ } cur=null; Store.remote=null; Vault.use({}); Store.switchUser(null); Work.cache={}; Files.cache={}; Chats.cache={}; const ap=document.getElementById('aiPanel'); if(ap){ ap.hidden=true; delete ap.dataset.key } };
  return api;
})();
function migrateLabs(){ const labs=Store.get().labs||{}; let changed=false; const slim={};
  Object.entries(labs).forEach(([lid,x])=>{ if(x&&(x.attempts||x.draft)){ Work.set(lid,w=>({attempts:[...(w.attempts||[]),...(x.attempts||[])].slice(-10),draft:w.draft||x.draft})); changed=true }
    slim[lid]={best:x?.best??null,n:(x?.attempts||[]).length||x?.n||0} });
  const notes=Store.get().notes||{}; Object.entries(notes).forEach(([lid,v])=>{ if(v){ Work.set(lid,{notes:v}); changed=true } });
  if(changed) Store.set({labs:slim,notes:{}}) }
function migrateUser(){ const s0=Store.get(); if(!s0.enrolled||!Object.keys(s0.enrolled).length){ const en={}; COURSES.forEach(c=>{ if(courseProgress(c)>0||s0.plan?.courses?.includes(c.slug)) en[c.slug]=today() }); if(Object.keys(en).length) Store.set({enrolled:en,setup:Math.max(s0.setup||0,s0.plan?4:0)}) } const p=Store.get().plan; if(p&&p.weeks.some(w=>w.items.some(it=>it.t==='lesson'&&!LESSONS[it.id]))) savePlan(buildPlan(p.answers,p.pace)) }
function savePlan(p){ Store.set(s=>({plan:p,enrolled:{...Object.fromEntries(p.courses.map(c=>[c,today()])),...(s.enrolled||{})}})) }
const isEnrolled=slug=>!!(Store.get().enrolled||{})[slug];

