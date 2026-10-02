/* core/auth.js — Аккаунты: регистрация, вход, сессии, смена пароля, миграции; Sec — журнал и политики безопасности. */
/* =========================================================
   AUTH v4 — регистрация по email и паролю, как на крупных сайтах.
   • В среде Claude: аккаунт хранится в приватном облачном разделе пользователя
     (пароль — только PBKDF2-хэш с солью), данные доступны на любом устройстве.
   • Вне среды Claude: те же формы, данные в этом браузере.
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
  const saveReg=r=>{ try{ localStorage.setItem(REG,JSON.stringify(r)) }catch(e){} };
  const readSess=()=>{ try{ return JSON.parse(localStorage.getItem(SESS)||sessionStorage.getItem(SESS)||'null') }catch(e){ return null } };
  const writeSess=(o,remember)=>{ try{ localStorage.removeItem(SESS); sessionStorage.removeItem(SESS); (remember?localStorage:sessionStorage).setItem(SESS,JSON.stringify({...o,tok:(typeof Sec!=='undefined'&&Sec.tok)||undefined,remember:!!remember,exp:Date.now()+(remember?30:1)*864e5})) }catch(e){} };
  const cloudSave=async a=>{ platform.account=a; try{ await platform.db.doc(`data/users/${platform.id}/account`).set(a) }catch(e){} try{ localStorage.setItem(`aia:v:${platform.id}:account`,JSON.stringify(a)) }catch(e){} return a };
  const localSave=id=>async a=>{ const r=reg(); r[id]={...r[id],...a}; saveReg(r); return r[id] };
  let cur=null, platform=null, readyRes; const ready=new Promise(r=>readyRes=r);
  const api={ isReady:false, ready, get user(){ return cur }, get platform(){ return platform }, get cloud(){ return !!(cur&&cur.provider==='cloud') } };
  api.finish=()=>{ if(api.isReady) return; api.isReady=true; readyRes() };

  async function startCloud(acc){ Vault.use({db:platform.db,uid:platform.id}); try{ await Promise.race([Vault.ready,new Promise(r=>setTimeout(r,3000))]) }catch(e){} if(typeof SecureStore!=='undefined') await SecureStore.restore();
    let st=await Vault.get('state'); if(!st&&platform.legacy) st=platform.legacy; if(typeof StorageMgr!=='undefined') st=StorageMgr.mergeState(st,'p:'+platform.id);
    Store.switchUser('p:'+platform.id,st||{name:acc.name,registered:true,createdAt:acc.created}); Store.remote=s=>Vault.put('state',s);
    if(!st) Vault.put('state',Store.get());
    cur={id:'p:'+platform.id,name:Store.get().name||acc.name,email:acc.email,provider:'cloud',avatar:acc.avatar||null};
    await Promise.all([Work.loadAll(),Files.loadAll()]); migrateLabs(); migrateUser(); if(typeof Sec!=='undefined') Sec.afterStart() }
  async function startLocal(u){ Vault.use({uid:'l:'+u.id}); if(typeof SecureStore!=='undefined') await SecureStore.restore(); Store.remote=null; Store.switchUser(u.id); if(!Store.get().name) Store.set({name:u.name,registered:true,createdAt:u.created});
    cur={id:u.id,name:Store.get().name||u.name,email:u.email,provider:'local',avatar:u.avatar||null};
    await Promise.all([Work.loadAll(),Files.loadAll()]); migrateLabs(); migrateUser(); if(typeof Sec!=='undefined') Sec.afterStart() }

  api.init=async()=>{
    try{
      if(window.claude&&window.claude.use){
        const t=new Promise(r=>setTimeout(()=>r([null,null]),8000));
        const [u,db]=await Promise.race([Promise.all([window.claude.use('user'),window.claude.use('db')]),t]);
        if(u&&db){ const me=await u.me(); if(me&&me.id){ platform={u,db,me,id:me.id};
          let acc=null; try{ const s=await db.doc(`data/users/${me.id}/account`).get(); acc=s.exists?s.data():null }catch(e){}
          if(!acc){ try{ acc=JSON.parse(localStorage.getItem(`aia:v:${me.id}:account`)||'null') }catch(e){} }
          platform.account=acc;
          if(!acc){ try{ const s=await db.doc(`data/users/${me.id}/state`).get(); if(s.exists&&s.data().registered) platform.legacy=s.data() }catch(e){} }
          const ss=readSess(); if(acc&&ss&&ss.mode==='cloud'&&ss.uid===me.id&&ss.exp>Date.now()&&(typeof Sec==='undefined'||Sec.sessOk(acc,ss))) await startCloud(acc) } } }
      if(!cur){ const ss=readSess(); if(ss&&ss.mode==='local'&&ss.exp>Date.now()){ const u=reg()[ss.uid]; if(u&&(typeof Sec==='undefined'||Sec.sessOk(u,ss))) await startLocal(u) } }
    }catch(e){ console.warn('auth init',e) }
    if(cur) Signals.log('visit'); api.finish(); renderNavAuth(); Router.render.keepScroll=true; Router.render() };

  api.register=async({name,email,password,remember})=>{ email=email.trim().toLowerCase(); name=name.trim();
    if(platform){ if(platform.account) throw {field:'email',msg:`На этом входе Claude уже есть аккаунт ${platform.account.email}. Войдите в него.`};
      let acc={name,email,pw:await makePw(password),created:today()}; platform.account=acc;
      try{ await platform.db.doc(`data/users/${platform.id}/account`).set(acc) }catch(e){ platform.account=null; throw {field:'email',msg:'Не удалось сохранить аккаунт в облаке. Проверьте соединение и попробуйте ещё раз.'} }
      try{ localStorage.setItem(`aia:v:${platform.id}:account`,JSON.stringify(acc)) }catch(e){}
      if(typeof Sec!=='undefined') acc=await Sec.onPassword(acc,password,cloudSave,{register:true});
      writeSess({mode:'cloud',uid:platform.id},remember); await startCloud(acc); Store.set({name,registered:true,createdAt:today(),setup:2}); return cur }
    const pw=await makePw(password); const r=reg(); if(Object.values(r).some(u=>u.email===email)) throw {field:'email',msg:'Аккаунт с этим email уже существует. Войдите или восстановите пароль.'};
    const id='u_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6); r[id]={id,name,email,pw,created:today()}; saveReg(r);
    if(typeof Sec!=='undefined') await Sec.onPassword(r[id],password,localSave(id),{register:true});
    writeSess({mode:'local',uid:id},remember); await startLocal(r[id]); Store.set({name,registered:true,createdAt:today(),setup:2}); return cur };

  api.login=async({email,password,remember,totp})=>{ email=email.trim().toLowerCase(); if(typeof Sec!=='undefined') Sec.checkLock(email);
    const bad=()=>{ if(typeof Sec!=='undefined') Sec.fail(email); return {field:'password',msg:'Неверный пароль. Проверьте раскладку или восстановите пароль.'} };
    if(platform&&platform.account&&platform.account.email===email){ if(!await checkPw(password,platform.account.pw)) throw bad();
      let acc=platform.account; if((acc.pw.iter||0)<ITER) acc=await cloudSave({...acc,pw:await makePw(password)});
      if(typeof Sec!=='undefined') acc=await Sec.onPassword(acc,password,cloudSave,{totp});
      writeSess({mode:'cloud',uid:platform.id},remember); await startCloud(acc); return cur }
    const u=Object.values(reg()).find(x=>x.email===email);
    if(u){ const ok=await checkPw(password,u.pw.alg?u.pw:{salt:u.salt,hash:u.pw}); if(!ok) throw bad();
      if(!u.pw.alg||(u.pw.iter||0)<ITER){ const r=reg(); r[u.id].pw=await makePw(password); saveReg(r) }
      if(typeof Sec!=='undefined') await Sec.onPassword(reg()[u.id],password,localSave(u.id),{totp});
      writeSess({mode:'local',uid:u.id},remember); await startLocal(reg()[u.id]); return cur }
    throw {field:'email',msg:platform&&platform.account?`Для этого входа зарегистрирован другой email (${platform.account.email.replace(/(.).+(@.+)/,'$1•••$2')}).`:'Аккаунт с этим email не найден. Зарегистрируйтесь.'} };

  /* восстановление: личность уже подтверждена входом в Claude — можно задать новый пароль без письма */
  api.canReset=()=>!!(platform&&(platform.account||platform.legacy));
  api.resetPassword=async(newPw,name,email)=>{ if(!platform) throw {msg:'Восстановление доступно в облачной версии.'};
    let acc=platform.account; if(!acc){ acc={name:name||platform.legacy?.name||platform.me.name||'Ученик',email:(email||'').trim().toLowerCase(),created:platform.legacy?.createdAt||today()} }
    acc={...acc,pw:await makePw(newPw)}; if(typeof Sec!=='undefined') acc=await Sec.onReset(acc,newPw); platform.account=acc; await platform.db.doc(`data/users/${platform.id}/account`).set(acc); try{ localStorage.setItem(`aia:v:${platform.id}:account`,JSON.stringify(acc)) }catch(e){}
    if(typeof Sec!=='undefined') acc=await Sec.onPassword(acc,newPw,cloudSave,{reset:true});
    writeSess({mode:'cloud',uid:platform.id},true); await startCloud(acc); return cur };
  api.changePassword=async(oldPw,newPw)=>{ const rw=async a=>typeof Sec!=='undefined'?await Sec.rewrap(a,oldPw,newPw):a;
    if(cur.provider==='cloud'){ if(!await checkPw(oldPw,platform.account.pw)) throw {msg:'Текущий пароль неверный.'}; platform.account=await rw({...platform.account,pw:await makePw(newPw)}); Vault.put('account',platform.account) }
    else { const r=reg(); const u=r[cur.id]; if(!await checkPw(oldPw,u.pw.alg?u.pw:{salt:u.salt,hash:u.pw})) throw {msg:'Текущий пароль неверный.'}; r[cur.id]=await rw({...u,pw:await makePw(newPw)}); saveReg(r) }
    if(typeof Sec!=='undefined') Sec.log('password_change') };
  api.checkPassword=async pw=>{ const a=api.account(); return !!a&&await checkPw(pw,a.pw.alg?a.pw:{salt:a.salt,hash:a.pw}) };
  api.account=()=>!cur?null:cur.provider==='cloud'?platform.account:reg()[cur.id];
  api.saveAccount=async a=>cur.provider==='cloud'?await cloudSave(a):await localSave(cur.id)(a);
  api.endSessions=async()=>{ const a=api.account(); const tok=typeof Sec!=='undefined'?(Sec.tok||readSess()?.tok):null; const dev=typeof Sec!=='undefined'?Sec.device():null; await api.saveAccount({...a,sessAll:1,sess:tok&&dev?{[dev]:tok}:{}}) };
  api.deleteAccount=async()=>{ const was=cur; await Vault.flushNow().catch(()=>{}); await Vault.removeAll(); try{ const pre=['aia:state:'+was.id]; Object.keys(localStorage).filter(k=>pre.some(p=>k.startsWith(p))).forEach(k=>localStorage.removeItem(k)) }catch(e){}
    if(was.provider==='cloud'){ try{ await platform.db.doc(`data/users/${platform.id}/account`).delete() }catch(e){} try{ localStorage.removeItem(`aia:v:${platform.id}:account`) }catch(e){} platform.account=null }
    else { const r=reg(); delete r[was.id]; saveReg(r) }
    if(typeof SecureStore!=='undefined') await SecureStore.lock(); try{ localStorage.removeItem(SESS); sessionStorage.removeItem(SESS) }catch(e){} cur=null; Store.remote=null; Vault.use({}); Store.switchUser(null); Work.cache={}; Files.cache={}; Chats.cache={}; const ap=document.getElementById('aiPanel'); if(ap){ ap.hidden=true; delete ap.dataset.key } };
  api.setAvatar=(dataUrl)=>{ cur.avatar=dataUrl; if(cur.provider==='cloud'){ platform.account={...platform.account,avatar:dataUrl}; Vault.put('account',platform.account) } else { const r=reg(); r[cur.id].avatar=dataUrl; saveReg(r) } };
  api.logout=async()=>{ await Vault.flushNow(); if(typeof Sec!=='undefined'){ Sec.log('logout'); await Vault.flushNow().catch(()=>{}) } if(typeof SecureStore!=='undefined') await SecureStore.lock(); try{ localStorage.removeItem(SESS); sessionStorage.removeItem(SESS) }catch(e){} cur=null; Store.remote=null; Vault.use({}); Store.switchUser(null); Work.cache={}; Files.cache={}; Chats.cache={}; const ap=document.getElementById('aiPanel'); if(ap){ ap.hidden=true; delete ap.dataset.key } };
  return api;
})();
function migrateLabs(){ const labs=Store.get().labs||{}; let changed=false; const slim={};
  Object.entries(labs).forEach(([lid,x])=>{ if(x&&(x.attempts||x.draft)){ Work.set(lid,w=>({attempts:[...(w.attempts||[]),...(x.attempts||[])].slice(-10),draft:w.draft||x.draft})); changed=true }
    slim[lid]={best:x?.best??null,n:(x?.attempts||[]).length||x?.n||0} });
  const notes=Store.get().notes||{}; Object.entries(notes).forEach(([lid,v])=>{ if(v){ Work.set(lid,{notes:v}); changed=true } });
  if(changed) Store.set({labs:slim,notes:{}}) }
