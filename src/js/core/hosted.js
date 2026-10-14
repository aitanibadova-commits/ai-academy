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
    const headers={}; if(body!==undefined) headers['content-type']='application/json'; if(method!=='GET') headers['X-AIA']='1';
    let r; try{ r=await fetch(API+path,{method,headers,credentials:'same-origin',cache:'no-store',body:body===undefined?undefined:JSON.stringify(body),signal:opts.signal}) }
    catch(e){ if(e&&e.name==='AbortError') throw fail(0,'cancelled'); throw fail(0,'offline') }
    if(r.ok&&opts.raw) return r;
    let data=null; try{ data=await r.json() }catch(e){ /* ответ без JSON (например, страница ошибки прокси) — код ошибки возьмём из статуса */ }
    if(!r.ok){ const code=(data&&data.error)||'http_'+r.status; if(r.status===401&&code==='no_session'&&!path.startsWith('/auth/')) expired(); throw fail(r.status,code,data) }
    return data }
  const enc=encodeURIComponent;
  const db={
    doc:p=>({ async get(){ const d=await call('GET','/db?doc='+enc(p)); return {exists:!!d.exists,data:()=>d.data} },
      async set(v){ await call('PUT','/db?doc='+enc(p),v) }, async delete(){ await call('DELETE','/db?doc='+enc(p)) } }),
    collection:p=>({ async get(){ const d=await call('GET','/db?col='+enc(p)); return {docs:(d.docs||[]).map(x=>({id:x.id,data:()=>x.data}))} } }) };
  /* me(): null — не вошли; ошибка со status 0 — нет связи с сервером (тогда вход продолжается по копии на устройстве) */
  const user={ async me(){ const d=await call('GET','/auth/me'); return d&&d.user||null } };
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
  let ttsOn=false, mailOn=false; const loadStatus=()=>fetch(API+'/status',{cache:'no-store',credentials:'same-origin'}).then(r=>{ if(!r.ok) throw new Error('status '+r.status); return r.json() }).then(j=>{ ttsOn=!!j.tts; mailOn=!!j.mail; return j }).catch(()=>{ setTimeout(loadStatus,20000); return {} });
  const status=loadStatus();
  const caps={db,user,sample};
  /* тот же вход, что у рантайма Claude; недоступные здесь возможности (assets, downloads) → null, и приложение берёт запасной путь */
  window.claude={__hosted:true,use:async name=>caps[name]||null};

  let ending=false;
  function expired(){ if(ending||typeof Auth==='undefined'||!Auth.user) return; ending=true;
    Promise.resolve().then(()=>Auth.logout()).catch(e=>ErrorLog.add('hosted',e,{warn:true})).then(()=>{ ending=false;
      try{ renderNavAuth(); toast($t('host.session_ended')); Router.go('#/login?next='+encodeURIComponent(location.hash||'#/')) }catch(e){ ErrorLog.add('hosted',e,{warn:true}) } }) }

  return {
    api:API, get ending(){ return ending }, status, tts, get ttsOn(){ return ttsOn }, get mailOn(){ return mailOn },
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
    remove:()=>call('DELETE','/auth/account') };
})();
