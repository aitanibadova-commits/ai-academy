/* =========================================================
   Hosted — работа на собственном хостинге (сборка hosted/, сервер /api).
   Включается только если страница задала window.AIA_HOSTED (это делает сборка для хостинга);
   в Claude и в одном файле этот модуль ничего не делает.
   Идея: приложение уже умеет работать с облаком через window.claude.use('db' | 'user' | 'sample').
   Здесь тот же интерфейс реализован поверх своего сервера — поэтому весь проверенный «облачный» код
   (Vault, синхронизация, шифрование, 2FA, AI) работает без изменений.
   • db     — doc(path).get/set/delete и collection(path).get → /api/db (доступ проверяет сервер).
   • user   — me() → /api/auth/me (кто вошёл по cookie сеанса; cookie недоступна скриптам — HttpOnly).
   • sample — ответы модели потоком через /api/ai; ключ API живёт только на сервере.
   • Hosted.signup/login/logout/reset/password/endOthers/remove — вход и аккаунт (используются в core/auth.js).
   Каждый изменяющий запрос несёт заголовок X-AIA: 1 — сервер без него отказывает (защита от подделки запросов).
   Если сеанс на сервере закончился (вышли на другом устройстве, «завершить другие сеансы», истёк срок) —
   приложение аккуратно выходит и просит войти снова, данные не теряются: несохранённое остаётся в очереди этого браузера.
   ========================================================= */