function migrateUser(){ const s0=Store.get(); if(!s0.enrolled||!Object.keys(s0.enrolled).length){ const en={}; COURSES.forEach(c=>{ if(courseProgress(c)>0||s0.plan?.courses?.includes(c.slug)) en[c.slug]=today() }); if(Object.keys(en).length) Store.set({enrolled:en,setup:Math.max(s0.setup||0,s0.plan?4:0)}) } const p=Store.get().plan; if(p&&p.weeks.some(w=>w.items.some(it=>it.t==='lesson'&&!LESSONS[it.id]))) savePlan(buildPlan(p.answers,p.pace)) }
function pwEntropy(v){ let pool=0; if(/[a-z]/.test(v)) pool+=26; if(/[A-Z]/.test(v)) pool+=26; if(/[а-яё]/.test(v)) pool+=33; if(/[А-ЯЁ]/.test(v)) pool+=33; if(/\d/.test(v)) pool+=10; if(/[^a-zа-яё0-9]/i.test(v)) pool+=33; let bits=v.length*Math.log2(Math.max(pool,1));
  const low=v.toLowerCase(); if(/(.)\1{2,}/.test(v)) bits*=.75; if(/(0123|1234|2345|3456|4567|5678|6789|abcd|qwer|asdf|йцук|фыва)/.test(low)) bits*=.7; if(/(password|passw0rd|qwerty|admin|letmein|iloveyou|welcome|пароль|секрет|привет|12345678|11111111)/.test(low)) bits*=.4; return Math.round(bits) }
function pwStrength(v){ const r={len:v.length>=8,let:/[a-zа-яё]/i.test(v),num:/\d/.test(v),mix:/[A-ZА-ЯЁ]/.test(v)&&/[a-zа-яё]/.test(v)}; const bits=pwEntropy(v); r.ent=bits>=40; const score=[r.len,r.let,r.num,r.mix].filter(Boolean).length; return {r,score,bits,ok:score>=3&&r.ent} }
/* =========================================================
   v8 · SECURITY + STORAGE
   SecureStore — шифрование в покое (AES-GCM-256, ключ данных обёрнут ключом из пароля)
   Sec — сессии, 2FA (TOTP), блокировка перебора, устройства, журнал безопасности
   Guard — фильтр персональных данных перед отправкой в AI, признаки prompt injection
   StorageMgr — квоты, категории, политика хранения, очистка, слияние при синхронизации
   ========================================================= */
/* транспорт: только HTTPS; CSP для собственного хостинга (в песочнице Claude действует политика платформы) */
const CSP_POLICY="default-src 'self'; script-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https:; media-src 'self' blob: data: https:; connect-src 'self' https://api.pwnedpasswords.com; frame-src https://www.youtube-nocookie.com; object-src 'none'; base-uri 'none'; form-action 'self'; upgrade-insecure-requests";
(()=>{ try{ if(location.protocol==='http:'&&!/^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/.test(location.hostname)){ location.replace('https:'+location.href.slice(5)); return }
  if(!window.claude&&/^https?:$/.test(location.protocol)){ const m=document.createElement('meta'); m.httpEquiv='Content-Security-Policy'; m.content=CSP_POLICY; document.head.prepend(m) } }catch(e){} })();