const Hosted=(()=>{
  const cfg=window.AIA_HOSTED; if(!cfg) return null;
  const API=String(cfg.api||'/api').replace(/\/$/,'');
  const fail=(status,code,extra)=>Object.assign(new Error(code),{status,code},extra||{});
  async function call(method,path,body,opts={}){
    const headers={...(opts.headers||{})}; if(body!==undefined) headers['content-type']='application/json'; if(method!=='GET') headers['X-AIA']='1';
    let r; try{ r=await fetch(API+path,{method,headers,credentials:'same-origin',cache:'no-store',body:body===undefined?undefined:JSON.stringify(body),signal:opts.signal}) }
    catch(e){ if(e&&e.name==='AbortError') throw fail(0,'cancelled'); throw fail(0,'offline') }
    if(r.ok&&opts.raw) return r;
    let data=null; try{ data=await r.json() }catch(e){ /* ответ без JSON (например, страница ошибки прокси) — код ошибки возьмём из статуса */ }
    if(!r.ok){ const code=(data&&data.error)||'http_'+r.status; if(r.status===401&&code==='no_session'&&!path.startsWith('/auth/')) expired(); throw fail(r.status,code,data) }
    return data }
  const enc=encodeURIComponent;
  /* Предзагрузка: при запуске один запрос /api/boot возвращает пользователя, настройки сервера, нужные документы
     (аккаунт, состояние, журнал безопасности) и список документов по префиксам. Первое чтение каждого из них
     берётся отсюда без сети; запись документа сбрасывает его копию. Копия живёт 60 секунд — дальше обычные запросы. */
  const PRE={docs:new Map(),list:null,at:0}; const BOOT_DOCS=['account','state','security'], BOOT_LIST=['work_','file_'];
  const fresh=()=>Date.now()-PRE.at<60000;
  const preDoc=p=>{ if(!fresh()||!PRE.docs.has(p)) return null; const d=PRE.docs.get(p); PRE.docs.delete(p); return d };
  const prefixKey=a=>[...a].sort().join(',');
  const db={
    doc:p=>({ async get(){ const pre=preDoc(p); const d=pre||await call('GET','/db?doc='+enc(p)); return {exists:!!d.exists,data:()=>d.data,etag:d.etag||null} },
      /* o.ifMatch — записать, только если версия на сервере та же (иначе ошибка conflict с текущей версией) */
      async set(v,o={}){ PRE.docs.delete(p); const h={}; if(o.ifMatch) h['if-match']=o.ifMatch; else if(o.ifNew) h['if-none-match']='*';   /* ifNew — только если документа ещё нет */ try{ const r=await call('PUT','/db?doc='+enc(p),v,{headers:h}); return {etag:r&&r.etag||null} }
        catch(e){ if(e.status===409&&e.code==='conflict') throw fail(409,'conflict',{current:{exists:!!e.exists,data:e.data,etag:e.etag||null}}); throw e } },
      async delete(){ PRE.docs.delete(p); await call('DELETE','/db?doc='+enc(p)) } }),
    /* o.prefix — массив префиксов (сервер отдаёт только их), o.limit / o.after — страницы; ответ {docs, next} */
    collection:p=>({ async get(o={}){ const pf=o.prefix||[];
      if(fresh()&&PRE.list&&PRE.list.col===p&&!o.after&&pf.length&&pf.every(x=>PRE.list.prefixes.includes(x))&&!PRE.list.next){
        const docs=PRE.list.docs.filter(d=>pf.some(x=>d.id.startsWith(x))); pf.forEach(x=>{ PRE.list.used.add(x) }); if(PRE.list.prefixes.every(x=>PRE.list.used.has(x))) PRE.list=null;
        return {docs:docs.map(x=>({id:x.id,data:()=>x.data,etag:x.etag||null})),next:null} }
      const qs='/db?col='+enc(p)+(pf.length?'&prefix='+enc(prefixKey(pf)):'')+(o.limit?'&limit='+o.limit:'')+(o.after?'&after='+enc(o.after):'');
      const d=await call('GET',qs); return {docs:(d.docs||[]).map(x=>({id:x.id,data:()=>x.data,etag:x.etag||null})),next:d.next||null} } }),
    /* пачка изменений одним запросом: [{path, data} | {path, del:true}, ifMatch?] → [{ok, etag} | {ok:false, error:'conflict', data, etag}] */
    async batch(ops){ ops.forEach(o=>PRE.docs.delete(o.path)); const r=await call('POST','/db/batch',{ops:ops.map(o=>({doc:o.path,...(o.del?{del:true}:{data:o.data}),...(o.ifMatch?{ifMatch:o.ifMatch}:o.ifNew?{ifNew:true}:{})}))}); return r.results||[] } };
  let caps0=null; const capsSet=c=>{ if(!c) return; caps0=c; ttsOn=!!c.tts; mailOn=!!c.mail; statusRes(c) };
  /* повторный запуск: браузер сообщает версии документов, которые уже лежат у него в IndexedDB (по прошлому входу),
     сервер присылает только изменившиеся — остальные берутся с устройства. Первый запуск и гость — обычный GET. */
  const LAST='aia:hosted:uid', stats={reused:0,boots:0,deltaBoots:0}; const ek=e=>String(e||'').replace(/^W\//,'').replace(/"/g,'').slice(0,16);
  async function boot(){ let last=null, known={}; try{ last=localStorage.getItem(LAST) }catch(e){ /* без отметки — полный запуск */ }
    if(last&&typeof IDB!=='undefined'){ const all=await Promise.race([IDB.etags(last,BOOT_LIST),new Promise(r=>setTimeout(()=>r({}),1500))]); Object.entries(all).forEach(([k,e])=>{ known[k]=ek(e) }) }
    stats.boots++; if(Object.keys(known).length) stats.deltaBoots++; const d=Object.keys(known).length?await call('POST','/boot',{docs:BOOT_DOCS,list:BOOT_LIST,known,kuid:last}):await call('GET','/boot?docs='+BOOT_DOCS.join(',')+'&list='+BOOT_LIST.join(',')); capsSet(d.caps);
    if(d.user&&d.user.id){ const base=`data/users/${d.user.id}/`; PRE.docs.clear(); Object.entries(d.docs||{}).forEach(([n,v])=>PRE.docs.set(base+n,v));
      let docs=d.list&&d.list.docs||[];
      if(docs.some(x=>x.same)){ const out=[]; for(const x of docs){ if(!x.same){ out.push(x); continue } const v=d.user.id===last&&typeof IDB!=='undefined'?await IDB.get(last,x.id):null; if(v==null){ out.length=0; docs=null; break } out.push({id:x.id,data:v,etag:x.etag}) }
        if(docs) docs=out; stats.reused+=(docs?docs.length-(d.list.docs.filter(x=>!x.same).length):0) }
      PRE.list=d.list&&docs?{col:`data/users/${d.user.id}`,prefixes:d.listPrefixes||BOOT_LIST,docs,next:d.list.next||null,used:new Set()}:null; PRE.at=Date.now()
      try{ localStorage.setItem(LAST,d.user.id) }catch(e){ /* без отметки — следующий запуск будет полным */ } }
    return d.user||null }
  /* me(): null — не вошли; ошибка со status 0 — нет связи с сервером (тогда вход продолжается по копии на устройстве) */
  const user={ async me(){ return boot() } };
  /* sample(turns, {onText, signal}) → {text}; onText получает накопленный текст, как и рантайм Claude */
  async function sample(turns,o={}){
    let r; try{ r=await call('POST','/ai',{turns,tier:o.modelTier||'default'},{raw:true,signal:o.signal}) }
    catch(e){ throw e.code==='user_limit'||e.code==='site_limit'?fail(e.status,'quota',{msg:$t(e.code==='user_limit'?'host.ai_user_limit':'host.ai_site_limit')})
      :e.code==='not_configured'?fail(e.status,'not_configured',{msg:$t('host.ai_not_configured')})
      :e.code==='no_session'?fail(e.status,'no_session',{msg:$t('host.ai_login')})
      :e.code==='cancelled'?e:fail(e.status,e.code==='offline'?'offline':'upstream',{msg:$t(e.code==='offline'?'host.offline':'host.ai_upstream')}) }
    const reader=r.body.getReader(), dec=new TextDecoder(); let text='';
    try{ for(;;){ const {done,value}=await reader.read(); if(done) break; text+=dec.decode(value,{stream:true}); o.onText&&o.onText({text}) } }
    catch(e){ if(o.signal&&o.signal.aborted) throw fail(0,'cancelled'); throw fail(0,'upstream',{msg:$t('host.ai_upstream')}) }
    text+=dec.decode(); if(!text) throw fail(502,'upstream',{msg:$t('host.ai_upstream')}); return {text} }
  /* нейроголос: фраза → звук (Blob); сервер отдаёт готовое из хранилища или озвучивает и сохраняет */
  async function tts(text,lang,signal){
    let r; try{ r=await call('POST','/tts',{text,lang},{raw:true,signal}) }
    catch(e){ throw e.code==='user_limit'||e.code==='site_limit'?fail(e.status,'quota',{msg:$t('host.tts_limit')}):e.code==='not_configured'?fail(e.status,'not_configured'):e }
    return r.blob() }
  /* что включено на сервере (нейроголос и т. п.); без связи — повторяем каждые 20 секунд, пока не ответит */
  /* что включено на сервере (нейроголос, письма): приходит в ответе /api/boot. Если запуск прошёл без него (нет связи),
     спрашиваем /api/status сами — с растущей паузой (20 с → 40 с → … до 10 минут) и только когда браузер в сети. */
  let ttsOn=false, mailOn=false, statusRes; const status=new Promise(r=>statusRes=r); let stWait=20000;
  const loadStatus=()=>{ if(caps0) return; if(!navigator.onLine){ addEventListener('online',loadStatus,{once:true}); return }
    fetch(API+'/status',{cache:'no-store',credentials:'same-origin'}).then(r=>{ if(!r.ok) throw new Error('status '+r.status); return r.json() }).then(capsSet)
      .catch(()=>{ setTimeout(loadStatus,stWait); stWait=Math.min(600000,stWait*2) }) };
  setTimeout(()=>{ if(!caps0) loadStatus() },8000);
  const caps={db,user,sample};
  /* тот же вход, что у рантайма Claude; недоступные здесь возможности (assets, downloads) → null, и приложение берёт запасной путь */
  window.claude={__hosted:true,use:async name=>caps[name]||null};

  let ending=false;
  function expired(){ if(ending||typeof Auth==='undefined'||!Auth.user) return; ending=true;
    Promise.resolve().then(()=>Auth.logout()).catch(e=>ErrorLog.add('hosted',e,{warn:true})).then(()=>{ ending=false;
      try{ renderNavAuth(); toast($t('host.session_ended')); Router.go('#/login?next='+encodeURIComponent(location.hash||'#/')) }catch(e){ ErrorLog.add('hosted',e,{warn:true}) } }) }

  return {
    api:API, stats, get ending(){ return ending }, status, tts,
    /* после входа/регистрации: одним запросом подтянуть документы пользователя (если они ещё не подтянуты при запуске) */
    async prefetch(uid){ if(fresh()&&PRE.docs.has(`data/users/${uid}/account`)) return; try{ await boot() }catch(e){ /* нет связи — документы прочитаются обычными запросами */ } }, get ttsOn(){ return ttsOn }, get mailOn(){ return mailOn },
    signup:b=>call('POST','/auth/signup',b),
    login:b=>call('POST','/auth/login',b),
    logout:()=>call('POST','/auth/logout',{}),
    reset:b=>call('POST','/auth/reset',b),
    /* письма (если на сервере подключён Resend): ссылка для сброса пароля и подтверждение почты */
    forgot:email=>call('POST','/auth/forgot',{email}),
    resetLink:b=>call('POST','/auth/reset-link',b),
    verify:t=>call('POST','/auth/verify',{t}),
    verifyResend:()=>call('POST','/auth/verify/resend',{}),
    password:(old,password)=>call('POST','/auth/password',{old,password}),
    endOthers:()=>call('POST','/auth/sessions/end-others',{}),
    /* подтверждение личности перед опасным действием (выключить 2FA, новые резервные коды, новый ключ восстановления, удаление):
       сервер принимает такие изменения только 10 минут после пароля/кода — украденный сеанс их сделать не сможет */
    elevate:b=>call('POST','/auth/elevate',b),
    remove:()=>call('DELETE','/auth/account') };
})();