const Sec={ tok:null, pendLog:[], notice:null, recovery:null, cache:[],
  device(){ let d=null; try{ d=localStorage.getItem('aia:device') }catch(e){} if(!d){ d='d_'+hexOf(rnd(8)); try{ localStorage.setItem('aia:device',d) }catch(e){} } return d },
  ua(){ const u=navigator.userAgent; const b=/Edg\//.test(u)?'Edge':/OPR\//.test(u)?'Opera':/YaBrowser/.test(u)?'Яндекс Браузер':/Chrome\//.test(u)?'Chrome':/Firefox\//.test(u)?'Firefox':/Safari\//.test(u)?'Safari':'Браузер'; const o=/Windows/.test(u)?'Windows':/Android/.test(u)?'Android':/iPhone|iPad/.test(u)?'iOS':/Mac OS/.test(u)?'macOS':/Linux/.test(u)?'Linux':''; return b+(o?' · '+o:'') },
  sessOk(acc,ss){ if(!acc.sessAll&&!acc.sess) return true; if(!ss.tok) return !acc.sessAll; return !!(acc.sess&&acc.sess[this.device()]===ss.tok) },
  fk:e=>'aia:fails:'+hash(String(e).toLowerCase()).toString(36),
  fget(e){ try{ return JSON.parse(localStorage.getItem(this.fk(e))||'{}') }catch(x){ return {} } }, fset(e,v){ try{ localStorage.setItem(this.fk(e),JSON.stringify(v)) }catch(x){} }, fclear(e){ try{ localStorage.removeItem(this.fk(e)) }catch(x){} },
  checkLock(email){ const f=this.fget(email); if(f.until>Date.now()) throw {field:'password',msg:`Слишком много неудачных попыток. Вход временно заблокирован — попробуйте через ${Math.ceil((f.until-Date.now())/1000)} с.`} },
  fail(email){ const f=this.fget(email); f.n=(f.n||0)+1; f.log=[...(f.log||[]),Date.now()].slice(-20); if(f.n>=5) f.until=Date.now()+Math.min(15*60e3,30e3*2**(f.n-5)); this.fset(email,f) },
  async onPassword(acc,pw,save,o={}){
    if(acc.totp&&acc.totp.enabled&&!o.register&&!o.reset){ const c=String(o.totp||'').replace(/\s/g,''); if(!c) throw {field:'totp',need2fa:true,msg:'Введите 6-значный код из приложения-аутентификатора.'};
      let ok=await TOTP.verify(acc.totp.secret,c); if(!ok){ const h=await sha256hex(c.toUpperCase().replace(/-/g,'')); const i=(acc.totp.backup||[]).indexOf(h); if(i>=0){ ok=true; acc={...acc,totp:{...acc.totp,backup:acc.totp.backup.filter((_,j)=>j!==i)}}; this.pendLog.push(['backup_code_used',{}]) } }
      if(!ok){ this.fail(acc.email); throw {field:'totp',need2fa:true,msg:'Код не подошёл. Проверьте время на телефоне или введите резервный код.'} } }
    try{ const r=await SecureStore.unlock(pw,acc); acc={...acc,enc:r.enc}; this.recovery=r.recovery||null }catch(e){ console.warn('encryption unlock',e) }
    this.tok=hexOf(rnd(16)); const dev=this.device(), prev=(acc.devices||[]).find(d=>d.id===dev);
    acc={...acc,sess:{...(acc.sess||{}),[dev]:this.tok},devices:[...(acc.devices||[]).filter(d=>d.id!==dev),{id:dev,ua:this.ua(),first:prev?.first||Date.now(),last:Date.now()}].slice(-12)};
    acc=(await save(acc))||acc;
    const f=this.fget(acc.email); this.pendLog.push([o.register?'register':o.reset?'password_reset':'login',{}]);
    if(f.log&&f.log.length){ f.log.forEach(t=>this.pendLog.push(['login_fail',{at:t}])); if(f.log.length>=3){ this.pendLog.push(['anomaly',{fails:f.log.length}]); this.notice=`С прошлого входа было ${f.log.length} неудачных попыток войти в ваш аккаунт. Если это были не вы — смените пароль и включите двухфакторную защиту.` } } this.fclear(acc.email);
    if(!prev&&(acc.devices||[]).length>1&&!o.register){ this.pendLog.push(['new_device',{}]); this.notice=(this.notice?this.notice+' ':'')+`Вход с нового устройства: ${this.ua()}. Если это были не вы — завершите сеансы в кабинете → «Безопасность».` }
    return acc },
  async onReset(acc,newPw){ if(!acc.enc) return acc; if(this.resetRecovery){ const code=this.resetRecovery; this.resetRecovery=null; try{ return {...acc,enc:await SecureStore.fromRecovery(acc.enc,code,newPw)} }catch(e){ throw {msg:'Ключ восстановления не подошёл — проверьте его и попробуйте снова.'} } }
    this.pendLog.push(['enc_reset',{}]); this.purgeLocked=true; const {enc,...rest}=acc; return rest },
  async rewrap(acc,oldPw,newPw){ return acc.enc?{...acc,enc:await SecureStore.rewrap(acc.enc,oldPw,newPw)}:acc },
  log(type,detail={}){ const e={t:Date.now(),type,dev:this.device(),ua:this.ua(),...detail}; if(!Auth.user){ this.pendLog.push([type,detail]); return } this.cache=[...(this.cache||[]),e].filter(x=>x.t>Date.now()-365*864e5).slice(-400); Vault.put('security',{events:this.cache});
    if(type==='anomaly'||type==='new_device') Signals.log('auth_anomaly',{type}); if(type==='export') Store.set(s=>({secNotices:[{t:Date.now(),text:'Выполнен экспорт данных аккаунта. Если это были не вы — смените пароль.'},...(s.secNotices||[])].slice(0,10)})) },
  async afterStart(){ try{ this.cache=(await Vault.get('security'))?.events||[] }catch(e){ this.cache=[] } const p=this.pendLog; this.pendLog=[]; p.forEach(([t,d])=>this.log(t,d)); await SecureStore.persist();
    this.migrateEnc(); StorageMgr.retention(); StorageMgr.check(); StorageMgr.enforce();
    if(this.notice){ const n=this.notice; this.notice=null; Store.set(s=>({secNotices:[{t:Date.now(),text:n},...(s.secNotices||[])].slice(0,10)})); setTimeout(()=>toast(n),900) }
    if(this.recovery){ Store.set({recoveryPending:this.recovery}); this.recovery=null }
    if(this.purgeLocked){ this.purgeLocked=false; [...Vault.locked].forEach(k=>{ Vault.locked.delete(k); Vault.remove(k) }) }
    if(!SecureStore.ready&&Vault.locked.size) setTimeout(()=>unlockPrompt(),600) },
  async migrateEnc(){ if(!SecureStore.ready) return; for(const k of [...Vault.plainKeys]){ if(k.startsWith('work_')&&Work.cache[k.slice(5)]) Vault.put(k,Work.cache[k.slice(5)]); else if(k.startsWith('file_')&&Files.cache[k.slice(5)]) Vault.put(k,Files.cache[k.slice(5)]) }
    try{ const chats=await Vault.listRaw('chat_'); for(const [k,v] of Object.entries(chats)) if(v&&!v.__enc) Vault.put(k,v) }catch(e){} },
  /* проверка пароля по базе утечек Have I Been Pwned: наружу уходят только первые 5 символов SHA-1 (k-анонимность) */
  async pwned(pw){ try{ const h=(await sha1hex(pw)).toUpperCase(); const ctl=new AbortController(); const tm=setTimeout(()=>ctl.abort(),2500); const r=await fetch('https://api.pwnedpasswords.com/range/'+h.slice(0,5),{signal:ctl.signal,headers:{'Add-Padding':'true'}}); clearTimeout(tm); if(!r.ok) return 0; const line=(await r.text()).split('\n').find(l=>l.startsWith(h.slice(5))); return line?+line.split(':')[1]:0 }catch(e){ return 0 } } };
/* если ключ шифрования на этом устройстве недоступен — просим пароль, данные не перезаписываются */
function unlockPrompt(){ if($('#modal.open')) return; openModal(`<h2 class="h3">🔒 Откройте зашифрованные данные</h2><p class="small t2" style="margin:8px 0 14px">Заметки, черновики, чаты и файлы зашифрованы ключом из вашего пароля. На этом устройстве ключ не сохранён — введите пароль, чтобы расшифровать их. Пока хранилище закрыто, эти данные не изменятся.</p><input class="input" type="password" id="ulPw" autocomplete="current-password" placeholder="Пароль"><p class="field-err" id="ulErr"></p><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn ghost" data-act="close">Позже</button><button class="btn primary" id="ulGo">Открыть</button></div>`,'Разблокировка');
  $('#ulGo').onclick=async()=>{ const pw=$('#ulPw').value; if(!await Auth.checkPassword(pw)){ $('#ulErr').textContent='Пароль не подошёл.'; return } const a=Auth.account(); if(!a.enc){ closeAll(); return } await SecureStore.unlock(pw,a); await SecureStore.restore(); Vault.locked.clear(); await Promise.all([Work.loadAll(),Files.loadAll()]); Chats.cache={}; closeAll(); toast('Данные расшифрованы'); Router.render.keepScroll=true; Router.render() } }
