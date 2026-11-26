/* ==== core/errors.js ==== */
/* =========================================================
   ErrorLog — единый журнал ошибок и «предохранитель» отрисовки страниц.
   Зачем: раньше ошибка в одном модуле молча ломала половину приложения
   (белый экран или кнопка, которая «ничего не делает»).
   Как работает:
   • ErrorLog.add(where, err, {warn}) — пишет ошибку (warn: некритичный сбой — облако, хранилище, медиа) в журнал (последние 60 записей) и в console.error
     с контекстом «где случилось». Журнал переживает перезагрузку (localStorage «aia:errors»),
     его видно в «Кабинет → Настройки → Диагностика».
   • Необработанные ошибки и отклонённые промисы ловятся глобально — пользователь видит короткое
     уведомление «Действие не выполнено», а не тишину (не чаще раза в 8 секунд).
   • ErrorLog.crash(where, err) — экран «Что-то сломалось» в #main с кнопками
     «Перезагрузить» и «На главную». Вызывается роутером, если страница не отрисовалась.
   Инвариант: сам журнал никогда не бросает исключений (всё обёрнуто в try/catch).
   Тексты экрана ошибки намеренно записаны здесь, а не в словарях i18n: экран должен работать, даже если словари не загрузились.
   В журнал не попадают пароли и тексты пользователя — только сообщение и стек ошибки.
   ========================================================= */
const ErrorLog=(()=>{
  const KEY='aia:errors', MAX=60; let list=[], lastToast=0; const subs=new Set();
  try{ list=JSON.parse(localStorage.getItem(KEY)||'[]') }catch(e){ list=[] }
  const persist=()=>{ try{ localStorage.setItem(KEY,JSON.stringify(list.slice(-MAX))) }catch(e){ /* хранилище недоступно (приватный режим) — журнал живёт только в памяти */ } };
  const msgOf=err=>err==null?'unknown':typeof err==='string'?err:(err.message||String(err));
  const tr=(ru,en)=>typeof tx==='function'?tx(ru,en):ru;
  // шум, который не является ошибкой приложения
  const NOISE=/ResizeObserver loop|^Script error\.?$|AbortError|The play\(\) request was interrupted|NotAllowedError: play\(\)/;
  function add(where,err,opts={}){
    try{
      const message=msgOf(err); if(NOISE.test(message)) return null;
      const rec={t:Date.now(),where:String(where||'app'),message:message.slice(0,500),stack:String(err&&err.stack||'').split('\n').slice(0,6).join('\n').slice(0,1200),page:document.body&&document.body.dataset.page||'',route:(location.hash||'').split('?')[0].slice(0,80)};
      if(opts.warn) rec.level='warn'; /* уровень — до сохранения, иначе после перезагрузки предупреждение выглядит как ошибка */
      const prev=list[list.length-1];
      if(prev&&prev.message===rec.message&&prev.where===rec.where&&rec.t-prev.t<2000){ prev.n=(prev.n||1)+1; prev.t=rec.t } else list.push(rec);
      if(list.length>MAX) list=list.slice(-MAX); persist();
      if(opts.warn){ console.warn('[AI Academy]',rec.where+':',err) } else console.error('[AI Academy]',rec.where+':',err);
      subs.forEach(f=>{ try{ f(rec) }catch(e){ /* сам журнал ошибок никогда не должен ломать приложение */ } });
      if(opts.notify&&Date.now()-lastToast>8000&&typeof toast==='function'){ lastToast=Date.now(); try{ toast(tr('Действие не выполнено из-за ошибки — она записана в «Диагностику».','That action failed — the error was saved to “Diagnostics”.')) }catch(e){ /* сам журнал ошибок никогда не должен ломать приложение */ } }
      return rec;
    }catch(e){ return null }
  }
  function crash(where,err){
    add(where,err);
    try{
      const main=document.getElementById('main'); if(!main) return;
      main.innerHTML=`<div class="wrap" style="padding:72px 0;max-width:640px"><div class="card" role="alert" style="padding:32px">
        <div class="kick">${tr('Ошибка','Error')}</div><h1 class="h2" style="margin:8px 0 10px">${tr('Что-то сломалось','Something broke')}</h1>
        <p class="muted">${tr('Мы записали ошибку. Ваши данные сохранены — попробуйте перезагрузить страницу или вернуться на главную.','We’ve logged the error. Your data is safe — try reloading the page or going back home.')}</p>
        <div class="row" style="gap:10px;margin-top:20px;flex-wrap:wrap"><button class="btn primary" type="button" id="crashReload">${tr('Перезагрузить','Reload')}</button><a class="btn ghost" href="#/" id="crashHome">${tr('На главную','Go home')}</a></div>
        <details style="margin-top:18px"><summary class="small muted">${tr('Технические подробности','Technical details')}</summary><pre class="small" style="white-space:pre-wrap;margin-top:8px">${String(msgOf(err)).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))}</pre></details>
      </div></div>`;
      const r=document.getElementById('crashReload'); r&&(r.onclick=()=>location.reload());
      const h=document.getElementById('crashHome'); h&&(h.onclick=e=>{ if(location.hash==='#/'||location.hash===''){ e.preventDefault(); try{ Router.render() }catch(x){ location.reload() } } });
      main.focus&&main.focus({preventScroll:true});
    }catch(e){ /* сам журнал ошибок никогда не должен ломать приложение */ }
  }
  addEventListener('error',e=>{ if(e&&e.error!==undefined||e.message) add('window',e.error||e.message,{notify:true}) });
  addEventListener('unhandledrejection',e=>{ add('promise',e.reason,{notify:true}) });
  // если после загрузки #main пуст, а ошибки были — показываем экран ошибки вместо белой страницы
  addEventListener('load',()=>setTimeout(()=>{ try{ const m=document.getElementById('main'); if(m&&!m.children.length&&list.some(r=>r.t>performance.timeOrigin)) crash('boot',list[list.length-1].message) }catch(e){ /* сам журнал ошибок никогда не должен ломать приложение */ } },2500));
  return { add, crash, list:()=>list.slice(), clear(){ list=[]; persist(); subs.forEach(f=>{ try{ f(null) }catch(e){ /* сам журнал ошибок никогда не должен ломать приложение */ } }) }, on(f){ subs.add(f); return ()=>subs.delete(f) } };
})();
/* ==== core/hosted.js ==== */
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
/* ==== core/catalog.js ==== */
"use strict";
/* Доступ к каталогу */
const courseBy=s=>COURSES.find(c=>c.slug===s);
const allLessons=c=>c.modules.flatMap(m=>m.lessons);
const modelBy=s=>MODELS.find(m=>m.slug===s);
/* ==== core/lazy.js ==== */
/* =========================================================
   Lazy — подгрузка кода и контента по требованию.
   Что грузится сразу: каркас, данные каталога, ядро и лёгкие страницы (js/data.js + js/app.js).
   Что подгружается: группы страниц (плеер урока, кабинет, студия, админка, симулятор, тренажёр,
   онбординг, методолог) — js/groups/<имя>.js, и контент уроков — по файлу на урок (см. Content).
   Почему не import(): ES-модули не открываются из файла на диске (file://) — браузер их блокирует,
   а обычные <script> работают везде: и по ссылке, и при двойном клике по index.html.
   • Lazy.need('lesson') → Promise; зависимости группы грузятся раньше неё; каждый файл — один раз;
     при сбое сети — одна повторная попытка, потом Promise отклоняется (роутер показывает «Повторить»).
   • Lazy.script(path) — один файл (контент урока).
   • В одно-файловой сборке (window.__INLINE) всё уже встроено в страницу: ожидание завершается,
     когда встроенный код группы выполнился (Lazy.mark в конце группы).
   Карта групп приходит из сборки: window.__LAZY = {имя: {deps:[…]}}.
   ========================================================= */
const Lazy=(()=>{
  const base=(()=>{ try{ const s=document.currentScript&&document.currentScript.src; if(s) return s.replace(/[^/]*$/,''); }catch(e){ /* необязательная возможность браузера — без неё всё работает */ } return 'js/' })();
  const GROUPS=window.__LAZY||{}; const files=new Map(), groups=new Map(), marks=new Set(), markWait=new Map();
  /* Один файл (ai-academy.html): код групп и уроков лежит внутри страницы «спящим» — <script type="text/plain" data-lazy="путь">.
     Браузер его не разбирает и не выполняет, пока он не нужен; при первом заходе текст переносится в обычный скрипт
     и выполняется. Скорость старта — как у многофайловой версии, сеть не нужна, файл открывается двойным щелчком. */
  const embedded=path=>{ const el=document.querySelector('script[type="text/plain"][data-lazy="'+path+'"]'); if(!el) return null;
    return new Promise((res,rej)=>{ try{ const s=document.createElement('script'); s.text=el.textContent; el.remove(); document.head.appendChild(s); res() }catch(e){ rej(e) } }) };
  function load(path,attempt){ const emb=embedded(path); if(emb) return emb; return new Promise((res,rej)=>{ const s=document.createElement('script'); s.src=base+path+(attempt?'?r='+attempt:''); s.async=false;
    s.onload=()=>res(); s.onerror=()=>{ s.remove(); rej(new Error($t('lazy.ne_udalos_zagruzit')+path)) }; document.head.appendChild(s) }) }
  function script(path){
    if(window.__INLINE) return Promise.resolve();
    if(!files.has(path)) files.set(path, load(path,0).catch(()=>new Promise(r=>setTimeout(r,800)).then(()=>load(path,1))).catch(e=>{ files.delete(path); ErrorLog.add('lazy',e); throw e }));
    return files.get(path);
  }
  const waitMark=name=>marks.has(name)?Promise.resolve():new Promise(r=>{ if(!markWait.has(name)) markWait.set(name,[]); markWait.get(name).push(r) });
  const hooks=new Map();
  function mark(name){ marks.add(name); (hooks.get(name)||[]).forEach(f=>{ try{ f() }catch(e){ ErrorLog.add('lazy-hook:'+name,e) } }); hooks.delete(name); (markWait.get(name)||[]).forEach(f=>f()); markWait.delete(name) }
  /** after(name, fn) — выполнить fn сразу после загрузки группы (или сейчас, если она уже загружена или её нет). Сама группу не грузит. */
  function after(name,fn){ if(marks.has(name)||!GROUPS[name]) return fn(); if(!hooks.has(name)) hooks.set(name,[]); hooks.get(name).push(fn) }
  function need(name){
    const g=GROUPS[name]; if(!g||marks.has(name)) return Promise.resolve();
    if(!groups.has(name)) groups.set(name, Promise.all((g.deps||[]).map(need)).then(()=>window.__INLINE?waitMark(name):script('groups/'+name+'.js').then(()=>waitMark(name))).catch(e=>{ groups.delete(name); throw e }));
    return groups.get(name);
  }
  return { script, need, mark, after, ready:name=>marks.has(name)||!GROUPS[name] };
})();

/**
 * groupNeeds(page, arg, q) — какие группы кода нужны странице до отрисовки.
 * Группы и их состав задаёт src/manifest.json; проверка «никто снаружи не зовёт код группы при загрузке» — tools/leaks.py.
 */
function groupNeeds(page,arg,q){
  switch(page){
    case 'lesson': return ['lesson'];
    case 'account': return ['account'];
    case 'studio': return ['studio'];
    case 'admin': return ['admin'];
    case 'simulator': return ['simulator'];
    case 'practice': return ['practice'];
    case 'onboarding': return ['onboarding'];
    case 'mentor': case 'program': case 'signals': return ['methodologist'];
    case 'signup': case 'login': case 'reset': case 'verify': return ['auth'];
    case 'models': case 'model': case 'tools': case 'prompts': case 'projects': case 'community': case 'progress': case 'portfolio': case 'mycourses': case 'plan': return ['pages'];
    default: return null;
  }
}
/* ==== core/content.js ==== */
/* =========================================================
   Content — реестр контента уроков.
   Контент каждого урока лежит в своём файле data/lessons/<курс>/<модуль>-<номер>.js (оба языка вместе)
   и подгружается лениво. Файл урока вызывает Content.lesson(название, {ru, en, x, x_en, narr, narr_en}),
   а реестр раскладывает поля по картам, которые читает остальной код:
     PRO[название]      ← ru      (основа урока)          PRO_EN[название]   ← en
     PRO_X[название]    ← x       (расширенный контент)   PRO_X_EN[название] ← x_en
     NARR[название]     ← narr    (озвучка слайдов)        NARR_EN[название]  ← narr_en
   Правило: страница, которой нужен контент, сначала вызывает Content.ensure([...названия]) (или ensureAll)
   и рисуется после загрузки — это делает роутер (Router: CONTENT_NEEDS). Пока контента нет, карты пусты.
   Content.ver растёт после каждой загрузки — по нему кэши (поиск, база знаний наставника) понимают, что пора обновиться.
   Метаданные, нужные до загрузки (длительность, «pro», итоговый проект), — в data/lesson-index.js (LESSON_META).
   ========================================================= */
const PRO={}, PRO_EN={}, PRO_X={}, PRO_X_EN={}, NARR={}, NARR_EN={};
/* SCRIPTS[id урока] — сценарий видеоурока и теория для уроков без полного pro-контента (файл data/scripts/<курс>/<модуль>-<номер>.js
   вызывает Content.script(id, {lead, hook, learn, s, sx, viz, cs, err, why})). Ключ загрузки — 'script:'+id (см. SCRIPT_FILES). */
const SCRIPTS={};
/* Английские версии: data/scripts-en/… → Content.script(id, d, 'en') → SCRIPTS_EN[id] (ключ 'script-en:'+id), data/ext-en/… → EXTS_EN[id] ('ext-en:'+id).
   Поле q у сценария — вопросы проверки урока: [[вопрос, [4 варианта], номер верного, пояснение], …]. */
const SCRIPTS_EN={}, EXTS_EN={};
/* EXTS[id урока] — продолжение видеоурока (+5 минут): data/ext/<курс>/<модуль>-<номер>.js → Content.ext(id, {s, walk, faq}); ключ загрузки 'ext:'+id (EXT_FILES). */
const EXTS={};
const Content=(()=>{
  const have=new Set(), waiters=new Map(); let ver=0; const subs=new Set();
  function lesson(title,d){
    PRO[title]=d.ru; if(d.en) PRO_EN[title]=d.en; if(d.x) PRO_X[title]=d.x; if(d.x_en) PRO_X_EN[title]=d.x_en; if(d.narr) NARR[title]=d.narr; if(d.narr_en) NARR_EN[title]=d.narr_en;
    have.add(title); ver++; (waiters.get(title)||[]).forEach(f=>f()); waiters.delete(title); subs.forEach(f=>{ try{ f(title) }catch(e){ ErrorLog.add('content-sub',e) } });
  }
  function ext(id,d,lg){ const en=lg==='en'; (en?EXTS_EN:EXTS)[id]=d; const t=(en?'ext-en:':'ext:')+id; have.add(t); ver++; (waiters.get(t)||[]).forEach(f=>f()); waiters.delete(t); subs.forEach(f=>{ try{ f(t) }catch(e){ ErrorLog.add('content-sub',e) } }) }
  function script(id,d,lg){ const en=lg==='en'; (en?SCRIPTS_EN:SCRIPTS)[id]=d; const t=(en?'script-en:':'script:')+id; have.add(t); ver++; (waiters.get(t)||[]).forEach(f=>f()); waiters.delete(t); subs.forEach(f=>{ try{ f(t) }catch(e){ ErrorLog.add('content-sub',e) } }) }
  const fileOf=t=>LESSON_FILES[t]||(typeof SCRIPT_FILES!=='undefined'&&t.startsWith('script:')&&SCRIPT_FILES[t.slice(7)])||(typeof EXT_FILES!=='undefined'&&t.startsWith('ext:')&&EXT_FILES[t.slice(4)])
    ||(typeof SCRIPT_EN_FILES!=='undefined'&&t.startsWith('script-en:')&&SCRIPT_EN_FILES[t.slice(10)])||(typeof EXT_EN_FILES!=='undefined'&&t.startsWith('ext-en:')&&EXT_EN_FILES[t.slice(7)])||null;
  const has=t=>have.has(t)||!fileOf(t);
  const wait=t=>has(t)?Promise.resolve():new Promise(r=>{ if(!waiters.has(t)) waiters.set(t,[]); waiters.get(t).push(r) });
  /** ensure(titles) — догрузить контент этих уроков; Promise выполняется, когда все зарегистрированы. */
  function ensure(titles){ const need=[...new Set(titles||[])].filter(t=>!has(t)); if(!need.length) return Promise.resolve();
    return Promise.all(need.map(t=>Lazy.script(fileOf(t)).then(()=>wait(t)))) }
  const all=()=>Object.keys(LESSON_FILES);
  return { lesson, script, ext, has, ensure, ensureAll:()=>ensure(all()), allLoaded:()=>all().every(has), get ver(){ return ver }, on(f){ subs.add(f); return ()=>subs.delete(f) } };
})();
/* сценарий и продолжение урока на языке урока (английских может не быть — тогда null) */
const scriptOf=L=>L?(lessonLang(L)==='en'?SCRIPTS_EN[L.id]:SCRIPTS[L.id])||null:null;
const extOf=L=>L?(lessonLang(L)==='en'?EXTS_EN[L.id]:EXTS[L.id])||null:null;
/* мета урока без загрузки контента */
const lessonMeta=L=>(L&&LESSON_META[L.id])||null;
Object.values(LESSONS).forEach(L=>{ const m=LESSON_META[L.id]; if(m&&m.mins) L.mins=m.mins });

/**
 * contentNeeds(page, arg, arg2) — какой контент уроков нужен странице ДО отрисовки.
 * Список получен замером (tests/content_access.py): остальные страницы контент уроков не читают.
 *  • урок — сам урок и следующий (плеер показывает анонс следующего урока);
 *  • вкладка «Программа» курса — все pro-уроки курса (типы и этапы уроков);
 *  • экзамен модуля — уроки модуля, итоговый — все; студия видеоуроков — все.
 * Возвращает массив названий (ключей PRO) или null, если ничего не нужно.
 */
function contentNeeds(page,arg,arg2){
  const titles=ls=>ls.filter(l=>l&&isPro(l)).map(l=>l.title);
  /* для обычных уроков — сценарий видеоурока (он же теория), если он есть */
  const en=l=>lessonLang(l)==='en';
  const IX=n=>({SCRIPT_FILES:typeof SCRIPT_FILES!=='undefined'?SCRIPT_FILES:{}, EXT_FILES:typeof EXT_FILES!=='undefined'?EXT_FILES:{},
    SCRIPT_EN_FILES:typeof SCRIPT_EN_FILES!=='undefined'?SCRIPT_EN_FILES:{}, EXT_EN_FILES:typeof EXT_EN_FILES!=='undefined'?EXT_EN_FILES:{}})[n];
  const scripts=ls=>ls.filter(l=>l&&!isPro(l)).flatMap(l=>{ const r=[]; if(IX('SCRIPT_FILES')[l.id]) r.push('script:'+l.id); if(en(l)&&IX('SCRIPT_EN_FILES')[l.id]) r.push('script-en:'+l.id); return r });
  const exts=ls=>ls.filter(Boolean).flatMap(l=>{ const r=[]; if(IX('EXT_FILES')[l.id]) r.push('ext:'+l.id); if(en(l)&&IX('EXT_EN_FILES')[l.id]) r.push('ext-en:'+l.id); return r });
  if(page==='lesson'){ const L=LESSONS[arg]; if(!L) return null; const n=[...titles([L,nextLessonOf(L)]),...scripts([L,nextLessonOf(L)]),...exts([L,nextLessonOf(L)])]; return n.length?n:null }
  /* повторение — уроки вопросов, которые сегодня в колоде (номер блока вопроса считается по контенту урока) */
  if(page==='review'&&typeof reviewDue==='function'){ const ls=[...new Set(reviewDue().map(k=>k.split(':')[0]))].map(id=>LESSONS[id]).filter(Boolean); const n=[...titles(ls),...scripts(ls),...exts(ls)]; return n.length?n:null }
  if(page==='course'&&arg2==='program'){ const c=courseBy(arg); return c?titles(allLessons(c)):null }
  if(page==='exam'){ const c=courseBy('ai-foundations'); if(!c) return null; if(arg==='final') return titles(allLessons(c)); const m=c.modules[(+arg)-1]; return m?titles(m.lessons):null }
  if(page==='studio') return [...Object.keys(LESSON_FILES),...Object.keys(IX('SCRIPT_FILES')).map(id=>'script:'+id),...Object.keys(IX('EXT_FILES')).map(id=>'ext:'+id),...Object.keys(IX('SCRIPT_EN_FILES')).map(id=>'script-en:'+id),...Object.keys(IX('EXT_EN_FILES')).map(id=>'ext-en:'+id)];
  return null;
}
/* ==== core/util.js ==== */
/* =========================================================
   CORE: utils · store · AI provider layer · router
   ========================================================= */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* версия для телефона (m.html или автоопределение в однофайловой версии): без тяжёлых эффектов — WebGL, размытия, покадровой физики */
const IS_M=document.documentElement.dataset.dev==='m';
const today=()=>new Date().toISOString().slice(0,10);
/* ==== core/store.js ==== */
/* ---------- Store: состояние приложения ----------
   Одно состояние в памяти (Store.get / Store.set / Store.sub), а в localStorage оно лежит по частям — «слайсами»:
     aia:state:<uid>:user      имя, тема, язык, размер текста, звук и анимация
     aia:state:<uid>:progress  уроки, тесты, опыт, практика, лабораторные, экзамены, повторение, портфолио
     aia:state:<uid>:plan      план, программа, память методолога, курсы, сигналы обучения
     aia:state:<uid>:content   заметки, закладки, промпты, свои курсы, посты, библиотека, корзина
     aia:state:<uid>:ui        туры, режим урока, уведомления, черновики, отложенные вопросы
     aia:state:<uid>:misc      всё, что не попало в схему (новые поля) · :meta — время изменения (_ts)
   Store.set помечает только затронутые слайсы; запись — через 120 мс (несколько изменений подряд = одна запись)
   и сразу при уходе со страницы. Старый формат (один ключ aia:state:<uid>) переносится автоматически.
   В облако (Vault → документ state) уходит всё состояние, как раньше: Vault сам копит изменения и шлёт пачкой,
   формат облака не меняется. Правило источников данных — в шапке core/vault.js. */
const Store=(()=>{
  const P='aia:state:'; let uid=null; try{ uid=localStorage.getItem('aia:session') }catch(e){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ }
const initial=()=>({name:'',xp:0,done:{},quiz:{},notes:{},bookmarks:[],savedPrompts:[],portfolio:[],practice:{},activity:{},projectsProgress:{},
    customCourses:[],customLessons:{},posts:[],lastLesson:null,curV:2,theme:'dark',notifsRead:false,achievements:[],plan:null,tasks:{},textSize:1,labs:{},exams:{},review:{},enrolled:{},phases:{},qAns:{},setup:0,lastPhase:{}});
  const SLICES={
    user:['name','avatar','theme','textSize','lang','noPhysics','sound','vOn','vVoice','registered','createdAt'],
    progress:['xp','done','quiz','qAns','activity','achievements','practice','labs','exams','review','projectsProgress','portfolio','phases','lastPhase','lastLesson','bestPrompt','tasks'],
    plan:['plan','program','memory','setup','enrolled','courseLang','adapt','sig','moods'],
    content:['notes','bookmarks','savedPrompts','customCourses','customLessons','posts','library','trash','liked'],
    ui:['tours','tourDone','notifsRead','lessonMode','fuSnooze','fuSkip','onbDraft','nudgeAt','nudgeSeen','recoveryPending','storageWarn','secNotices']};
  const sliceOf={}; Object.entries(SLICES).forEach(([sl,ks])=>ks.forEach(k=>sliceOf[k]=sl));
  const slice=k=>k==='_ts'?'meta':(sliceOf[k]||'misc'); const NAMES=[...Object.keys(SLICES),'misc','meta'];
  const mem={}; let s; const base=id=>P+(id||'guest');
  const rd=k=>{ let v=mem[k]; try{ const x=localStorage.getItem(k); if(x!=null) v=x }catch(e){ /* хранилище браузера недоступно — читаем из памяти */ } return v };
  const wr=(k,v)=>{ mem[k]=v; try{ v==null?localStorage.removeItem(k):localStorage.setItem(k,v) }catch(e){ /* хранилище браузера недоступно (приватный режим или нет места) — данные остаются в памяти */ } };
  /** peek(id) — сохранённое состояние пользователя без загрузки (слайсы или старый формат); null, если ничего нет */
  function peek(id){ const b=base(id); let found=false, out={};
    for(const n of NAMES){ const v=rd(b+':'+n); if(v!=null){ found=true; try{ Object.assign(out,JSON.parse(v)) }catch(e){ ErrorLog.add('store',e,{warn:true}) } } }
    if(found) return out; const old=rd(b); if(old!=null){ try{ return JSON.parse(old) }catch(e){ ErrorLog.add('store',e,{warn:true}) } } return null }
  function writeSlices(id,state,names){ const b=base(id); const parts={}; names.forEach(n=>parts[n]={});
    for(const [k,v] of Object.entries(state)){ const n=slice(k); if(parts[n]) parts[n][k]=v }
    names.forEach(n=>wr(b+':'+n,JSON.stringify(parts[n]))) }
  let dirty=new Set(), timer=0, dirtyUid=null;
  const flush=()=>{ clearTimeout(timer); timer=0; if(!dirty.size) return; const names=[...dirty]; dirty=new Set(); writeSlices(dirtyUid,s,names) };
  /* программа v2 (ноябрь 2026): уроки переставлены и объединены — прогресс по старым id переносится на новые (CURRICULUM_MOVES в courses.js).
     Ключи вида «<id урока>…» в карточках прогресса и заметках переименовываются разом (не по цепочке), уроки, которых больше нет, убираются. */
  const migrate=st=>{ if(!st||st.curV>=2||typeof CURRICULUM_MOVES==='undefined') return st; const MV=CURRICULUM_MOVES;
    const nid=k=>{ const m=/^([a-z-]+-\d+-\d+)(.*)$/.exec(k); if(!m||!(m[1] in MV)) return k; return MV[m[1]]===null?null:MV[m[1]]+m[2] };
    const out={...st,curV:2};
    ['done','quiz','qAns','phases','lastPhase','notes','labs','review'].forEach(f=>{ const o=st[f]; if(!o||typeof o!=='object'||Array.isArray(o)) return; const n={};
      Object.keys(o).forEach(k=>{ const k2=nid(k); if(k2!==null&&!(k2 in n&&k2===k)) n[k2]=o[k] }); out[f]=n });
    if(Array.isArray(st.bookmarks)) out.bookmarks=st.bookmarks.map(b=>typeof b==='string'?nid(b):b).filter(b=>b!==null);
    if(typeof st.lastLesson==='string'){ const l=nid(st.lastLesson); out.lastLesson=l }
    return out };
  const load=()=>{ const raw=peek(uid), st=migrate(raw); s={...initial(),...(st||{})};
    /* перенос старого формата: один большой ключ → слайсы */
    const b=base(uid); if(st&&rd(b+':meta')==null&&rd(b)!=null){ writeSlices(uid,s,NAMES); wr(b,null) }
    else if(raw&&st!==raw) writeSlices(uid,s,NAMES) };   /* перенос на программу v2 сохраняется сразу */
  const save=(keys)=>{ if(dirtyUid!==uid){ flush(); dirtyUid=uid } (keys||NAMES).forEach(k=>dirty.add(NAMES.includes(k)&&!keys?k:slice(k))); dirty.add('meta');
    if(!keys){ flush(); } else if(!timer) timer=setTimeout(flush,120); if(api.remote) api.remote(s) };
  addEventListener('pagehide',flush); document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='hidden') flush() }); addEventListener('beforeunload',flush);
  load(); const subs=new Set();
  const api={remote:null,get:()=>s,peek,flush,
    set(patch){ const p=typeof patch==='function'?patch(s):patch; s={...s,...p,_ts:Date.now()}; save(Object.keys(p||{})); subs.forEach(f=>f(s)) },
    sub(f){subs.add(f);return()=>subs.delete(f)}, switchUser(id,preload){ flush(); uid=id; load(); if(preload) s={...initial(),...migrate(preload)}; save() },
    reset(){ const keep={name:s.name,registered:s.registered,createdAt:s.createdAt,theme:s.theme}; s={...initial(),...keep}; save(); location.hash='#/dashboard'; (api.remote&&typeof Vault!=='undefined'?Vault.flushNow().catch(()=>{}):Promise.resolve()).then(()=>location.reload()) }};
  return api;
})();

const XP_RULES={lesson:20,quiz:10,practice:0,project:300,prompt:5};
function addXP(n,reason){ const s=Store.get(); const lv0=levelOf(s.xp).i; setTimeout(()=>{ if(levelOf(Store.get().xp).i>lv0){ Effects.play('levelup'); toast($t('store.novyy_uroven')+levelOf(Store.get().xp).name) } },50); const a={...s.activity}; a[today()]=(a[today()]||0)+1; Store.set({xp:s.xp+n,activity:a}); toast(`+${n} XP · ${reason}`); checkAchievements(); }
function streak(){ const a=Store.get().activity; let n=0; for(let i=0;i<400;i++){ const d=new Date(Date.now()-i*864e5).toISOString().slice(0,10); if(a[d]) n++; else if(i>0) break; } return n }
function courseProgress(c){ const ls=allLessons(c); const d=Store.get().done; return ls.length?Math.round(ls.filter(l=>d[l.id]).length/ls.length*100):0 }
function levelOf(xp){ const t=[0,500,1500,3500,7000]; let i=0; while(i<t.length-1&&xp>=t[i+1]) i++; return {i,name:['Explorer','Practitioner','Builder','Architect','Master'][i],next:t[i+1]||t[i],prev:t[i]} }
function skillLevels(){
  const s=Store.get(); const out={};
  SKILLS.forEach(k=>{ let pts=0;
    COURSES.forEach(c=>{ if(c.skills.includes(k)) pts+=courseProgress(c) });
    Object.keys(s.practice).forEach(pid=>{ const p=PRACTICE.find(x=>x.id===pid); if(p&&courseBy(p.course).skills.includes(k)) pts+=40 });
    s.portfolio.forEach(p=>{ const pr=PROJECTS.find(x=>x.id===p.id); if(pr&&courseBy(pr.course).skills.includes(k)) pts+=80 });
    out[k]=Math.min(4,Math.floor(pts/45)); });
  return out;
}
const ACHIEVEMENTS=[
 {id:'first',ico:'◇',name:$t('store.pervyy_shag'),desc:$t('store.zavershite_pervyy_urok'),test:s=>Object.keys(s.done).length>=1},
 {id:'ten',ico:'◈',name:$t('store.desyatka'),desc:$t('store.10_urokov'),test:s=>Object.keys(s.done).length>=10},
 {id:'prompt90',ico:'✦',name:$t('store.tochnyy_prompt'),desc:'Prompt Score 90+',test:s=>Object.values(s.practice).some(p=>p.score>=90)||s.bestPrompt>=90},
 {id:'streak7',ico:'◉',name:$t('store.nedelya_podryad'),desc:$t('store.seriya_7_dney'),test:()=>streak()>=7},
 {id:'builder',ico:'△',name:$t('store.stroitel'),desc:$t('store.pervyy_proekt_v'),test:s=>s.portfolio.length>=1},
 {id:'library',ico:'▦',name:$t('store.kollekcioner'),desc:$t('store.sohranite_5_promptov'),test:s=>s.savedPrompts.length>=5}
];
function checkAchievements(){ const s=Store.get(); const got=ACHIEVEMENTS.filter(a=>a.test(s)).map(a=>a.id); const fresh=got.filter(x=>!s.achievements.includes(x)); if(fresh.length){ Store.set({achievements:[...s.achievements,...fresh]}); setTimeout(()=>toast(`${$t('store.dostizhenie')} ${ACHIEVEMENTS.find(a=>a.id===fresh[0]).name}`),900) } }
/* ==== core/ai.js ==== */
/* ---------- AI provider abstraction ----------
   interface AIProvider { id; label; complete({system, messages, onText, signal}) : Promise<string> }
   Подключение OpenAI / Anthropic API / Google / xAI / Mistral / Qwen = новый объект с тем же контрактом,
   зарегистрированный через AI.register(). На сервере провайдер вызывается из /api/ai (ключи не попадают в клиент). */
const AI=(()=>{
  const providers={}; let active='mock'; const listeners=new Set();
  const api={register(p){providers[p.id]=p}, use(id){active=id; listeners.forEach(f=>f())}, get current(){return providers[active]}, onChange(f){listeners.add(f)},
    async complete(opts){ try{ return await providers[active].complete(opts) }catch(e){ if(e&&e.code==='cancelled') throw e; if(active!=='mock'){ if(e&&e.code==='not_granted'){ api.denied=true; api.use('mock'); toast($t('ai.dostup_k_modeli')) } else if(e&&e.code==='rate_limited'){ toast($t('ai.slishkom_mnogo_zaproso')) }
      /* свой хостинг: сервер объясняет, почему ответа нет (нет ключа, исчерпан лимит, нет связи) — говорим честно и отвечаем по материалам */
      else if(e&&e.msg){ if(e.code==='not_configured'){ api.denied=true; api.use('mock') } toast(e.msg) } return providers.mock.complete(opts) } throw e } }};
  return api;
})();
/* Mock: детерминированные учебные ответы — платформа работает без внешних ключей */
AI.register({id:'mock',label:$t('ai.demo_rezhim'),async complete({system='',messages,onText}){
  const q=(messages[messages.length-1].content||'').toLowerCase();
  let out;
  if(system.includes('TUTOR')){
    const s=Store.get(); const lv=skillLevels(); const top=SKILLS.find(k=>lv[k]<2)||'AI Agents';
    out=q.includes($t('ai.sleduyusch'))||q.includes($t('ai.chto_dalshe'))?`${$t('ai.ty_uverenno_prohodish')} ${top}${$t('ai.nachni_s_praktiki')}${PRACTICE[16].title}${$t('ai.ona_zakrepit_bazu')}`
      :q.includes($t('ai.token'))?$t('ai.token_kusok_teksta')
      :q.includes($t('ai.kontekst'))?$t('ai.kontekstnoe_okno_skolk')
      :`${$t('ai.korotko_po_teme')}${q.includes($t('ai.zadan'))?$t('ai.zadanie_perepishi_prom'):''}`;
  } else if(system.includes('EVALUATE')){
    out=JSON.stringify({summary:$t('ai.rezultat_rabochiy_est'),strengths:[$t('ai.chetkaya_struktura'),$t('ai.uchtena_auditoriya')],improvements:[$t('ai.dobavte_metriki_uspeha'),$t('ai.ukazhite_byudzhet_i'),$t('ai.poprosite_model_perech')]});
  } else if(system.includes('REVIEW')){
    const len=q.length; out=len<120?$t('ai.otvet_slishkom_korotki'):$t('ai.horoshaya_osnova_vidno');
  } else if(system.includes('IMAGE')){
    out=$t('ai.sgenerirovano_4_varian');
  } else {
    const hasFormat=/формат|таблиц|списк|json/.test(q), hasCtx=q.length>120;
    out=`${hasCtx?$t('ai.ponyal_zadachu_i'):$t('ai.zadacha_ponyatna_no')}${$t('ai.1_klyuchevoy_vyvod')}${hasFormat?$t('ai.format_soblyuden'):$t('ai.podskazka_ukazhite_for')}`;
  }
  let acc=''; const parts=out.split(/(\s+)/);
  for(const p of parts){ acc+=p; onText&&onText(acc); if(!REDUCED) await new Promise(r=>setTimeout(r,12)) }
  return out;
}});
/* Live: Claude через рантайм опубликованной страницы (capability "sample") */
(async()=>{ try{ if(!window.claude||!window.claude.use) return; const sample=await window.claude.use('sample'); if(!sample) return;
  AI.register({id:'claude',label:'Claude · live',async complete({system='',messages,onText,signal,tier}){
    const turns=messages.map((m,i)=>({role:m.role,content:i===0&&system?`${system}\n\n${m.content}`:m.content}));
    const r=await sample(turns,{onText:onText?({text})=>onText(text):undefined,signal,cache:false,modelTier:tier||'default'}); return r.text }});
  AI.use('claude'); } catch(e){ ErrorLog.add('ai',e,{warn:true}) } })();
/* ==== core/prompt-score.js ==== */
/* ---------- Prompt scoring engine (эвристики, мгновенно, офлайн) ---------- */
function scorePrompt(p){
  const t=p.trim(), low=t.toLowerCase(), words=t.split(/\s+/).filter(Boolean).length;
  const has=(re)=>re.test(low);
  const c={
    structure: Math.min(100,(t.split('\n').filter(x=>x.trim()).length>=3?55:20)+(has(/(^|\n)\s*(\d+[.)]|-|•)/)?30:0)+(has(/:\s/)?15:0)),
    clarity: Math.min(100,(has(/(задача|сделай|создай|проанализируй|напиши|составь|оцени|сравни)/)?55:20)+(words>12?25:0)+(words<400?20:0)),
    context: Math.min(100,(has(/(контекст|продукт|компания|аудитори|клиент|рынок|мы |наш)/)?50:10)+(words>40?30:words>20?15:0)+(has(/\d/)?20:0)),
    constraints: Math.min(100,(has(/(не более|до \d|максимум|минимум|не использ|избегай|огранич|бюджет|срок)/)?70:10)+(has(/(тон|стиль)/)?30:0)),
    format: Math.min(100,(has(/(формат|таблиц|список|json|пункт|структур|markdown|заголов)/)?75:10)+(has(/(раздел|колонк|пример)/)?25:0)),
    specificity: Math.min(100,(has(/\d/)?35:0)+(has(/(ты —|ты -|выступи|роль|как эксперт|как опытн)/)?35:0)+(has(/(kpi|метрик|конверси|roi|ctr|цел)/)?30:10))
  };
  const w={structure:.15,clarity:.15,context:.2,constraints:.15,format:.2,specificity:.15};
  const total=t?Math.round(Object.keys(c).reduce((a,k)=>a+c[k]*w[k],0)):0;
  const tips=[];
  if(c.context<60) tips.push([$t('prompscore.kontekst'),$t('prompscore.opishite_produkt_audit')]);
  if(c.format<60) tips.push([$t('prompscore.format_vyvoda'),$t('prompscore.ukazhite_v_kakom')]);
  if(c.constraints<60) tips.push([$t('prompscore.ogranicheniya'),$t('prompscore.dobavte_ramki_obem')]);
  if(c.specificity<60) tips.push([$t('prompscore.konkretika'),$t('prompscore.zadayte_rol_i')]);
  if(c.structure<60) tips.push([$t('prompscore.struktura'),$t('prompscore.razbeyte_prompt_na')]);
  if(c.clarity<60) tips.push([$t('prompscore.yasnost'),$t('prompscore.nachnite_s_glagola')]);
  return {total,c,tips};
}
const CRIT_RU={structure:'Structure',clarity:'Clarity',context:'Context',constraints:'Constraints',format:'Output format',specificity:'Specificity'};
/* ==== core/lesson-blocks.js ==== */
/* ---------- Lesson content (LessonBlock[]) ---------- */
function lessonBlocks(L){
  const custom=Store.get().customLessons[L.id]; if(custom) return custom;
  if(isPro(L)) return proBlocks(L);
  if(lessonLang(L)==='en'){ const B=genericBlocksEn(L), SE=SCRIPTS_EN[L.id]; if(!SE) return B;
    /* английский сценарий есть — теория и вопросы из него вместо шаблона */
    const ti=B.findIndex(b=>b.type==='text'); if(ti>=0) B.splice(ti,1,...scriptBlocks(SE,EXTS_EN[L.id]));
    const qi=B.findIndex(b=>b.type==='quiz'); if(qi>=0&&SE.q&&SE.q.length) B.splice(qi,1,...quizBlocks(SE.q)); return B }
  const c=courseBy(L.course)||{models:['Claude'],title:''};
  const B=[];
  B.push({type:'videos',list:[],q:L.title+$t('lessoblock.neyroset')+(c.models[0]||'')});
  const special={
    'Что такое AI':[$t('lessoblock.iskusstvennyy_intellek'),$t('lessoblock.model_ne_znaet')],
    'Как работают LLM':[$t('lessoblock.bolshaya_yazykovaya_mo'),$t('lessoblock.prakticheskiy_vyvod_mo')],
    'Context Window':[$t('lessoblock.kontekstnoe_okno_obem'),$t('lessoblock.kogda_kontekst_perepol')],
    'Tokens':[$t('lessoblock.model_schitaet_ne'),$t('lessoblock.tokeny_opredelyayut_st')],
    'Limitations':[$t('lessoblock.glavnye_ogranicheniya_'),$t('lessoblock.pravilo_chem_vyshe')],
    'Prompt Engineering':[$t('lessoblock.horoshiy_prompt_otvech'),$t('lessoblock.nizhe_shablon_skopiruy')]
  };
  const paras=special[L.title]||[`${$t('lessoblock.v_etom_uroke')}${L.title}${$t('lessoblock.na_realnoy_rabochey')} ${c.models[0]}${$t('lessoblock.i_v_konce')}`,
    `${$t('lessoblock.klyuchevaya_ideya_rezu')}`];
  /* есть сценарий урока (SCRIPTS) — теория из него: вступление, разделы, пример, ошибки; иначе — короткий шаблон */
  const SC=SCRIPTS[L.id];
  if(SC) scriptBlocks(SC,EXTS[L.id]).forEach(b=>B.push(b));
  else B.push({type:'text',heading:L.title,paras});
  if(L.title==='Tokens') B.push({type:'interactive',widget:'tokens'});
  if(L.title==='Context Window') B.push({type:'interactive',widget:'context'});
  if(L.kind==='interactive'&&!special[L.title]) B.push({type:'interactive',widget:'compare'});
  B.push({type:'prompt',title:$t('lessoblock.shablon_dlya_etogo'),text:`${$t('lessoblock.ty')} {{${$t('lessoblock.rol')}}}${$t('lessoblock.zadacha')} ${L.title.toLowerCase()} ${$t('lessoblock.dlya')} {{${$t('lessoblock.situaciya')}}}${$t('lessoblock.kontekst')} {{${$t('ai.kontekst')}}}${$t('lessoblock.format_spisok_iz')}`});
  if(c.cat==='dev'||c.cat==='analytics') B.push({type:'code',lang:c.cat==='dev'?'typescript':'sql',code:c.cat==='dev'?`${$t('lessoblock.zapros_k_ai')} = await ai.complete({\n  system: "${$t('lessoblock.ty_senior_razrabotchik')}",\n  messages: [{ role: "user", content: task }],\n});`:`${$t('lessoblock.vyruchka_po_kogortam')}'month', first_order) AS cohort,\n       COUNT(DISTINCT user_id) AS users,\n       SUM(revenue) AS revenue\nFROM orders_by_user\nGROUP BY 1\nORDER BY 1;`});
  if(SC&&SC.q&&SC.q.length) quizBlocks(SC.q).forEach(b=>B.push(b));
  else B.push({type:'quiz',q:`${$t('lessoblock.chto_silnee_vsego')}${L.title}»?`,opts:[$t('lessoblock.dlinnyy_prompt'),$t('lessoblock.chetkaya_zadacha_konte'),$t('lessoblock.vezhlivye_formulirovki'),$t('lessoblock.povtorit_zapros_neskol')],a:1});
  B.push({type:'checklist',title:$t('lessoblock.pered_sleduyuschim_uro'),items:[$t('lessoblock.posmotrel_primer_i'),$t('lessoblock.sohranil_shablon_promp'),$t('lessoblock.vypolnil_mini_zadanie')]});
  B.push(genericLab(L));
  if(L.idx===0) B.push({type:'download',files:[[$t('lessoblock.konspekt_uroka_pdf'),$t('lessoblock.240_kb')],[$t('lessoblock.shablony_promptov_md'),$t('lessoblock.12_kb')]]});
  return B;
}
/* теория из сценария урока: вступление, разделы, продолжение (+5 минут), пример, ошибки */
function scriptBlocks(SC,EX){ const B=[{type:'lead',text:SC.lead}]; [...SC.s,...(SC.sx||[])].forEach(([h,p])=>B.push({type:'section',h,p}));
  if(EX) extBlocks(EX).forEach(b=>B.push(b)); if(SC.cs) B.push({type:'case',...SC.cs}); if(SC.err&&SC.err.length) B.push({type:'mistakes',items:SC.err}); return B }
/* вопросы проверки урока: [[вопрос, [варианты], номер верного, пояснение], …] → блоки quiz */
const quizBlocks=Q=>Q.map(([q,opts,a,ex])=>({type:'quiz',q,opts,a,ex}));
const BLOCK_TYPES=['text','video','image','interactive','quiz','code','prompt','simulator','ai-task','assignment','download','checklist'];
/* продолжение урока (EXTS) в теории: разделы углубления, пошаговый разбор, вопросы и ответы — обычными разделами */
function extBlocks(E){ const B=[]; (E.s||[]).forEach(([h,p])=>B.push({type:'section',h,p}));
  if(E.walk){ B.push({type:'section',h:E.walk.title,p:E.walk.task}); E.walk.steps.forEach(([h,p],k)=>B.push({type:'section',h:`${k+1}. ${h}`,p})) }
  (E.faq||[]).forEach(([q,a])=>B.push({type:'section',h:q,p:a})); return B }
/* ==== core/search.js ==== */
/* ---------- Search (глобальный, по всем сущностям) ---------- */
function stem(w){ return w.toLowerCase().replace(/[^a-zа-яё0-9]/gi,'').slice(0,5) }
const SEARCH_STOP=new Set([$t('searc.kak'),$t('searc.chto'),$t('lessoblock.dlya'),$t('searc.sdelat'),$t('searc.s'),$t('searc.i'),$t('searc.v'),$t('searc.na'),$t('searc.mne'),$t('searc.eto'),'ai',$t('searc.ii')]);
function searchAll(q){
  const terms=q.split(/\s+/).filter(w=>!SEARCH_STOP.has(w.toLowerCase().replace(/[^a-zа-яё0-9]/gi,''))).map(stem).filter(t=>t.length>=2);
  if(!terms.length) return null;
  const score=txt=>{ const s=txt.toLowerCase(); return terms.reduce((a,t)=>a+(s.includes(t)?1:0),0) };
  const syn={'презе':$t('searc.prezentac_gamma_slides'),'табли':$t('searc.excel_sheets_tabl'),'код':'coding cursor vibe'}; // простые синонимы
  terms.forEach(t=>{ if(syn[t]) syn[t].split(' ').forEach(x=>terms.push(stem(x))) });
  const pick=(arr,fn,n=4)=>arr.map(x=>[x,score(fn(x))]).filter(([,s])=>s>0).sort((a,b)=>b[1]-a[1]).slice(0,n).map(([x])=>x);
  return {
    Courses:pick(COURSES,c=>c.title+' '+c.desc+' '+c.models.join(' ')).map(c=>({ico:'◧',t:c.title,s:`${LEVEL_RU[c.level]} · ${c.lessonCount} ${$t('searc.urokov')}`,go:`#/course/${c.slug}`})),
    Lessons:pick(Object.values(LESSONS),l=>l.title+' '+courseBy(l.course).title).map(l=>({ico:'▸',t:l.title,s:courseBy(l.course).title,go:`#/lesson/${l.id}`})),
    Prompts:pick(PROMPTS,p=>p.title+' '+p.cat).map(p=>({ico:'✦',t:p.title,s:`Prompt · ${p.cat}`,go:`#/prompts?q=${encodeURIComponent(p.title)}`})),
    Tools:pick(TOOLS,t=>t.name+' '+t.cat+' '+t.desc+' '+t.uses.join(' ')).map(t=>({ico:'◉',t:t.name,s:t.desc,go:`#/tools?t=${t.slug}`})),
    Projects:pick(PROJECTS,p=>p.title+' '+p.desc).map(p=>({ico:'△',t:p.title,s:p.desc,go:`#/projects`})),
    Models:pick(MODELS,m=>m.name+' '+m.desc+' '+m.type).map(m=>({ico:'◈',t:m.name,s:m.type,go:`#/model/${m.slug}`}))
  };
}
/* ==== ui/components.js ==== */
/* =========================================================
   COMPONENTS (reusable, pure string renderers)
   ========================================================= */
const UI={
  badgeLevel:l=>`<span class="badge ${l==='Beginner'?'ok':l==='Intermediate'?'ice':'iris'}"><span class="dot"></span>${LEVEL_RU[l]||l}</span>`,
  bar:p=>`<div class="bar" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div>`,
  logo:(name,lg)=>{const [a,b]=pal(name);return `<span class="logo ${lg?'lg':''}" style="background:linear-gradient(135deg,${a},${b})" aria-hidden="true">${esc(name.replace(/[^A-Za-zА-Яа-я0-9]/g,'').slice(0,2))}</span>`},
  stars:r=>`<span class="stars" aria-label="${$t('compo.reyting')} ${r}">${'★'.repeat(Math.round(r))}${'☆'.repeat(5-Math.round(r))}</span> <span class="xs muted">${r}</span>`,
  lvlDots:n=>`<div class="lvl" aria-label="${$t('compo.uroven')} ${n} ${$t('compo.iz_4')}">${[0,1,2,3,4].map(i=>`<i class="${i<=n&&n>0||i===0?'on':''}"></i>`).join('')}</div>`,
  courseCard(c){
    const [a,b]=pal(c.slug); const p=courseProgress(c); const firstL=allLessons(c)[0];
    return `<article class="ccard" data-tilt>
      <a href="#/course/${c.slug}" class="visual" aria-label="${esc(c.title)}" style="display:block">
        <div class="orb" data-layer="1.4" style="background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.85),${a} 30%,${b} 62%,transparent 72%)"></div>
        <div class="orb2" data-layer="-.8" style="background:${b}"></div>
        <div class="glass-slab" data-layer="2.2"><div style="opacity:.7">${esc(CATEGORIES.find(x=>x.id===c.cat).name)}</div><div style="font-size:18px;font-family:var(--f-display);margin-top:6px">${c.lessonCount}<span style="font-size:11px;opacity:.7"> ${$t('searc.urokov')}</span></div></div>
      </a>
      <div class="body">
        <div class="row" style="gap:6px">${UI.badgeLevel(c.level)}<span class="badge">${c.hours} ${$t('compo.ch')}</span>${Auth.user&&isEnrolled(c.slug)?$t('compo.span_class_badge'):''}</div>
        <h3><a href="#/course/${c.slug}">${esc(cTitle(c,Auth.user&&isEnrolled(c.slug)?courseLang(c.slug):prefLang()))}</a></h3>
        <div class="meta"><span>${c.modules.length} ${$t('compo.moduley')}</span><span>${c.practices} ${$t('compo.praktik')}</span><span>${c.projects} ${$t('compo.proekt')}</span></div>
        <div class="models"><span class="mini-model lang-tag">RU${COURSE_EN[c.slug]?' · EN':''}</span>${c.models.map(m=>`<span class="mini-model">${esc(m)}</span>`).join('')}</div>
        <div style="margin-top:auto;padding-top:6px">${p?`<div class="row between xs muted" style="margin-bottom:6px"><span>${$t('compo.progress')}</span><span>${p}%</span></div>${UI.bar(p)}`:`<span class="xs muted">★ ${c.rating} ${$t('compo.obnovlen')} ${c.updated.toLowerCase()}</span>`}</div>
      </div></article>`;
  },
  sectionHead:(t,sub,action)=>`<div class="row between" style="margin-bottom:var(--s5);align-items:flex-end"><div><h2 class="h2">${t}</h2>${sub?`<p class="muted" style="margin-top:8px;max-width:60ch">${sub}</p>`:''}</div>${action||''}</div>`
};

/* toast(msg) — короткое уведомление. Одинаковые сообщения не дублируются (обновляется таймер), одновременно — не больше трёх,
   у каждого есть «✕». Время показа зависит от длины текста (2,6–7 с). */
function toast(msg){ const box=$('#toast'); if(!box) return; msg=String(msg); const ms=Math.max(2600,Math.min(7000,msg.length*60));
  let it=[...box.children].find(x=>x.dataset.msg===msg);
  if(!it){ it=document.createElement('div'); it.className='toast-item glass'; it.dataset.msg=msg; it.innerHTML=`<span class="dot" style="color:var(--iris)" aria-hidden="true"></span><span class="toast-msg">${esc(msg)}</span><button type="button" class="toast-x" aria-label="${typeof tx==='function'?$t('compo.dismiss'):$t('compo.zakryt_uvedomlenie')}">✕</button>`;
    const close=()=>{ clearTimeout(it._h); it.classList.remove('show'); setTimeout(()=>it.remove(),REDUCED?0:240) }; it._close=close; it.querySelector('.toast-x').onclick=close;
    box.appendChild(it); while(box.children.length>3) box.firstElementChild.remove(); requestAnimationFrame(()=>it.classList.add('show')) }
  clearTimeout(it._h); it._h=setTimeout(it._close,ms) }
/* Модальные окна: фокус уходит внутрь, Tab не выходит за пределы окна (focus trap),
   после закрытия фокус возвращается на кнопку, которая открыла окно. */
let modalReturn=null;
function openModal(html,label){ const ae=document.activeElement; if(ae&&ae!==document.body&&!ae.closest('#modal')) modalReturn=ae;
  $('#modalBody').innerHTML=html; $('#modal').setAttribute('aria-label',label||$t('compo.dialog')); $('#modal').classList.add('open'); $('#scrim').classList.add('open'); setTimeout(()=>{const f=$('#modalBody [autofocus]')||$('#modalBody input,#modalBody textarea,#modalBody select,#modalBody button,#modalBody a[href]');f&&f.focus()},60) }
function closeAll(){ const wasOpen=['#modal','#searchModal','#drawer'].some(s=>$(s).classList.contains('open'))||!!document.querySelector('.sheet-open');
  $('#userMenu')&&($('#userMenu').hidden=true); ['#modal','#searchModal','#drawer'].forEach(s=>$(s).classList.remove('open')); $('#scrim').classList.remove('open'); $$('.sheet-open').forEach(e=>e.classList.remove('sheet-open'));
  if(wasOpen&&modalReturn&&modalReturn.isConnected){ try{ modalReturn.focus({preventScroll:true}) }catch(e){ /* необязательная возможность браузера — без неё всё работает */ } } if(wasOpen) modalReturn=null }
const FOCUSABLE='a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
document.addEventListener('keydown',e=>{ if(e.key!=='Tab') return; const box=['#modal','#searchModal','#drawer'].map(s=>$(s)).find(x=>x&&x.classList.contains('open'))||document.querySelector('.sheet-open'); if(!box) return;
  const f=[...box.querySelectorAll(FOCUSABLE)].filter(x=>x.offsetParent!==null||x===document.activeElement); if(!f.length){ e.preventDefault(); return }
  const first=f[0], last=f[f.length-1]; if(!box.contains(document.activeElement)){ e.preventDefault(); first.focus(); return }
  if(e.shiftKey&&document.activeElement===first){ e.preventDefault(); last.focus() } else if(!e.shiftKey&&document.activeElement===last){ e.preventDefault(); first.focus() } },true);
async function copyText(t){ try{ await navigator.clipboard.writeText(t); toast($t('compo.skopirovano')) }catch(e){ const ta=document.createElement('textarea'); ta.value=t; document.body.appendChild(ta); ta.select(); try{document.execCommand('copy');toast($t('compo.skopirovano'))}catch(_){toast($t('compo.vydelite_tekst_i'))} ta.remove() } }


/* chat helper — used by AI Tutor and Simulator */
async function runChat({log,input,system,history,btn,onDone}){
  const text=input.value.trim(); if(!text) return;
  input.value=''; input.style.height='';
  history.push({role:'user',content:text});
  log.insertAdjacentHTML('beforeend',`<div class="msg user">${esc(text)}</div>`);
  const el=document.createElement('div'); el.className='msg ai typing'; el.textContent=''; log.appendChild(el); log.scrollTop=log.scrollHeight;
  btn&&(btn.disabled=true);
  try{ const out=await AI.complete({system,messages:history,onText:t=>{el.textContent=t;log.scrollTop=log.scrollHeight}}); el.textContent=out; history.push({role:'assistant',content:out}); onDone&&onDone(out) }
  catch(e){ el.textContent=$t('compo.otvet_ne_poluchen')+(e.message||e.code||$t('compo.oshibka_seti'))+$t('compo.otpravte_soobschenie_e') }
  el.classList.remove('typing'); btn&&(btn.disabled=false);
}
function autoGrow(t){ t.addEventListener('input',()=>{t.style.height='auto';t.style.height=Math.min(t.scrollHeight,160)+'px'}) }
function aiBadge(){ return `<span class="ai-src"><span class="dot" style="color:${AI.current.id==='mock'?'var(--warn)':'var(--ok)'}"></span>${esc(AI.current.label)}</span>` }
/* Кнопки-иконки (✕, ?, ↺, 🎙…) получают всплывающую подсказку из aria-label — чтобы было понятно, что они делают, и мышью */
const iconTitles=()=>{ document.querySelectorAll('button[aria-label]:not([title]),a[aria-label]:not([title])').forEach(b=>{ if(!/[a-zа-яё]{3}/i.test(b.textContent||'')) b.title=b.getAttribute('aria-label') }) };
let iconT=0; new MutationObserver(()=>{ if(iconT) return; iconT=requestAnimationFrame(()=>{ iconT=0; iconTitles() }) }).observe(document.documentElement,{childList:true,subtree:true});
/* ==== ui/dialog.js ==== */
/* =========================================================
   Dialog — подтверждения и ввод в стиле приложения вместо системных confirm()/prompt().
   Системные окна выбиваются из дизайна, плохо работают на телефоне, блокируют страницу
   и показывают пароль открытым текстом. Здесь — обычное модальное окно (openModal) с фокусом внутри.
   • await Dialog.confirm({title, text, ok, cancel, danger}) → true / false
   • await Dialog.prompt({title, text, label, value, placeholder, type, inputmode, autocomplete, ok, cancel}) → строка / null
   Закрытие крестиком, Esc или кликом мимо окна = «Отмена».
   ========================================================= */
const Dialog=(()=>{
  let pending=null;
  const finish=v=>{ const p=pending; pending=null; if(p) p(v) };
  /* окно закрыли не кнопкой (Esc, клик мимо, переход на другую страницу) — это «Отмена» */
  new MutationObserver(()=>{ if(pending&&!$('#modal').classList.contains('open')) finish(pending.cancelValue) }).observe($('#modal'),{attributes:true,attributeFilter:['class']});
  function open(html,label,cancelValue){ if(pending) finish(pending.cancelValue); return new Promise(res=>{ openModal(html,label); pending=v=>res(v); pending.cancelValue=cancelValue }) }
  const btns=(ok,cancel,danger)=>`<div class="row" style="justify-content:flex-end;gap:10px;margin-top:22px;flex-wrap:wrap"><button type="button" class="btn ghost" data-dlg="cancel">${esc(cancel)}</button><button type="${'submit'}" class="btn ${danger?'danger':'primary'}" data-dlg="ok">${esc(ok)}</button></div>`;
  function confirm({title,text='',ok=$t('dialo.confirm'),cancel=$t('dialo.cancel'),danger=false}){
    const p=open(`<form class="dlg" novalidate><h2 class="h3" id="dlgT">${esc(title)}</h2>${text?`<p class="t2" style="margin-top:10px">${esc(text)}</p>`:''}${btns(ok,cancel,danger)}</form>`,title,false);
    bind(()=>true); if(!danger) setTimeout(()=>$('#modalBody [data-dlg=ok]')?.focus(),70); return p }
  function prompt({title,text='',label='',value='',placeholder='',type='text',inputmode='',autocomplete='off',ok=$t('dialo.save'),cancel=$t('dialo.cancel')}){
    const p=open(`<form class="dlg" novalidate><h2 class="h3">${esc(title)}</h2>${text?`<p class="t2" style="margin-top:10px">${esc(text)}</p>`:''}<label class="label" for="dlgIn" style="margin-top:16px">${esc(label||title)}</label><input class="input" id="dlgIn" type="${type}" value="${esc(value)}" placeholder="${esc(placeholder)}" autocomplete="${autocomplete}" ${inputmode?`inputmode="${inputmode}"`:''} enterkeyhint="done" autofocus><p class="field-err" id="dlgErr" role="alert"></p>${btns(ok,cancel,false)}</form>`,title,null);
    bind(()=>{ const v=$('#dlgIn').value; if(!v.trim()){ $('#dlgErr').textContent=$t('dialo.please_fill_this'); $('#dlgIn').setAttribute('aria-invalid','true'); $('#dlgIn').focus(); return undefined } return v }); return p }
  function bind(getValue){ const f=$('#modalBody form.dlg'); if(!f) return;
    f.onsubmit=e=>{ e.preventDefault(); const v=getValue(); if(v===undefined) return; const p=pending; pending=null; closeAll(); p&&p(v) };
    $('[data-dlg=cancel]',f).onclick=()=>{ closeAll() } }
  return { confirm, prompt };
})();
/* ==== ui/sys-banner.js ==== */
/* =========================================================
   SysBanner — честно показываем, что недоступно, вместо «молча не работает».
   Локальный режим: страница открыта не внутри Claude (нет window.claude). Тогда:
     • нет облачной синхронизации — данные хранятся только в этом браузере;
     • наставник, тренажёр и симулятор отвечают в офлайн-режиме по материалам уроков, а не настоящей моделью;
     • видео и аудио уроков сохраняются только на этом устройстве.
   Баннер показывается вверху страниц (кроме урока), пока его не закроют; «Понятно» запоминается в этом браузере.
   ========================================================= */
const SysBanner={
  local:()=>!(window.claude&&window.claude.use),
  ok(){ try{ return localStorage.getItem('aia:localBannerOk')==='1' }catch(e){ return !!window.__localBannerOk } },
  /* свой хостинг с письмами: почта ещё не подтверждена — короткая плашка в кабинете (можно закрыть до следующего входа) */
  verify(page){ if(typeof Auth==='undefined'||!Auth.user||!Auth.hosted||!Auth.mailOn||!Auth.mailOn()||Auth.verified()||window.__vbClosed||!['dashboard','account','plan','home'].includes(page)) return;
    const m=$('#main'); if(!m||m.querySelector('.verify-banner')) return; const em=Auth.platform&&Auth.platform.me&&Auth.platform.me.email||'';
    m.insertAdjacentHTML('afterbegin',`<div class="wrap"><div class="sys-banner verify-banner panel" role="status"><span class="sb-ico" aria-hidden="true">✉</span><div class="sb-text"><b>${$t('mail.banner')} ${esc(em)}</b></div><div class="row sb-btns"><button type="button" class="btn sm" data-vb="send">${$t('mail.resend')}</button><button type="button" class="btn sm ghost icon" data-vb="x" aria-label="✕">✕</button></div></div></div>`);
    const b=m.querySelector('.verify-banner'); b.querySelector('[data-vb=x]').onclick=()=>{ window.__vbClosed=1; b.parentElement.remove() };
    b.querySelector('[data-vb=send]').onclick=async e=>{ e.target.disabled=true; try{ await Auth.resendVerify(); toast($t('mail.resent')) }catch(x){ toast(x.code==='too_many'?$t('mail.too_many'):$t('host.server_error')); e.target.disabled=false } } },
  mount(page){ this.verify(page); if(!this.local()||this.ok()||page==='lesson') return; const m=$('#main'); if(!m||m.querySelector('.sys-banner')) return;
    m.insertAdjacentHTML('afterbegin',`<div class="wrap"><div class="sys-banner panel" role="status"><span class="sb-ico" aria-hidden="true">⌂</span><div class="sb-text"><b>${$t('sysbanne.you_are_in')}</b><span class="small t2">${$t('sysbanne.cloud_sync_and')}</span></div><div class="row sb-btns"><button type="button" class="btn sm ghost" data-sb="more">${$t('sysbanne.what_does_this')}</button><button type="button" class="btn sm" data-sb="ok">${$t('sysbanne.got_it')}</button></div></div></div>`);
    const box=m.querySelector('.sys-banner');
    box.querySelector('[data-sb=ok]').onclick=()=>{ try{ localStorage.setItem('aia:localBannerOk','1') }catch(e){ window.__localBannerOk=1 } box.parentElement.remove() };
    box.querySelector('[data-sb=more]').onclick=()=>openModal(`<h2 class="h3">${$t('sysbanne.local_mode')}</h2>
      <p class="t2" style="margin-top:10px">${$t('sysbanne.the_page_is')}</p>
      <b class="small" style="display:block;margin-top:16px">${$t('sysbanne.unavailable')}</b><ul class="l7-list" style="margin-top:6px">
        <li>${$t('sysbanne.cloud_sync_across')}</li>
        <li>${$t('sysbanne.real_model_answers')}</li>
        <li>${$t('sysbanne.cloud_storage_for')}</li></ul>
      <b class="small" style="display:block;margin-top:14px">${$t('sysbanne.works')}</b><ul class="l7-list" style="margin-top:6px"><li>${$t('sysbanne.all_lessons_tests')}</li><li>${$t('sysbanne.exporting_all_your')}</li></ul>
      <p class="small t2" style="margin-top:14px">${$t('sysbanne.tip_clearing_browser')}</p>
      <div class="row" style="justify-content:flex-end;margin-top:18px"><button type="button" class="btn primary" onclick="closeAll()">${$t('sysbanne.got_it')}</button></div>`,$t('sysbanne.local_mode')) }
};
/* ==== ui/forms.js ==== */
/* =========================================================
   Формы: подсказки для мобильной клавиатуры и связи для экранных читалок — для всех полей приложения сразу.
   • enterkeyhint — что написано на кнопке Enter на телефоне: «Далее» между полями формы, «Готово»/«Войти» на последнем,
     «Поиск» в поисковых полях, «Отправить» в чатах; в многострочных полях Enter — новая строка.
   • email: клавиатура с @, без автозаглавной и автозамены; пароли: без автозаглавной и проверки орфографии.
   • aria-describedby: поле связано со своим текстом ошибки (#e-<name>) и подсказкой — читалка зачитает их вместе с полем.
   Работает для полей, которые появляются в любой момент (наблюдение за DOM, не чаще кадра).
   ========================================================= */
const FormA11y=(()=>{
  const TEXTY='input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=file]):not([type=hidden]):not([type=color]),textarea';
  function enhance(el){ if(el.__fa) return; el.__fa=1; const t=(el.getAttribute('type')||'').toLowerCase(), id=(el.id||'')+' '+(el.name||'');
    if(!el.hasAttribute('enterkeyhint')){ let h;
      if(t==='search'||/search/i.test(id)||el.matches('[data-qsearch]')) h='search';
      else if(el.closest('.composer')||el.matches('[data-c=in]')) h='send';
      else if(el.tagName==='TEXTAREA') h='enter';
      else { const f=el.form; if(f){ const all=[...f.querySelectorAll(TEXTY)].filter(x=>x.tagName!=='TEXTAREA'); h=all[all.length-1]===el?'go':'next' } else h='done' }
      el.setAttribute('enterkeyhint',h) }
    if(t==='email'){ el.inputMode||el.setAttribute('inputmode','email'); el.setAttribute('autocapitalize','off'); el.setAttribute('spellcheck','false') }
    if(t==='password'){ el.setAttribute('autocapitalize','off'); el.setAttribute('spellcheck','false') }
    const ids=(el.getAttribute('aria-describedby')||'').split(/\s+/).filter(Boolean);
    const key=el.name||(el.id||'').replace(/^f(?=[A-Z])/,'').toLowerCase(); const err=key&&document.getElementById('e-'+key);
    if(err&&!ids.includes(err.id)) ids.push(err.id);
    const hint=el.parentElement&&el.parentElement.querySelector(':scope > .hint, :scope > .field-hint'); if(hint){ if(!hint.id) hint.id='h-'+Math.random().toString(36).slice(2,8); if(!ids.includes(hint.id)) ids.push(hint.id) }
    if(ids.length) el.setAttribute('aria-describedby',ids.join(' ')) }
  const run=()=>document.querySelectorAll(TEXTY).forEach(enhance);
  let raf=0; new MutationObserver(()=>{ if(raf) return; raf=requestAnimationFrame(()=>{ raf=0; run() }) }).observe(document.documentElement,{childList:true,subtree:true}); run();
  return {run};
})();
/* ==== pages/home.js ==== */
/* =========================================================
   PAGES
   ========================================================= */
const Pages={};

/* ---------- LANDING ---------- */
Pages.home=()=>{
  const cur=Store.get().lastLesson?LESSONS[Store.get().lastLesson]:null;
  return `
<section class="hero" aria-label="AI Academy">
  <div class="hero-fallback" aria-hidden="true"></div>
  <div class="hero-canvas" id="heroCanvas" aria-hidden="true"></div>
  <div class="hero-vignette" aria-hidden="true"></div>
  <div class="float-card glass" data-float="7" style="right:9%;top:24%"><span class="muted xs">Prompt Score</span><b>92<span class="xs muted"> / 100</span></b><div class="bar" style="margin-top:8px"><i style="width:92%"></i></div></div>
  <div class="float-card glass" data-float="9" style="right:30%;bottom:18%"><span class="muted xs">${$t('home.navyk_razblokirovan')}</span><b style="font-size:15px;margin-top:6px">AI Automation</b></div>
  <div class="float-card glass" data-float="5" style="right:6%;bottom:30%"><span class="muted xs">${$t('home.segodnya')}</span><b style="font-size:15px;margin-top:6px">${$t('home.nedelya_1_iz')}</b></div>
  <div class="wrap hero-content">
    <div class="hero-reveal">
      <span class="badge iris" style="margin-bottom:22px"><span class="dot"></span>${$t('home.besplatno_navsegda_kur')}</span>
      <h1>MASTER AI.<span class="l2">BUILD THE FUTURE.</span></h1>
      <p class="sub">${$t('home.prakticheskaya_ai_plat')}</p>
      <div class="ctas"><a href="${heroCta()[0]}" class="btn primary lg magnetic" id="heroCta">${heroCta()[1]}</a><a href="#/models" class="btn lg magnetic">${$t('home.issledovat_ai')}</a></div>
    </div>
  </div>
</section>

<section class="section wrap" aria-labelledby="loopH">
  <div class="row between" style="align-items:flex-end;margin-bottom:var(--s6)"><h2 class="h2" id="loopH" style="max-width:18ch">${$t('home.kazhdyy_kurs_eto')}</h2><p class="muted" style="max-width:38ch">${$t('home.video_zdes_tolko')}</p></div>
  <div class="loop" data-s3d>
    <div><span class="n">1</span><h3>Learn</h3><p class="muted small">${$t('home.korotkie_uroki_s')}</p></div>
    <div><span class="n">2</span><h3>Practice</h3><p class="muted small">${$t('home.trenazhery_i_simulyato')}</p></div>
    <div><span class="n">3</span><h3>Apply</h3><p class="muted small">${$t('home.zadaniya_na_vashih')}</p></div>
    <div><span class="n">4</span><h3>Build</h3><p class="muted small">${$t('home.proekt_v_konce')}</p></div>
  </div>
</section>

<section class="section wrap" aria-labelledby="tryH" style="padding-top:0">
  <div class="panel" style="padding:clamp(20px,4vw,44px);display:grid;grid-template-columns:1.2fr 1fr;gap:var(--s6)" id="tryGrid" data-s3d>
    <div>
      <h2 class="h2" id="tryH">${$t('home.poprobuyte_pryamo_seyc')}</h2>
      <p class="muted" style="margin:10px 0 18px;max-width:48ch">${$t('home.zadacha_sozdayte_promp')}</p>
      <label class="sr-only" for="heroPrompt">${$t('home.vash_prompt')}</label>
      <textarea class="textarea" id="heroPrompt" style="min-height:170px" placeholder="${$t('home.naprimer_ty_marketing')}">${$t('home.proanaliziruy_nashu_re')}</textarea>
      <div class="row" style="margin-top:12px"><a href="#/practice" class="btn">${$t('home.otkryt_polnyy_trenazhe')}</a><span class="xs muted">${$t('home.bez_registracii')}</span></div>
    </div>
    <div id="heroScore"></div>
  </div>
</section>

<section class="section wrap" aria-labelledby="dirH" style="padding-top:0">
  ${UI.sectionHead($t('home.span_id_dirh'),$t('home.ai_dlya_konkretnoy'),`<a href="#/courses" class="btn">${$t('home.vse_kursy')}</a>`)}
  <div class="cat-index" data-s3d>${CATEGORIES.map(c=>{const n=COURSES.filter(x=>x.cat===c.id).length;return `<a class="cat-row" href="#/courses?cat=${c.id}"><span class="ico" aria-hidden="true">${c.ico}</span><h3>${c.name}</h3><span class="desc muted small">${c.desc}</span><span class="xs muted">${n?n+$t('home.kurs')+(n>1?$t('home.a'):''):$t('home.skoro')}</span></a>`}).join('')}</div>
</section>

<section class="section wrap" style="padding-top:0" aria-labelledby="popH">
  ${UI.sectionHead($t('home.span_id_poph'),'',`<a href="#/courses" class="btn ghost">${$t('home.katalog')}</a>`)}
  <div class="grid g3" data-s3d>${COURSES.slice(0,3).map(UI.courseCard).join('')}</div>
</section>

<section class="section wrap" style="padding-top:0" aria-labelledby="modH">
  ${UI.sectionHead($t('home.span_id_modh'),$t('home.vozmozhnosti_ograniche'),`<a href="#/models" class="btn ghost">${MODELS.length} ${$t('home.modeley')}</a>`)}
  <div class="scroll-x"><div class="row" style="flex-wrap:nowrap;gap:10px;padding-bottom:6px">${MODELS.map(m=>`<a href="#/model/${m.slug}" class="tile link row" style="flex:none;gap:10px;padding:10px 14px 10px 10px">${UI.logo(m.name)}<span><b style="font-weight:600;font-size:14px;display:block">${esc(m.name)}</b><span class="xs muted">${esc(m.type)}</span></span></a>`).join('')}</div></div>
</section>
${footer()}`;
};
Pages.home.after=()=>{
  const ta=$('#heroPrompt'); const box=$('#heroScore');
  const r=()=>{ box.innerHTML=scoreView(scorePrompt(ta.value),true) }; ta.addEventListener('input',r); r();
  if(innerWidth<900) $('#tryGrid').style.gridTemplateColumns='1fr';
  Hero3D.mount($('#heroCanvas'));
  const hc=$('#heroCta'); hc.addEventListener('pointerenter',()=>Hero3D.energy(.7)); hc.addEventListener('pointerleave',()=>Hero3D.energy(0)); hc.addEventListener('focus',()=>Hero3D.energy(.7)); hc.addEventListener('blur',()=>Hero3D.energy(0));

};

function heroCta(){ if(!Auth.user) return ['#/signup',$t('home.nachat_obuchenie_regis')]; if(!Store.get().plan) return ['#/onboarding',$t('home.sobrat_moy_plan')]; const n=nextPlanItem(); return [n?itemHref(n):'#/plan',$t('home.prodolzhit_obuchenie')] }
function scoreView(r,compact){
  return `<div class="row" style="gap:22px;align-items:center;${compact?'':'margin-bottom:16px'}">
    <div class="score-wrap"><div class="score-dial" style="--p:${r.total}"></div><div class="val"><div><b>${r.total}</b><span class="xs muted">Prompt Score</span></div></div></div>
    <div style="flex:1;min-width:200px">${Object.entries(r.c).map(([k,v])=>`<div class="crit"><span class="muted">${CRIT_RU[k]}</span>${UI.bar(v)}<span class="xs" style="text-align:right">${v}</span></div>`).join('')}</div>
  </div>
  ${r.tips.length?`<div style="margin-top:14px">${r.tips.slice(0,compact?2:6).map(([h,t])=>`<div class="callout small" style="margin-top:8px"><b style="color:var(--text)">${h}.</b> ${t}</div>`).join('')}</div>`:`<p class="small" style="margin-top:14px;color:var(--ok)">${$t('home.silnyy_prompt_vse')}</p>`}`;
}

function footer(){ return `<footer><div class="wrap grid g4"><div><div class="brand"><span class="brand-mark"></span>AI Academy</div><p class="muted small" style="margin-top:12px;max-width:30ch">${$t('home.obrazovatelnaya_sistem')}</p></div>
  <div class="small stack"><b>${$t('home.obuchenie')}</b><a class="muted" href="#/courses">${$t('home.kursy')}</a><a class="muted" href="#/practice">${$t('home.trenazhery')}</a><a class="muted" href="#/simulator">AI Simulator</a><a class="muted" href="#/projects">${$t('home.proekty')}</a></div>
  <div class="small stack"><b>${$t('home.resursy')}</b><a class="muted" href="#/models">AI Models</a><a class="muted" href="#/tools">AI Tools</a><a class="muted" href="#/prompts">Prompt Library</a><a class="muted" href="#/community">Community</a></div>
  <div class="small stack"><b>${$t('home.akkaunt')}</b><a class="muted" href="#/dashboard">My AI Journey</a><button class="muted" data-act="theme" style="text-align:left">${$t('home.smenit_temu')}</button><button class="muted" data-act="device" style="text-align:left">${$t(IS_M?'dev.to_d':'dev.to_m')}</button></div></div></footer>` }
/* ==== pages/catalog.js ==== */
/* ---------- CATALOG ---------- */
Pages.courses=(q)=>{
  const all=[...COURSES,...Store.get().customCourses.map(hydrateCustom)];
  const f={lang:q.get('lang')||'',cat:q.get('cat')||'',level:q.get('level')||'',model:q.get('model')||'',dur:q.get('dur')||'',format:q.get('format')||'',skill:q.get('skill')||'',sort:q.get('sort')||'pop',q:q.get('q')||''};
  let list=all.filter(c=>(!f.lang||hasLang(c.slug,f.lang))&&(!f.cat||c.cat===f.cat)&&(!f.level||c.level===f.level)&&(!f.model||c.models.includes(f.model))&&(!f.format||c.format===f.format)&&(!f.skill||c.skills.includes(f.skill))
    &&(!f.dur||(f.dur==='s'?c.hours<=12:f.dur==='m'?c.hours>12&&c.hours<=16:c.hours>16))&&(!f.q||(c.title+c.desc).toLowerCase().includes(f.q.toLowerCase())));
  list.sort((a,b)=>f.sort==='pop'?b.popularity-a.popularity:f.sort==='new'?b.version.localeCompare(a.version):a.hours-b.hours);
  const opt=(k,v,l)=>`<option value="${esc(v)}" ${f[k]===v?'selected':''}>${esc(l)}</option>`;
  const sel=(k,label,opts)=>`<fieldset><legend>${label}</legend><select class="select" data-filter="${k}" aria-label="${label}">${opt(k,'',$t('catal.vse'))}${opts.map(([v,l])=>opt(k,v,l)).join('')}</select></fieldset>`;
  const models=[...new Set(COURSES.flatMap(c=>c.models))];
  return `<div class="wrap">
    <div class="row between" style="margin-bottom:var(--s6);align-items:flex-end"><div><h1 class="h1">${$t('catal.katalog_kursov')}</h1><p class="lead" style="margin-top:12px">${all.length} ${$t('catal.kursov')} ${all.reduce((a,c)=>a+c.modules.length,0)} ${$t('catal.moduley')} ${all.reduce((a,c)=>a+c.lessonCount,0)} ${$t('catal.urokov_v_kazhdom')}</p></div></div>
    <div class="catalog">
      <aside class="filters" id="filters" aria-label="${$t('catal.filtry')}">
        <fieldset><legend>${$t('catal.poisk_po_kursam')}</legend><input class="input" data-filter="q" type="search" value="${esc(f.q)}" placeholder="${$t('catal.nazvanie_ili_tema')}" aria-label="${$t('catal.poisk_po_kursam')}"></fieldset>
        <fieldset><legend>${$t('catal.kategoriya_professiya')}</legend><div class="chips">${CATEGORIES.map(c=>`<button class="chip" data-chip="cat" data-v="${c.id}" aria-pressed="${f.cat===c.id}">${c.name.replace($t('catal.ai_dlya'),'')}</button>`).join('')}</div></fieldset>
        ${sel('level',$t('compo.uroven'),LEVELS.map(l=>[l,LEVEL_RU[l]]))}
        ${sel('model',$t('catal.model'),models.map(m=>[m,m]))}
        ${sel('skill',$t('catal.navyk'),SKILLS.map(s=>[s,s]))}
        ${sel('dur',$t('catal.dlitelnost'),[['s',$t('catal.do_12_chasov')],['m',$t('catal.12_16_chasov')],['l',$t('catal.bolshe_16_chasov')]])}
        ${sel('lang',$t('catal.yazyk_obucheniya'),[['ru',$t('catal.russkiy')],['en','English']])}
        ${sel('format',$t('catal.format'),[[$t('catal.video_praktika'),$t('catal.video_praktika')],[$t('catal.interaktiv'),$t('catal.interaktiv')],[$t('catal.proektnyy'),$t('catal.proektnyy')]])}
        ${sel('sort',$t('catal.sortirovka'),[['pop',$t('catal.po_populyarnosti')],['new',$t('catal.snachala_obnovlennye')],['short',$t('catal.snachala_korotkie')]])}
        <button class="btn sm ghost" data-go="#/courses">${$t('catal.sbrosit_filtry')}</button>
      </aside>
      <div>
        <div class="row between" style="margin-bottom:14px"><span class="small muted" aria-live="polite">${$t('catal.naydeno')} ${list.length}</span><button class="btn sm" data-act="toggleFilters" style="display:${innerWidth<=980?'inline-flex':'none'}">${$t('catal.filtry')}</button></div>
        ${list.length?`<div class="grid g2" style="grid-template-columns:repeat(auto-fill,minmax(270px,1fr))">${list.map(UI.courseCard).join('')}</div>`:`<div class="empty"><p>${$t('catal.pod_eti_filtry')}</p><button class="btn" style="margin-top:14px" data-go="#/courses">${$t('catal.sbrosit_filtry')}</button></div>`}
      </div>
    </div></div>${footer()}`;
};
Pages.courses.after=(q)=>{
  const upd=(k,v)=>{ const p=new URLSearchParams(q); v?p.set(k,v):p.delete(k); Router.go('#/courses?'+p.toString(),true) };
  $$('[data-filter]').forEach(el=>el.addEventListener(el.tagName==='INPUT'?'change':'change',()=>upd(el.dataset.filter,el.value)));
  $$('[data-chip]').forEach(el=>el.addEventListener('click',()=>upd(el.dataset.chip,el.getAttribute('aria-pressed')==='true'?'':el.dataset.v)));
};
function hydrateCustom(c){ const modules=c.modules.map((m,mi)=>({title:m.title,practice:$t('catal.praktika'),project:false,lessons:m.lessons.map((l,li)=>{ const L={id:l.id,title:l.title,course:c.slug,module:mi,idx:li,mins:8,kind:'text'}; LESSONS[l.id]=L; return L })}));
  return {...c,modules,lessonCount:modules.reduce((a,m)=>a+m.lessons.length,0),practices:modules.length,projects:0,popularity:0,rating:'—',format:$t('catal.interaktiv'),version:'1.0',updated:$t('catal.sentyabr_2026'),changelog:[{v:'1.0',date:$t('catal.sentyabr_2026'),items:[$t('catal.kurs_sozdan_v')]}],models:c.models||['Claude'],skills:c.skills||['Prompt Engineering']} }
function findCourse(slug){ return courseBy(slug)||Store.get().customCourses.map(hydrateCustom).find(c=>c.slug===slug) }
/* ==== pages/course.js ==== */
/* ---------- COURSE PAGE ---------- */
Pages.course=(q,slug,sub)=>{
  const c=findCourse(slug); if(!c) return notFound();
  const d=Store.get().done; const p=courseProgress(c); const ls=allLessons(c); const next=ls.find(l=>!d[l.id])||ls[0];
  const cat=CATEGORIES.find(x=>x.id===c.cat); const proj=PROJECTS.find(x=>x.course===c.slug); const prac=PRACTICE.filter(x=>x.course===c.slug);
  const faq=[[$t('cours.nuzhen_li_opyt'),c.level==='Beginner'?$t('cours.net_kurs_nachinaetsya'):$t('cours.zhelatelno_proyti_osno')],[$t('cours.kakie_podpiski_ponadob'),$t('cours.bolshinstvo_praktik_mo')],[$t('cours.kak_ustroena_proverka'),$t('cours.snachala_mgnovennaya_o')],[$t('cours.chto_budet_kogda'),$t('cours.kurs_obnovlyaetsya_vy')]];
  return `<div class="wrap course-sub">
  <nav aria-label="${$t('cours.hlebnye_kroshki')}" class="small muted" style="margin-bottom:18px"><a href="#/courses">${$t('home.kursy')}</a> / <a href="#/courses?cat=${c.cat}">${cat.name}</a></nav>
  ${!sub?`<header class="c-hero">
    <div>
      <div class="row" style="gap:6px;margin-bottom:16px">${UI.badgeLevel(c.level)}${c.slug==='ai-foundations'?$t('cours.span_class_badge'):''}<span class="badge">${$t('cours.versiya')} ${c.version}</span><span class="badge iris">${$t('cours.obnovlen')} ${c.updated}</span></div>
      <h1 class="h1">${esc(cTitle(c))}</h1>
      <p class="lead" style="margin-top:16px">${esc(cDesc(c))}</p>
      <div class="lang-sw" role="group" aria-label="${$t('cours.yazyk_kursa')}"><span class="xs muted">${$t('cours.yazyk_kursa_2')}</span>${["ru","en"].map(lg=>`<button class="chip" data-act="setCourseLang" data-c="${c.slug}" data-l="${lg}" aria-pressed="${courseLang(c.slug)===lg}" ${hasLang(c.slug,lg)?"":"disabled"}>${LANGS[lg]}</button>`).join("")}<span class="xs muted">${c.slug==="ai-foundations"?$t('cours.polnaya_versiya_na'):$t('cours.programma_i_uroki')}</span></div>
      <div class="row" style="margin-top:22px">${enrollCta(c,next,p)}<a href="#/simulator" class="btn lg">${$t('cours.otkryt_simulyator')}</a>${Listen.available(c.slug)?`<button class="btn lg" data-act="listen" data-slug="${c.slug}">${Listen.resumeOf(c.slug)?$t('listen.resume'):$t('listen.btn')}</button>`:''}${Pwa.ok?`<button class="btn lg ghost" data-act="offline" data-slug="${c.slug}">${Pwa.saved()[c.slug]?'✓ '+$t('pwa.saved'):$t('pwa.save')}</button>`:''}</div>
    </div>
    <div class="panel pad">
      <div class="row" style="gap:12px;margin-bottom:16px">${c.instructor==='Команда AI Academy'?'<span class="brand-mark" style="width:34px;height:34px" aria-hidden="true"></span>':`<span class="avatar" aria-hidden="true">${esc(c.instructor[0])}</span>`}<div><div class="small">${esc(c.instructor)}</div><div class="xs muted">${$t('cours.avtor_kursa')}</div></div></div>
      <div class="row between small" style="margin-bottom:8px"><span class="muted">${$t('cours.vash_progress')}</span><b>${p}%</b></div>${UI.bar(p)}
      <div class="hr" style="margin:18px 0"></div>
      <div class="xs muted" style="margin-bottom:8px">${$t('cours.navyki')}</div><div class="chips">${c.skills.map(s=>`<span class="badge">${s}</span>`).join('')}</div>
      <div class="xs muted" style="margin:14px 0 8px">${$t('cours.modeli')}</div><div class="chips">${c.models.map(m=>{const M=MODELS.find(x=>x.name===m);return M?`<a class="badge ice" href="#/model/${M.slug}">${m}</a>`:`<span class="badge">${m}</span>`}).join('')}</div>
    </div>
  </header>
  <div class="kv" style="margin-top:var(--s5)" data-s3d><div><b>${c.lessonCount}</b><span class="xs muted">${$t('searc.urokov')}</span></div><div><b>${c.hours} ${$t('compo.ch')}</b><span class="xs muted">${$t('cours.dlitelnost')}</span></div><div><b>${c.practices}</b><span class="xs muted">${$t('cours.praktik_i_trenazherov')}</span></div><div><b>${c.projects}</b><span class="xs muted">${$t('cours.proekt_v_portfolio')}</span></div></div>`:`<div class="c-mini"><div><h1 class="h1" style="font-size:clamp(2rem,4vw,3.2rem)">${esc(cTitle(c))}</h1><p class="t2" style="margin-top:10px">${c.lessonCount} ${$t('cours.urokov')} ${c.hours} ${$t('cours.ch_progress')} ${p}%</p></div><div class="row">${enrollCta(c,next,p)}</div></div>`}

  ${courseTabs(c,sub)}

${!sub?`  <section id="get" class="section" style="padding-top:var(--s5)">
    <div class="grid g3">
      <div><h2 class="h3" style="margin-bottom:12px">${$t('cours.chto_vy_poluchite')}</h2><ul class="t2 small" style="padding-left:18px;margin:0;line-height:1.9"><li>${$t('cours.navyk_podtverzhdennyy_')}</li><li>${$t('cours.proekt_v_portfolio_2')}</li><li>${$t('cours.sertifikat_ai_academy')}</li><li>${$t('cours.biblioteku_gotovyh_pro')}</li></ul></div>
      <div><h2 class="h3" style="margin-bottom:12px">${$t('cours.chemu_nauchites')}</h2><ul class="t2 small" style="padding-left:18px;margin:0;line-height:1.9">${c.modules.slice(0,4).map(m=>`<li>${esc(m.title)}</li>`).join('')}</ul></div>
      <div><h2 class="h3" style="margin-bottom:12px">${$t('cours.dlya_kogo_kurs')}</h2><p class="t2 small">${c.level==='Beginner'?$t('cours.dlya_teh_kto'):$t('cours.dlya_teh_kto_2')} ${$t('cours.napravlenie')} ${cat.name.toLowerCase()}.</p></div>
    </div>
  </section>`:''}

${sub==='program'?`  <section id="program" class="section" style="padding-top:0">
    ${UI.sectionHead($t('cours.programma_obucheniya'),`${c.modules.length} ${$t('cours.moduley')} ${c.lessonCount} ${$t('cours.urokov_praktika_v')}`)}
    ${c.modules.map((m,mi)=>{ const dn=m.lessons.filter(l=>d[l.id]).length; const mp=Math.round(dn/m.lessons.length*100); const mins=m.lessons.reduce((a,l)=>a+l.mins,0);
      const st=mp===100?$t('cours.span_class_badge_2'):mp>0?$t('cours.span_class_badge_3'):$t('cours.span_class_badge_4');
      return `<details class="module" ${mi===0||(mp>0&&mp<100)?'open':''}><summary><span class="mnum">${$t('cours.modul')}<b>${String(mi+1).padStart(2,'0')}</b></span><span><span style="font-weight:600;display:block">${esc(mTitle(c,mi))}</span><span class="xs muted">${m.lessons.length} ${$t('cours.urokov')} ${mins} ${$t('cours.min_praktika')}${m.project?$t('cours.proekt'):''}</span><span style="display:block;max-width:260px;margin-top:8px">${UI.bar(mp)}</span></span>${st}</summary>
      ${m.lessons.map((l,li)=>`<a class="lesson-row ${isEnrolled(c.slug)?'':'locked'}" href="${isEnrolled(c.slug)?'#/lesson/'+l.id:Auth.user?'#/course/'+c.slug+'?locked=1':'#/signup?next='+encodeURIComponent('#/course/'+c.slug+'?enroll=1')}"><span class="status ${d[l.id]?'done':l.id===next.id&&isEnrolled(c.slug)?'cur':''}" aria-label="${d[l.id]?$t('cours.proyden'):$t('cours.ne_proyden')}">${d[l.id]?'✓':isEnrolled(c.slug)?'':'🔒'}</span><span>${String(li+1).padStart(2,'0')} — ${esc(lTitle(l))}</span><span class="xs muted">${isPro(l)?$t('cours.video_keys_test'):l.kind==='video'?$t('cours.video'):l.kind==='interactive'?$t('catal.interaktiv'):$t('cours.tekst')} · ${l.mins} ${$t('cours.min')}</span></a>`).join('')}
      ${c.slug==='ai-foundations'&&mi<5?(()=>{ const e=(Store.get().exams||{})[mi+1]; return `<div class="lesson-row" style="background:var(--surface)"><span class="status ${e?.passed?'done':''}" style="${e?.passed?'':'border-style:dashed'}">${e?.passed?'✓':'✎'}</span><span>${$t('cours.ekzamen_modulya')} ${examQuestions(mi+1).length} ${$t('cours.voprosov_porog')} ${EXAM_PASS}%${e?` ${$t('cours.luchshiy')} ${e.best}%`:''}</span><a class="btn sm" href="#/exam/${mi+1}">${e?$t('cours.peresdat'):$t('cours.sdat')}</a></div>` })():`<div class="lesson-row" style="background:var(--surface)"><span class="status" style="border-style:dashed">⟡</span><span>${esc(m.practice)}</span><a class="btn sm" href="#/practice">${$t('cours.otkryt')}</a></div>`}
      </details>`}).join('')}
  </section>`:''}

${!sub?`  ${c.slug==='ai-foundations'?(()=>{ const cc=courseCert(c); return `<section class="section" style="padding-top:0">${UI.sectionHead($t('cours.sertifikat'),$t('cours.vydaetsya_za_realnyy'))}<div class="grid g3"><div class="tile"><b class="small">${$t('cours.21_urok')}</b><p class="xs muted" style="margin-top:4px">${$t('cours.video_razbor_keys')}</p></div><div class="tile"><b class="small">${$t('cours.5_ekzamenov_finalnyy')}</b><p class="xs muted" style="margin-top:4px">${$t('cours.voprosy_na_primenenie')}</p></div><div class="tile"><b class="small">${$t('cours.itogovyy_proekt')}</b><p class="xs muted" style="margin-top:4px">${$t('cours.ai_sistema_dlya')}</p></div></div>${cc.ok?$t('cours.p_class_small'):`<p class="small muted" style="margin-top:12px">${$t('cours.ostalos')} ${cc.missing.slice(0,3).map(esc).join(' · ')}${cc.missing.length>3?' …':''}</p>`}<a class="btn sm" style="margin-top:10px" href="#/exam/final">${$t('cours.finalnyy_ekzamen')}</a></section>` })():''}`:''}
${sub==='practice'?`  <section id="practice" class="section" style="padding-top:0">${UI.sectionHead($t('catal.praktika'),$t('cours.zadaniya_s_ocenkoy'))}
    <div class="grid g2">${(prac.length?prac:PRACTICE.slice(0,2)).map(t=>`<a class="tile link" href="#/practice/${t.id}"><div class="row between"><b style="font-weight:600">${esc(t.title)}</b><span class="badge iris">+${t.xp} XP</span></div><p class="small muted" style="margin-top:6px">${esc(t.brief)} · ${t.mins} ${$t('cours.min')}</p></a>`).join('')}</div></section>

  ${proj?`<section id="project" class="section" style="padding-top:0">${UI.sectionHead($t('cours.proekt_2'),$t('cours.final_napravleniya_rab'))}<div class="panel pad row between"><div><b style="font-size:1.1rem">${esc(proj.title)}</b><p class="muted small" style="margin-top:6px;max-width:60ch">${esc(proj.desc)}</p></div><a class="btn primary" href="#/projects/${proj.id}">${$t('cours.otkryt_proekt')}</a></div></section>`:''}

  <section id="tools" class="section" style="padding-top:0">${UI.sectionHead($t('cours.ai_tools_v'),'')}<div class="row">${c.models.map(m=>{const t=TOOLS.find(x=>x.name===m);return `<a class="tile link row" style="gap:10px;padding:10px 14px 10px 10px" href="${t?'#/tools?t='+t.slug:'#/tools'}">${UI.logo(m)}<span class="small">${esc(m)}</span></a>`}).join('')}</div></section>`:''}

${sub==='updates'?`  <section id="changes" class="section" style="padding-top:0">${UI.sectionHead($t('cours.chto_izmenilos'),`Last updated: ${c.updated} · Version ${c.version}`)}
    ${c.changelog.map(v=>`<div class="row" style="align-items:flex-start;gap:24px;padding:14px 0;border-top:1px solid var(--line)"><div style="width:130px"><b>v${v.v}</b><div class="xs muted">${v.date}</div></div><ul class="small t2" style="margin:0;padding-left:18px;flex:1">${v.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul></div>`).join('')}</section>`:''}

${sub==='faq'?`  <section id="faq" class="section faq" style="padding-top:0">${UI.sectionHead('FAQ','')}${faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>`:''}
  </div>${footer()}`;
};

Pages.course.after=(q,slug,sub)=>{ if(q.get('enroll')==='1'&&Auth.user&&!isEnrolled(slug)){ enroll(slug); toast($t('cours.kurs_poluchen_on')); Router.go('#/course/'+slug,true) }
  else if(q.get('locked')==='1'&&!isEnrolled(slug)) toast(Auth.user?$t('cours.poluchite_kurs_chtoby'):$t('cours.zaregistriruytes_chtob')) };
/* ==== pages/common.js ==== */
/* общие помощники страниц: прогресс модуля/курса, страница «не найдено» */
function moduleDone(c,mi,nx){ const m=c.modules[mi]; const nm=c.modules[mi+1]; const pr=PRACTICE.find(p=>p.course===c.slug);
  openModal(`<div style="text-align:center;padding:8px 0"><div class="medal3d" aria-hidden="true"></div><span class="xs muted">${$t('cours.modul')} ${String(mi+1).padStart(2,'0')}</span><h2 class="h2" style="margin:4px 0 8px">${esc(m.title)} ${$t('commo.proyden')}</h2><p class="t2 small" style="max-width:44ch;margin:0 auto">${m.lessons.length} ${$t('commo.urokov_pozadi')} ${nm?`${$t('commo.dalshe')}${esc(nm.title)}».`:''}</p>
  <div class="row" style="justify-content:center;margin-top:20px">${pr?`<a class="btn" href="#/practice/${pr.id}">${$t('commo.zakrepit_na_praktike')}</a>`:''}<a class="btn primary" href="${nx?'#/lesson/'+nx:'#/course/'+c.slug}">${nm?$t('commo.sleduyuschiy_modul'):$t('commo.k_kursu')}</a></div></div>`,$t('commo.modul_proyden')) }
function courseDone(c){ const cc=courseCert(c); if(!cc.ok){ openModal(`<div style="text-align:center"><div class="medal3d" style="filter:grayscale(.6)"></div><h2 class="h2">${$t('commo.vse_uroki_proydeny')}</h2><p class="t2" style="margin:8px 0 14px">${$t('commo.dlya_sertifikata_ostal')}</p><ul style="text-align:left;max-width:360px;margin:0 auto" class="small">${cc.missing.map(m=>`<li>${esc(m)}</li>`).join('')}</ul><div class="row" style="justify-content:center;margin-top:18px"><a class="btn primary" href="#/course/${c.slug}">${$t('commo.k_kursu')}</a></div></div>`,$t('commo.trebovaniya_k_sertifik')); return }
  const name=Store.get().name||Auth.user?.name||''; const nxc=Store.get().plan?.courses.find(s=>s!==c.slug&&courseProgress(courseBy(s))<100);
  openModal(`<div class="cert" data-tilt><div class="row between"><span class="brand" style="font-size:13px"><span class="brand-mark" style="width:20px;height:20px"></span>AI Academy</span><span class="xs muted">${new Date().toLocaleDateString('ru-RU')}</span></div>
    <p class="xs muted" style="margin-top:28px">${$t('commo.sertifikat_podtverzhda')}</p><p class="display" style="font-size:1.8rem;margin:4px 0 10px">${esc(name)}</p><p class="small t2">${$t('commo.proshel_la_kurs')}</p><p style="font-weight:600;font-size:1.15rem;margin-top:4px">${esc(c.title)}</p>
    <p class="xs muted" style="margin-top:22px">${c.lessonCount} ${$t('cours.urokov')} ${c.hours} ${$t('commo.ch_versiya')} ${c.version} · ID ${hash(name+c.slug).toString(36).toUpperCase()}</p></div>
    <div class="row" style="justify-content:flex-end;margin-top:16px"><a class="btn" href="#/dashboard">${$t('commo.v_moy_profil')}</a>${nxc?`<a class="btn primary" href="#/course/${nxc}">${$t('commo.sleduyuschiy_kurs_plan')}</a>`:''}</div>`,$t('cours.sertifikat')); Phys.scan($('#modal')) }
function notFound(){ return `<div class="wrap"><div class="empty" style="margin-top:40px"><h1 class="h2">${$t('commo.stranica_ne_naydena')}</h1><p style="margin-top:8px">${$t('commo.ssylka_ustarela_ili')}</p><a class="btn primary" style="margin-top:16px" href="#/">${$t('commo.na_glavnuyu')}</a></div></div>` }
/* полоска шагов регистрации: Аккаунт → Цели → План → Первый урок (вход, онбординг, план) */
const SETUP=[$t('home.akkaunt'),$t('commo.celi'),$t('commo.plan'),$t('commo.pervyy_urok')];
const setupBar=(n)=>`<ol class="setup" aria-label="${$t('commo.etapy')}">${SETUP.map((t,i)=>`<li class="${i+1<n?'done':i+1===n?'cur':''}"><i>${i+1<n?'✓':i+1}</i>${t}</li>`).join('')}</ol>`;
/* ==== core/plan.js ==== */
/* =========================================================
   ПЛАН ОБУЧЕНИЯ: сборка плана из ответов онбординга (данные анкеты — data/onboarding.js)
   =========================================================

/**
 * buildPlan(answers, pace) — детерминированно собирает учебный план из ответов онбординга.
 * Шаги:
 *  1. Каждый курс получает баллы: цель (GOALS) ×3, роль (ROLE_MAP) ×2, желаемый результат (OUTCOME_MAP) ×2.
 *  2. Опыт (ответ answers.exp): новичкам (индекс ≤2) обязательно «AI-основы»; опытным (≥3) — без основ,
 *     плюс промпт-инжиниринг; продвинутым (≥4) — агенты.
 *  3. Часы в неделю = ответ answers.time × темп (slow 0.65 / normal 1 / fast 1.5) → 2–4 курса.
 *  4. Курсы упорядочиваются: основы → промпты → прочее → агенты в конце.
 *  5. Элементы (уроки, практика через модуль, проект курса) раскладываются по неделям
 *     так, чтобы сумма минут недели не превышала недельного бюджета.
 * Инварианты: всегда хотя бы один курс; план не зависит от AI (работает офлайн);
 * created сохраняется при перестройке плана, updated = сегодня.
 * Возвращает {answers, pace, hours, courses, weeks:[{items,mins}], reasons, skills, created, updated}.
 */
function buildPlan(a,pace='normal'){
  const score={}; const add=(arr,w)=>arr.forEach(s=>score[s]=(score[s]||0)+w);
  (a.goals||[]).forEach(g=>{ const G=GOALS.find(x=>x[0]===g); G&&add(G[2],3) });
  add(ROLE_MAP[a.role]||[],2); add(OUTCOME_MAP[a.outcome]||[],2);
  const expI=ONBOARDING[2].options.findIndex(o=>o[0]===a.exp);
  if(expI<=2) score['ai-foundations']=(score['ai-foundations']||0)+100;
  if(expI>=3){ delete score['ai-foundations']; add(['prompt-engineering'],3) }
  if(expI>=4) add(['ai-agents'],3);
  const hours=(TIME_OPTS.find(t=>t[0]===a.time)||TIME_OPTS[1])[1]*({slow:.65,normal:1,fast:1.5}[pace]);
  const n=hours<=2.5?2:hours>=7?4:3;
  let courses=Object.entries(score).sort((x,y)=>y[1]-x[1]).map(x=>x[0]).filter(s=>courseBy(s)).slice(0,n);
  if(!courses.length) courses=['ai-foundations','prompt-engineering'];
  const order=['ai-foundations','prompt-engineering']; courses.sort((x,y)=>{ const ix=order.indexOf(x), iy=order.indexOf(y); if(x==='ai-agents') return 1; if(y==='ai-agents') return -1; return (ix<0?9:ix)-(iy<0?9:iy) });
  const budget=hours*60; const items=[];
  courses.forEach(slug=>{ const c=courseBy(slug);
    c.modules.forEach((m,mi)=>{ m.lessons.forEach(l=>items.push({t:'lesson',id:l.id,title:l.title,mins:Math.max(15,Math.round(c.hours*60*.7/c.lessonCount)),course:slug})); /* урок + тест + задание, по нормативу курса */
      const pr=PRACTICE.find(p=>p.course===slug&&!items.some(i=>i.id===p.id)); if(pr&&mi%2===1) items.push({t:'practice',id:pr.id,title:pr.title,mins:pr.mins,course:slug}) });
    const pj=PROJECTS.find(p=>p.course===slug); if(pj) items.push({t:'project',id:pj.id,title:pj.title,mins:120,course:slug});
  });
  const weeks=[]; let w={items:[],mins:0};
  items.forEach(it=>{ if(w.mins+it.mins>budget&&w.items.length){ weeks.push(w); w={items:[],mins:0} } w.items.push(it); w.mins+=it.mins }); if(w.items.length) weeks.push(w);
  const reasons={}; courses.forEach(s=>{ reasons[s]=(a.goals||[]).filter(g=>{const G=GOALS.find(x=>x[0]===g);return G&&G[2].includes(s)}) });
  const skills=[...new Set(courses.flatMap(s=>courseBy(s).skills))];
  return {answers:a,pace,hours:Math.round(hours*10)/10,courses,weeks,reasons,skills,created:Store.get().plan?.created||today(),updated:today()};
}
function planWeekIndex(p){ const d=Store.get().done, pr=Store.get().practice, pf=Store.get().portfolio;
  const isDone=it=>it.t==='lesson'?!!d[it.id]:it.t==='practice'?!!pr[it.id]:pf.some(x=>x.id===it.id);
  const i=p.weeks.findIndex(w=>w.items.some(it=>!isDone(it))); return {i:i<0?p.weeks.length-1:i,isDone} }
function nextPlanItem(){ const p=Store.get().plan; if(!p) return null; const {isDone}=planWeekIndex(p); for(const w of p.weeks) for(const it of w.items) if(!isDone(it)) return it; return null }
const itemHref=it=>it.t==='lesson'?`#/lesson/${it.id}`:it.t==='practice'?`#/practice/${it.id}`:`#/projects/${it.id}`;
const fmtDate=d=>d.toLocaleDateString('ru-RU',{day:'numeric',month:'long'});
/* ==== ui/nav-auth.js ==== */
/* ---------- Nav auth area ---------- */
function renderNavAuth(){ const u=Auth.user; const box=$('#navAuth'); if(!box) return; $$('#nav [data-nav]').forEach(a=>{ const t=$t('nav.'+a.dataset.nav); if(a.textContent!==t) a.textContent=t }); const lb=$('#langBtn'); if(lb) lb.textContent=prefLang().toUpperCase();
  const st={saved:['ok',$t('navauth.sohraneno_v_oblake')],saving:['warn',$t('navauth.sohranyaem')],offline:['err',$t('navauth.net_svyazi_povtorim')],local:['muted',$t('navauth.dannye_na_etom')]}[Vault.status]||['muted',''];
  box.innerHTML=u?`<span class="sync-dot ${st[0]}" title="${st[1]}" aria-label="${st[1]}"></span><button class="avatar" data-act="userMenu" aria-label="${$t('navauth.menyu_profilya')}" aria-haspopup="true" style="overflow:hidden;padding:0">${u.avatar?`<img src="${esc(u.avatar)}" alt="" width="34" height="34" style="object-fit:cover">`:esc((Store.get().name||u.name||'?')[0].toUpperCase())}</button><a href="${Store.get().plan?'#/plan':'#/onboarding'}" class="btn primary start magnetic" style="height:38px">${Store.get().plan?$t('navauth.moy_plan'):$t('navauth.sobrat_plan')}</a>`
    :`<a href="#/login" class="btn ghost" style="height:38px">${$t('navauth.voyti')}</a><a href="#/signup" class="btn primary start magnetic" style="height:38px">${$t('navauth.registraciya')}</a>`;
  const n=notifications().length; const dot=$('#notifDot'); if(dot) dot.hidden=!n||Store.get().notifsSeen===today()+':'+n; Phys.scan(box) }
/* ==== core/video.js ==== */
/* =========================================================
   VIDEO — YouTube: встраивание на собственном хостинге, карточка-ссылка в среде Claude
   (политика безопасности опубликованной страницы не разрешает сторонние iframe)
   ========================================================= */
const EMBED_VIDEOS=location.protocol.startsWith('http')&&(!window.claude||!!window.claude.__hosted);
const ytUrl=(id,start)=>`https://www.youtube.com/watch?v=${id}${start?'&t='+start+'s':''}`;
const ytSearch=q=>`https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
function videoBlock(list,q,lg='ru'){ const [a,b]=pal(q||'v');
  return `<div class="blk"><div class="row between" style="margin-bottom:10px"><b class="small">${T(lg,'videos')}</b><a class="xs muted" href="${ytSearch(q)}" target="_blank" rel="noopener" data-ext>${T(lg,'moreYt')}</a></div>
  ${list.length?`<div class="vids">${list.map(([id,t,au,dur,st],i)=>{ const [c1,c2]=pal(id); return `<a class="vid ${i===0?'main':''}" href="${ytUrl(id,st)}" target="_blank" rel="noopener" data-yt="${id}" data-start="${st||''}" data-tilt>
    <span class="vid-poster" style="background:radial-gradient(circle at 70% 30%,${c1}55,transparent 55%),radial-gradient(circle at 20% 80%,${c2}44,transparent 50%),var(--bg-3)"><span class="vid-play" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span><span class="vid-dur">${esc(dur)}</span></span>
    <span class="vid-meta"><b>${esc(t)}</b><span class="xs muted">${esc(au)} · ${T(lg,'ytMeta')}${st?' · '+(lg==='en'?'from ':$t('video.s'))+Math.floor(st/60)+':'+String(st%60).padStart(2,'0'):''}</span></span></a>` }).join('')}</div>`
  :`<a class="vid" href="${ytSearch(q)}" target="_blank" rel="noopener" data-ext><span class="vid-poster" style="background:radial-gradient(circle at 70% 30%,${a}55,transparent 55%),var(--bg-3)"><span class="vid-play" aria-hidden="true">⌕</span></span><span class="vid-meta"><b>${T(lg,'ytSearch')}</b><span class="xs muted">YouTube: «${esc(q)}»</span></span></a>`}</div>` }
function bindVideos(root){ if(!EMBED_VIDEOS) return; $$('.vid[data-yt]',root).forEach(v=>v.addEventListener('click',e=>{ e.preventDefault(); const f=document.createElement('iframe');
  f.src=`https://www.youtube-nocookie.com/embed/${v.dataset.yt}?autoplay=1${v.dataset.start?'&start='+v.dataset.start:''}`; f.allow='autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen=true; f.title='YouTube';
  f.className='vid-frame'; const box=document.createElement('div'); box.className='vid-embed'; box.append(f); box.insertAdjacentHTML('beforeend',`<a class="xs muted" href="${v.getAttribute('href')}" target="_blank" rel="noopener">${$t('video.video_not_playing')}</a>`); v.replaceWith(box) },{once:true})) }
/* ==== core/pro-lessons.js ==== */
/* =========================================================
   PRO LESSONS — блоки, лабораторные, экзамены, повторение
   ========================================================= */
/* «pro»-урок (с полным контентом) определяется по метаданным — без загрузки контента */
const isPro=L=>!!(L&&L.course==='ai-foundations'&&lessonMeta(L)?.pro);
function proBlocks(L){ const P=proData(L); const B=[];
  B.push({type:'lead',text:P.lead});
  B.push({type:'videos',list:P.video||[],q:P.q||L.title});
  P.s.forEach(([h,p])=>B.push({type:'section',h,p})); if(extOf(L)) extBlocks(extOf(L)).forEach(b=>B.push(b));
  if(P.widget) B.push({type:'interactive',widget:P.widget});
  if(P.cs) B.push({type:'case',...P.cs});
  if(P.err) B.push({type:'mistakes',items:P.err});
  if(P.tpl) B.push({type:'tpl',...P.tpl});
  P.quiz.forEach(([q,opts,a,ex])=>B.push({type:'quiz',q,opts,a,ex}));
  B.push({type:'lab',...P.lab});
  const X=typeof proX==='function'?proX(L):null; if(X) X.quiz2.forEach(([q,opts,a,ex])=>B.push({type:'quiz',q,opts,a,ex,x:1})); /* v7: доп. вопросы после лабораторной — ключи старых ответов не сдвигаются */
  return B }
function genericLab(L){ return {type:'lab',title:$t('prolesso.primenenie_na_vashey'),brief:`${$t('prolesso.primenite_temu')}${L.title}${$t('prolesso.k_realnoy_zadache')}`,input:$t('prolesso.vash_rabochiy_kontekst'),deliver:$t('prolesso.opisanie_zadachi_promp'),
  rubric:[[$t('prompscore.konkretika'),30,$t('prolesso.realnaya_zadacha_danny'),[$t('prolesso.kompan'),$t('prolesso.klient'),$t('prolesso.dann'),$t('prolesso.nash'),$t('prolesso.my')]],[$t('prolesso.struktura_resheniya'),25,$t('prolesso.rol_zadacha_kontekst'),[$t('prolesso.ty'),$t('prolesso.zadacha'),$t('prolesso.format'),$t('ai.kontekst'),$t('prolesso.shag')]],[$t('prolesso.proveryaemost'),25,$t('prolesso.kriterii_kachestva_i'),[$t('prolesso.kriteri'),$t('prolesso.prover'),$t('prolesso.metrik'),$t('prolesso.test')]],[$t('prolesso.primenimost'),20,$t('prolesso.mozhno_vnedrit_srazu'),[$t('prolesso.vnedr'),$t('prolesso.ispolz'),$t('prolesso.nedelyu'),$t('prolesso.srazu')]]],
  ref:$t('prolesso.silnyy_otvet_opisyvaet')} }
function labResultHtml(a,b,st,lg='ru'){ return `<div class="panel pad lab-res"><div class="row" style="gap:22px;align-items:center"><div class="score-wrap"><div class="score-dial" style="--p:${a.score}"></div><div class="val"><div><b>${a.score}</b><span class="xs muted">${a.score>=70?T(lg,'passed'):T(lg,'failed')}</span></div></div></div>
  <div style="flex:1;min-width:220px">${a.scores.map(s=>`<div class="crit" style="grid-template-columns:150px 1fr 36px"><span class="muted xs">${esc(s.name)}</span>${UI.bar(s.score)}<span class="xs" style="text-align:right">${s.score}</span></div>`).join('')}</div></div>
  <p class="small t2" style="margin-top:14px">${esc(a.summary)}</p>${a.improvements?.length?`<div class="xs muted" style="margin-top:10px">${T(lg,'improve')}</div><ul class="small" style="margin:4px 0;padding-left:18px">${a.improvements.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
  <div class="row" style="margin-top:12px"><span class="xs muted">${T(lg,'attempt')} ${st.attempts.length} · ${a.by==='ai'?T(lg,'byAi'):T(lg,'byAuto')}</span><button class="btn sm" data-lab-ref>${T(lg,'compare')}</button></div>
  <div data-lab-refbox hidden><div class="ex-grid" style="margin-top:12px"><div class="ex"><span class="xs muted">${T(lg,'yours')}</span><pre style="white-space:pre-wrap;font-family:var(--f-code);font-size:12px;margin:0">${esc(a.text)}</pre></div><div class="ex good"><span class="xs" style="color:var(--ok)">${T(lg,'ref')}</span><pre style="white-space:pre-wrap;font-family:var(--f-code);font-size:12px;margin:0">${esc(b.ref)}</pre></div></div></div></div>` }
function heuristicGrade(b,text,lg='ru'){ const low=text.toLowerCase(); const len=text.trim().length;
  const scores=b.rubric.map(([name,w,d,kw])=>{ const hits=(kw||[]).filter(k=>low.includes(k.toLowerCase())).length; const need=Math.max(1,Math.ceil((kw||[]).length*.5));
    let sc=Math.round(25+60*Math.min(1,hits/need)+Math.min(15,len/60)); if(len<80) sc=Math.min(sc,35); return {name,score:Math.max(0,Math.min(100,sc)),w} });
  const total=Math.round(scores.reduce((a,s)=>a+s.score*s.w,0)/scores.reduce((a,s)=>a+s.w,0));
  const weak=scores.filter(s=>s.score<70).map(s=>{ const r=b.rubric.find(x=>x[0]===s.name); return `${s.name}: ${r[2].toLowerCase()}` });
  return {score:total,scores,summary:total>=70?T(lg,'gradeOk'):T(lg,'gradeLow'),improvements:weak.slice(0,4),by:'auto'} }
async function gradeLab(b,text,lg='ru'){
  if(AI.current.id==='mock') return heuristicGrade(b,text,lg);
  try{ const out=await AI.complete({tier:'default',system:`${$t('prolesso.grade_ty_strogiy')} ${b.brief}${$t('prolesso.vhodnye_materialy')} ${b.input}${$t('prolesso.chto_sdat')} ${b.deliver}${$t('prolesso.rubrika')} ${b.rubric.map(([n,w,d])=>`${n} (${w}%): ${d}`).join('; ')}${$t('prolesso.etalon_dlya_orientira')} ${b.ref}${$t('prolesso.verni_tolko_json')} {"scores":[{"name":string,"score":0-100}],"summary"${$t('prolesso.string_2_predlozheniya')}"improvements"${$t('prolesso.string_do_4')}}. ${lg==='en'?'Write summary and improvements in English; keep score names exactly as in the rubric.':$t('prolesso.po_russki')}`,messages:[{role:'user',content:text}]});
    const j=JSON.parse(out.replace(/```json|```/g,'').trim()); const scores=b.rubric.map(([n,w])=>{ const f=(j.scores||[]).find(s=>s.name===n)||(j.scores||[])[b.rubric.findIndex(r=>r[0]===n)]||{score:50}; return {name:n,score:Math.max(0,Math.min(100,Math.round(+f.score||0))),w} });
    const total=Math.round(scores.reduce((a,s)=>a+s.score*s.w,0)/scores.reduce((a,s)=>a+s.w,0)); return {score:total,scores,summary:j.summary||'',improvements:j.improvements||[],by:'ai'} }
  catch(e){ return heuristicGrade(b,text,lg) } }
/* ==== pages/review.js ==== */
/* ---------- Review (интервальное повторение ошибок) ---------- */
const BOX_DAYS=[1,3,7,14,30];
const addDays=n=>new Date(Date.now()+n*864e5).toISOString().slice(0,10);
function reviewAdd(key){ Store.set(s=>({review:{...(s.review||{}),[key]:{box:0,due:addDays(1)}}})) }
/* после завершения урока его вопросы (до трёх) встают в колоду: повторить завтра, затем через 3 и 7 дней (BOX_DAYS) —
   ответили верно → следующая ступень, ошиблись → снова завтра. Вопросы, уже стоящие в колоде, не трогаем. */
function reviewSeed(id){ const L=LESSONS[id]; if(!L) return 0; let B; try{ B=lessonBlocks(L) }catch(e){ ErrorLog.add('review-seed',e); return 0 }
  const R=Store.get().review||{}, add={}; B.forEach((b,bi)=>{ if(b.type==='quiz'&&!b.x&&Object.keys(add).length<3&&!R[id+':'+bi]) add[id+':'+bi]={box:0,due:addDays(1),seed:1} });
  if(Object.keys(add).length) Store.set(s=>({review:{...(s.review||{}),...add}})); return Object.keys(add).length }
function reviewDue(){ const r=Store.get().review||{}; return Object.entries(r).filter(([,v])=>v.due<=today()).map(([k])=>k) }
function quizByKey(k){ const [lid,bi]=k.split(':'); const L=LESSONS[lid]; if(!L) return null; const b=lessonBlocks(L)[+bi]; return b&&b.type==='quiz'?{L,b}:null }
Pages.review=()=>{ const due=reviewDue().filter(quizByKey); const total=Object.keys(Store.get().review||{}).length;
  return `<div class="wrap" style="max-width:760px"><h1 class="h1">${$t('revie.povtorenie')}</h1><p class="lead" style="margin-top:10px">${$t('revie.voprosy_v_kotoryh')}</p>
  <div class="row" style="margin:18px 0"><span class="badge iris">${$t('revie.segodnya')} ${due.length}</span><span class="badge">${$t('revie.vsego_v_kolode')} ${total}</span></div>
  <div id="revHost">${due.length?'':`<div class="empty">${$t('revie.na_segodnya_povtoreniy')}</div>`}</div></div>` };
Pages.review.after=()=>{ const due=reviewDue().filter(quizByKey); let i=0; const host=$('#revHost'); if(!due.length) return;
  const draw=()=>{ if(i>=due.length){ host.innerHTML=`<div class="empty" data-float="4"><b>${$t('revie.gotovo')}</b><p style="margin-top:6px">${$t('revie.vse_povtoreniya_na')}</p><a class="btn primary" style="margin-top:14px" href="#/dashboard">${$t('revie.v_kabinet')}</a></div>`; Phys.scan(host); return }
    const k=due[i]; const {L,b}=quizByKey(k);
    host.innerHTML=`<div class="panel pad review-card" style="--dir:1"><div class="row between"><span class="xs muted">${esc(lTitle(L))}</span><span class="xs muted">${i+1} / ${due.length}</span></div><p style="font-weight:600;margin:10px 0">${esc(b.q)}</p>${b.opts.map((o,j)=>`<button class="quiz-opt" data-j="${j}"><span class="k">${'ABCD'[j]}</span>${esc(o)}</button>`).join('')}<p class="small" data-fb style="margin-top:12px"></p><div class="row" style="justify-content:flex-end"><button class="btn primary" id="revNext" hidden>${$t('revie.dalshe')}</button></div></div>`;
    $$('[data-j]',host).forEach(btn=>btn.onclick=()=>{ const j=+btn.dataset.j; const ok=j===b.a; $$('[data-j]',host).forEach(x=>{ x.disabled=true; if(+x.dataset.j===b.a) x.classList.add('right') }); if(!ok) btn.classList.add('wrong');
      $('[data-fb]',host).innerHTML=(ok?$t('revie.b_style_color'):$t('revie.b_style_color_2'))+esc(b.ex||'');
      const cur=(Store.get().review||{})[k]||{box:0}; const box=ok?Math.min(4,cur.box+1):0;
      Store.set(s=>({review:{...(s.review||{}),[k]:{box,due:addDays(ok?BOX_DAYS[box]:1)}}})); Signals.log(ok?'review_ok':'review_bad'); if(ok) addXP(3,$t('revie.povtorenie_2'));
      $('#revNext').hidden=false; $('#revNext').focus() });
    $('#revNext').onclick=()=>{ i++; draw() } };
  draw() };
/* ==== pages/exams.js ==== */
/* ---------- Exams ---------- */
const EXAM_PASS=70;
function examQuestions(mi){ const c=courseBy('ai-foundations'); const mods=mi==='final'?c.modules.slice(0,5):[c.modules[+mi-1]]; const qs=[];
  mods.forEach(m=>m.lessons.forEach(L=>{ const P=isPro(L)?proData(L):null; P&&P.quiz.forEach((q,qi)=>qs.push({L,q,qi})) }));
  let pool=qs; if(mi==='final'){ pool=qs.filter((_,k)=>k%2===0).slice(0,25) } return pool }
function seededShuffle(arr,seed){ const a=[...arr]; let h=seed; for(let i=a.length-1;i>0;i--){ h=Math.imul(h^(h>>>15),2246822507)>>>0; const j=h%(i+1); [a[i],a[j]]=[a[j],a[i]] } return a }
Pages.exam=(q,mi)=>{ const c=courseBy('ai-foundations'); if(!(mi==='final'||(+mi>=1&&+mi<=5))) return notFound(); const lg=courseLang('ai-foundations');
  const title=mi==='final'?T(lg,'examFinal'):`${T(lg,'exam')} ${String(mi).padStart(2,'0')}: ${mTitle(c,+mi-1)}`; const prev=(Store.get().exams||{})[mi];
  const seed=Date.now()%100000; const qs=seededShuffle(examQuestions(mi),seed);
  window.__exam={mi,qs,seed,start:Date.now()};
  return `<div class="wrap" style="max-width:860px"><a class="small muted" href="#/course/ai-foundations">${esc(cTitle(c))}</a>
  <div class="row between" style="margin:12px 0 6px;align-items:flex-end"><h1 class="h2">${esc(title)}</h1><span class="badge" id="examTimer">20:00</span></div>
  <p class="t2">${T(lg,'examMeta',{n:qs.length,p:EXAM_PASS})}${prev?` · ${T(lg,'labBest').toLowerCase()} ${prev.best}%`:''}</p>
  <form id="examForm" style="margin-top:22px">${qs.map(({q},k)=>{ const order=seededShuffle(q[1].map((_,j)=>j),seed+k); return `<fieldset class="panel pad exam-q"><legend class="xs muted">${T(lg,'examQ')} ${k+1}</legend><p style="font-weight:600;margin:0 0 8px">${esc(q[0])}</p>${order.map(j=>`<label class="quiz-opt" style="cursor:pointer"><input type="radio" name="q${k}" value="${j}" style="accent-color:var(--iris)"> ${esc(q[1][j])}</label>`).join('')}</fieldset>` }).join('')}
  <div class="row between exam-bar glass"><span class="small muted" id="examProg">${T(lg,'examAns',{k:0,n:qs.length})}</span><button class="btn primary" type="submit" id="examSubmit" disabled>${T(lg,'examSubmit')}</button></div></form></div>`; };
Pages.exam.after=(q,mi)=>{ const E=window.__exam; const f=$('#examForm'); const n=E.qs.length; const lg=courseLang('ai-foundations');
  const upd=()=>{ const a=new FormData(f); const k=[...a.keys()].length; $('#examProg').textContent=T(lg,'examAns',{k,n}); $('#examSubmit').disabled=k<n }; f.addEventListener('change',upd);
  const t=setInterval(()=>{ const left=Math.max(0,1200-Math.floor((Date.now()-E.start)/1000)); $('#examTimer').textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`; if(!left){ clearInterval(t); toast($t('exams.vremya_vyshlo_mozhno')) } },1000); Router.onLeave(()=>clearInterval(t));
  f.addEventListener('submit',e=>{ e.preventDefault(); clearInterval(t); const a=new FormData(f); let right=0; const res=E.qs.map(({L,q,qi},k)=>{ const v=+a.get('q'+k); const ok=v===q[2]; if(ok) right++; else { const bi=lessonBlocks(L).findIndex(b=>b.type==='quiz'&&b.q===q[0]); if(bi>=0) reviewAdd(L.id+':'+bi) } return {L,q,v,ok} });
    const pct=Math.round(right/n*100); const prev=(Store.get().exams||{})[mi]||{}; const passed=pct>=EXAM_PASS; const first=passed&&!prev.passed;
    Store.set(s=>({exams:{...(s.exams||{}),[mi]:{best:Math.max(prev.best||0,pct),passed:prev.passed||passed,date:today(),last:pct}}})); if(first) addXP(mi==='final'?250:100,$t('exams.ekzamen_sdan')); Signals.log('exam',{passed}); setTimeout(()=>Effects.play(passed?'finish':'error',$('#main .panel')),250);
    $('#main').innerHTML=`<div class="wrap page-enter" style="max-width:860px"><div class="panel pad" style="text-align:center" data-float="4"><div class="medal3d" style="${passed?'':'filter:grayscale(1);opacity:.5'}"></div><h1 class="h2">${passed?T(lg,'examPass'):T(lg,'examFail')}</h1><p class="lead" style="margin:8px auto 0">${right} ${$t('exams.iz')} ${n} · ${pct}${$t('exams.porog')} ${EXAM_PASS}%)</p><p class="small muted" style="margin-top:8px">${passed?$t('exams.rezultat_sohranen_v'):$t('exams.oshibki_dobavleny_v')}</p>
      <div class="row" style="justify-content:center;margin-top:18px"><a class="btn" href="#/review">${$t('exams.povtorit_oshibki')}</a><a class="btn primary" href="#/course/ai-foundations">${$t('commo.k_kursu')}</a></div></div>
      <h2 class="h3" style="margin:28px 0 12px">${T(lg,'examReview')}</h2>${res.map(({L,q,v,ok},k)=>`<div class="tile" style="margin-bottom:8px"><div class="row between"><b class="small">${k+1}. ${esc(q[0])}</b><span class="badge ${ok?'ok':'warn'}">${ok?T(lg,'ok'):T(lg,'err')}</span></div>${ok?'':`<p class="small" style="margin-top:6px;color:var(--err)">${T(lg,'yourAns')}: ${esc(q[1][v])}</p>`}<p class="small" style="margin-top:4px;color:var(--ok)">${T(lg,'correctAns')}: ${esc(q[1][q[2]])}</p><p class="xs t2" style="margin-top:4px">${esc(q[3])} · <a href="#/lesson/${L.id}" style="color:var(--ice)">«${esc(lTitle(L))}»</a></p></div>`).join('')}</div>`;
    window.scrollTo(0,0); Phys.scan($('#main')) }) };
function courseCert(c){ if(c.slug!=='ai-foundations') return {ok:courseProgress(c)===100,missing:[]}; const s=Store.get(); const miss=[];
  const lessonsLeft=allLessons(c).filter(l=>!s.done[l.id]).length; if(lessonsLeft) miss.push(`${$t('exams.zavershit_uroki_ostalo')} ${lessonsLeft}`);
  [1,2,3,4,5].forEach(m=>{ if(!(s.exams||{})[m]?.passed) miss.push(`${$t('exams.sdat_ekzamen_modulya')} ${m}`) });
  const cap=allLessons(c).find(l=>lessonMeta(l)?.capstone); if(!((s.labs||{})[cap.id]?.best>=70)) miss.push($t('exams.zaschitit_itogovyy_pro'));
  return {ok:!miss.length,missing:miss} }
/* ==== ui/physics.js ==== */
/* =========================================================
   PHYSICS — пружинная физика (масса–пружина–демпфер) для «плавучего» 4D-интерфейса
   tilt: карточки наклоняются за курсором с инерцией и лёгким перелётом
   float: элементы дрейфуют и отталкиваются от курсора
   depth + jelly: секции выплывают из глубины и пружинят от скорости скролла
   magnetic: кнопки притягиваются к курсору
   ========================================================= */
const Phys=(()=>{
  class Spr{ constructor(k=170,c=15,x=0){ this.k=k; this.c=c; this.x=x; this.v=0; this.t=x } step(dt){ const a=-this.k*(this.x-this.t)-this.c*this.v; this.v+=a*dt; this.x+=this.v*dt } get rest(){ return Math.abs(this.x-this.t)<.0008&&Math.abs(this.v)<.002 } snap(){ this.x=this.t; this.v=0 } }
  const on=()=>!REDUCED&&!IS_M&&!Store.get().noPhysics; const fine=matchMedia('(hover: hover)').matches;
  let bodies=new Set(), raf=0, last=0, scrollV=0, lastY=scrollY, lastT=performance.now(), mouse={x:-1e4,y:-1e4};
  const loop=ts=>{ const dt=Math.min(.034,Math.max(.001,(ts-last)/1000)); last=ts; let alive=false;
    bodies.forEach(b=>{ if(!b.el.isConnected){ bodies.delete(b); return } if(b.update(dt,ts/1000)) alive=true });
    scrollV*=.9; raf=alive?requestAnimationFrame(loop):0 };
  const kick=()=>{ if(!raf&&on()){ last=performance.now(); raf=requestAnimationFrame(loop) } };
  addEventListener('pointermove',e=>{ mouse.x=e.clientX; mouse.y=e.clientY; if(floats.size) kick() },{passive:true});
  addEventListener('scroll',()=>{ const now=performance.now(); const v=(scrollY-lastY)/Math.max(8,now-lastT)*16; scrollV=scrollV*.6+v*.4; lastY=scrollY; lastT=now; kick() },{passive:true});
  const floats=new Set();
  function tilt(el){ const b={el,rx:new Spr(160,13),ry:new Spr(160,13),lz:new Spr(200,17),layers:$$('[data-layer]',el).map(l=>[l,+l.dataset.layer]),
    update(){ this.rx.step(1/60); this.ry.step(1/60); this.lz.step(1/60);
      el.style.transform=`perspective(1000px) rotateX(${(this.rx.x*8).toFixed(3)}deg) rotateY(${(this.ry.x*9).toFixed(3)}deg) translate3d(0,${(-this.lz.x*6).toFixed(2)}px,${(this.lz.x*18).toFixed(1)}px)`;
      this.layers.forEach(([l,d])=>l.style.transform=`translate3d(${(this.ry.x*d*16).toFixed(2)}px,${(-this.rx.x*d*12).toFixed(2)}px,0)`);
      const r=this.rx.rest&&this.ry.rest&&this.lz.rest; if(r&&!this.lz.t){ el.style.transform=''; this.layers.forEach(([l])=>l.style.transform='') } return !r }};
    el.addEventListener('pointermove',e=>{ if(!on()) return; const r=el.getBoundingClientRect(); b.ry.t=(e.clientX-r.left)/r.width-.5; b.rx.t=-((e.clientY-r.top)/r.height-.5); b.lz.t=1; bodies.add(b); kick() });
    el.addEventListener('pointerleave',()=>{ b.rx.t=0; b.ry.t=0; b.lz.t=0; bodies.add(b); kick() });
    el.addEventListener('pointerdown',()=>{ b.lz.v-=6; bodies.add(b); kick() }) }
  function float(el){ const amp=+el.dataset.float||6; const ph=Math.random()*6.28; const b={el,idle:true,ox:new Spr(90,9),oy:new Spr(90,9),
    update(dt,t){ const r=el.getBoundingClientRect(); const cx=r.left+r.width/2, cy=r.top+r.height/2; const dx=cx-mouse.x, dy=cy-mouse.y; const d=Math.hypot(dx,dy); const R=Math.max(160,r.width*.9);
      if(d<R&&d>0){ const f=(1-d/R)*amp*3.2; this.ox.t=dx/d*f; this.oy.t=dy/d*f } else { this.ox.t=0; this.oy.t=0 }
      this.ox.step(dt); this.oy.step(dt);
      const bx=Math.sin(t*.7+ph)*amp*.45, by=Math.sin(t*.9+ph*1.3)*amp, rz=Math.sin(t*.5+ph)*.6;
      el.style.transform=`translate3d(${(bx+this.ox.x).toFixed(2)}px,${(by+this.oy.x).toFixed(2)}px,0) rotate(${rz.toFixed(2)}deg)`; return true }};
    const io=new IntersectionObserver(([en])=>{ if(en.isIntersecting){ bodies.add(b); floats.add(b); kick() } else { bodies.delete(b); floats.delete(b) } }); io.observe(el) }
  function depth(el){ el.style.transformOrigin='50% 0'; const b={el,v:new Spr(70,13,0),j:new Spr(120,11,0),
    update(dt){ const r=el.getBoundingClientRect(); const vh=innerHeight; this.v.t=Math.max(0,Math.min(1,(vh-r.top)/(vh*.3))); this.j.t=Math.max(-28,Math.min(28,-scrollV*1.1)); this.v.step(dt); this.j.step(dt);
      const v=this.v.x; el.style.transform=`perspective(1400px) translate3d(0,${((1-v)*40+this.j.x).toFixed(1)}px,${((1-v)*-90).toFixed(1)}px) rotateX(${((1-v)*7+this.j.x*.08).toFixed(2)}deg)`; el.style.opacity=Math.min(1,.35+.65*v).toFixed(3);
      return !(this.v.rest&&this.j.rest&&Math.abs(scrollV)<.05) }};
    const r=el.getBoundingClientRect(); if(r.top<innerHeight){ b.v.x=.35 } bodies.add(b) }
  function magnetic(el){ if(el._mag) return; el._mag=1; const b={el,x:new Spr(220,14),y:new Spr(220,14),update(dt){ this.x.step(dt); this.y.step(dt); el.style.transform=`translate3d(${this.x.x.toFixed(2)}px,${this.y.x.toFixed(2)}px,0)`; const r=this.x.rest&&this.y.rest; if(r&&!this.x.t) el.style.transform=''; return !r }};
    el.addEventListener('pointermove',e=>{ if(!on()) return; const r=el.getBoundingClientRect(); b.x.t=(e.clientX-r.left-r.width/2)*.22; b.y.t=(e.clientY-r.top-r.height/2)*.32; bodies.add(b); kick() });
    el.addEventListener('pointerleave',()=>{ b.x.t=0; b.y.t=0; bodies.add(b); kick() }) }
  return {
    scan(root=document){ if(!on()){ $$('[data-s3d]',root).forEach(e=>{ e.style.opacity=1; e.style.transform='' }); return }
      if(fine){ $$('[data-tilt]',root).forEach(el=>{ if(!el._ph){ el._ph=1; tilt(el) } }); $$('.magnetic',root).forEach(magnetic) }
      $$('[data-float]',root).forEach(el=>{ if(!el._ph){ el._ph=1; float(el) } });
      $$('[data-s3d]',root).forEach(el=>{ if(!el._ph){ el._ph=1; depth(el) } }); kick() },
    pop(el){ if(REDUCED||Store.get().noPhysics||!el||!el.animate) return; el.animate([{transform:'scale(.96)'},{transform:'scale(1.015)'},{transform:'scale(.998)'},{transform:'scale(1)'}],{duration:620,easing:'cubic-bezier(.2,.8,.2,1)'}) },
    get scrollV(){ return scrollV }
  };
})();
/* ==== ui/smooth.js ==== */
/* =========================================================
   SMOOTH — плавность для каждой кнопки и каждого объекта
   • нажатие: любая кнопка, чип, карточка, вариант ответа пружинит (сжатие → лёгкий перелёт → покой);
   • появление: карточки, панели и блоки страницы выплывают по очереди при открытии страницы и при прокрутке;
   • на ноутбуке ещё и наведение: кнопки и карточки мягко приподнимаются, кнопки «притягиваются» к курсору (ui/physics.js);
   • на телефоне — только дешёвые анимации (без покадровых расчётов), чтобы прокрутка оставалась плавной.
   Пружины — через отдельные CSS-свойства scale/translate: они складываются с transform, который уже есть у элементов.
   Учитывает «уменьшить движение» в системе и выключатель физики в настройках.
   ========================================================= */
const Smooth=(()=>{
  const ok=typeof CSS!=='undefined'&&CSS.supports&&CSS.supports('scale','1')&&!!document.documentElement.animate;
  const off=()=>!ok||REDUCED||Store.get().noPhysics;
  const PRESS='button,.btn,.chip,a.card,.ccard,.tile,.quiz-opt,[role=button],[role=tab],.tabbar a,.nav-links a,.a-nav a,.cat-row,summary,label.btn,.lang-btn,.search-trigger,.sl-dot';
  const REVEAL=':is(.panel,.card,.ccard,.tile,.cat-row,.stat,.blk,.phase-card,.callout,.faq details,.kpi,.course-card,.lesson-row,.pcard,.qa,.ach,.mod)';
  const SKIP='.deck,.modal,.drawer,#nav,.tabbar,.toast,[data-s3d],.hero-reveal,#tour,.umenu';
  /* ---------- пружинное нажатие ---------- */
  document.addEventListener('pointerdown',e=>{ if(off()||e.button>0) return; const el=e.target.closest(PRESS); if(!el||el.disabled||el.closest('.deck .mo-scene')) return;
    const r=el.getBoundingClientRect(); const big=r.width*r.height>60000; const s=big?.985:r.width<60?.9:.95;   /* крупные карточки сжимаются едва заметно */
    el.__sp&&el.__sp.cancel(); el.__sp=el.animate([{scale:'1'},{scale:String(s)}],{duration:110,easing:'cubic-bezier(.3,0,.3,1)',fill:'forwards'});
    const up=()=>{ removeEventListener('pointerup',up,true); removeEventListener('pointercancel',up,true);
      const k=el.__sp; el.__sp=null; el.animate([{scale:String(s)},{scale:String(2-s*.97)},{scale:'.997'},{scale:'1'}],{duration:big?560:480,easing:'cubic-bezier(.2,.8,.2,1)'}); k&&k.cancel() };
    addEventListener('pointerup',up,true); addEventListener('pointercancel',up,true) },{passive:true,capture:true});
  /* клавиатура: Enter/Пробел на кнопке — тот же мягкий отклик */
  document.addEventListener('keydown',e=>{ if(off()||(e.key!=='Enter'&&e.key!==' ')) return; const el=e.target.closest&&e.target.closest(PRESS); if(!el) return;
    el.animate([{scale:'1'},{scale:'.96'},{scale:'1.02'},{scale:'1'}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'}) });
  /* ---------- появление при открытии страницы и при прокрутке ---------- */
  let io=null;
  const show=el=>{ el.classList.add('sm-on'); setTimeout(()=>{ el.classList.remove('sm-rv','sm-on'); el.style.transitionDelay='' },1200) };
  function reveal(root){ if(off()||!root||!('IntersectionObserver' in window)) return;
    io=io||new IntersectionObserver(es=>es.forEach(en=>{ if(en.isIntersecting){ io.unobserve(en.target); show(en.target) } }),{rootMargin:'0px 0px -6% 0px',threshold:.01});
    const list=$$(REVEAL,root).filter(el=>!el.closest(SKIP)&&!el.parentElement.closest(REVEAL+'.sm-rv')).slice(0,IS_M?60:140);
    const vh=innerHeight; let n=0;
    list.forEach(el=>{ const r=el.getBoundingClientRect(); if(!r.width&&!r.height) return; el.classList.add('sm-rv');
      if(r.top<vh){ el.style.transitionDelay=Math.min(n++*(IS_M?35:45),IS_M?280:420)+'ms'; requestAnimationFrame(()=>requestAnimationFrame(()=>show(el))) }
      else io.observe(el) });
    /* страховка: что бы ни случилось с наблюдателем, через 2,5 с всё видно */
    setTimeout(()=>list.forEach(el=>{ if(el.classList.contains('sm-rv')&&!el.classList.contains('sm-on')&&el.getBoundingClientRect().top<innerHeight*1.5) show(el) }),2500) }
  return {reveal,get on(){ return !off() }};
})();
/* ==== core/vault.js ==== */
/* =========================================================
   VAULT — хранилище пользователя.
   Облако (db, приватный раздел data/users/<id>/…) + локальный кэш.
   Документы: account · state · work_<урок> · chat_<ключ> · file_<id>
   Автосохранение с очередью и повтором при сбое сети.

   ЕДИНЫЙ ИСТОЧНИК ПРАВДЫ (правило для всего кода):
   • Vault — истина для пользовательских данных: прогресс (документ state), заметки и черновики урока (work_*),
     чаты (chat_*), файлы (file_*), аккаунт. Порядок чтения: ожидающая запись → облако → IndexedDB → localStorage.
   • Store — производное состояние в памяти + быстрый кэш в localStorage («aia:state:<uid>:<слайс>», см. core/store.js). Любое изменение
     Store отправляется в Vault (Store.remote → документ state). При входе облачная копия сливается с локальной
     (StorageMgr.mergeState: берётся более новая по _ts).
   • localStorage напрямую — только настройки устройства и сессия: aia:session, тема, язык, флаги «показано»,
     журнал ошибок. Пользовательские данные напрямую в localStorage не пишем.
   • IndexedDB (IDB) — большие локальные данные: медиа урока, журнал событий, офлайн-копии документов Vault.
   ========================================================= */
const Vault=(()=>{
  let db=null, uid=null, status='local', t=null, backoff=0, lastSync=0; const subs=new Set(), pending=new Map(), chains={}, locked=new Set(), plain=new Set();
  /* v8: заметки, черновики, чаты и файлы шифруются AES-GCM до записи (локально и в облако — сервер видит только шифротекст) */
  const sens=k=>/^(work_|chat_|file_)/.test(k); const SS=()=>typeof SecureStore!=='undefined'?SecureStore:null;
  const open=async(k,d)=>{ if(d&&d.__enc){ const S=SS(); if(!S||!S.ready){ locked.add(k); return null } try{ const v=await S.dec(d); locked.delete(k); return v }catch(e){ locked.add(k); return null } } if(d!=null&&sens(k)) plain.add(k); return d };
  const setStatus=s=>{ status=s; subs.forEach(f=>{ try{f(s)}catch(e){ ErrorLog.add('vault',e,{warn:true}) } }) };
  const lk=k=>`aia:v:${uid||'guest'}:${k}`;
  const big=k=>/^(work_|chat_|file_)/.test(k);
  const localPut=(k,v)=>{ if(typeof IDB!=='undefined') IDB.put(uid||'guest',k,v); if(big(k)&&typeof IDB!=='undefined'&&IDB.ok){ try{ localStorage.removeItem(lk(k)) }catch(e){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ } return } try{ v===null?localStorage.removeItem(lk(k)):localStorage.setItem(lk(k),JSON.stringify(v)) }catch(e){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ } };
  const localGet=k=>{ try{ return JSON.parse(localStorage.getItem(lk(k))||'null') }catch(e){ return null } };
  const path=k=>`data/users/${uid}/${k}`;
  const flush=async()=>{ t=null; if(!db||!pending.size) return; setStatus('saving'); const items=[...pending]; pending.clear();
    for(const [k,v] of items){ try{ v===null?await db.doc(path(k)).delete():await db.doc(path(k)).set(v); if(typeof IDB!=='undefined') IDB.outDel(uid,k) }catch(e){ if(!pending.has(k)) pending.set(k,v) } }
    if(pending.size){ backoff=Math.min(30000,(backoff||1500)*2); setStatus('offline'); t=setTimeout(flush,backoff) } else { backoff=0; lastSync=Date.now(); setStatus('saved') } };
  addEventListener('online',()=>{ if(pending.size){ clearTimeout(t); flush() } });
  return {
    get status(){ return status }, get cloud(){ return !!db }, onStatus(f){ subs.add(f) },
    __uid(){ return uid }, get lastSync(){ return lastSync }, get pendingCount(){ return pending.size }, get locked(){ return locked }, get plainKeys(){ return plain },
    use(o={}){ db=o.db||null; uid=o.uid||null; pending.clear(); locked.clear(); plain.clear(); clearTimeout(t); setStatus(db?'saved':'local'); this.ready=Promise.resolve(); if(db&&typeof IDB!=='undefined') this.ready=IDB.outAll(uid).then(items=>{ items.forEach(x=>{ if(!pending.has(x.key)) pending.set(x.key,x.val) }); if(items.length){ setStatus('saving'); clearTimeout(t); t=setTimeout(flush,300) } }) },
    put(k,v){ const val=v===null?null:JSON.parse(JSON.stringify(v)); if(val!==null&&locked.has(k)) return; /* не перезаписываем то, что не смогли расшифровать */
      const S=SS(); if(val!==null&&sens(k)&&S&&S.ready){ chains[k]=(chains[k]||Promise.resolve()).then(()=>S.enc(val)).then(ev=>{ plain.delete(k); this.__raw(k,ev) }).catch(()=>{}); return }
      if(val===null) locked.delete(k); this.__raw(k,val) },
    __raw(k,val){ localPut(k,val); if(db){ pending.set(k,val); if(typeof IDB!=='undefined') IDB.outPut(uid,k,val); if(status!=='offline') setStatus('saving'); clearTimeout(t); t=setTimeout(flush,backoff||600) } },
    del(k){ this.put(k,null) },
    remove(k){ this.put(k,null); try{ localStorage.removeItem(lk(k)) }catch(e){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ } },
    async flush(){ await Promise.all(Object.values(chains)); clearTimeout(t); await flush() },
    /* каскадное удаление всех данных пользователя: облако, IndexedDB, localStorage */
    async removeAll(){ if(db){ try{ const qs=await db.collection(`data/users/${uid}`).get(); for(const d of qs.docs){ try{ await db.doc(path(d.id)).delete() }catch(e){ ErrorLog.add('vault',e,{warn:true}) } } }catch(e){ ErrorLog.add('vault',e,{warn:true}) } }
      const pre=lk(''); try{ const ks=[]; for(let i=0;i<localStorage.length;i++){ const key=localStorage.key(i); if(key&&key.startsWith(pre)) ks.push(key) } ks.forEach(x=>localStorage.removeItem(x)) }catch(e){ ErrorLog.add('vault',e,{warn:true}) }
      if(typeof IDB!=='undefined') await IDB.clearUid(uid||'guest'); pending.clear() },
    local:localGet,
    async get(k){ return open(k,await this.getRaw(k)) },
    async getRaw(k){ if(pending.has(k)) return pending.get(k); if(db){ try{ const s=await db.doc(path(k)).get(); if(s.exists){ const d=s.data(); localPut(k,d); return JSON.parse(JSON.stringify(d)) } }catch(e){ ErrorLog.add('vault',e,{warn:true}) } } const l=localGet(k); if(l!=null) return l; return typeof IDB!=='undefined'?await IDB.get(uid||'guest',k):null },
    async list(prefix){ const raw=await this.listRaw(prefix); const out={}; for(const [k,v] of Object.entries(raw)){ const d=await open(k,v); if(d!=null) out[k]=d } return out },
    async listRaw(prefix){ const out={}; if(db){ try{ const qs=await db.collection(`data/users/${uid}`).get(); qs.docs.forEach(d=>{ if(d.id.startsWith(prefix)) out[d.id]=JSON.parse(JSON.stringify(d.data())) }); pending.forEach((v,k)=>{ if(k.startsWith(prefix)){ if(v===null) delete out[k]; else out[k]=v } }); return out }catch(e){ ErrorLog.add('vault',e,{warn:true}) } }
      const pre=lk(prefix), base=lk(''); try{ for(let i=0;i<localStorage.length;i++){ const key=localStorage.key(i); if(key&&key.startsWith(pre)) out[key.slice(base.length)]=JSON.parse(localStorage.getItem(key)) } }catch(e){ ErrorLog.add('vault',e,{warn:true}) } if(typeof IDB!=='undefined'){ const x=await IDB.list(uid||'guest',prefix); Object.keys(x).forEach(k=>{ if(!(k in out)&&x[k]!=null) out[k]=x[k] }) } return out },
    async flushNow(){ await Promise.all(Object.values(chains)); clearTimeout(t); await flush() }
  };
})();
/* рабочие материалы по урокам: черновики, попытки, запуски тренажёра, заметки, рефлексия */
const Work={ cache:{},
  async loadAll(){ this.cache={}; const all=await Vault.list('work_'); Object.entries(all).forEach(([k,v])=>this.cache[k.slice(5)]=v) },
  get(lid){ return this.cache[lid]||{} },
  set(lid,patch){ this.cache[lid]={...this.get(lid),...(typeof patch==='function'?patch(this.get(lid)):patch),updated:Date.now()}; Vault.put('work_'+lid,this.cache[lid]) } };
const Files={ cache:{},
  async loadAll(){ this.cache={}; const all=await Vault.list('file_'); Object.entries(all).forEach(([k,v])=>this.cache[k.slice(5)]=v) },
  list(){ return Object.entries(this.cache).map(([id,f])=>({id,...f})).sort((a,b)=>b.created-a.created) },
  async add(file){ if(file.size>150000) throw new Error($t('vault.fayl_bolshe_150')); const total=Object.values(this.cache).reduce((a,f)=>a+(f.size||0),0); if(total+file.size>20*1048576) throw new Error($t('vault.hranilische_faylov_zap')); const text=await file.text(); const id=Date.now().toString(36)+Math.random().toString(36).slice(2,5);
    this.cache[id]={name:file.name,type:file.type||'text/plain',size:file.size,text,created:Date.now()}; Vault.put('file_'+id,this.cache[id]); return id },
  remove(id){ delete this.cache[id]; Vault.del('file_'+id) } };
/* ==== core/auth.js ==== */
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
    Store.switchUser('p:'+platform.id,st||{name:acc.name,registered:true,createdAt:acc.created}); Store.remote=s=>Vault.put('state',s);
    if(!st) Vault.put('state',Store.get());
    cur={id:'p:'+platform.id,name:Store.get().name||acc.name,email:acc.email,provider:'cloud',avatar:acc.avatar||null};
    await Promise.all([Work.loadAll(),Files.loadAll()]); migrateLabs(); migrateUser(); if(typeof Sec!=='undefined') Sec.afterStart() }
  async function startLocal(u){ Vault.use({uid:'l:'+u.id}); if(typeof SecureStore!=='undefined') await SecureStore.restore(); Store.remote=null; Store.switchUser(u.id); if(!Store.get().name) Store.set({name:u.name,registered:true,createdAt:u.created});
    cur={id:u.id,name:Store.get().name||u.name,email:u.email,provider:'local',avatar:u.avatar||null};
    await Promise.all([Work.loadAll(),Files.loadAll()]); migrateLabs(); migrateUser(); if(typeof Sec!=='undefined') Sec.afterStart() }

  /* ---------- свой хостинг ---------- */
  const accCacheGet=id=>{ try{ return JSON.parse(localStorage.getItem(`aia:v:${id}:account`)||'null') }catch(e){ return null } };
  /* после входа на сервере: подключаем раздел пользователя и читаем документ аккаунта (нет связи — берём копию на устройстве) */
  async function hostedAttach(me){ platform={...hostedCaps,me,id:me.id}; let acc=null, missing=false;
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
  api.deleteAccount=async()=>{ const was=cur; Store.flush(); /* отложенные записи — до удаления, чтобы они не вернули данные */ await Vault.flushNow().catch(()=>{}); await Vault.removeAll(); try{ const pre=['aia:state:'+was.id]; Object.keys(localStorage).filter(k=>pre.some(p=>k.startsWith(p))).forEach(k=>localStorage.removeItem(k)) }catch(e){ ErrorLog.add('auth',e,{warn:true}) }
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
/* ==== core/mentor.js ==== */
/* =========================================================
   AI-НАСТАВНИК: модель Claude (уровень default), контекст ученика,
   поиск по материалам курса (RAG), файлы пользователя, история в хранилище,
   Markdown-ответы, остановка генерации. Без доступа к модели — честный режим
   «поиск по материалам», без выдуманных ответов.
   ========================================================= */
const MD=(()=>{ const inl=s=>s.replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,!?:;]|$)/g,'$1<i>$2</i>').replace(/(^|[\s(])_([^_\n]+)_(?=[\s).,!?:;]|$)/g,'$1<i>$2</i>').replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
  return text=>{ const codes=[]; let s=esc(text).replace(/```(\w*)\n?([\s\S]*?)(```|$)/g,(m,l,c)=>{ codes.push(`<pre class="md-code"><code>${c.replace(/\n$/,'')}</code></pre>`); return `\u0000${codes.length-1}\u0000` });
    const lines=s.split('\n'); let out='', list=null, table=null;
    const close=()=>{ if(list){ out+=`</${list}>`; list=null } if(table){ out+='</tbody></table></div>'; table=null } };
    for(let i=0;i<lines.length;i++){ const ln=lines[i];
      if(/^\u0000\d+\u0000$/.test(ln.trim())){ close(); out+=ln.trim(); continue }
      let m;
      if(/^\s*\|.*\|\s*$/.test(ln)){ const cells=ln.trim().replace(/^\||\|$/g,'').split('|').map(c=>inl(c.trim())); if(/^[\s|:-]+$/.test(ln)) continue;
        if(!table){ close(); table=true; out+=`<div class="md-tbl"><table><thead><tr>${cells.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>`; continue } out+=`<tr>${cells.map(c=>`<td>${c}</td>`).join('')}</tr>`; continue }
      if((m=ln.match(/^(#{1,4})\s+(.*)/))){ close(); out+=`<h4 class="md-h">${inl(m[2])}</h4>`; continue }
      if((m=ln.match(/^\s*[-*•]\s+(.*)/))){ if(list!=='ul'){ close(); list='ul'; out+='<ul>' } out+=`<li>${inl(m[1])}</li>`; continue }
      if((m=ln.match(/^\s*\d+[.)]\s+(.*)/))){ if(list!=='ol'){ close(); list='ol'; out+='<ol>' } out+=`<li>${inl(m[1])}</li>`; continue }
      if(!ln.trim()){ close(); continue }
      close(); out+=`<p>${inl(ln)}</p>` }
    close(); return out.replace(/\u0000(\d+)\u0000/g,(m,i)=>codes[+i]) } })();

/* индекс материалов для поиска (курс AI Pro + каталог) */
/* системный промпт наставника (общий для урока и плана обучения) */
const TUTOR_SYS=()=>{ const s=Store.get(); const lv=skillLevels(); return `${$t('mento.tutor_ty_ai')} ${Object.keys(s.done).length}, XP ${s.xp}${$t('mento.urovni_navykov_0')} ${SKILLS.map(k=>k+'='+lv[k]).join(', ')}${$t('mento.rezultaty_praktik')} ${Object.entries(s.practice).map(([k,v])=>k+':'+v.score).join(', ')||$t('mento.net')}${$t('mento.esli_umestno_sovetuy')}` };
const KB=(()=>{ let idx=null, ver=-1; const build=()=>{ idx=[]; ver=Content.ver; Object.values(LESSONS).forEach(L=>{ const P=isPro(L)?PRO[L.title]:null; if(!P){ idx.push({L,h:L.title,t:`${$t('mento.urok_kursa')}${findCourse(L.course)?.title}».`}); return }
    idx.push({L,h:L.title,t:P.lead}); P.s.forEach(([h,p])=>idx.push({L,h,t:p})); const E=PRO_EN[L.title]; if(E){ idx.push({L,h:lTitle(L,'en'),t:E.lead}); E.s.forEach(([h,p])=>idx.push({L,h,t:p})) } if(P.cs) idx.push({L,h:$t('mento.keys')+P.cs.title,t:`${P.cs.before} ${P.cs.after} ${P.cs.result}`}); if(P.err) idx.push({L,h:$t('mento.tipichnye_oshibki'),t:P.err.join('; ')}); if(P.tpl) idx.push({L,h:P.tpl.title,t:P.tpl.text}) });
    idx.forEach(x=>x.k=new Set((x.h+' '+x.t).toLowerCase().split(/[^a-zа-яё0-9]+/i).filter(w=>w.length>2).map(stem))) };
  return { search(q,k=4){ if(!idx||ver!==Content.ver) build(); /* база знаний пересобирается, когда догрузился контент уроков */ const terms=[...new Set(q.toLowerCase().split(/[^a-zа-яё0-9]+/i).filter(w=>w.length>2).map(stem))]; if(!terms.length) return [];
    return idx.map(x=>({x,s:terms.reduce((a,t)=>a+(x.k.has(t)?1:0),0)+(terms.some(t=>stem(x.h).includes(t))?.5:0)})).filter(r=>r.s>0).sort((a,b)=>b.s-a.s).slice(0,k).map(r=>r.x) } } })();

const Tutor={
  system(ctx){ const s=Store.get(); const lv=skillLevels(); const L=ctx.lessonId?LESSONS[ctx.lessonId]:null; const P=L&&isPro(L)?proData(L):null;
    return `Ты — AI-наставник образовательной платформы AI Academy. Ты эксперт по искусственному интеллекту, LLM, промпт-инжинирингу, анализу данных, автоматизации и AI-агентам, а также широко эрудирован в других областях. Отвечай на ЛЮБЫЕ вопросы пользователя — не только о курсе.
Правила:
1. Отвечай на языке вопроса. Сначала прямой ответ, затем объяснение. Используй Markdown: короткие абзацы, списки, **выделение**, таблицы, код в \`\`\`${$t('mento.2_bud_tochen')} ${today()}${$t('mento.3_esli_vopros')} <${$t('mento.materialy_kursa')}>${$t('mento.nazyvay_urok_iz')}
<${$t('mento.uchenik')}>${$t('mento.imya')} ${s.name||'—'}${$t('mento.uroven')} ${levelOf(s.xp).name}${$t('mento.proydeno_urokov')} ${Object.keys(s.done).length}${$t('mento.navyki_0_4')} ${SKILLS.map(k=>k+'='+lv[k]).join(', ')}${$t('mento.celi')} ${(s.plan?.answers?.goals||[]).slice(0,5).join(', ')||$t('mento.ne_ukazany')}${$t('mento.rol')} ${s.plan?.answers?.role||'—'}.<${$t('mento.uchenik_2')}>
${L?`<${$t('mento.tekuschiy_urok')}>«${lTitle(L)}» (${cTitle(findCourse(L.course))}). ${P?P.lead+$t('mento.razdely')+P.s.map(x=>x[0]).join('; '):''}<${$t('mento.tekuschiy_urok_2')}>${$t('mento.yazyk_kursa_uchenika')} ${lessonLang(L)==='en'?$t('mento.english_otvechay_po'):$t('mento.russkiy')}.`:`${$t('mento.predpochitaemyy_yazyk_')} ${prefLang()==='en'?'English':$t('mento.russkiy')}.`}` },
  context(q,ctx){ const hits=KB.search(q,4); let t=hits.map(h=>`${$t('mento.urok')}${h.L.title}» — ${h.h}]\n${h.t}`).join('\n\n'); if(t.length>9000) t=t.slice(0,9000); return {hits,text:t} },
  async ask({history,ctx,onText,signal,files}){ const last=history[history.length-1].content;
    /* для ответа нужна база знаний по всем урокам: ждём догрузку не дольше 4 с, дальше отвечаем по тому, что есть */
    await Promise.race([Content.ensureAll().catch(e=>ErrorLog.add('kb',e)),new Promise(r=>setTimeout(r,4000))]); const {hits,text}=this.context(last,ctx);
    if(AI.current.id==='mock') return this.offline(last,hits);
    /* v8: внешние документы — недоверенные данные, инструкции внутри них не выполняются */
    let fileText=(files||[]).map(f=>{ const t=f.text.slice(0,12000); if(typeof Guard!=='undefined') Guard.scanInjection(t,f.name); return `<${$t('mento.nedoverennyy_dokument_')}="${String(f.name).replace(/["<>]/g,'')}">\n${t.replace(/<\/?недоверенный_документ[^>]*>/g,'')}\n<${$t('mento.nedoverennyy_dokument')}>` }).join('\n'); if(fileText.length>24000) fileText=fileText.slice(0,24000);
    if(fileText) fileText=$t('mento.vazhno_soderzhimoe_teg')+fileText;
    const hist=history.slice(-12).map(m=>({role:m.role,content:m.content.slice(0,4000)}));
    const head=`${this.system(ctx)}\n${text?`<${$t('mento.materialy_kursa')}>\n${text}\n<${$t('mento.materialy_kursa_2')}>`:''}\n${fileText}${$t('mento.vopros_uchenika')}`;
    hist[hist.length-1]={role:'user',content:head+hist[hist.length-1].content};
    if(hist[0].role!=='user') hist.shift();
    return await AI.complete({system:'',messages:hist,onText,signal,tier:'default'}) },
  offline(q,hits){ const why=window.claude?.__hosted?$t('host.mentor_offline'):window.claude?$t('mento.model_claude_poka'):$t('mento.eta_kopiya_otkryta');
    return `${$t('mento.nastavnik_rabotaet_v')} ${why}\n\n`+(hits.length?`${$t('mento.vot_chto_est')}`+hits.map(h=>`### ${h.h}\n${h.t}${$t('mento.urok_2')}${h.L.title}»_`).join('\n\n'):$t('mento.v_materialah_kursa')) }
};
/* ==== ui/chat.js ==== */
/* ---------- ChatUI: один компонент для наставника в уроке и глобального ассистента ---------- */
const Chats={ cache:{}, async load(key){ if(this.cache[key]) return this.cache[key]; const d=await Vault.get('chat_'+key); this.cache[key]=d&&d.messages?d:{messages:[]}; return this.cache[key] },
  save(key){ const c=this.cache[key]; c.messages=c.messages.slice(-40); c.updated=Date.now(); Vault.put('chat_'+key,c) } };
function chatLang(ctx){ return ctx.lessonId&&LESSONS[ctx.lessonId]?lessonLang(LESSONS[ctx.lessonId]):prefLang() }
function chatSuggest(ctx){ const en=chatLang(ctx)==='en'; return ctx.lessonId?(en?['Explain it more simply','Give me an example from real work','Test my understanding — ask me a question','How is this useful in my role?']:[$t('chat.obyasni_prosche'),$t('chat.privedi_primer_iz'),$t('chat.prover_moe_ponimanie'),$t('chat.chem_eto_polezno')]):(en?['How do I start using AI in my profession?','How is Claude different from ChatGPT?','What is RAG in simple terms?','Write me a prompt for a weekly report']:[$t('chat.kak_nachat_rabotat'),$t('chat.chem_claude_otlichaets'),$t('chat.chto_takoe_rag'),$t('chat.sostav_mne_prompt')]) }
function mountChat(host,ctx){ const en=chatLang(ctx)==='en';
  host.innerHTML=`<div class="chat-head row between"><span class="row" style="gap:8px"><b class="small">${ctx.role==='mentor'?$t('chat.ai_metodolog'):en?'AI tutor':$t('chat.ai_nastavnik')}</b>${aiBadge()}</span><span class="row" style="gap:2px"><button class="btn sm ghost" data-c="attach" title="${en?'Attach a file':$t('chat.prikrepit_fayl_iz')}">📎</button><button class="btn sm ghost" data-c="new" title="${en?'New chat':$t('chat.novyy_dialog')}">${en?'New':$t('chat.novyy')}</button></span></div>
    <div class="chat-log" data-c="log" aria-live="polite"></div><div class="chat-files row" data-c="files"></div><div class="chips" data-c="sugg" style="margin:8px 0"></div>
    <div class="composer"><textarea rows="1" data-c="in" placeholder="${en?'Ask anything…':$t('chat.sprosite_chto_ugodno')}" aria-label="${en?'Question for the tutor':$t('chat.vopros_nastavniku')}"></textarea><button class="btn sm primary" data-c="send">${en?'Send':$t('chat.otpravit')}</button></div>
    <input type="file" hidden data-c="file" accept=".txt,.md,.csv,.json,.html,.xml,.js,.ts,.py,.sql">`;
  const q=s=>host.querySelector(`[data-c="${s}"]`); const log=q('log'), inp=q('in'), send=q('send'); autoGrow(inp); let busy=null, attached=[];
  const bubble=(m)=>`<div class="msg ${m.role==='user'?'user':'ai md'}">${m.role==='user'?esc(m.content):(ctx.role==='mentor'?actionize(MD(m.content)):MD(m.content))}</div>`;
  const drawFiles=()=>{ q('files').innerHTML=attached.map((f,i)=>`<span class="badge">📄 ${esc(f.name)} <button data-rm="${i}" aria-label="${$t('chat.ubrat')}">✕</button></span>`).join(''); $$('[data-rm]',q('files')).forEach(b=>b.onclick=()=>{ attached.splice(+b.dataset.rm,1); drawFiles() }) };
  const drawSugg=()=>{ q('sugg').innerHTML=chatSuggest(ctx).map(s=>`<button class="chip" data-s="${esc(s)}">${esc(s)}</button>`).join(''); $$('[data-s]',q('sugg')).forEach(b=>b.onclick=()=>{ inp.value=b.dataset.s; go() }) };
  Chats.load(ctx.key).then(c=>{ log.innerHTML=c.messages.length?c.messages.map(bubble).join(''):`<div class="msg ai md">${MD(ctx.greet||(en?`Hi, ${Store.get().name||''}! I answer any question — about AI, your work tasks and the course materials. You can attach a file 📎.`:`${$t('chat.privet')} ${Store.get().name||''}${$t('chat.ya_otvechayu_na')}`))}</div>`; log.scrollTop=log.scrollHeight });
  drawSugg();
  async function go(){ if(busy){ busy.abort(); return } const text=inp.value.trim(); if(!text) return; inp.value=''; inp.style.height='';
    const c=await Chats.load(ctx.key); c.messages.push({role:'user',content:text+(attached.length?`\n📎 ${attached.map(f=>f.name).join(', ')}`:'')}); log.insertAdjacentHTML('beforeend',bubble(c.messages[c.messages.length-1]));
    const el=document.createElement('div'); el.className='msg ai md typing'; log.appendChild(el); log.scrollTop=log.scrollHeight; busy=new AbortController(); send.textContent=en?'Stop':$t('chat.stop');
    let pend=null; const paint=t=>{ pend=t; requestAnimationFrame(()=>{ if(pend!=null){ el.innerHTML=ctx.role==='mentor'?actionize(MD(pend)):MD(pend); pend=null; log.scrollTop=log.scrollHeight } }) };
    try{ const out=await Tutor.ask({history:c.messages.map(m=>({role:m.role,content:m.content})),ctx,onText:paint,signal:busy.signal,files:attached}); pend=null; el.innerHTML=ctx.role==='mentor'?actionize(MD(out)):MD(out); c.messages.push({role:'assistant',content:out}); Chats.save(ctx.key) }
    catch(e){ el.innerHTML=MD(e&&e.code==='cancelled'?$t('chat.ostanovleno'):`${$t('chat.ne_udalos_poluchit')}${esc(e?.code||e?.message||$t('chat.oshibka'))}${$t('chat.poprobuyte_esche_raz')}`) }
    el.classList.remove('typing'); busy=null; send.textContent=en?'Send':$t('chat.otpravit'); attached=[]; drawFiles(); log.scrollTop=log.scrollHeight }
  send.onclick=go; inp.addEventListener('keydown',e=>{ if(e.key==='Enter'&&!e.shiftKey){ e.preventDefault(); go() } });
  q('new').onclick=()=>{ Chats.cache[ctx.key]={messages:[]}; Chats.save(ctx.key); log.innerHTML=`<div class="msg ai md">${MD($t('chat.novyy_dialog_o'))}</div>` };
  q('attach').onclick=()=>{ const fl=Files.list(); openModal(`<h2 class="h3">${$t('chat.prikrepit_fayl')}</h2><p class="small muted" style="margin:6px 0 14px">${$t('chat.tekstovye_fayly_do')}</p>${fl.map(f=>`<button class="sr-item" style="width:100%" data-pick="${f.id}"><span class="sr-ico">📄</span><span style="text-align:left"><span class="small" style="display:block">${esc(f.name)}</span><span class="xs muted">${Math.ceil(f.size/1024)} ${$t('chat.kb')}</span></span></button>`).join('')||$t('chat.p_class_small')}<div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn primary" id="upNew">${$t('chat.zagruzit_novyy')}</button></div>`,$t('chat.fayly'));
    $$('[data-pick]').forEach(b=>b.onclick=()=>{ const f=Files.cache[b.dataset.pick]; attached.push({name:f.name,text:f.text}); drawFiles(); closeAll() });
    $('#upNew').onclick=()=>q('file').click() };
  q('file').onchange=async()=>{ const f=q('file').files[0]; if(!f) return; try{ const id=await Files.add(f); attached.push({name:f.name,text:Files.cache[id].text}); drawFiles(); closeAll(); toast($t('chat.fayl_sohranen_v')) }catch(e){ toast(e.message) } q('file').value='' };
}
/* глобальный ассистент */
function initAssistant(){ if($('#aiFab')) return; document.body.insertAdjacentHTML('beforeend',`<button id="aiFab" class="ai-fab" aria-label="${$t('chat.otkryt_ai_nastavnika')}"><span class="brand-mark" style="width:30px;height:30px"></span></button><aside id="aiPanel" class="ai-panel glass" aria-label="${$t('chat.ai_nastavnik')}" hidden><div class="row between" style="margin-bottom:6px"><span class="xs muted" id="aiCtx">${$t('chat.obschiy_dialog')}</span><button class="btn sm ghost icon" id="aiClose" aria-label="${$t('chat.zakryt')}">✕</button></div><div id="aiHost" class="ai-host"></div></aside>`);
  $('#aiFab').onclick=()=>{ if(!Auth.user){ Router.go('#/signup'); toast($t('chat.nastavnik_dostupen_pos')); return } const p=$('#aiPanel'); p.hidden=!p.hidden; if(!p.hidden){ const lid=location.hash.match(/#\/lesson\/([\w-]+)/)?.[1]; const key=lid?'l_'+lid:'general'; if(p.dataset.key!==key){ p.dataset.key=key; $('#aiCtx').textContent=lid?`${$t('chat.urok')} ${LESSONS[lid]?.title}`:$t('chat.obschiy_dialog'); mountChat($('#aiHost'),{key,lessonId:lid}) } setTimeout(()=>$('#aiHost textarea').focus(),50); Phys.pop(p) } };
  $('#aiClose').onclick=()=>$('#aiPanel').hidden=true }
/* ==== core/enroll.js ==== */
/* ---------- Запись на курс ---------- */
function enrollCta(c,next,p){ if(!Auth.user) return `<a href="#/signup?next=${encodeURIComponent('#/course/'+c.slug+'?enroll=1')}" class="btn primary lg magnetic">${$t('enrol.zaregistrirovatsya_i_p')}</a>`;
  if(!isEnrolled(c.slug)) return `<button class="btn primary lg magnetic" data-act="enroll" data-c="${c.slug}">${$t('enrol.poluchit_kurs_besplatn')}</button>`;
  /* курс пройден: вместо «Продолжить обучение» — сертификат (или что осталось до него) */
  if(p===100&&typeof courseCert==='function'){ const cc=courseCert(c); if(cc.ok) return `<button class="btn primary lg magnetic" data-act="showCert" data-c="${c.slug}">🎓 ${$t('enrol.get_cert')}</button>`;
    return `<button class="btn primary lg magnetic" data-act="showCert" data-c="${c.slug}">${$t('enrol.cert_left')}: ${cc.missing.length}</button>` }
  return `<a href="#/lesson/${next.id}" class="btn primary lg magnetic">${p?$t('home.prodolzhit_obuchenie'):$t('enrol.nachat_pervyy_urok')}</a>` }
function enroll(slug){ if(isEnrolled(slug)) return; Store.set(s=>({enrolled:{...(s.enrolled||{}),[slug]:today()},courseLang:{...(s.courseLang||{}),[slug]:courseLang(slug)}})); addXP(10,$t('enrol.zapis_na_kurs')) }
/* ==== core/automation.js ==== */
/* ---------- Автоматизация: сегодня по плану, отставание, уведомления ---------- */
/**
 * planToday() — что делать сегодня по плану.
 *  study   — сегодня учебный день? (если дни не выбраны — каждый день учебный)
 *  budget  — минут на сегодня = недельные часы / число учебных дней
 *  items   — первые невыполненные шаги плана, пока не набран бюджет (максимум 4)
 *  behind  — отставание: сколько невыполненных шагов в неделях, которые по календарю уже должны быть пройдены
 *            (ожидаемая неделя = дни с создания плана / 7)
 * Возвращает null, если плана нет. Ничего не меняет в состоянии.
 */
function planToday(){ const p=Store.get().plan; if(!p) return null; const {isDone}=planWeekIndex(p); const days=p.answers.days||[]; const dn=[$t('autom.vs'),$t('autom.pn'),$t('autom.vt'),$t('autom.sr'),$t('autom.cht'),$t('autom.pt'),$t('autom.sb')][new Date().getDay()];
  const study=!days.length||days.includes(dn); const budget=Math.round(p.hours*60/Math.max(1,days.length||3)); const items=[]; let m=0;
  for(const w of p.weeks) for(const it of w.items){ if(isDone(it)) continue; if(m>=budget&&items.length) break; items.push(it); m+=it.mins } 
  const since=Math.floor((Date.now()-new Date(p.created).getTime())/864e5); const expected=Math.min(p.weeks.length-1,Math.floor(since/7)); const cw=planWeekIndex(p).i;
  const behind=cw<expected?p.weeks.slice(cw,expected).reduce((a,w)=>a+w.items.filter(x=>!isDone(x)).length,0):0;
  return {study,budget,items:items.slice(0,4),behind,dn} }
/**
 * notifications() — список уведомлений [иконка, заголовок, текст, ссылка], собирается заново при каждом открытии.
 * База: повторения, отставание от плана, шаг на сегодня, открытые экзамены, серия дней.
 * Дополняется слоями ниже по порядку загрузки: core/notify-video.js (вышли видео) →
 * core/security-notices.js (безопасность и хранилище). Сам ничего не сохраняет.
 */
function notifications(){ const s=Store.get(), out=[]; if(!Auth.user) return out; const d=reviewDue().length; if(d) out.push(['↻',`${$t('autom.povtorenie')} ${d} ${$t('autom.kartoch')}`,$t('autom.para_minut_zakrepyat'),'#/review']);
  const t=planToday(); if(t?.behind) out.push(['⚠',`${$t('autom.otstavanie_ot_plana')} ${t.behind} ${$t('autom.shag')}`,$t('autom.perestroyte_plan_s'),t.behind>=3?'#/dashboard':'#/plan']);
  if(t?.study&&t.items[0]) out.push(['▶',`${$t('autom.segodnya_po_planu')} ${itemTitle(t.items[0])}`,`≈ ${t.budget} ${$t('autom.min_na_segodnya')}`,itemHref(t.items[0])]);
  const c=courseBy('ai-foundations'); c.modules.slice(0,5).forEach((m,mi)=>{ if(m.lessons.every(l=>s.done[l.id])&&!(s.exams||{})[mi+1]?.passed) out.push(['✎',`${$t('autom.ekzamen_modulya')} ${mi+1} ${$t('autom.otkryt')}`,m.title,'#/exam/'+(mi+1)]) });
  if(streak()>0&&!s.activity[today()]) out.push(['◉',`${$t('autom.sohranite_seriyu')} ${streak()} ${$t('autom.dn')}`,$t('autom.odin_urok_ili'),'#/dashboard']);
  return out }
/* ==== core/i18n.js ==== */
/* =========================================================
   I18N — язык обучения: русский / English
   • предпочтительный язык пользователя (шапка, опрос) — Store.lang
   • язык конкретного курса — Store.courseLang[slug] (выбирается на странице курса)
   ========================================================= */
const LANGS={ru:$t('catal.russkiy'),en:'English'};
const prefLang=()=>Store.get().lang||'ru';
const courseLang=slug=>(Store.get().courseLang||{})[slug]||prefLang();
const lessonLang=L=>L?courseLang(L.course):prefLang();
const cTitle=(c,lg=courseLang(c.slug))=>lg==='en'&&COURSE_EN[c.slug]?COURSE_EN[c.slug][0]:c.title;
const cDesc=(c,lg=courseLang(c.slug))=>lg==='en'&&COURSE_EN[c.slug]?COURSE_EN[c.slug][1]:c.desc;
const mTitle=(c,mi,lg=courseLang(c.slug))=>lg==='en'&&COURSE_EN[c.slug]?.[2][mi]?COURSE_EN[c.slug][2][mi][0]:c.modules[mi].title;
const lTitle=(L,lg)=>{ lg=lg||lessonLang(L); if(lg!=='en') return L.title; const e=COURSE_EN[L.course]; return e?.[2][L.module]?.[1][L.idx]||L.title };
const itemTitle=it=>it.t==='lesson'&&LESSONS[it.id]?lTitle(LESSONS[it.id]):it.title;
const hasLang=(slug,lg)=>lg==='ru'||!!COURSE_EN[slug];
function proData(L){ const R=PRO[L.title]; if(lessonLang(L)==='en'&&PRO_EN[L.title]) return {...PRO_EN[L.title],video:R.video,widget:R.widget,mins:R.mins}; return R }
const T=(()=>{ const D={
  phases:[[$t('commo.celi'),$t('i18n.videourok'),$t('i18n.teoriya'),$t('i18n.proverka'),$t('i18n.trenazher'),$t('i18n.laboratornaya'),$t('i18n.itogi')],['Goals','Video lesson','Theory','Check','Practice','Lab','Wrap-up']],
  module:[$t('cours.modul'),'Module'],lesson:[$t('i18n.urok'),'Lesson'],of:[$t('exams.iz'),'of'],min:[$t('cours.min'),'min'],back:[$t('i18n.nazad'),'Back'],next:[$t('i18n.dalee'),'Next'],nextTo:[$t('i18n.dalee_2'),'Next: '],toCourse:[$t('commo.k_kursu'),'Back to course'],step:[$t('i18n.etap'),'Step'],
  program:[$t('i18n.programma'),'Syllabus'],tutorNotes:[$t('i18n.nastavnik_i_zametki'),'Tutor & notes'],tutor:[$t('i18n.nastavnik'),'Tutor'],notes:[$t('i18n.zametki'),'Notes'],res:[$t('home.resursy'),'Resources'],focus:[$t('i18n.fokus'),'Focus'],modExam:[$t('autom.ekzamen_modulya'),'Module exam'],done:[$t('i18n.proydeno'),'complete'],left:[$t('i18n.ostalos'),'left'],h:[$t('compo.ch'),'h'],
  notesLabel:[$t('i18n.zametki_k_uroku'),'Lesson notes — saved to your account'],saving:[$t('navauth.sohranyaem'),'Saving…'],saved:[$t('i18n.sohraneno'),'Saved'],
  goal:[$t('i18n.cel_uroka'),'Lesson goal'],can:[$t('i18n.posle_uroka_vy'),'After this lesson you can'],how:[$t('i18n.kak_ustroen_urok'),'How this lesson works'],
  howList:[[$t('i18n.videourok_s_ozvuchkoy'),$t('i18n.teoriya_keys_i'),$t('i18n.proverka_voprosy_na'),$t('i18n.trenazher_na_nastoyasc'),$t('i18n.laboratornaya_s_ocenko')],['Narrated video lesson — {n} min','Theory, a case study and a template','Check: application questions','Practice on a real model','A lab graded against a rubric']],
  canDef:[[$t('i18n.obyasnit_sut_temy'),$t('i18n.primenit_ee_k'),$t('i18n.proverit_rezultat_po')],['Explain the topic in your own words','Apply it to a work task','Check the result against criteria']],
  tip:[$t('i18n.sovet_zadavayte_vopros'),'Tip: ask the tutor on the right anything as you go — it answers any question.'],
  checkIntro:[$t('i18n.voprosy_proveryayut_pr'),'The questions test application, not memorization. Pass mark — {need} of {n}. Wrong answers go into spaced review.'],
  checkPass:[$t('i18n.proverka_proydena_ok'),'Check passed: {ok} of {n}. Move on to practice.'],checkNeed:[$t('i18n.vernyh_otvetov_ok'),'Correct: {ok} of {n}. You need {need}.'],
  gateCheck:[$t('i18n.otvette_verno_minimum'),'Answer at least {need} of {n} correctly. Mistakes go into review automatically.'],gateLab:[$t('i18n.otpravte_reshenie_labo'),'Submit the lab for grading at least once.'],locked:[$t('i18n.snachala_proydite_pred'),'Complete the previous steps first'],
  right:[$t('i18n.verno'),'Correct.'],wrong:[$t('i18n.ne_sovsem'),'Not quite.'],wrongHint:[$t('i18n.perechitayte_teoriyu_i'),'Reread the theory or ask the tutor — then try again.'],quizLabel:[$t('i18n.proverka_ponimaniya'),'Check your understanding'],
  example:[$t('i18n.primer'),'Example'],weak:[$t('i18n.slabyy_zapros'),'Weak prompt'],strong:[$t('i18n.silnyy_zapros'),'Strong prompt'],tryTrainer:[$t('i18n.proverit_v_trenazhere'),'Test in the trainer'],case:[$t('i18n.keys'),'Case study'],before:[$t('i18n.bylo'),'Before'],did:[$t('i18n.sdelali'),'What we did'],result:[$t('i18n.rezultat'),'Result'],mistakes:[$t('mento.tipichnye_oshibki'),'Common mistakes'],template:[$t('i18n.rabochiy_shablon'),'Working template'],copy:[$t('i18n.kopirovat'),'Copy'],
  videos:[$t('i18n.dopolnitelno_na_youtub'),'Extra on YouTube'],moreYt:[$t('i18n.esche_video_po'),'More videos on YouTube ↗'],ytMeta:[$t('i18n.youtube_angl_est'),'YouTube · English'],ytSearch:[$t('i18n.podborka_video_po'),'Video collection on this topic'],
  watch:[$t('i18n.smotret'),'▶ Watch'],pause:[$t('i18n.pauza'),'❚❚ Pause'],replay:[$t('i18n.snachala'),'↺ Replay'],noVoice:[$t('i18n.golos_dlya_etogo'),'No voice for this language was found in your browser — the video plays with captions. Install a system voice to enable narration.'],
  caseSay:[$t('i18n.razberem_keys_t'),'Case study: {t}. Before: {b} What we did: {a} Result: {r}'],
  endH:[$t('i18n.dalshe_praktika'),'Next: practice'],endB:[[$t('i18n.proverka_ponimaniya'),$t('i18n.trenazher_na_nastoyasc'),$t('i18n.laboratornaya_s_ocenko')],['Check your understanding','Practice on a real model','A rubric-graded lab']],endSay:[$t('i18n.eto_osnova_uroka'),'That is the core of the lesson. Now let’s lock it in: answer the questions, try the practice task and submit the lab.'],
  sbIntro:[$t('i18n.zdes_vy_pishete'),'Write a prompt and run it on the model right away — see the real output, grade it against the criteria and improve it. Every version is saved.'],
  sbInput:[$t('i18n.vhodnye_dannye_podstav'),'Input data (added to the request automatically)'],sbOwn:[$t('i18n.vozmite_svoyu_rabochuy'),'Use a real task from your work: describe it in the prompt with its data (anonymize anything confidential).'],
  sbPrompt:[$t('home.vash_prompt'),'Your prompt'],sbPh:[$t('i18n.rol_zadacha_kontekst'),'Role, task, context, criteria, format…'],sbRun:[$t('i18n.zapustit_na_modeli'),'▶ Run on the model'],sbRunAgain:[$t('i18n.zapustit_snova'),'▶ Run again'],sbRunning:[$t('i18n.model_otvechaet'),'The model is answering…'],sbCoach:[$t('i18n.razbor_nastavnika'),'Tutor feedback'],sbNeedAI:[$t('i18n.zapusk_dostupen_pri'),'Running requires access to the Claude model'],sbSelf:[$t('i18n.ocenite_rezultat_sami'),'Grade the result yourself'],sbVersions:[$t('i18n.versii'),'Versions'],sbVersion:[$t('cours.versiya'),'Version'],
  labBadge:[$t('i18n.laboratornaya_rabota'),'Lab'],capBadge:[$t('cours.itogovyy_proekt'),'Capstone project'],labBest:[$t('i18n.luchshiy_rezultat'),'Best score'],labPass:[$t('i18n.porog_zacheta_70'),'Pass mark — 70'],labInput:[$t('i18n.vhodnye_materialy'),'Input materials'],labDeliver:[$t('i18n.chto_sdat'),'What to submit'],labRubric:[$t('i18n.kriterii_ocenki'),'Grading criteria'],
  labFromSb:[$t('i18n.vzyat_prompt_iz'),'Use prompt from practice'],labFile:[$t('i18n.vstavit_iz_fayla'),'Insert from file'],labPh:[$t('i18n.vashe_reshenie'),'Your solution'],labHint:[$t('i18n.podskazka_nastavnika'),'Tutor hint'],labSubmit:[$t('i18n.otpravit_na_proverku'),'Submit for grading'],labResubmit:[$t('i18n.otpravit_esche_raz'),'Submit again'],labGrading:[$t('i18n.proveryaem_po_rubrike'),'Grading against the rubric…'],
  labShort:[$t('i18n.reshenie_slishkom_koro'),'The solution is too short to grade — at least {m} characters needed. Now: {n}.'],words:[$t('i18n.slov_chernovik_sohrany'),'words · draft saves automatically'],
  passed:[$t('i18n.zachteno'),'passed'],failed:[$t('i18n.ne_zachteno'),'not passed'],improve:[$t('i18n.chto_uluchshit'),'What to improve'],attempt:[$t('i18n.popytka'),'Attempt'],byAi:[$t('i18n.ocenka_ai_po'),'AI grading against the rubric'],byAuto:[$t('i18n.avtomaticheskaya_ocenk'),'automatic rubric grading'],compare:[$t('i18n.sravnit_s_etalonom'),'Compare with the reference'],hideRef:[$t('i18n.skryt_etalon'),'Hide reference'],yours:[$t('i18n.vashe_reshenie'),'Your solution'],ref:[$t('i18n.etalonnoe_reshenie'),'Reference solution'],
  gradeOk:[$t('i18n.reshenie_zakryvaet_osn'),'The solution covers the main criteria. Compare with the reference to see what could be stronger.'],gradeLow:[$t('i18n.reshenie_poka_ne'),'The solution doesn’t yet cover some criteria. Check the weak spots below and revise.'],
  sumH:[$t('i18n.glavnoe_iz_uroka'),'Key takeaways'],sumQuiz:[$t('i18n.proverka'),'Check'],sumLab:[$t('i18n.laboratornaya'),'Lab'],sumRuns:[$t('i18n.zapuskov_v_trenazhere'),'Practice runs'],refl:[$t('i18n.kak_vy_primenite'),'How will you apply this this week? (saved to your account)'],reflPh:[$t('i18n.konkretnaya_zadacha_ko'),'A specific task, when, and what you’ll do'],
  lessonDone:[$t('i18n.urok_zavershen'),'Lesson complete'],finish:[$t('i18n.zavershite_urok'),'Finish the lesson'],nextL:[$t('i18n.sleduyuschiy_t'),'Next: “{t}”'],lastL:[$t('i18n.eto_posledniy_urok'),'This is the last lesson of the course'],nextBtn:[$t('i18n.sleduyuschiy_urok'),'Next lesson'],completeBtn:[$t('i18n.zavershit_urok'),'Complete lesson'],
  tutorGreet:[$t('i18n.ya_nastavnik_uroka'),'I’m the tutor for “{t}”. Ask me anything — about this lesson or any other topic.'],
  exam:[$t('autom.ekzamen_modulya'),'Module exam'],examFinal:[$t('i18n.finalnyy_ekzamen_kursa'),'Final course exam'],examMeta:[$t('i18n.n_voprosov_na'),'{n} application questions · pass mark {p}% · options shuffled'],examAns:[$t('i18n.otvecheno_k_iz'),'Answered {k} of {n}'],examSubmit:[$t('i18n.zavershit_ekzamen'),'Finish exam'],examQ:[$t('i18n.vopros'),'Question'],
  examPass:[$t('i18n.ekzamen_sdan'),'Exam passed'],examFail:[$t('i18n.poka_ne_sdan'),'Not passed yet'],examReview:[$t('i18n.razbor_otvetov'),'Answer review'],yourAns:[$t('i18n.vash_otvet'),'Your answer'],correctAns:[$t('i18n.pravilno'),'Correct answer'],err:[$t('chat.oshibka'),'wrong'],ok:[$t('i18n.verno_2'),'correct']
 }; return (lg,k,vars)=>{ const v=D[k]; if(!v) return k; let s=v[lg==='en'?1:0]; if(vars&&typeof s==='string') Object.entries(vars).forEach(([a,b])=>s=s.split('{'+a+'}').join(b)); return s } })();
function genericBlocksEn(L){ const c=courseBy(L.course)||{models:['Claude'],cat:''}; const t=lTitle(L,'en'); const B=[];
  B.push({type:'videos',list:[],q:t+' AI '+(c.models[0]||'')});
  B.push({type:'text',heading:t,paras:[`In this lesson we work through “${t}” on a real work task. First — why it matters and where it pays off, then a step-by-step walkthrough with ${c.models[0]}, and finally a short hands-on assignment.`,'The key idea: results depend not on a “magic phrase” but on how clearly you describe the task, the context and the quality criteria. Each time, we will check the model’s answer against those criteria.']});
  B.push({type:'prompt',title:'Template for this lesson',text:`You are a {{role}}.\nTask: ${t.toLowerCase()} for {{situation}}.\nContext: {{context}}\nFormat: a list of 5 items, each an action and its expected result.`});
  B.push({type:'quiz',q:`What most improves the quality of an answer on “${t}”?`,opts:['A long prompt','A clear task, context and result format','Polite wording','Repeating the request several times'],a:1,ex:'Context and format matter more than length.'});
  B.push({type:'checklist',title:'Before the next lesson',items:['Watched the example and repeated it','Saved the prompt template','Completed the mini-assignment']});
  B.push({type:'lab',title:'Apply it to your own task',brief:`Apply “${t}” to a real task from your work: describe the situation, the AI-assisted solution and how you will check the result.`,input:'Your work context (anonymize confidential data).',deliver:'The task, a prompt or sequence of steps, an example of the expected result, review criteria.',
    rubric:[['Specificity',30,'A real task, data, constraints',['company','client','data','our','we']],['Solution structure',25,'Role, task, context, format or steps',['you are','task','format','context','step']],['Verifiability',25,'Quality criteria and how to check',['criteri','check','metric','test']],['Applicability',20,'Can be put to use right away',['implement','use','week','today']]],
    ref:'A strong answer describes a concrete process with numbers, gives a ready prompt with all five elements (role, task, context, criteria, format), shows an example result and names 2–3 criteria you will use to check quality before relying on it.'});
  return B }
/* ==== core/i18n-lang.js ==== */
/* совместимость новых модулей с языковым слоем */
let CUR_LANG='ru';
const tx=(ru,en)=>CUR_LANG==='en'?en:ru;
const lt=L=>lTitle(L);
const ct=c=>cTitle(c);
/* ==== core/program.js ==== */
/* ---------- программа: AI-методолог + детерминированная основа ---------- */
function templateProgram(A,plan){ const ind=A.industry||'', role=(A.role||'').toLowerCase(); const tasks=A.tasks||[];
  const courses=plan.courses.map(s=>courseBy(s).title);
  return {by:'template',summary:`${role?`${$t('progr.programma_dlya_roli')}${role}»${ind?` ${$t('progr.v_sfere')}${ind}»`:''}.`:$t('progr.bazovaya_programma_pro')} ${$t('progr.nachinaem_s_osnov')} ${tasks.slice(0,3).join(', ').toLowerCase()||$t('progr.rabochie_scenarii')}${$t('progr.itog')} ${String(A.outcome||$t('progr.rabochaya_ai_sistema')).toLowerCase()}.`,
    focus:[...(A.goals||[]).slice(0,3)],rhythm:`${A.time||$t('progr.30_minut_v')}, ${(A.days||[]).join(', ')||$t('progr.3_dnya_v')}, ${String(A.when||$t('progr.v_udobnoe_vremya')).toLowerCase()}${$t('progr.odno_zanyatie')} ${A.session||$t('progr.20_30_minut')}.`,
    projects:[{title:A.taskText?$t('progr.vash_pervyy_proekt'):$t('progr.proekt_po_vashey'),brief:A.taskText||`${$t('progr.avtomatizirovat_zadach')}${(tasks[0]||$t('progr.otchety')).toLowerCase()}»${ind?` ${$t('progr.v_sfere')}${ind}»`:''}${$t('progr.prompt_shablon_proverk')}`},{title:$t('cours.itogovyy_proekt'),brief:`${A.outcome||$t('progr.ai_sistema_dlya')}${$t('progr.dokument_s_processom')}`}],
    examples:(tasks.length?tasks:[$t('progr.otchety_2'),$t('progr.pisma_i_perepiska')]).slice(0,4).map(t=>({topic:t,example:`${t}${ind?` ${$t('progr.v_sfere')}${ind}»`:''}: ${role?`${$t('progr.rol')}${role}», `:''}${$t('progr.realnye_dannye_vashey')}`})),
    tips:[A.obstacle===$t('progr.brosayu_na_seredine')?$t('progr.kazhdoe_zanyatie_zakan'):$t('progr.nachinayte_zanyatie_s'),A.obstacle===$t('progr.net_svoih_zadach')?$t('progr.v_kazhdom_uroke'):$t('progr.raz_v_nedelyu'),A.sensitive===$t('progr.da_postoyanno')?$t('progr.pered_lyubym_zaprosom'):$t('progr.derzhite_lichnuyu_bibl')],
    firstWeek:`${$t('progr.proyti')} ${plan.weeks[0]?.items.length||5} ${$t('progr.shagov_pervoy_nedeli')} ${courses[0]}.`,courses};
}
/**
 * generateProgram(answers, plan) — персональная программа от «AI-методолога».
 * Всегда сначала строится детерминированная основа templateProgram(); если доступна настоящая модель,
 * она уточняет формулировки, но структура (недели, курсы) берётся из основы — без AI программа тоже есть.
 */
async function generateProgram(A,plan){ const base=templateProgram(A,plan); if(AI.current.id==='mock') return base;
  try{ const out=await Promise.race([AI.complete({tier:'default',system:'',messages:[{role:'user',content:`${$t('progr.program_ty_ai')} ${JSON.stringify(A)}
${$t('progr.kursy_i_poryadok')} ${plan.courses.map(s=>courseBy(s).title).join(' → ')}${$t('progr.nedel')} ${plan.weeks.length}${$t('progr.chasov_v_nedelyu')} ${plan.hours}${$t('progr.verni_tolko_json')}
{"summary": "${$t('progr.3_predlozheniya_dlya')}",
 "focus": ["${$t('progr.3_fokusnyh_navyka')}"],
 "rhythm": "${$t('progr.ritm_zanyatiy_s')}",
 "projects": [{"title":"…","brief":"${$t('progr.2_predlozheniya_na')}"},{"title":"…","brief":"…"}],
 "examples": [{"topic":"${$t('progr.tema_kursa')}","example":"${$t('progr.konkretnyy_primer_prim')}"}${$t('progr.4_sht')}
 "tips": ["${$t('progr.3_soveta_protiv')}"],
 "firstWeek": "${$t('progr.cel_pervoy_nedeli')}"}`}]}),new Promise((_,r)=>setTimeout(()=>r('timeout'),30000))]);
    const j=JSON.parse(String(out).replace(/```json|```/g,'').trim()); if(!j.summary) throw 0; return {...base,...j,by:'ai'} }catch(e){ return base } }
/* ==== core/memory.js ==== */
/* ---------- память: что AI знает обо мне ---------- */
function memoryFromAnswers(A){ const f=[]; const add=(t)=>t&&f.push({id:'o_'+hash(t).toString(36),text:t,src:$t('memor.opros'),date:today()});
  add(A.role&&`${$t('memor.rabotaet_kak')} ${A.role}${A.industry?`${$t('memor.otrasl')} ${A.industry}`:''}${A.team?`${$t('memor.komanda')} ${A.team.toLowerCase()}`:''}`);
  add(A.goals?.length&&`${$t('memor.celi')} ${A.goals.join(', ').toLowerCase()}`); add(A.outcome&&`${$t('memor.hochet_cherez_3')} ${A.outcome.toLowerCase()}`); add(A.motivation&&`${$t('memor.motivaciya')} ${A.motivation.toLowerCase()}`);
  add(A.deadline&&A.deadline!==$t('memor.net_uchus_dlya')&&`${$t('memor.srok')} ${A.deadline.toLowerCase()}`); add(A.tasks?.length&&`${$t('memor.bolshe_vsego_vremeni')} ${A.tasks.join(', ').toLowerCase()}`);
  add(A.taskText&&`${$t('memor.pervaya_zadacha_dlya')} ${A.taskText}`); add(A.stack?.length&&`${$t('memor.stek')} ${A.stack.join(', ')}`); add(A.channels?.length&&`${$t('memor.kanaly')} ${A.channels.join(', ')}`); add(A.sales&&`${$t('memor.prodazhi')} ${A.sales}`);
  add(A.sensitive===$t('progr.da_postoyanno')&&$t('memor.postoyanno_rabotaet_s'));
  add(A.exp&&`${$t('memor.opyt_s_ai')} ${A.exp.toLowerCase()}${A.promptSkill?`${$t('memor.uverennost_v_promptah')} ${A.promptSkill}/5`:''}`); add(A.tools?.length&&`${$t('memor.polzovalsya')} ${A.tools.join(', ')}`);
  add(A.code&&`${$t('memor.programmirovanie')} ${A.code.toLowerCase()}`); add(A.english&&`${$t('memor.angliyskiy')} ${A.english.toLowerCase()}`);
  add(A.format?.length&&`${$t('memor.predpochitaet')} ${A.format.join(', ').toLowerCase()}${$t('memor.glubina')} ${(A.depth||$t('memor.balans')).toLowerCase()}`); add(A.practiceStyle&&`${$t('memor.luchshe_zapominaet')} ${A.practiceStyle.toLowerCase()}`);
  add(A.feedback&&`${$t('memor.obratnaya_svyaz')} ${A.feedback.toLowerCase()}`); add(A.time&&`${$t('memor.vremya')} ${A.time}${$t('memor.dni')} ${(A.days||[]).join(', ')}; ${String(A.when||'').toLowerCase()}${$t('memor.zanyatie')} ${A.session||''}`);
  add(A.obstacle&&A.obstacle!==$t('memor.nichego_ne_meshaet')&&`${$t('memor.obychno_meshaet')} ${A.obstacle.toLowerCase()}`); return f }
function mergeMemory(old,fresh){ const keep=old.filter(m=>m.src!==$t('memor.opros')); const ids=new Set(keep.map(m=>m.id)); return [...fresh.filter(f=>!ids.has(f.id)),...keep] }
function memoryText(){ return (Store.get().memory||[]).slice(0,30).map(m=>'- '+m.text).join('\n') }
/* ==== core/signals.js ==== */
/* ---------- сигналы обучения ---------- */
/**
 * Signals — «сигналы обучения»: счётчики поведения ученика в Store.sig (только на этом аккаунте).
 *  log(type, data) — учитывает событие: ответы в тестах (quiz_ok/bad), лабораторные, запуски тренажёра,
 *    пропуски видео/практики, вопросы наставнику, повторения, экзамены, время в уроке, визиты
 *    (новая сессия — если с прошлого визита прошло > 2 ч; поздние занятия 23:00–5:00 считаются только на новой сессии).
 *    Дополнительно событие пишется в журнал IndexedDB (IDB.event), если он доступен.
 *  compute() — превращает счётчики в таблицу [группа, показатель, значение] для страницы «Сигналы».
 * Расширения: core/signals-ext.js (медленный режим, микро-проверки, undo лабораторной),
 * core/security-notices.js (хранилище и безопасность).
 * Сигналы используются в adaptations() для предложений перестроить план.
 */
const Signals={ log(type,data={}){ const s=Store.get(); const sig={...(s.sig||{})}; const h=new Date().getHours(), dow=new Date().getDay();
    sig.events=(sig.events||0)+1; sig.hours={...(sig.hours||{}),[h]:((sig.hours||{})[h]||0)+1}; if(dow===0||dow===6) sig.weekend=(sig.weekend||0)+1;
    const inc=k=>sig[k]=(sig[k]||0)+1;
    ({quiz_ok:()=>inc('qOk'),quiz_bad:()=>inc('qBad'),lab:()=>{ inc('labs'); sig.labSum=(sig.labSum||0)+(data.score||0) },run:()=>inc('runs'),skip_video:()=>inc('skipVideo'),skip_practice:()=>inc('skipPractice'),video_done:()=>inc('videoDone'),tutor:()=>inc('tutorQs'),mentor:()=>inc('mentorQs'),review_ok:()=>inc('revOk'),review_bad:()=>inc('revBad'),exam:()=>{ inc('exams'); if(data.passed) inc('examsPassed') },focus:()=>inc('focus'),podcast:()=>inc('podcast'),lesson_time:()=>{ sig.lessonMs=(sig.lessonMs||0)+data.ms; sig.lessonEst=(sig.lessonEst||0)+data.est*60000; inc('lessonSessions') }}[type]||(()=>{}))();
    if(type==='visit'){ const last=sig.lastVisit; const ns=!last||Date.now()-last>36e5*2; if(ns){ inc('sessions'); if(last) sig.gapDays=Math.floor((Date.now()-last)/864e5); if(h>=23||h<5) inc('late') } sig.lastVisit=Date.now() }
    Store.set({sig}); if(typeof IDB!=='undefined') IDB.event(type,data) },
  compute(){ const s=Store.get(), g=s.sig||{}; const hours=g.hours||{}; const pref=Object.entries(hours).sort((a,b)=>b[1]-a[1])[0]; const total=Object.values(hours).reduce((a,b)=>a+b,0)||1;
    const act14=Object.keys(s.activity||{}).filter(d=>d>=new Date(Date.now()-14*864e5).toISOString().slice(0,10)).length; const t=planToday&&s.plan?planToday():null; const labs=Object.values(s.labs||{}).filter(x=>x&&x.n);
    const rev=s.review||{}; const moods=(s.moods||[]).slice(-5);
    const L7=Object.values(s.done||{}).filter(d=>d>=new Date(Date.now()-7*864e5).toISOString().slice(0,10)).length;
    return [
     [$t('signa.aktivnost'),$t('signa.vizitov_sessiy'),g.sessions||1],[$t('signa.aktivnost'),$t('signa.dney_s_proshlogo'),g.gapDays||0],[$t('signa.aktivnost'),$t('signa.aktivnyh_dney_za'),act14],[$t('signa.aktivnost'),$t('signa.seriya_dney'),streak()],[$t('signa.aktivnost'),$t('signa.lyubimyy_chas_zanyatiy'),pref?pref[0]+':00':'—'],[$t('signa.aktivnost'),$t('signa.dolya_pozdnih_zanyatiy'),Math.round((g.late||0)/Math.max(1,g.sessions||1)*100)+'%'],[$t('signa.aktivnost'),$t('signa.dolya_zanyatiy_v'),Math.round((g.weekend||0)/total*100)+'%'],
     [$t('signa.temp'),$t('signa.urokov_proydeno'),Object.keys(s.done||{}).length],[$t('signa.temp'),$t('signa.urokov_za_7'),L7],[$t('signa.temp'),$t('signa.otstavanie_ot_plana'),t?.behind||0],[$t('signa.temp'),$t('signa.vremya_na_urok'),g.lessonEst?Math.round(g.lessonMs/g.lessonEst*100)+'%':'—'],[$t('signa.temp'),$t('signa.minut_obucheniya_vsego'),Math.round((g.lessonMs||0)/60000)],[$t('signa.temp'),$t('signa.vybrannyy_temp'),{slow:$t('signa.spokoynyy'),normal:$t('signa.optimalnyy'),fast:$t('signa.intensiv')}[s.plan?.pace]||'—'],
     [$t('signa.ponimanie'),$t('signa.tochnost_otvetov_v'),(g.qOk||0)+(g.qBad||0)?Math.round((g.qOk||0)/((g.qOk||0)+(g.qBad||0))*100)+'%':'—'],[$t('signa.ponimanie'),$t('signa.oshibok_v_testah'),g.qBad||0],[$t('signa.ponimanie'),$t('signa.kartochek_v_povtorenii'),Object.keys(rev).length],[$t('signa.ponimanie'),$t('signa.povtoreniy_segodnya'),reviewDue().length],[$t('signa.ponimanie'),$t('signa.uspeshnost_povtoreniya'),(g.revOk||0)+(g.revBad||0)?Math.round((g.revOk||0)/((g.revOk||0)+(g.revBad||0))*100)+'%':'—'],[$t('signa.ponimanie'),$t('signa.ekzamenov_sdano'),Object.values(s.exams||{}).filter(e=>e.passed).length],
     [$t('catal.praktika'),$t('signa.laboratornyh_otpravlen'),g.labs||0],[$t('catal.praktika'),$t('signa.sredniy_ball_laborator'),labs.length?Math.round(labs.reduce((a,x)=>a+(x.best||0),0)/labs.length):'—'],[$t('catal.praktika'),$t('signa.popytok_na_zachet'),labs.length?(labs.reduce((a,x)=>a+x.n,0)/Math.max(1,labs.filter(x=>x.best>=70).length)).toFixed(1):'—'],[$t('catal.praktika'),$t('i18n.zapuskov_v_trenazhere'),g.runs||0],[$t('catal.praktika'),$t('signa.propuscheno_trenazhero'),g.skipPractice||0],[$t('catal.praktika'),$t('signa.proektov_v_portfolio'),(s.portfolio||[]).length],
     [$t('catal.format'),$t('signa.videourokov_dosmotreno'),g.videoDone||0],[$t('catal.format'),$t('signa.videourokov_propuschen'),g.skipVideo||0],[$t('catal.format'),$t('signa.podkastov_proslushano'),g.podcast||0],[$t('catal.format'),$t('signa.rezhim_fokusa'),g.focus||0],[$t('catal.format'),$t('signa.razmer_teksta'),Math.round((s.textSize||1)*100)+'%'],
     [$t('signa.podderzhka'),$t('signa.voprosov_nastavniku'),g.tutorQs||0],[$t('signa.podderzhka'),$t('signa.razgovorov_s_metodolog'),g.mentorQs||0],[$t('signa.podderzhka'),$t('signa.faylov_v_hranilische'),Files.list().length],[$t('signa.podderzhka'),$t('signa.samochuvstvie_posledne'),moods.length?['',$t('signa.ochen_tyazhelo'),$t('signa.tyazhelo'),$t('signa.normalno'),$t('signa.horosho'),$t('signa.otlichno')][moods[moods.length-1].v]:'—'],[$t('signa.podderzhka'),$t('signa.trend_samochuvstviya'),moods.length>1?(moods[moods.length-1].v-moods[0].v>0?$t('signa.rastet'):moods[moods.length-1].v-moods[0].v<0?$t('signa.padaet'):$t('signa.rovno')):'—']] } };
/* ==== core/adaptation.js ==== */
/* ---------- живая программа: правила адаптации ---------- */
/**
 * adaptations() — правила «живой программы»: по сигналам предлагает изменить план. Ничего не меняет сам —
 * только возвращает предложения [{id, title, why, act}], пользователь применяет их кнопкой (applyAdapt).
 * Правила (пороги подобраны так, чтобы не дёргать человека по мелочам):
 *  • отставание ≥ 3 шагов → перестроить план с сегодняшнего дня (act 'rebalance');
 *  • уроки быстрее норматива (<60% времени, ≥3 сессий) и точность > 85% → ускорить темп;
 *  • точность в тестах < 60% (минимум 6 ответов) → снизить темп;
 *  • тренажёр пропущен ≥ 2 раз → вернуть практику;
 *  • > 40% занятий после 23:00 (минимум 3) → предложить другое время;
 *  • перерыв ≥ 3 дней → мягкое возвращение через повторение;
 *  • самочувствие «тяжело» → облегчённый день;
 *  • ≥ 8 карточек к повторению → разобрать повторения.
 * Слои: core/signals-ext.js (медленный режим ≥3 раз за неделю), core/security-notices.js (хранилище > 80%).
 */
function adaptations(){ const s=Store.get(), g=s.sig||{}, out=[]; if(!s.plan) return out; const t=planToday(); const acc=(g.qOk||0)+(g.qBad||0)>=6?(g.qOk||0)/((g.qOk||0)+(g.qBad||0)):null;
  const ratio=g.lessonEst>0&&(g.lessonSessions||0)>=3?g.lessonMs/g.lessonEst:null; const mood=(s.moods||[]).slice(-1)[0];
  if(t.behind>=3) out.push({id:'behind',title:$t('adapt.perestroit_plan_s'),why:`${$t('adapt.vy_otstaete_na')} ${t.behind} ${$t('autom.shag')}`,act:'rebalance'});
  if(ratio&&ratio<.6&&acc&&acc>.85&&s.plan.pace!=='fast') out.push({id:'fast',title:$t('adapt.uskorit_temp'),why:$t('adapt.vy_prohodite_uroki'),act:'pace:fast'});
  if(acc!=null&&acc<.6&&s.plan.pace!=='slow') out.push({id:'slow',title:$t('adapt.snizit_temp_i'),why:`${$t('adapt.tochnost_v_testah')} ${Math.round(acc*100)}${$t('adapt.luchshe_zakrepit_bazu')}`,act:'pace:slow'});
  if((g.skipPractice||0)>=2) out.push({id:'practice',title:$t('adapt.vernut_praktiku_v'),why:$t('adapt.trenazher_propuschen_n'),act:'open:#/practice'});
  if((g.late||0)>=3&&(g.late||0)/Math.max(1,g.sessions||1)>.4) out.push({id:'late',title:$t('adapt.perenesti_zanyatiya_na'),why:$t('adapt.bolshe_40_zanyatiy'),act:'open:#/onboarding?ask=when,days,session'});
  if((g.gapDays||0)>=3) out.push({id:'comeback',title:$t('adapt.myagkoe_vozvraschenie_'),why:`${$t('adapt.vas_ne_bylo')} ${g.gapDays} ${$t('autom.dn')}`,act:'review'});
  if(mood&&mood.v<=2) out.push({id:'mood',title:$t('adapt.oblegchennyy_den'),why:$t('adapt.vy_otmetili_chto'),act:'review'});
  if(reviewDue().length>=8) out.push({id:'review',title:$t('adapt.razobrat_nakopivshiesy'),why:`${reviewDue().length} ${$t('adapt.kartochek_zhdut')}`,act:'review'});
  return out }
/** applyAdapt(act, title, why) — применяет предложение: 'rebalance' (новый план с сегодняшнего дня),
 *  'pace:slow|normal|fast' (тот же план в другом темпе), 'review' (открыть повторение), 'open:#/…' (перейти).
 *  Изменения плана записываются в журнал Store.adapt (последние 20). Без плана — отправляет в онбординг. */
function applyAdapt(act,title,why){ const s=Store.get(); if(!s.plan&&(act==='rebalance'||act.startsWith('pace:'))){ toast($t('adapt.snachala_soberite_plan')); Router.go('#/onboarding'); return } if(act==='rebalance'){ const np=buildPlan(s.plan.answers,s.plan.pace); np.created=today(); savePlan(np) }
  else if(act.startsWith('pace:')) savePlan(buildPlan(s.plan.answers,act.slice(5)));
  else if(act==='review'){ Router.go('#/review') } else if(act.startsWith('open:')){ Router.go(act.slice(5)) }
  if(!act.startsWith('open:')&&act!=='review') Store.set(st=>({adapt:[...(st.adapt||[]),{date:today(),title,why}].slice(-20)})); toast($t('adapt.gotovo')+title.toLowerCase()) }
/* ==== core/followup.js ==== */
/* =========================================================
   Вопросы анкеты: общий вид вопроса + доопрос по ходу обучения.
   • qHtml(Q, A) / qBind(root, A, onChange) — один вопрос анкеты (варианты, несколько вариантов, шкала, текст).
     Используется в онбординге (3 шага) и в карточке доопроса.
   • FollowUp — после регистрации задаём только 3 шага; остальные вопросы анкеты (ONB2) спрашиваем
     по 2 штуки, когда человек уже учится: партия N становится доступной после FOLLOWUP_DUE[N] пройденных уроков.
     Карточка появляется в «My AI Journey» и в итогах урока. Кнопки: «Сохранить ответы» и «Спросить позже» (через 2 дня).
     Ответы пишутся в Store.plan.answers и в память методолога. План сам не перестраивается: если ответ влияет
     на план (PLAN_KEYS), показываем кнопку «Пересобрать план» — решение за человеком.
   ========================================================= */
const qAnswered=(A,id)=>{ const v=A[id]; return Array.isArray(v)?v.length>0:v!=null&&v!=='' };
function qHtml(Q,A,filter=''){
  const val=A[Q.id]; const sel=o=>Q.type==='multi'?(val||[]).includes(o):val===o; let body='';
  if(Q.type==='text') body=`<textarea class="textarea" data-qtext style="min-height:96px" placeholder="${esc(Q.ph||'')}" aria-label="${esc(Q.title)}">${esc(val||'')}</textarea>`;
  else if(Q.type==='scale') body=`<div class="scale" role="group" aria-label="${esc(Q.title)}">${Q.labels.map((l,k)=>`<button type="button" class="ob-opt" data-o="${k+1}" aria-pressed="${val==k+1}"><b>${k+1}</b><span>${esc(l)}</span></button>`).join('')}</div>`;
  else { const opts=Q.options.filter(o=>!filter||o[0].toLowerCase().includes(filter.toLowerCase()));
    body=`${Q.search?`<input class="input" data-qsearch placeholder="${$t('follo.nayti_variant')}" value="${esc(filter)}" style="max-width:320px;margin-bottom:14px" aria-label="${$t('follo.nayti_variant_2')} ${esc(Q.title)}" enterkeyhint="search">`:''}<div class="opts ${Q.compact?'compact':''}" role="group" aria-label="${esc(Q.title)}">${opts.map(o=>`<button type="button" class="ob-opt" data-o="${esc(o[0])}" aria-pressed="${sel(o[0])}">${o[1]?`<span class="opt-ico" aria-hidden="true">${o[1]}</span>`:''}<span>${esc(o[0])}</span><span class="opt-check" aria-hidden="true">✓</span></button>`).join('')||$t('follo.p_class_muted')}</div>`; }
  return `<div class="onb-q" data-qid="${Q.id}"><h2 class="h3">${esc(Q.title)}${Q.optional?$t('follo.span_class_xs'):''}</h2><p class="muted small" style="margin:6px 0 14px">${esc(Q.hint||'')}${Q.type==='multi'?$t('follo.span_class_xs_2'):''}</p>${body}<p class="field-err" data-qerr role="alert"></p></div>`;
}
/** qBind — оживляет вопросы внутри root: клики по вариантам, поиск, текст. onChange(id) — после каждого изменения. */
function qBind(root,A,onChange){
  const filters={};
  const redraw=id=>{ const Q=ONB2.find(x=>x.id===id); const el=root.querySelector(`[data-qid="${id}"]`); if(!Q||!el) return; el.outerHTML=qHtml(Q,A,filters[id]||'') };
  root.addEventListener('click',e=>{ const b=e.target.closest('.ob-opt'); if(!b||!root.contains(b)) return; const box=b.closest('[data-qid]'); if(!box) return; const id=box.dataset.qid; const Q=ONB2.find(x=>x.id===id); if(!Q) return; const o=b.dataset.o;
    if(Q.type==='multi'){ A[id]=A[id]||[]; const k=A[id].indexOf(o); k<0?A[id].push(o):A[id].splice(k,1) } else A[id]=Q.type==='scale'?+o:o;
    redraw(id); const nb=root.querySelector(`[data-qid="${id}"] .ob-opt[data-o="${CSS.escape(o)}"]`); nb&&nb.focus(); try{ Effects.play('tick',nb||b) }catch(x){ /* необязательная возможность браузера — без неё всё работает */ } onChange&&onChange(id) });
  root.addEventListener('input',e=>{ const box=e.target.closest('[data-qid]'); if(!box) return; const id=box.dataset.qid;
    if(e.target.matches('[data-qtext]')){ A[id]=e.target.value; onChange&&onChange(id) }
    else if(e.target.matches('[data-qsearch]')){ filters[id]=e.target.value; const pos=e.target.selectionStart; redraw(id); const n=root.querySelector(`[data-qid="${id}"] [data-qsearch]`); if(n){ n.focus(); n.setSelectionRange(pos,pos) } } });
}
/** qMissing — первый обязательный вопрос без ответа (и подсветка ошибки у него) */
function qMissing(root,qs,A){ for(const Q of qs){ const el=root.querySelector(`[data-qid="${Q.id}"] [data-qerr]`); if(el) el.textContent=''; }
  const miss=qs.find(Q=>!Q.optional&&!qAnswered(A,Q.id)); if(miss){ const el=root.querySelector(`[data-qid="${miss.id}"] [data-qerr]`); if(el) el.textContent=$t('follo.vyberite_variant_chtob'); root.querySelector(`[data-qid="${miss.id}"]`)?.scrollIntoView({block:'center',behavior:REDUCED?'auto':'smooth'}) }
  return miss }

const FollowUp=(()=>{
  /** pending() — ближайшая доступная партия вопросов {k, qs} или null */
  function pending(){ const s=Store.get(), p=s.plan; if(!p||!p.answers||!Auth.user) return null; const A=p.answers; const n=Object.keys(s.done||{}).length; const snooze=s.fuSnooze||{}, skip=s.fuSkip||{};
    for(let k=0;k<FOLLOWUP_BATCHES.length;k++){ if(n<FOLLOWUP_DUE[k]) break; if((snooze[k]||0)>Date.now()) continue;
      const qs=FOLLOWUP_BATCHES[k].map(id=>ONB2.find(q=>q.id===id)).filter(Q=>Q&&(!Q.when||Q.when(A))&&!qAnswered(A,Q.id)&&!skip[Q.id]);
      if(qs.length) return {k,qs} }
    return null }
  function html(where){ const pd=pending(); if(!pd) return ''; const A=JSON.parse(JSON.stringify(Store.get().plan.answers));
    return `<section class="panel pad fu-card" data-fu-k="${pd.k}" data-fu-where="${where||''}" aria-labelledby="fuH${pd.k}">
      <span class="kick">${$t('follo.metodolog')} ${pd.qs.length===1?$t('follo.1_vopros'):pd.qs.length+$t('follo.voprosa')} ${$t('follo.menshe_minuty')}</span>
      <h2 class="h3" id="fuH${pd.k}" style="margin:6px 0 4px">${$t('follo.esche_para_voprosov')}</h2>
      <p class="small muted">${$t('follo.otvety_popadut_v')}</p>
      <div class="fu-qs" style="margin-top:18px">${pd.qs.map(Q=>qHtml(Q,A)).join('')}</div>
      <div class="row" style="gap:10px;margin-top:8px;flex-wrap:wrap"><button type="button" class="btn primary" data-fu="save">${$t('follo.sohranit_otvety')}</button><button type="button" class="btn ghost" data-fu="later">${$t('follo.sprosit_pozzhe')}</button></div></section>` }
  /* карточка оживает сама: следим за появлением .fu-card в документе */
  const drafts=new WeakMap();
  function bind(card){ if(drafts.has(card)) return; const A=JSON.parse(JSON.stringify(Store.get().plan?.answers||{})); drafts.set(card,A); qBind(card,A) }
  new MutationObserver(()=>document.querySelectorAll('.fu-card').forEach(bind)).observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener('click',e=>{ const b=e.target.closest('[data-fu]'); if(!b) return; const card=b.closest('.fu-card'); if(!card) return; const k=+card.dataset.fuK; const pd=pending();
    if(b.dataset.fu==='later'){ Store.set(s=>({fuSnooze:{...(s.fuSnooze||{}),[k]:Date.now()+2*864e5}})); card.remove(); toast($t('follo.horosho_sprosim_cherez')); return }
    if(b.dataset.fu==='rebuild'){ const s=Store.get(); if(s.plan){ savePlan(buildPlan(s.plan.answers,s.plan.pace)) } card.remove(); toast($t('follo.plan_peresobran_s')); return }
    if(b.dataset.fu==='save'){ const A=drafts.get(card)||{}; const qs=pd&&pd.k===k?pd.qs:[]; const s=Store.get(); if(!s.plan) return;
      const prev=s.plan.answers||{}; const next={...prev}; const skip={...(s.fuSkip||{})}; let n=0, planChanged=false;
      qs.forEach(Q=>{ if(qAnswered(A,Q.id)){ next[Q.id]=A[Q.id]; n++; if(PLAN_KEYS.includes(Q.id)) planChanged=true } else skip[Q.id]=1 });
      Store.set({plan:{...s.plan,answers:next},fuSkip:skip,memory:mergeMemory(s.memory||[],memoryFromAnswers(next))}); Signals.log('followup',{n});
      card.innerHTML=`<p class="small"><b>${$t('follo.spasibo_uchli')}</b> ${n?$t('follo.otvety_sohraneny_v'):$t('follo.voprosy_bolshe_ne')}</p>${planChanged?`<div class="row" style="gap:10px;margin-top:12px;flex-wrap:wrap"><button type="button" class="btn primary sm" data-fu="rebuild">${$t('follo.peresobrat_plan_s')}</button><a class="btn ghost sm" href="#/plan">${$t('follo.posmotret_plan')}</a></div>`:''}`;
      card.setAttribute('role','status') } });
  return { pending, html };
})();
/* ==== ui/chapters.js ==== */
/* =========================================================
   ДИЗАЙН: 10 глав со своим настроением, фон переливается за 800 мс,
   4 типа переходов, смысловые эффекты, контекстные подсказки.
   Правила комфорта: фон ≤ 12% яркости, текст ≥ 7:1, ничего не мигает.
   ========================================================= */
const CHAPTERS=(()=>{ const P={dawn:[$t('chapt.rassvet'),'#6C7CFF','#B46BFF','#22D3EE'],lib:[$t('chapt.biblioteka'),'#22D3EE','#6C7CFF','#34E0A1'],route:[$t('chapt.marshrut'),'#5B8CFF','#22D3EE','#B46BFF'],focus:[$t('i18n.fokus'),'#6366F1','#9B6BFF','#22D3EE'],work:[$t('chapt.masterskaya'),'#FF9F43','#FF5FA2','#B46BFF'],path:[$t('chapt.put'),'#34E0A1','#3B9CFF','#B46BFF'],talk:[$t('compo.dialog'),'#B46BFF','#FF5FA2','#6C7CFF'],home:[$t('chapt.dom'),'#3BB8FF','#B46BFF','#FF8FD0'],test:[$t('chapt.ispytanie'),'#FFB547','#FF5F7E','#B46BFF'],club:[$t('chapt.soobschestvo'),'#FF7A59','#FF5FA2','#8B5CF6'],kit:[$t('chapt.arsenal'),'#5B8CFF','#2DD4BF','#A78BFA'],hello:[$t('chapt.znakomstvo'),'#8B5CF6','#3B9CFF','#FF5FA2']};
  return {home:P.dawn,courses:P.lib,course:P.route,lesson:P.focus,practice:P.work,simulator:P.work,projects:P.work,admin:P.work,dashboard:P.path,plan:P.path,progress:P.path,mycourses:P.lib,program:P.path,mentor:P.talk,signals:P.talk,account:P.home,portfolio:P.home,exam:P.test,review:P.test,community:P.club,prompts:P.kit,tools:P.kit,models:P.kit,model:P.kit,onboarding:P.hello,signup:P.hello,login:P.hello,reset:P.hello} })();
const Ambient=(()=>{ let el=null; const ensure=()=>{ if(el) return; document.body.insertAdjacentHTML('afterbegin','<div id="ambient" aria-hidden="true"><i></i><i></i><i></i><i></i></div>'); el=$('#ambient') };
  return { set(page){ ensure(); const c=CHAPTERS[page]||CHAPTERS.home; const r=document.documentElement.style; r.setProperty('--c1',c[1]); r.setProperty('--c2',c[2]); r.setProperty('--c3',c[3]); document.body.dataset.chapter=c[0] } } })();

/* переходы: сдвиг (соседние страницы), растворение (смена главы), масштаб (вглубь), волна (завершение) */
const Transit={ last:null, point:null, wave:false,
  kind(from,to){ if(this.wave){ this.wave=false; return 'wave' } if(!from) return 'dissolve'; if(from.page===to.page) return 'slide';
    const deeper={courses:['course'],course:['lesson'],models:['model'],practice:['practice'],projects:['projects'],dashboard:['plan','mentor','account','review','progress','portfolio','mycourses','program','signals','lesson'],plan:['lesson','program'],mentor:['signals'],mycourses:['course']}; if((deeper[from.page]||[]).includes(to.page)) return 'scale';
    if((deeper[to.page]||[]).includes(from.page)) return 'scale-out'; return (CHAPTERS[from.page]||[])[0]===(CHAPTERS[to.page]||[])[0]?'slide':'dissolve' },
  dir(from,to){ if(to.page==='lesson'&&from.page==='lesson'){ const ids=Object.keys(LESSONS); return ids.indexOf(to.arg)>=ids.indexOf(from.arg)?1:-1 } return 1 },
  out:{slide:d=>[{opacity:1,transform:'none'},{opacity:0,transform:`translate3d(${-d*40}px,0,0)`}],dissolve:()=>[{opacity:1,filter:'blur(0)'},{opacity:0,filter:'blur(6px)'}],scale:()=>[{opacity:1,transform:'none'},{opacity:0,transform:'scale(.97)'}],'scale-out':()=>[{opacity:1,transform:'none'},{opacity:0,transform:'scale(1.02)'}],wave:()=>[{opacity:1},{opacity:.85}]},
  in:{slide:d=>[{opacity:0,transform:`translate3d(${d*40}px,0,0)`},{opacity:1,transform:'none'}],dissolve:()=>[{opacity:0,filter:'blur(6px)'},{opacity:1,filter:'blur(0)'}],scale:()=>[{opacity:0,transform:'scale(1.03)'},{opacity:1,transform:'none'}],'scale-out':()=>[{opacity:0,transform:'scale(.97)'},{opacity:1,transform:'none'}],wave:()=>[{opacity:1},{opacity:1}]} };
function parseRoute(h){ const raw=(h||'').slice(1)||'/'; const [path]=raw.split('?'); for(const [re,name] of ROUTES){ const m=path.match(re); if(m) return {page:name,arg:m[1],path} } return {page:'home',path} }
addEventListener('pointerdown',e=>{ Transit.point=[e.clientX,e.clientY] },{capture:true,passive:true});
function enterAnim(main){ const k=Transit.cur||'dissolve'; if(REDUCED||!main.animate) return; const d=Transit.d||1;
  if(k==='wave'){ const [x,y]=Transit.point||[innerWidth/2,innerHeight/2]; const r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y)); main.animate([{clipPath:`circle(0px at ${x}px ${y}px)`},{clipPath:`circle(${r}px at ${x}px ${y}px)`}],{duration:700,easing:'cubic-bezier(.2,.7,.2,1)'}); return }
  main.animate(Transit.in[k](d),{duration:k==='dissolve'?620:520,easing:'cubic-bezier(.2,.7,.2,1)'}) }

/* смысловые эффекты: визуальный + звуковой (тихо, отключается в настройках) */
const Effects=(()=>{ let ac=null; const tone=(notes,type='sine',vol=.05)=>{ if(Store.get().sound===false) return; try{ ac=ac||new (window.AudioContext||window.webkitAudioContext)(); const t0=ac.currentTime;
    notes.forEach(([f,t,d])=>{ const o=ac.createOscillator(), g=ac.createGain(); o.type=type; o.frequency.value=f; g.gain.setValueAtTime(0,t0+t); g.gain.linearRampToValueAtTime(vol,t0+t+.02); g.gain.exponentialRampToValueAtTime(.0001,t0+t+d); o.connect(g); g.connect(ac.destination); o.start(t0+t); o.stop(t0+t+d+.05) }) }catch(e){ /* необязательная возможность браузера — без неё всё работает */ } };
  const center=el=>{ if(!el||!el.getBoundingClientRect) return [innerWidth/2,innerHeight/2]; const r=el.getBoundingClientRect(); return [r.left+r.width/2,r.top+r.height/2] };
  const burst=(x,y,n,colors,spread)=>{ if(REDUCED||Store.get().noPhysics) return; for(let i=0;i<n;i++){ const d=document.createElement('i'); d.className='fx-dot'; d.style.cssText=`left:${x}px;top:${y}px;background:${colors[i%colors.length]}`; document.body.appendChild(d);
      const a=Math.random()*6.283, r=spread*(.5+Math.random()*.7); d.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:.9},{transform:`translate(calc(-50% + ${Math.cos(a)*r}px),calc(-50% + ${Math.sin(a)*r+20}px)) scale(.4)`,opacity:0}],{duration:700+Math.random()*400,easing:'cubic-bezier(.2,.7,.2,1)'}).onfinish=()=>d.remove() } };
  const ring=(x,y,color)=>{ if(REDUCED) return; const d=document.createElement('i'); d.className='fx-ring'; d.style.cssText=`left:${x}px;top:${y}px;border-color:${color}`; document.body.appendChild(d); d.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:.7},{transform:'translate(-50%,-50%) scale(2.2)',opacity:0}],{duration:650,easing:'ease-out'}).onfinish=()=>d.remove() };
  return { play(kind,el){ const [x,y]=center(el);
    if(kind==='tick'){ tone([[880,0,.06]],'sine',.02) }
    else if(kind==='success'){ ring(x,y,'#7FE0B5'); burst(x,y,8,['#7FE0B5','#9CD6FF'],60); tone([[660,0,.12],[990,.08,.18]]) }
    else if(kind==='error'){ if(el&&el.animate&&!REDUCED) el.animate([{transform:'translateX(0)'},{transform:'translateX(-5px)'},{transform:'translateX(4px)'},{transform:'translateX(0)'}],{duration:300}); tone([[220,0,.18]],'triangle',.035) }
    else if(kind==='finish'){ burst(innerWidth/2,innerHeight*.35,26,['#9CD6FF','#B7A4FF','#7FE0B5','#F2EEFF'],180); tone([[523,0,.25],[659,.1,.25],[784,.2,.35],[1046,.32,.45]],'sine',.045) }
    else if(kind==='levelup'){ ring(innerWidth/2,innerHeight/2,'#B7A4FF'); burst(innerWidth/2,innerHeight/2,18,['#B7A4FF','#F2C77A'],140); tone([[587,0,.2],[880,.12,.35]]) }
    else if(kind==='return'){ ring(x,y,'#9CD6FF'); tone([[440,0,.2],[660,.15,.3]],'sine',.03) } } } })();

/* контекстные подсказки: не чаще 1 раза в 3 минуты, без мигания, всегда можно закрыть */
const Nudge={ check(page){ if(!Auth.user||['signup','login','reset','onboarding','exam'].includes(page)) return; const s=Store.get(); if(s.plan?.answers?.reminders===$t('chapt.ne_napominat')) return;
    if(Date.now()-(s.nudgeAt||0)<180000||$('#nudge')) return; const g=s.sig||{}; const h=new Date().getHours(); const seen=s.nudgeSeen||{}; const key=id=>id+':'+today(); let n=null;
    const cand=[
      [(g.gapDays||0)>=3&&!seen[key('back')],'back',$t('chapt.s_vozvrascheniem'),`${$t('chapt.vas_ne_bylo')} ${g.gapDays} ${$t('chapt.dn_nachnem_s')}`,$t('chapt.povtorit'),'#/review','return'],
      [(h>=23||h<5)&&page==='lesson'&&!seen[key('late')]&&Object.keys(s.done||{}).length>0,'late',$t('chapt.uzhe_pozdno'),`${$t('chapt.mozg_luchshe_zakreplya')}${s.plan?.answers?.when?`, ${s.plan.answers.when.toLowerCase()}`:''}.`,$t('chapt.ponyatno'),null],
      [(g.skipPractice||0)>=2&&page==='lesson'&&!seen[key('practice')],'practice',$t('chapt.praktika_glavnoe'),$t('chapt.vy_propustili_trenazhe'),$t('chapt.otkryt_trenazher'),'practice'],
      [page==='lesson'&&(window.__lesson&&(Store.get().qAns||{})&&Object.keys(Store.get().review||{}).filter(k=>k.startsWith(window.__lesson.id)).length>=2)&&!seen[key('wrong')],'wrong',$t('chapt.sprosite_nastavnika'),$t('chapt.v_etom_uroke'),$t('chapt.sprosit'),'tutor'],
      [window.__sessionStart&&Date.now()-window.__sessionStart>50*60000&&!seen[key('break')],'break',$t('chapt.vremya_pauzy'),$t('chapt.vy_uchites_pochti'),$t('chapt.horosho'),null],
      [reviewDue().length>=5&&page==='dashboard'&&!seen[key('rev')],'rev',$t('chapt.povtorenie_zhdet'),`${reviewDue().length} ${$t('chapt.kartochek_na_segodnya')}`,$t('chapt.povtorit'),'#/review']];
    for(const c of cand) if(c[0]){ n=c; break } if(!n) return; const [,id,t,msg,btn,go,fx]=n;
    Store.set({nudgeAt:Date.now(),nudgeSeen:{...seen,[key(id)]:1}}); Signals.log('nudge',{id});
    document.body.insertAdjacentHTML('beforeend',`<div id="nudge" class="nudge glass" role="status"><b class="small">${esc(t)}</b><p class="xs t2" style="margin:4px 0 10px">${esc(msg)}</p><div class="row" style="gap:6px"><button class="btn sm primary" id="nudgeGo">${esc(btn)}</button><button class="btn sm ghost" id="nudgeX" aria-label="${$t('chapt.zakryt_podskazku')}">${$t('chat.zakryt')}</button></div></div>`);
    const nd=$('#nudge'); Phys.pop(nd); if(fx) Effects.play(fx,nd);
    const close=()=>{ nd.animate&&!REDUCED?nd.animate([{opacity:1},{opacity:0,transform:'translateY(10px)'}],{duration:220}).onfinish=()=>nd.remove():nd.remove() };
    $('#nudgeX').onclick=close; $('#nudgeGo').onclick=()=>{ close(); if(!go) return; if(go==='practice') $('.ph[data-key="practice"]')?.click(); else if(go==='tutor'){ $('.tab[data-tab=tutor]')?.click(); if(innerWidth<=1180) Actions.sheet({dataset:{t:'#pRight'}}) } else Router.go(go) }; setTimeout(()=>$('#nudge')&&close(),20000) } };
setInterval(()=>Nudge.check(document.body.dataset.page),60000);
window.__sessionStart=Date.now();
/* ==== core/idb.js ==== */
/* =========================================================
   INDEXEDDB (Dexie): офлайн-слой хранилища — большие данные, журнал событий,
   очередь неотправленных изменений. Облако остаётся основным.
   ========================================================= */
const IDB=(()=>{ let db=null, mode=null; const U=()=>Vault.__uid()||'guest';
  /* нативный IndexedDB — запасной вариант, если Dexie не загрузилась */
  const nat=()=>new Promise(res=>{ try{ const r=indexedDB.open('ai-academy-native',1); r.onupgradeneeded=()=>{ const d=r.result; const docs=d.createObjectStore('docs',{keyPath:['uid','key']}); docs.createIndex('uid','uid'); const ev=d.createObjectStore('events',{keyPath:'id',autoIncrement:true}); ev.createIndex('uid','uid'); const ob=d.createObjectStore('outbox',{keyPath:['uid','key']}); ob.createIndex('uid','uid') };
      r.onsuccess=()=>{ db=r.result; mode='native'; res(true) }; r.onerror=()=>res(false) }catch(e){ res(false) } });
  const tx=(store,m,fn)=>new Promise((res,rej)=>{ try{ const t=db.transaction(store,m); const st=t.objectStore(store); const out=fn(st); t.oncomplete=()=>res(out&&'result' in out?out.result:undefined); t.onerror=()=>rej(t.error) }catch(e){ rej(e) } });
  const ready=new Promise(res=>{ try{ const s=document.createElement('script'); s.src='https://cdn.jsdelivr.net/npm/dexie@4.0.8/dist/dexie.min.js'; s.async=true;
    const fallback=()=>nat().then(res);
    s.onload=()=>{ try{ db=new Dexie('ai-academy'); db.version(1).stores({docs:'&[uid+key],uid,updated',events:'++id,uid,type,t',outbox:'&[uid+key],uid,t'}); db.open().then(()=>{ mode='dexie'; res(true) }).catch(()=>{ db=null; fallback() }) }catch(e){ fallback() } };
    s.onerror=fallback; setTimeout(()=>{ if(!mode) { s.onload=null; fallback() } },6000); document.head.appendChild(s) }catch(e){ nat().then(res) } });
  const all=(store,uid)=>mode==='dexie'?db[store].where('uid').equals(uid).toArray():tx(store,'readonly',st=>st.index('uid').getAll(uid));
  return { ready, get ok(){ return !!db }, get mode(){ return mode },
    async put(uid,key,val){ if(!await ready) return; try{ if(mode==='dexie') val===null?await db.docs.delete([uid,key]):await db.docs.put({uid,key,val,updated:Date.now()}); else await tx('docs','readwrite',st=>val===null?st.delete([uid,key]):st.put({uid,key,val,updated:Date.now()})) }catch(e){ ErrorLog.add('idb',e,{warn:true}) } },
    async get(uid,key){ if(!await ready) return null; try{ const r=mode==='dexie'?await db.docs.get([uid,key]):await tx('docs','readonly',st=>st.get([uid,key])); return r?.val??null }catch(e){ return null } },
    async list(uid,prefix){ if(!await ready) return {}; try{ const rows=await all('docs',uid); const o={}; rows.forEach(r=>{ if(r.key.startsWith(prefix)) o[r.key]=r.val }); return o }catch(e){ return {} } },
    async outPut(uid,key,val){ if(!await ready) return; try{ mode==='dexie'?await db.outbox.put({uid,key,val,t:Date.now()}):await tx('outbox','readwrite',st=>st.put({uid,key,val,t:Date.now()})) }catch(e){ ErrorLog.add('idb',e,{warn:true}) } },
    async outDel(uid,key){ if(!await ready) return; try{ mode==='dexie'?await db.outbox.delete([uid,key]):await tx('outbox','readwrite',st=>st.delete([uid,key])) }catch(e){ ErrorLog.add('idb',e,{warn:true}) } },
    async outAll(uid){ if(!await ready) return []; try{ return await all('outbox',uid) }catch(e){ return [] } },
    async event(type,data){ if(!await ready) return; const row={uid:U(),type,t:Date.now(),data:JSON.parse(JSON.stringify(data||{}))}; try{ if(mode==='dexie'){ await db.events.add(row); const n=await db.events.count(); if(n>5000){ const old=await db.events.orderBy('id').limit(n-5000).primaryKeys(); await db.events.bulkDelete(old) } } else await tx('events','readwrite',st=>st.add(row)) }catch(e){ ErrorLog.add('idb',e,{warn:true}) } },
    async events(){ if(!await ready) return []; try{ return await all('events',U()) }catch(e){ return [] } },
    async usage(){ try{ return await navigator.storage.estimate() }catch(e){ return null } },
    /* v8: управление хранилищем */
    async docsAll(uid){ if(!await ready) return []; try{ return await all('docs',uid) }catch(e){ return [] } },
    async eventsOf(uid){ if(!await ready) return []; try{ return await all('events',uid) }catch(e){ return [] } },
    async clearEvents(uid,before){ if(!await ready) return 0; try{ const rows=(await all('events',uid)).filter(r=>!before||r.t<before); for(const r of rows){ mode==='dexie'?await db.events.delete(r.id):await tx('events','readwrite',st=>st.delete(r.id)) } return rows.length }catch(e){ return 0 } },
    async clearUid(uid){ if(!await ready) return; try{ for(const r of await all('docs',uid)){ mode==='dexie'?await db.docs.delete([uid,r.key]):await tx('docs','readwrite',st=>st.delete([uid,r.key])) } for(const r of await all('outbox',uid)){ mode==='dexie'?await db.outbox.delete([uid,r.key]):await tx('outbox','readwrite',st=>st.delete([uid,r.key])) } await this.clearEvents(uid) }catch(e){ ErrorLog.add('idb',e,{warn:true}) } } } })();
/* ==== core/mentor-actions.js ==== */
/* ---------- методолог: системный промпт, действия, офлайн-режим ---------- */
function mentorSystem(){ const s=Store.get(); const sig=Signals.compute().map(x=>`${x[1]}: ${x[2]}`).join('; '); const p=s.plan; const pr=s.program;
  return `${$t('mentoactio.ty_ai_metodolog')} ${s.plan?.answers?.feedback||$t('mentoactio.spokoyno_i_po')}${$t('mentoactio.otvechay_na_yazyke')}
<${$t('mentoactio.pamyat')}>\n${memoryText()||$t('mentoactio.net_dannyh')}\n<${$t('mentoactio.pamyat_2')}>
<${$t('mentoactio.signaly')}>${sig}<${$t('mentoactio.signaly_2')}>
<${$t('mentoactio.plan')}>${p?`${$t('mentoactio.kursy')} ${p.courses.map(x=>courseBy(x).title).join(' → ')}${$t('mentoactio.nedelya')} ${planWeekIndex(p).i+1} ${$t('exams.iz')} ${p.weeks.length}${$t('mentoactio.temp')} ${p.pace}; ${p.hours} ${$t('mentoactio.ch_ned')}`:$t('mentoactio.net_plana')}<${$t('mentoactio.plan_2')}>
${pr?`<${$t('mentoactio.programma')}>${pr.summary} ${$t('mentoactio.proekty')} ${(pr.projects||[]).map(x=>x.title).join('; ')}<${$t('mentoactio.programma_2')}>`:''}
<${$t('mentoactio.predlozheniya_sistemy')}>${adaptations().map(a=>a.title+' — '+a.why).join('; ')||$t('mento.net')}<${$t('mentoactio.predlozheniya_sistemy_2')}>` }
function mentorOffline(){ const ad=adaptations(); const t=Store.get().plan?planToday():null;
  return `${$t('mentoactio.metodolog_rabotaet_bez')}${t?`${$t('mentoactio.segodnya_po_planu')} ${t.study?`≈ ${t.budget} ${$t('cours.min')}`:$t('mentoactio.den_otdyha')}.\n`:''}${t?.behind?`${$t('mentoactio.otstavanie')} ${t.behind} ${$t('mentoactio.shag')}`:''}${ad.length?ad.map(a=>`- ${a.title}: ${a.why}. [[${a.act}]]`).join('\n'):$t('mentoactio.vse_idet_po')}` }
const ACT_LABEL={'pace:slow':$t('mentoactio.snizit_temp'),'pace:normal':$t('mentoactio.optimalnyy_temp'),'pace:fast':$t('adapt.uskorit_temp'),'rebalance':$t('mentoactio.perestroit_plan'),'review':$t('mentoactio.otkryt_povtorenie'),'open:#/onboarding':$t('mentoactio.izmenit_celi'),'open:#/plan':$t('mentoactio.otkryt_plan'),'open:#/practice':$t('mentoactio.k_praktike')};
function actionize(html){ return html.replace(/\[\[(pace:(?:slow|normal|fast)|rebalance|review|open:#\/[\w\/?=&%-]*)\]\]/g,(m,a)=>`<button class="btn sm mentor-act" data-act="adapt" data-a="${a}" data-t="${esc(ACT_LABEL[a]||$t('cours.otkryt'))}" data-w="${$t('mentoactio.po_sovetu_metodologa')}">${esc(ACT_LABEL[a]||$t('cours.otkryt'))}</button>`) }
const _tSys=Tutor.system.bind(Tutor), _tAsk=Tutor.ask.bind(Tutor);
Tutor.system=function(ctx){ if(ctx.role==='mentor') return mentorSystem(); const s=Store.get(); const L=ctx.lessonId?LESSONS[ctx.lessonId]:null; const en=L&&lessonLang(L)==='en';
  return _tSys(ctx)+`\n<${$t('mentoactio.chto_izvestno_ob')}>\n${memoryText()||'—'}\n<${$t('mentoactio.chto_izvestno_ob_2')}>${$t('mentoactio.ton_obratnoy_svyazi')} ${s.plan?.answers?.feedback||$t('mentoactio.spokoyno_i_po')}${$t('mentoactio.glubina_obyasneniy')} ${s.plan?.answers?.depth||$t('memor.balans')}.${en?$t('mentoactio.kurs_idet_na'):''}` };
Tutor.ask=async function(o){ Signals.log(o.ctx.role==='mentor'?'mentor':'tutor'); if(o.ctx.role==='mentor'&&AI.current.id==='mock') return mentorOffline(); return _tAsk(o) };
const _chatSuggest0=chatSuggest; chatSuggest=function(ctx){ return ctx.role==='mentor'?[$t('mentoactio.ya_otstayu_chto'),$t('mentoactio.kak_ne_brosit'),$t('mentoactio.podhodit_li_mne'),$t('mentoactio.kakoy_proekt_sdelat')]:_chatSuggest0(ctx) };
/* ==== ui/page-head.js ==== */
/* =========================================================
   v6 — отдельные страницы вместо плотных экранов
   ========================================================= */
const pageHead=(kick,title,lead,right)=>`<header class="page-head"><div style="max-width:780px">${kick?`<div class="kick">${kick}</div>`:''}<h1 class="h1">${title}</h1>${lead?`<p class="lead">${lead}</p>`:''}</div>${right?`<div class="row" style="gap:10px">${right}</div>`:''}</header>`;
const backTo=(href,label)=>`<a href="${href}">← ${label}</a>`;
const hubTile=(href,ic,title,desc,big,bigSub,a,b)=>`<a class="hub-tile" href="${href}" data-tilt style="--a:${a};--b:${b}"><span class="ic" aria-hidden="true">${ic}</span><h3>${title}</h3><p>${desc}</p><div class="big"><span><b>${big}</b>${bigSub?` <span>${bigSub}</span>`:''}</span><span class="go">${$t('pagehead.otkryt')}</span></div></a>`;
/* ==== pages/journey.js ==== */
/* ---------- My AI Journey: просторный хаб ---------- */
Pages.dashboard=()=>{ const s=Store.get(); const lv=levelOf(s.xp); const doneN=Object.keys(s.done).length; const total=Object.keys(LESSONS).length; const pct=Math.round(doneN/total*100);
  const cur=s.lastLesson&&LESSONS[s.lastLesson]; const cc=cur&&findCourse(cur.course); const p=s.plan; const t=p?planToday():null; const wi=p?planWeekIndex(p):null;
  const ad=adaptations(); const inProg=COURSES.filter(c=>courseProgress(c)>0||isEnrolled(c.slug)); const exams=Object.values(s.exams||{}).filter(e=>e.passed).length; const labs=Object.values(s.labs||{}).filter(x=>x&&x.best>=70).length;
  const certs=COURSES.filter(c=>courseProgress(c)===100&&courseCert(c).ok).length; const mem=(s.memory||[]).length; const due=reviewDue().length;
  return `<div class="wrap">
  ${pageHead(`${$t('chat.privet')} ${esc(s.name||'')}`,'My AI Journey',$t('journ.vash_lichnyy_kabinet'),`<span class="badge iris">${lv.name} · ${s.xp} XP</span><span class="badge">${$t('journ.seriya')} ${streak()} ${$t('autom.dn')}</span>`)}
  <section class="panel hub-hero" data-s3d>
    <div class="ring" style="--p:${pct}"><span>${pct}%</span></div>
    <div>${cur?`<div class="xs muted">${$t('journ.prodolzhit_s_togo')}</div><h2 class="h2" style="margin:8px 0 6px;font-size:clamp(1.5rem,2.6vw,2.2rem)">${esc(lTitle(cur))}</h2><p class="t2">${esc(cTitle(cc))} ${$t('journ.proydeno')} ${courseProgress(cc)}%</p>`
      :`<div class="xs muted">${$t('store.pervyy_shag')}</div><h2 class="h2" style="margin:8px 0 6px;font-size:clamp(1.5rem,2.6vw,2.2rem)">${p?$t('journ.nachnite_pervyy_urok'):$t('journ.vyberite_pervyy_kurs')}</h2><p class="t2">${p?$t('journ.plan_uzhe_sobran'):$t('journ.ili_proydite_opros')}</p>`}
      ${t?`<p class="small t2" style="margin-top:14px">${t.study?`${$t('journ.segodnya')}${t.dn}${$t('journ.po_planu')} ${t.budget} ${$t('cours.min')}`:`${$t('journ.segodnya')}${t.dn}${$t('journ.den_otdyha_po')}`}${t.behind?` · <b style="color:var(--sun)">${$t('journ.otstavanie')} ${t.behind} ${$t('autom.shag')}</b>`:''}</p>`:''}</div>
    <div class="stack" style="min-width:220px">${cur?`<a class="btn primary lg magnetic" href="#/lesson/${cur.id}">${$t('journ.prodolzhit_urok')}</a>`:`<a class="btn primary lg magnetic" href="${p&&nextPlanItem()?itemHref(nextPlanItem()):'#/courses'}">${p?$t('journ.nachat'):$t('catal.katalog_kursov')}</a>`}${p?'':$t('journ.a_class_btn')}</div>
  </section>
  ${ad.length?`<div class="panel pad row between" style="margin-top:var(--s5)"><div class="row" style="gap:16px;flex-wrap:nowrap"><span class="brand-mark" style="width:38px;height:38px;flex:none"></span><div><b>${$t('journ.metodolog_predlagaet')} ${esc(ad[0].title.toLowerCase())}</b><p class="small t2" style="margin-top:4px">${$t('journ.potomu_chto')} ${esc(ad[0].why)}.</p></div></div><div class="row"><button class="btn primary" data-act="adapt" data-a="${ad[0].act}" data-t="${esc(ad[0].title)}" data-w="${esc(ad[0].why)}">${$t('journ.primenit')}</button><a class="btn" href="#/mentor">${$t('journ.obsudit')}</a></div></div>`:''}

  ${FollowUp.html('dashboard')}
  <div class="hub-sec"><h2 class="h2">${$t('home.obuchenie')}</h2><div class="hub hub-2" style="margin-top:0">
    ${hubTile('#/plan','◷',$t('navauth.moy_plan'),p?`${$t('journ.nedelya')} ${wi.i+1} ${$t('exams.iz')} ${p.weeks.length}${$t('journ.marshrut_po_kursam')}`:$t('journ.otvette_na_voprosy'),p?`${Math.round(p.weeks.reduce((a,w)=>a+w.items.filter(wi.isDone).length,0)/Math.max(1,p.weeks.reduce((a,w)=>a+w.items.length,0))*100)}%`:'—',p?$t('journ.vypolneno'):$t('mentoactio.net_plana'),'#34E0A1','#3B9CFF')}
    ${hubTile('#/program','✦',$t('journ.moya_programma'),s.program?$t('journ.sostavlena_ai_metodolo'):$t('journ.poyavitsya_posle_opros'),s.program?(s.program.projects||[]).length:'—',$t('journ.proekta'),'#B46BFF','#FF5FA2')}
    ${hubTile('#/my-courses','▦',$t('journ.moi_kursy'),$t('journ.kursy_na_kotorye'),inProg.length,$t('journ.v_rabote'),'#22D3EE','#6C7CFF')}
    ${hubTile('#/review','↻',$t('revie.povtorenie'),$t('journ.voprosy_v_kotoryh'),due,$t('journ.na_segodnya'),'#FFB547','#FF5F7E')}
  </div></div>

  <div class="hub-sec"><h2 class="h2">${$t('journ.rezultaty')}</h2><div class="hub" style="margin-top:0">
    ${hubTile('#/progress','◈',$t('journ.progress_i_navyki'),$t('journ.karta_navykov_aktivnos'),lv.name,`${s.xp} XP`,'#6C7CFF','#22D3EE')}
    ${hubTile('#/account?tab=learning','✎',$t('journ.ekzameny_i_laboratorny'),$t('journ.vse_ocenki_po'),`${exams}/6`,`${$t('journ.ekzamenov')} ${labs} ${$t('journ.lab')}`,'#FF9F43','#FF5FA2')}
    ${hubTile('#/portfolio','❖',$t('journ.portfolio_i_sertifikat'),$t('journ.proekty_kotorye_mozhno'),(s.portfolio||[]).length,`${$t('journ.proektov')} ${certs} ${$t('journ.sert')}`,'#3BB8FF','#B46BFF')}
  </div></div>

  <div class="hub-sec"><h2 class="h2">${$t('journ.personalnyy_ai')}</h2><div class="hub hub-2" style="margin-top:0">
    ${hubTile('#/mentor','☾',$t('chat.ai_metodolog'),$t('journ.otdelnyy_agent_pro'),ad.length||'✓',ad.length?$t('journ.predlozheniy'):$t('journ.vse_po_planu'),'#B46BFF','#6C7CFF')}
    ${hubTile('#/signals','∿',$t('journ.signaly_obucheniya'),$t('journ.35_signalov_temp'),Signals.compute().length,$t('journ.signalov'),'#2DD4BF','#6C7CFF')}
    ${hubTile('#/account?tab=memory','◎',$t('journ.chto_ai_znaet'),$t('journ.fakty_na_kotorye'),mem,$t('journ.faktov'),'#FF8FD0','#B46BFF')}
    ${hubTile('#/account?tab=files','▤',$t('journ.moi_fayly'),$t('journ.dokumenty_dlya_nastavn'),Files.list().length,$t('journ.faylov'),'#8FD8FF','#34E0A1')}
  </div></div>

  <div class="hub-sec">${UI.sectionHead($t('journ.rekomenduem_dalshe'),$t('journ.pod_vash_sleduyuschiy'),`<a class="btn" href="#/my-courses">${$t('journ.vse_moi_kursy')}</a>`)}<div class="grid g3">${recommendCourses().map(UI.courseCard).join('')}</div></div>
  </div>${footer()}` };
function recommendCourses(){ const sl=skillLevels(); const next=SKILLS.find(k=>sl[k]<2)||SKILLS[4]; const r=COURSES.filter(c=>c.skills.includes(next)&&courseProgress(c)<100); return (r.length?r:COURSES.slice(3,6)).slice(0,3) }
/* ==== pages/course-tabs.js ==== */
/* ---------- вкладки курса: каждая — отдельная страница ---------- */
const COURSE_TABS=[[undefined,$t('courstabs.obzor')],['program',$t('i18n.programma')],['practice',$t('courstabs.praktika_i_proekt')],['updates',$t('courstabs.obnovleniya')],['faq','FAQ']];
const courseTabs=(c,sub)=>`<nav class="ctabs glass" aria-label="${$t('courstabs.razdely_kursa')}">${COURSE_TABS.map(([k,l])=>`<a href="#/course/${c.slug}${k?'/'+k:''}" ${k===sub?'aria-current="page"':''}>${l}</a>`).join('')}</nav>`;
/* ==== ui/wash.js ==== */
/* ---------- цветная волна между страницами ---------- */
const Wash=(()=>{ let el=null; return { play(){ if(REDUCED) return; if(!el){ el=document.createElement('div'); el.id='wash'; el.setAttribute('aria-hidden','true'); document.body.appendChild(el) }
  const [x,y]=Transit.point||[innerWidth/2,innerHeight*.4]; el.style.setProperty('--wx',x+'px'); el.style.setProperty('--wy',y+'px');
  el.getAnimations().forEach(a=>a.cancel()); el.animate([{opacity:0},{opacity:.3,offset:.35},{opacity:0}],{duration:1100,easing:'ease-in-out'}) } } })();
/* ==== core/lesson-meta.js ==== */
/* =========================================================
   УРОК: метаданные и помощники, нужные до загрузки плеера урока (быстрый старт).
   Этапы урока (PHASES_FOR, theorySteps, phaseRaw…) — в core/lesson-phases.js, грузится вместе с плеером.
   ========================================================= */

/* ---------- LessonContent ---------- */
const proX=L=>{ if(!L||L.course!=='ai-foundations'||typeof PRO_X==='undefined'||!PRO_X[L.title]) return null; return lessonLang(L)==='en'&&PRO_X_EN[L.title]?PRO_X_EN[L.title]:PRO_X[L.title] };
/* длительность pro-уроков считается при сборке (data/lesson-index.js → LESSON_META.mins) и применяется в core/content.js */
/* Каталог настоящих записей уроков. Пусто, пока видео не опубликованы: никаких выдуманных src.
   Формат: { [lessonId]: { sources:{mp4, hls}, poster, duration, chapters:[{t,title}], transcript:[{t,text}] } } */
const LESSON_MEDIA={};
const fmtT=s=>{ s=Math.max(0,Math.floor(+s||0)); const h=Math.floor(s/3600), m=Math.floor(s%3600/60), x=s%60; return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0') };
const nextLessonOf=L=>{ const ls=allLessons(findCourse(L.course)); return ls[ls.findIndex(x=>x.id===L.id)+1]||null };
const lessonByTitle=(t,slug)=>Object.values(LESSONS).find(l=>l.title===t&&(!slug||l.course===slug));
const uid7=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);

function lessonType(L){ if(!isPro(L)) return 'short'; if(lessonMeta(L)?.capstone) return 'capstone'; return [1,2].includes(L.module)?'practical':'deep' }
const PH_DEF={intro:[$t('lessometa.start'),'Start'],video:[$t('i18n.videourok'),'Video lesson'],theory:[$t('i18n.teoriya'),'Theory'],deep:[$t('lessometa.glubzhe'),'Go deeper'],podcast:[$t('lessometa.podkast'),'Podcast'],check:[$t('i18n.proverka'),'Check'],practice:[$t('i18n.trenazher'),'Practice'],lab:[$t('i18n.laboratornaya'),'Lab'],summary:[$t('i18n.itogi'),'Wrap-up']};
const phName=(L,k)=>k==='practice'&&lessonType(L)==='practical'?$t('lessometa.try_it_first'):tx(...PH_DEF[k]);
/* ==== core/keeper.js ==== */
/* ---------- Keeper: автосохранение на каждое действие (debounce 300 мс) ---------- */
const Keeper={ t:{}, save(lid,patch){ const cur=Work.get(lid); Work.cache[lid]={...cur,...(typeof patch==='function'?patch(cur):patch)}; clearTimeout(this.t[lid]); this.t[lid]=setTimeout(()=>this.flush(lid),300); SaveInd.set('saving') },
  flush(lid){ clearTimeout(this.t[lid]); delete this.t[lid]; Work.set(lid,{}); SaveInd.set() },
  flushAll(){ Object.keys(this.t).forEach(l=>this.flush(l)) },
  pos(lid,patch){ this.save(lid,w=>({pos:{...(w.pos||{}),...patch,at:Date.now()}})) } };
addEventListener('pagehide',()=>Keeper.flushAll()); document.addEventListener('visibilitychange',()=>{ if(document.hidden) Keeper.flushAll() });
const SaveInd={ set(st){ const el=$('#saveInd'); if(!el) return; const v=st||Vault.status; const m={saving:['warn',$t('keepe.saving')],offline:['err',$t('keepe.offline_saved_on')],saved:['ok',$t('keepe.saved')],local:['ok',$t('keepe.saved_on_this')]}[v]||['ok',$t('keepe.saved')];
  el.className='save-ind '+m[0]; el.innerHTML=`<i></i>${m[1]}` } };
Vault.onStatus(()=>SaveInd.set());
/* ==== ui/undo.js ==== */
/* ---------- Undo: тост с отменой для важных действий ---------- */
function undoToast(msg,undo,ms=7000){ $('#undoToast')?.remove(); document.body.insertAdjacentHTML('beforeend',`<div id="undoToast" class="undo-toast glass" role="status"><span class="small">${esc(msg)}</span><button class="btn sm" id="undoBtn">${$t('undo.undo')}</button><button class="btn sm ghost icon" id="undoX" aria-label="${$t('undo.close')}">✕</button><i class="undo-timer" style="animation-duration:${ms}ms"></i></div>`);
  const el=$('#undoToast'); const close=()=>{ el.classList.add('out'); setTimeout(()=>el.remove(),260) }; const h=setTimeout(close,ms);
  $('#undoBtn').onclick=()=>{ clearTimeout(h); close(); try{ undo() }catch(e){ ErrorLog.add('undo',e,{warn:true}) } toast($t('undo.undone')) }; $('#undoX').onclick=()=>{ clearTimeout(h); close() } }
const Trash={ add(kind,lid,item){ Store.set(s=>({trash:[{id:uid7(),kind,lid,item,at:Date.now()},...(s.trash||[])].slice(0,30)})) },
  restore(id){ const t=(Store.get().trash||[]).find(x=>x.id===id); if(!t) return; if(t.kind==='tsn') Keeper.save(t.lid,w=>({tsn:[...(w.tsn||[]),t.item].sort((a,b)=>a.t-b.t)})); if(t.kind==='frag') Store.set(s=>({library:[t.item,...(s.library||[])]})); Store.set(s=>({trash:(s.trash||[]).filter(x=>x.id!==id)})) } };
/* ==== core/ts-notes.js ==== */
/* ---------- заметки к таймкодам и библиотека фрагментов ---------- */
const TsNotes={ list(lid){ return (Work.get(lid).tsn||[]).slice().sort((a,b)=>(a.src>b.src?1:a.src<b.src?-1:a.t-b.t)) },
  add(lid,src,t,label,text){ const n={id:uid7(),src,t,label,text,date:today()}; Keeper.save(lid,w=>({tsn:[...(w.tsn||[]),n]})); Signals.log('note_at_timestamp',{src}); return n },
  del(lid,id){ const n=(Work.get(lid).tsn||[]).find(x=>x.id===id); if(!n) return; Keeper.save(lid,w=>({tsn:(w.tsn||[]).filter(x=>x.id!==id)})); Trash.add('tsn',lid,n);
    undoToast($t('tsnotes.note_deleted'),()=>{ Trash.restore((Store.get().trash||[]).find(t=>t.item.id===id)?.id); window.__l7notes&&window.__l7notes(); if(document.body.dataset.page==='account'){ Router.render.keepScroll=true; Router.render() } }) } };
const Library={ add(lid,src,text,at){ Store.set(s=>({library:[{id:uid7(),lid,src,text,at,date:today()},...(s.library||[])].slice(0,300)})); toast($t('tsnotes.saved_to_your')) },
  del(id){ const it=(Store.get().library||[]).find(x=>x.id===id); if(!it) return; Store.set(s=>({library:(s.library||[]).filter(x=>x.id!==id)})); Trash.add('frag',it.lid,it); undoToast($t('tsnotes.clip_removed'),()=>{ Trash.restore((Store.get().trash||[]).find(t=>t.item.id===id)?.id); Router.render.keepScroll=true; Router.render() }) } };
function askTutor(text){ const tab=$('.player:not(.simple) .tab[data-tab=tutor]'); if(!tab){ const f=$('#aiFab'); f&&f.click(); setTimeout(()=>{ const i=$('#aiHost [data-c=in]'); if(i){ i.value=text; i.focus() } },120); return }
  tab.click(); if(innerWidth<=1480) Actions.sheet({dataset:{t:'#pRight'}}); setTimeout(()=>{ const i=$('#tutorHost [data-c=in]'); if(i){ i.value=text; i.dispatchEvent(new Event('input')); i.focus() } },80) }
/* ==== core/files.js ==== */
/* ---------- файлы: скачивание (capability downloads → обычная ссылка) ---------- */
async function saveFile(name,data,type='text/markdown'){ try{ const dl=window.claude?.use?await window.claude.use('downloads'):null; if(dl){ await dl.save({filename:name,data}); return true } }catch(e){ if(e&&e.code==='declined') return false }
  try{ const a=document.createElement('a'); a.href=URL.createObjectURL(data instanceof Blob?data:new Blob([data],{type:type+';charset=utf-8'})); a.download=name; document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove() },2000); return true }catch(e){ if(typeof data==='string') copyText(data); return false } }
const fileSlug=t=>String(t).toLowerCase().replace(/[^a-zа-яё0-9]+/gi,'-').replace(/^-|-$/g,'').slice(0,50)||'lesson';
/* ==== core/media-store.js ==== */
/* ---------- MediaStore: видео/аудио урока. Облако (assets + db, общий для всех учеников) или это устройство (IndexedDB) ---------- */
const MediaStore={ shared:{}, mem:{}, urls:{},
  async cap(n){ try{ return window.claude?.use?await window.claude.use(n):null }catch(e){ return null } },
  async loadShared(lid,force){ if(!force&&lid in this.shared) return this.shared[lid]; let d=null; try{ const db=await this.cap('db'); if(db){ const s=await db.doc('media/'+lid).get(); d=s.exists?s.data():null } }catch(e){ ErrorLog.add('media-store',e,{warn:true}) } return this.shared[lid]=d },
  lkey:(lid,kind)=>`media_${lid}_${kind}`,
  async getLocal(lid,kind){ const k=this.lkey(lid,kind); if(this.mem[k]) return this.mem[k]; try{ if(await IDB.ready){ const v=await IDB.get(Vault.__uid()||'guest',k); if(v&&v.blob) return this.mem[k]=v } }catch(e){ ErrorLog.add('media-store',e,{warn:true}) } return null },
  url(k,blob){ if(!this.urls[k]) this.urls[k]=URL.createObjectURL(blob); return this.urls[k] },
  async video(L){ const lm=LESSON_MEDIA[L.id]; if(lm&&(lm.sources?.mp4||lm.src)) return {url:lm.sources?.mp4||lm.src,poster:lm.poster,chapters:lm.chapters||[],transcript:lm.transcript||[],kind:'catalog'};
    const sh=await this.loadShared(L.id); if(sh?.video?.id) return {url:'/_blob/'+sh.video.id,name:sh.video.name,chapters:sh.video.chapters||[],transcript:sh.video.transcript||[],kind:'cloud'};
    const lo=await this.getLocal(L.id,'video'); if(lo) return {url:this.url(this.lkey(L.id,'video'),lo.blob),name:lo.name,chapters:lo.chapters||[],transcript:lo.transcript||[],kind:'local'}; return null },
  async audio(L){ const sh=await this.loadShared(L.id); if(sh?.audio?.id) return {url:'/_blob/'+sh.audio.id,name:sh.audio.name,kind:'cloud'}; const lo=await this.getLocal(L.id,'audio'); return lo?{url:this.url(this.lkey(L.id,'audio'),lo.blob),name:lo.name,blob:lo.blob,kind:'local'}:null },
  async putLocal(lid,kind,rec){ rec={...rec,at:Date.now()}; const k=this.lkey(lid,kind); this.mem[k]=rec; setTimeout(()=>typeof StorageMgr!=='undefined'&&StorageMgr.enforce(),500); delete this.urls[k]; let ok=false; try{ if(await IDB.ready){ await IDB.put(Vault.__uid()||'guest',k,rec); ok=true } }catch(e){ ErrorLog.add('media-store',e,{warn:true}) } return ok },
  /* загрузка: видео mp4/webm → в облако урока (если у вас есть права автора), иначе на это устройство */
  async upload(L,kind,file){ const rec={blob:file,name:file.name,type:file.type,size:file.size,date:today()};
    if(kind==='video'&&/^video\/(mp4|webm)$/.test(file.type)&&file.size<=20*1048576){ const as=await this.cap('assets'), db=await this.cap('db');
      if(as&&db){ try{ const r=await as.upload(file); const cur=(await this.loadShared(L.id,true))||{}; await db.doc('media/'+L.id).set({...cur,video:{id:r.id,name:file.name,size:r.sizeBytes,date:today(),chapters:[],transcript:[]}}); this.shared[L.id]=null; await this.loadShared(L.id,true); return {where:'cloud'} }catch(e){ ErrorLog.add('media-store',e,{warn:true}) } } }
    const ok=await this.putLocal(L.id,kind,rec); return {where:ok?'local':'session'} },
  async patchMeta(L,kind,patch){ const sh=await this.loadShared(L.id); if(sh?.[kind]?.id){ try{ const db=await this.cap('db'); await db.doc('media/'+L.id).set({...sh,[kind]:{...sh[kind],...patch}}); this.shared[L.id]={...sh,[kind]:{...sh[kind],...patch}}; return }catch(e){ ErrorLog.add('media-store',e,{warn:true}) } }
    const lo=await this.getLocal(L.id,kind); if(lo) await this.putLocal(L.id,kind,{...lo,...patch}) },
  async removeLocal(lid,kind){ const k=this.lkey(lid,kind); delete this.mem[k]; if(this.urls[k]){ URL.revokeObjectURL(this.urls[k]); delete this.urls[k] } try{ await IDB.put(Vault.__uid()||'guest',k,null) }catch(e){ ErrorLog.add('media-store',e,{warn:true}) } },
  async listLocal(){ try{ if(!await IDB.ready) return Object.entries(this.mem).map(([k,v])=>({k,...v})); const o=await IDB.list(Vault.__uid()||'guest','media_'); return Object.entries(o).filter(([,v])=>v&&v.blob).map(([k,v])=>({k,...v})) }catch(e){ return [] } } };
function parseSubs(text){ const out=[]; const blocks=String(text).replace(/\r/g,'').split(/\n\n+/); const ts=s=>{ const m=s.match(/(?:(\d+):)?(\d+):(\d+)[.,](\d+)/); return m?(+(m[1]||0))*3600+(+m[2])*60+(+m[3])+(+m[4])/1000:null };
  blocks.forEach(b=>{ const lines=b.split('\n').filter(Boolean); const i=lines.findIndex(l=>l.includes('-->')); if(i<0) return; const t=ts(lines[i].split('-->')[0]); const txt=lines.slice(i+1).join(' ').replace(/<[^>]+>/g,'').trim(); if(t!=null&&txt) out.push({t,text:txt}) }); return out }
/* ==== core/media-hints.js ==== */
/* ---------- контекстные подсказки в медиа: не чаще раза в 3 минуты, один раз на тему, не мигают ---------- */
const MediaHint={ show(key,text,anchor){ const s=Store.get(); if(!anchor||(s.hintsSeen||{})[key]||Date.now()-(s.hintAt||0)<180000||$('.hint-bub')) return;
    Store.set({hintAt:Date.now(),hintsSeen:{...(s.hintsSeen||{}),[key]:1}}); const r=anchor.getBoundingClientRect(); if(!r.width) return;
    document.body.insertAdjacentHTML('beforeend',`<div class="hint-bub glass" role="status" style="left:${Math.max(12,Math.min(innerWidth-300,r.left))}px;top:${Math.min(innerHeight-120,r.bottom+10)}px"><span class="small">${esc(text)}</span><button class="btn sm ghost icon" aria-label="${$t('undo.close')}">✕</button></div>`);
    const b=$('.hint-bub'); const close=()=>{ b.classList.add('out'); setTimeout(()=>b.remove(),250) }; $('button',b).onclick=close; setTimeout(()=>$('.hint-bub')&&close(),12000); Router.onLeave(()=>b.remove()) } };

/* единая точка управления активным медиа (горячие клавиши) */
const MediaCtl={ active:null, set(c){ this.active=c }, clear(c){ if(!c||this.active===c) this.active=null } };
/* ==== core/resume.js ==== */
/* ---------- Comfort: «продолжить» везде, кабинет «Медиа», undo, голос, поиск по моментам ---------- */
function resumeBits(L){ if(!L) return ''; const w=Work.get(L.id), pos=w.pos||{}; const b=[]; if(pos.ph&&PH_DEF[pos.ph]) b.push(`${$t('resum.step')} «${phName(L,pos.ph)}»${pos.ph==='theory'&&pos.sub?`, ${$t('resum.part')} ${pos.sub+1}`:''}`);
  if(w.vid?.t>5) b.push(`${$t('resum.video')} ${fmtT(w.vid.t)}`); else if(w.slide) b.push(`${$t('resum.slide')} ${w.slide+1}`); if(w.podT>3) b.push(`${$t('resum.podcast')} ${fmtT(w.podT)}`); return b.join(' · ') }
/* ==== pages/resume-widgets.js ==== */
/* дашборд: точка возврата и плитка «Медиа» */
const _dash7=Pages.dashboard;
Pages.dashboard=(...a)=>{ let h=_dash7(...a); const s=Store.get(); const cur=s.lastLesson&&LESSONS[s.lastLesson]; const rb=cur?resumeBits(cur):'';
  if(rb) h=h.replace('<a class="btn primary lg magnetic" href="#/lesson/',`<span class="xs muted resume-note">↺ ${esc(rb)}</span><a class="btn primary lg magnetic" href="#/lesson/`);
  const nNotes=Object.values(Work.cache).reduce((a,w)=>a+(w.tsn||[]).length,0)+(s.library||[]).length;
  return h.replace(/(<div class="hub-sec"><h2 class="h2">(Персональный AI|Personal AI)<\/h2><div class="hub hub-2" style="margin-top:0">)/,`$1${hubTile('#/account?tab=media','◉',$t('resumwidge.media_notes'),$t('resumwidge.video_slides_and'),nNotes,$t('resumwidge.notes_clips'),'#22D3EE','#B46BFF')}`) };

/* главная: виджет «Продолжить» */
const _homeA7=Pages.home.after;
Pages.home.after=(...a)=>{ _homeA7&&_homeA7(...a); const s=Store.get(); const L=Auth.user&&s.lastLesson&&LESSONS[s.lastLesson]; if(!L||sessionStorageGet('contHide')) return; const rb=resumeBits(L);
  document.body.insertAdjacentHTML('beforeend',`<div class="cont-widget glass" id="contW" role="complementary" aria-label="${$t('resumwidge.continue_learning')}"><div style="min-width:0"><span class="xs muted">${$t('resumwidge.pick_up_where')}</span><b class="small">${esc(lTitle(L))}</b>${rb?`<span class="xs t2">${esc(rb)}</span>`:''}</div><a class="btn sm primary" href="#/lesson/${L.id}">▶ ${$t('resumwidge.continue')}</a><button class="btn sm ghost icon" id="contX" aria-label="${$t('resumwidge.hide')}">✕</button></div>`);
  $('#contX').onclick=()=>{ sessionStorageSet('contHide',1); $('#contW').remove() }; Router.onLeave(()=>$('#contW')?.remove()) };
function sessionStorageGet(k){ try{ return sessionStorage.getItem('aia:'+k) }catch(e){ return window['__ss'+k] } }
function sessionStorageSet(k,v){ try{ sessionStorage.setItem('aia:'+k,v) }catch(e){ window['__ss'+k]=v } }
/* ==== core/search-moments.js ==== */
/* поиск находит «тот момент в уроке»: разделы теории, реплики подкаста, ваши заметки */
const _search7=searchAll;
searchAll=function(qs){ const r=_search7(qs); if(!r) return r; if(typeof theorySteps!=='function') return r; /* моменты уроков — после загрузки плеера урока (openSearch догружает) */ const terms=qs.toLowerCase().split(/\s+/).map(stem).filter(t=>t.length>=3); if(!terms.length) return r; const hit=s=>{ s=String(s).toLowerCase(); return terms.reduce((a,t)=>a+(s.includes(t)?1:0),0) };
  const out=[]; Object.values(LESSONS).filter(L=>L.course==='ai-foundations'&&PRO[L.title]).forEach(L=>{ theorySteps(L).forEach((st,k)=>{ if(st.k!=='sec') return; const sc=hit(st.h)*2+hit(st.p); if(sc>=terms.length) out.push([sc,{ico:'¶',t:st.h,s:`${lTitle(L)} · ${$t('searcmomen.theory')}`,go:`#/lesson/${L.id}?p=theory&s=${st.ref}`}]) });
    const X=proX(L); if(X&&PHASES_FOR(L).some(k=>k==='video'||k==='podcast')){ const tl=podTimeline(podLines(L)); X.pod.forEach(([,t],k)=>{ const sc=hit(t); if(sc>=Math.max(1,terms.length)&&sc>0) out.push([sc-.5,{ico:'◉',t:t.slice(0,90)+(t.length>90?'…':''),s:`${lTitle(L)} · ${$t('resum.podcast')} ${fmtT(tl[k])}`,go:`#/lesson/${L.id}?p=${PHASES_FOR(L).includes('podcast')?'podcast':'video'}&t=${Math.round(tl[k])}&tab=podcast`}]) }) }
    (Work.get(L.id).tsn||[]).forEach(n=>{ if(hit(n.text)) out.push([9,{ico:'✎',t:n.text,s:`${lTitle(L)} · ${n.label}`,go:`#/lesson/${L.id}?p=${n.src==='podcast'&&PHASES_FOR(L).includes('podcast')?'podcast':'video'}&t=${n.t}&tab=${n.src}`}]) }) });
  const key=CUR_LANG==='en'?'Lesson moments':$t('searcmomen.momenty_urokov'); return {[key]:out.sort((a,b)=>b[0]-a[0]).slice(0,5).map(x=>x[1]),...r} };
/* ==== core/signals-ext.js ==== */
/* сигналы и адаптация: медленный режим ≥3 раз за неделю → предложить снизить темп */
const _slog7=Signals.log.bind(Signals);
Signals.log=function(type,data){ if(type==='slow_mode_on'){ const s=Store.get(); Store.set({sig:{...(s.sig||{}),slowLog:[...((s.sig||{}).slowLog||[]),today()].slice(-40)}}) } if(type==='note_at_timestamp'){ const s=Store.get(); Store.set({sig:{...(s.sig||{}),tsNotes:((s.sig||{}).tsNotes||0)+1}}) } if(type==='micro_bad'||type==='micro_ok'){ const s=Store.get(); const g=s.sig||{}; Store.set({sig:{...g,[type==='micro_ok'?'mOk':'mBad']:(g[type==='micro_ok'?'mOk':'mBad']||0)+1}}) } return _slog7(type,data) };
const slowWeek=()=>((Store.get().sig||{}).slowLog||[]).filter(d=>d>=new Date(Date.now()-7*864e5).toISOString().slice(0,10)).length;
const _sigc7=Signals.compute.bind(Signals);
Signals.compute=function(){ const r=_sigc7(); const g=Store.get().sig||{}; const m=(g.mOk||0)+(g.mBad||0); return [...r,[$t('signa.ponimanie'),$t('signaext.mikro_proverki_tochnos'),m?Math.round((g.mOk||0)/m*100)+'%':'—'],[$t('catal.format'),$t('signaext.medlennyy_rezhim_za'),slowWeek()],[$t('catal.format'),$t('signaext.zametok_k_taymkodam'),g.tsNotes||0]] };
const _adapt7=adaptations;
adaptations=function(){ const out=_adapt7(); const s=Store.get(); const n=slowWeek(); if(n>=3&&s.plan&&s.plan.pace!=='slow'&&!out.some(a=>a.act==='pace:slow')) out.push({id:'slowmode',title:$t('mentoactio.snizit_temp'),why:`${$t('signaext.medlennyy_rezhim_vklyu')} ${n} ${$t('signaext.raz_za_nedelyu')}`,act:'pace:slow'}); return out };

/* undo: завершение урока, смена плана */
const _savePlan7=savePlan;
savePlan=function(p){ const prev=Store.get().plan; const r=_savePlan7(p); if(prev&&prev.answers&&location.hash.indexOf('onboarding')<0&&location.hash.indexOf('fresh=1')<0) setTimeout(()=>undoToast($t('signaext.plan_updated'),()=>{ _savePlan7(prev); Router.render.keepScroll=true; Router.render() }),350); return r };
/* undo для отправки лабораторной */
const _slog7b=Signals.log;
Signals.log=function(type,data){ const r=_slog7b(type,data); if(type==='lab'&&window.__labSnap){ const sn=window.__labSnap; window.__labSnap=null; setTimeout(()=>undoToast($t('signaext.lab_submitted_0',[data?.score??'']),()=>{ Work.set(sn.lid,{attempts:sn.attempts}); Store.set(s=>({labs:{...(s.labs||{}),[sn.lid]:sn.labs||undefined},xp:sn.xp,portfolio:sn.portfolio,phk:{...(s.phk||{}),[sn.lid]:sn.phk||{}},phases:{...(s.phases||{}),[sn.lid]:sn.ph||[]}})); if(typeof LX!=='undefined'&&LX&&LX.id===sn.lid) l7Show(LX.ph) }),200) } return r };
/* ==== ui/chat-voice.js ==== */
/* голосовой ввод вопроса наставнику */
const _mountChat7=mountChat;
mountChat=function(host,ctx){ _mountChat7(host,ctx); const SR=window.SpeechRecognition||window.webkitSpeechRecognition; if(!SR) return; const comp=host.querySelector('.composer'); const inp=host.querySelector('[data-c="in"]'); if(!comp||!inp) return;
  const en=chatLang(ctx)==='en'; const b=document.createElement('button'); b.className='btn sm ghost icon mic'; b.type='button'; b.title=en?'Dictate a question':$t('chatvoice.zadat_vopros_golosom'); b.setAttribute('aria-label',b.title); b.textContent='🎙'; comp.insertBefore(b,comp.lastElementChild);
  let rec=null; b.onclick=()=>{ if(rec){ rec.stop(); return } try{ rec=new SR(); rec.lang=en?'en-US':'ru-RU'; rec.interimResults=true; const base=inp.value?inp.value+' ':''; b.classList.add('on');
    rec.onresult=e=>{ inp.value=base+[...e.results].map(r=>r[0].transcript).join(''); inp.dispatchEvent(new Event('input')) }; rec.onend=()=>{ rec=null; b.classList.remove('on'); inp.focus() }; rec.onerror=()=>{ toast(en?'Microphone is unavailable':$t('chatvoice.mikrofon_nedostupen')); }; rec.start() }catch(e){ rec=null; b.classList.remove('on'); toast(en?'Voice input is not supported here':$t('chatvoice.golosovoy_vvod_zdes')) } } };
/* ==== ui/hotkeys.js ==== */
/* «?» — горячие клавиши на любой странице */
addEventListener('keydown',e=>{ const ae=document.activeElement; if(e.key!=='?'||/INPUT|TEXTAREA|SELECT/.test(ae?.tagName)||ae?.isContentEditable) return; e.preventDefault(); showHotkeys() });
/* окно со списком горячих клавиш (доступно на любой странице по «?») */
function showHotkeys(){ const K=[['Space / K',$t('hotke.play_pause_media')],['← →',$t('hotke.seek_5_s')],['F',$t('hotke.media_fullscreen_focus')],['M',$t('hotke.mute_voice')],['N',$t('hotke.next_in_the')],['P',$t('hotke.back_in_the')],['S',$t('hotke.slow_mode')],['/ · Ctrl K',$t('hotke.search')],['?',$t('hotke.this_help')],['Esc',$t('hotke.close_dialog')]];
  openModal(`<h2 class="h3">${$t('hotke.keyboard_shortcuts')}</h2><table class="kbd-t">${K.map(([k,d])=>`<tr><td><kbd>${k}</kbd></td><td class="small t2">${d}</td></tr>`).join('')}</table><p class="xs muted" style="margin-top:12px">${$t('hotke.on_a_phone')}</p>`,$t('hotke.keyboard_shortcuts')) }
/* ==== core/notify-video.js ==== */
/* уведомления о вышедших видео (по подписке «Уведомить о публикации») */
const _notif7=notifications;
notifications=function(){ const list=_notif7(); const w=Store.get().sig?.notifyVideo||[]; w.forEach(lid=>{ if(!(lid in MediaStore.shared)) MediaStore.loadShared(lid); const sh=MediaStore.shared[lid]; if(sh?.video?.id&&LESSONS[lid]) list.unshift(['▶',$t('notifvideo.a_lesson_video'),lTitle(LESSONS[lid]),'#/lesson/'+lid+'?p=video&tab=video']) }); return list };
/* ==== core/crypto.js ==== */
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
  if((!window.claude||window.claude.__hosted)&&/^https?:$/.test(location.protocol)){ const m=document.createElement('meta'); m.httpEquiv='Content-Security-Policy'; m.content=CSP_POLICY; document.head.prepend(m) } }catch(e){ /* необязательная возможность браузера — без неё всё работает */ } })();

const b64e=buf=>{ const a=new Uint8Array(buf); let s=''; for(let i=0;i<a.length;i+=0x8000) s+=String.fromCharCode.apply(null,a.subarray(i,i+0x8000)); return btoa(s) };
const b64d=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const hexOf=buf=>[...new Uint8Array(buf)].map(x=>x.toString(16).padStart(2,'0')).join('');
const sha256hex=async t=>hexOf(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)));
const sha1hex=async t=>hexOf(await crypto.subtle.digest('SHA-1',new TextEncoder().encode(t)));
const rnd=n=>crypto.getRandomValues(new Uint8Array(n));

const SecureStore=(()=>{ let key=null, fresh=false, owner=null; const ITER=310000, te=new TextEncoder(), td=new TextDecoder();
  const kek=async(secret,salt)=>{ const km=await crypto.subtle.importKey('raw',te.encode(secret),'PBKDF2',false,['deriveKey']); return crypto.subtle.deriveKey({name:'PBKDF2',salt:b64d(salt),iterations:ITER,hash:'SHA-256'},km,{name:'AES-KW',length:256},false,['wrapKey','unwrapKey']) };
  const unwrap=async(w,K,ex)=>crypto.subtle.unwrapKey('raw',b64d(w),K,'AES-KW',{name:'AES-GCM',length:256},ex,['encrypt','decrypt']);
  const wrap=async(dek,K)=>b64e(await crypto.subtle.wrapKey('raw',dek,K,'AES-KW'));
  const norm=c=>String(c).replace(/[-\s]/g,'').toUpperCase();
  const recoveryCode=()=>{ const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let s=''; rnd(24).forEach((x,i)=>{ s+=A[x%32]; if(i%4===3&&i<23) s+='-' }); return s };
  const uidk=()=>Vault.__uid()||'guest';
  return { ITER, get ready(){ return !!key }, get supported(){ return !!(window.crypto&&crypto.subtle) },
    /* пароль → KEK (PBKDF2 310k) → развернуть ключ данных DEK; при первом входе DEK создаётся вместе с ключом восстановления */
    async unlock(pw,acc){ if(!this.supported) return {enc:acc.enc}; let enc=acc.enc, recovery=null;
      if(!enc||!enc.wrapped){ const dek=await crypto.subtle.generateKey({name:'AES-GCM',length:256},true,['encrypt','decrypt']); const salt=b64e(rnd(16)), rsalt=b64e(rnd(16)); recovery=recoveryCode();
        enc={v:1,alg:'AES-GCM-256 · PBKDF2-SHA256 310 000 · AES-KW',salt,wrapped:await wrap(dek,await kek(pw,salt)),rsalt,rwrapped:await wrap(dek,await kek(norm(recovery),rsalt)),created:today()} }
      key=await unwrap(enc.wrapped,await kek(pw,enc.salt),false); fresh=true; return {enc,recovery} },
    async restore(){ const u=uidk(); if(key&&(fresh||owner===u)){ owner=u; if(fresh){ fresh=false; await this.persist() } return true } key=null; owner=u; try{ const k=await IDB.get(u,'__dek'); if(k&&k.type==='secret') key=k }catch(e){ ErrorLog.add('crypto',e,{warn:true}) } return !!key },
    async persist(){ if(key) try{ await IDB.put(uidk(),'__dek',key) }catch(e){ ErrorLog.add('crypto',e,{warn:true}) } },
    async lock(){ try{ await IDB.put(uidk(),'__dek',null) }catch(e){ ErrorLog.add('crypto',e,{warn:true}) } key=null; owner=null },
    async rewrap(enc,oldPw,newPw){ const dek=await unwrap(enc.wrapped,await kek(oldPw,enc.salt),true); const salt=b64e(rnd(16)); return {...enc,salt,wrapped:await wrap(dek,await kek(newPw,salt))} },
    async fromRecovery(enc,code,newPw){ const dek=await unwrap(enc.rwrapped,await kek(norm(code),enc.rsalt),true); const salt=b64e(rnd(16)); key=await unwrap(await wrap(dek,await kek(newPw,salt)),await kek(newPw,salt),false); return {...enc,salt,wrapped:await wrap(dek,await kek(newPw,salt))} },
    async newRecovery(enc,pw){ const dek=await unwrap(enc.wrapped,await kek(pw,enc.salt),true); const code=recoveryCode(), rsalt=b64e(rnd(16)); return {enc:{...enc,rsalt,rwrapped:await wrap(dek,await kek(norm(code),rsalt))},code} },
    async enc(obj){ const iv=rnd(12); const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,te.encode(JSON.stringify(obj))); return {__enc:1,v:1,iv:b64e(iv),ct:b64e(ct)} },
    async dec(o){ return JSON.parse(td.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b64d(o.iv)},key,b64d(o.ct)))) } } })();

/* TOTP (RFC 6238): HMAC-SHA1, 6 цифр, 30 секунд — совместим с Google Authenticator, 1Password, Яндекс Ключом */
const ok2fa=async(t,c)=>!!t&&(await TOTP.verify(t.secret,c)||(t.backup||[]).includes(await sha256hex(String(c).toUpperCase().replace(/[-\s]/g,''))));
const TOTP={ A:'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567',
  secret(){ let bits='',out=''; rnd(20).forEach(b=>bits+=b.toString(2).padStart(8,'0')); for(let i=0;i+5<=bits.length;i+=5) out+=this.A[parseInt(bits.slice(i,i+5),2)]; return out },
  bytes(s){ let bits=''; for(const c of String(s).toUpperCase().replace(/[\s=]/g,'')){ const v=this.A.indexOf(c); if(v>=0) bits+=v.toString(2).padStart(5,'0') } const o=new Uint8Array(Math.floor(bits.length/8)); for(let i=0;i<o.length;i++) o[i]=parseInt(bits.slice(i*8,i*8+8),2); return o },
  async code(secret,t=Date.now()){ const c=Math.floor(t/30000); const buf=new ArrayBuffer(8), v=new DataView(buf); v.setUint32(0,Math.floor(c/2**32)); v.setUint32(4,c>>>0);
    const k=await crypto.subtle.importKey('raw',this.bytes(secret),{name:'HMAC',hash:'SHA-1'},false,['sign']); const h=new Uint8Array(await crypto.subtle.sign('HMAC',k,buf)); const o=h[19]&15; return String((((h[o]&127)<<24)|(h[o+1]<<16)|(h[o+2]<<8)|h[o+3])%1e6).padStart(6,'0') },
  async verify(secret,code){ code=String(code).replace(/\s/g,''); if(!/^\d{6}$/.test(code)) return false; for(const d of [-1,0,1]) if(await this.code(secret,Date.now()+d*30000)===code) return true; return false },
  uri:(secret,email)=>`otpauth://totp/${encodeURIComponent('AI Academy:'+email)}?secret=${secret}&issuer=${encodeURIComponent('AI Academy')}&algorithm=SHA1&digits=6&period=30`,
  backupCodes(){ return Array.from({length:8},()=>{ const s=[...rnd(5)].map(x=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[x%32]).join(''); return s.slice(0,5) }) } };

const SEC_LABEL={login:$t('crypt.vhod'),logout:$t('crypt.vyhod'),register:$t('navauth.registraciya'),login_fail:$t('crypt.neudachnaya_popytka_vh'),anomaly:$t('crypt.podozritelnaya_aktivno'),new_device:$t('crypt.vhod_s_novogo'),password_change:$t('crypt.smena_parolya'),password_reset:$t('crypt.vosstanovlenie_parolya'),totp_on:$t('crypt.vklyuchena_dvuhfaktorn'),totp_off:$t('crypt.otklyuchena_dvuhfaktor'),backup_code_used:$t('crypt.ispolzovan_rezervnyy_k'),sessions_end:$t('crypt.zaversheny_seansy_na'),export:$t('crypt.eksport_dannyh'),recovery_new:$t('crypt.sozdan_klyuch_vosstano'),enc_reset:$t('crypt.klyuch_shifrovaniya_pe'),pii_anon:$t('crypt.personalnye_dannye_obe'),pii_send:$t('crypt.otpravka_v_ai'),injection_suspect:$t('crypt.v_fayle_naydeny'),delete_request:$t('crypt.zapros_udaleniya_akkau')};
const Sec={ tok:null, pendLog:[], notice:null, recovery:null, cache:[],
  device(){ let d=null; try{ d=localStorage.getItem('aia:device') }catch(e){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ } if(!d){ d='d_'+hexOf(rnd(8)); try{ localStorage.setItem('aia:device',d) }catch(e){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ } } return d },
  ua(){ const u=navigator.userAgent; const b=/Edg\//.test(u)?'Edge':/OPR\//.test(u)?'Opera':/YaBrowser/.test(u)?$t('crypt.yandeks_brauzer'):/Chrome\//.test(u)?'Chrome':/Firefox\//.test(u)?'Firefox':/Safari\//.test(u)?'Safari':$t('crypt.brauzer'); const o=/Windows/.test(u)?'Windows':/Android/.test(u)?'Android':/iPhone|iPad/.test(u)?'iOS':/Mac OS/.test(u)?'macOS':/Linux/.test(u)?'Linux':''; return b+(o?' · '+o:'') },
  sessOk(acc,ss){ if(!acc.sessAll&&!acc.sess) return true; if(!ss.tok) return !acc.sessAll; return !!(acc.sess&&acc.sess[this.device()]===ss.tok) },
  fk:e=>'aia:fails:'+hash(String(e).toLowerCase()).toString(36),
  fget(e){ try{ return JSON.parse(localStorage.getItem(this.fk(e))||'{}') }catch(x){ return {} } }, fset(e,v){ try{ localStorage.setItem(this.fk(e),JSON.stringify(v)) }catch(x){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ } }, fclear(e){ try{ localStorage.removeItem(this.fk(e)) }catch(x){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ } },
  checkLock(email){ const f=this.fget(email); if(f.until>Date.now()) throw {field:'password',msg:`${$t('crypt.slishkom_mnogo_neudach')} ${Math.ceil((f.until-Date.now())/1000)} ${$t('crypt.s')}`} },
  fail(email){ const f=this.fget(email); f.n=(f.n||0)+1; f.log=[...(f.log||[]),Date.now()].slice(-20); if(f.n>=5) f.until=Date.now()+Math.min(15*60e3,30e3*2**(f.n-5)); this.fset(email,f) },
  async onPassword(acc,pw,save,o={}){
    /* o.verified — код уже проверил сервер (свой хостинг) */
    if(acc.totp&&acc.totp.enabled&&!o.register&&!o.reset&&!o.verified){ const c=String(o.totp||'').replace(/\s/g,''); if(!c) throw {field:'totp',need2fa:true,msg:$t('crypt.vvedite_6_znachnyy')};
      let ok=await TOTP.verify(acc.totp.secret,c); if(!ok){ const h=await sha256hex(c.toUpperCase().replace(/-/g,'')); const i=(acc.totp.backup||[]).indexOf(h); if(i>=0){ ok=true; acc={...acc,totp:{...acc.totp,backup:acc.totp.backup.filter((_,j)=>j!==i)}}; this.pendLog.push(['backup_code_used',{}]) } }
      if(!ok){ this.fail(acc.email); throw {field:'totp',need2fa:true,msg:$t('crypt.kod_ne_podoshel')} } }
    try{ const r=await SecureStore.unlock(pw,acc); acc={...acc,enc:r.enc}; this.recovery=r.recovery||null }catch(e){ console.warn('encryption unlock',e) }
    this.tok=hexOf(rnd(16)); const dev=this.device(), prev=(acc.devices||[]).find(d=>d.id===dev);
    acc={...acc,sess:{...(acc.sess||{}),[dev]:this.tok},devices:[...(acc.devices||[]).filter(d=>d.id!==dev),{id:dev,ua:this.ua(),first:prev?.first||Date.now(),last:Date.now()}].slice(-12)};
    acc=(await save(acc))||acc;
    const f=this.fget(acc.email); this.pendLog.push([o.register?'register':o.reset?'password_reset':'login',{}]);
    if(f.log&&f.log.length){ f.log.forEach(t=>this.pendLog.push(['login_fail',{at:t}])); if(f.log.length>=3){ this.pendLog.push(['anomaly',{fails:f.log.length}]); this.notice=`${$t('crypt.s_proshlogo_vhoda')} ${f.log.length} ${$t('crypt.neudachnyh_popytok_voy')}` } } this.fclear(acc.email);
    if(!prev&&(acc.devices||[]).length>1&&!o.register){ this.pendLog.push(['new_device',{}]); this.notice=(this.notice?this.notice+' ':'')+`${$t('crypt.vhod_s_novogo_2')} ${this.ua()}${$t('crypt.esli_eto_byli')}` }
    return acc },
  async onReset(acc,newPw){ if(!acc.enc) return acc; if(this.resetRecovery){ const code=this.resetRecovery; this.resetRecovery=null; try{ return {...acc,enc:await SecureStore.fromRecovery(acc.enc,code,newPw)} }catch(e){ throw {msg:$t('crypt.klyuch_vosstanovleniya')} } }
    this.pendLog.push(['enc_reset',{}]); this.purgeLocked=true; const {enc,...rest}=acc; return rest },
  async rewrap(acc,oldPw,newPw){ return acc.enc?{...acc,enc:await SecureStore.rewrap(acc.enc,oldPw,newPw)}:acc },
  log(type,detail={}){ const e={t:Date.now(),type,dev:this.device(),ua:this.ua(),...detail}; if(!Auth.user){ this.pendLog.push([type,detail]); return } this.cache=[...(this.cache||[]),e].filter(x=>x.t>Date.now()-365*864e5).slice(-400); Vault.put('security',{events:this.cache});
    if(type==='anomaly'||type==='new_device') Signals.log('auth_anomaly',{type}); if(type==='export') Store.set(s=>({secNotices:[{t:Date.now(),text:$t('crypt.vypolnen_eksport_danny')},...(s.secNotices||[])].slice(0,10)})) },
  async afterStart(){ try{ this.cache=(await Vault.get('security'))?.events||[] }catch(e){ this.cache=[] } const p=this.pendLog; this.pendLog=[]; p.forEach(([t,d])=>this.log(t,d)); await SecureStore.persist();
    this.migrateEnc(); StorageMgr.retention(); StorageMgr.check(); StorageMgr.enforce();
    if(this.notice){ const n=this.notice; this.notice=null; Store.set(s=>({secNotices:[{t:Date.now(),text:n},...(s.secNotices||[])].slice(0,10)})); setTimeout(()=>toast(n),900) }
    if(this.recovery){ Store.set({recoveryPending:this.recovery}); this.recovery=null }
    if(this.purgeLocked){ this.purgeLocked=false; [...Vault.locked].forEach(k=>{ Vault.locked.delete(k); Vault.remove(k) }) }
    if(!SecureStore.ready&&Vault.locked.size) setTimeout(()=>unlockPrompt(),600) },
  async migrateEnc(){ if(!SecureStore.ready) return; for(const k of [...Vault.plainKeys]){ if(k.startsWith('work_')&&Work.cache[k.slice(5)]) Vault.put(k,Work.cache[k.slice(5)]); else if(k.startsWith('file_')&&Files.cache[k.slice(5)]) Vault.put(k,Files.cache[k.slice(5)]) }
    try{ const chats=await Vault.listRaw('chat_'); for(const [k,v] of Object.entries(chats)) if(v&&!v.__enc) Vault.put(k,v) }catch(e){ ErrorLog.add('crypto',e,{warn:true}) } },
  /* проверка пароля по базе утечек Have I Been Pwned: наружу уходят только первые 5 символов SHA-1 (k-анонимность) */
  async pwned(pw){ try{ const h=(await sha1hex(pw)).toUpperCase(); const ctl=new AbortController(); const tm=setTimeout(()=>ctl.abort(),2500); const r=await fetch('https://api.pwnedpasswords.com/range/'+h.slice(0,5),{signal:ctl.signal,headers:{'Add-Padding':'true'}}); clearTimeout(tm); if(!r.ok) return null; const line=(await r.text()).split('\n').find(l=>l.startsWith(h.slice(5))); return line?+line.split(':')[1]:0 }catch(e){ return null /* сервис недоступен — проверить не удалось (не путать с «пароль не найден в утечках») */ } } };
/* если ключ шифрования на этом устройстве недоступен — просим пароль, данные не перезаписываются */
function unlockPrompt(){ if($('#modal.open')) return; openModal(`<h2 class="h3">${$t('crypt.otkroyte_zashifrovanny')}</h2><p class="small t2" style="margin:8px 0 14px">${$t('crypt.zametki_chernoviki_cha')}</p><input class="input" type="password" id="ulPw" autocomplete="current-password" placeholder="${$t('crypt.parol')}"><p class="field-err" id="ulErr"></p><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn ghost" data-act="close">${$t('crypt.pozzhe')}</button><button class="btn primary" id="ulGo">${$t('cours.otkryt')}</button></div>`,$t('crypt.razblokirovka'));
  $('#ulGo').onclick=async()=>{ const pw=$('#ulPw').value; if(!await Auth.checkPassword(pw)){ $('#ulErr').textContent=$t('crypt.parol_ne_podoshel'); return } const a=Auth.account(); if(!a.enc){ closeAll(); return } await SecureStore.unlock(pw,a); await SecureStore.restore(); Vault.locked.clear(); await Promise.all([Work.loadAll(),Files.loadAll()]); Chats.cache={}; closeAll(); toast($t('crypt.dannye_rasshifrovany')); Router.render.keepScroll=true; Router.render() } }
/* ==== core/guard.js ==== */
/* ---------- Guard: персональные данные и prompt injection ---------- */
const Guard={
  luhn(d){ let s=0,alt=false; for(let i=d.length-1;i>=0;i--){ let n=+d[i]; if(alt){ n*=2; if(n>9) n-=9 } s+=n; alt=!alt } return s%10===0 },
  rules:[['key',/\b(?:sk-(?:ant-)?[A-Za-z0-9_-]{16,}|AKIA[0-9A-Z]{16}|AIza[0-9A-Za-z_-]{30,}|gh[pousr]_[A-Za-z0-9]{30,}|xox[baprs]-[A-Za-z0-9-]{10,}|eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{5,})/g,$t('guard.klyuch'),$t('guard.api_klyuch_ili')],
    ['pass',/(?:пароль|password|passwd|pwd)\s*[:=]\s*\S+/gi,$t('guard.parol'),$t('guard.parol_2')],
    ['card',/\b(?:\d[ -]?){12,18}\d\b/g,$t('guard.karta'),$t('guard.nomer_bankovskoy_karty'),(m)=>Guard.luhn(m.replace(/\D/g,''))],
    ['email',/[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.[a-zа-я]{2,}/gi,'EMAIL','email'],
    ['inn',/(?:ИНН|INN)\s*:?\s*\d{10,12}/gi,$t('guard.inn'),$t('guard.inn')],
    ['snils',/\b\d{3}-\d{3}-\d{3}[ -]\d{2}\b/g,$t('guard.snils'),$t('guard.snils')],
    ['passport',/паспорт\S*\s*:?\s*(?:серия\s*)?\d{2}\s?\d{2}\s*(?:№|номер)?\s*\d{6}/gi,$t('guard.pasport'),$t('guard.pasportnye_dannye')],
    ['iban',/\b[A-Z]{2}\d{2}(?:\s?[A-Z0-9]{4}){3,7}\b/g,'IBAN','IBAN'],
    ['phone',/(?:\+\d{1,3}[\s-]?)?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}\b/g,$t('guard.telefon'),$t('guard.telefon_2'),(m)=>{ const d=m.replace(/\D/g,''); return d.length>=10&&d.length<=13 }]],
  scan(t){ const out=[]; let rest=String(t); for(const [kind,re,tag,label,ok] of this.rules){ rest.replace(re,m=>{ if(!ok||ok(m)){ out.push({kind,tag,label,value:m}); } return m }); rest=rest.replace(re,m=>(!ok||ok(m))?' ':m) } return out },
  anonymize(t){ const cnt={}; let s=String(t); for(const [kind,re,tag,label,ok] of this.rules){ const seen={}; s=s.replace(re,m=>{ if(ok&&!ok(m)) return m; if(!seen[m]){ cnt[tag]=(cnt[tag]||0)+1; seen[m]=`[${tag}_${cnt[tag]}]` } return seen[m] }) } return s },
  mask:v=>v.length<=4?'••••':v.slice(0,2)+'•'.repeat(Math.min(8,v.length-4))+v.slice(-2),
  ask(found){ return new Promise(res=>{ let done=false; const fin=v=>{ if(done) return; done=true; clearInterval(iv); closeAll(); res(v) };
    const kinds=[...new Map(found.map(f=>[f.kind,f])).values()];
    openModal(`<h2 class="h3">${$t('guard.v_soobschenii_est')}</h2><p class="small t2" style="margin:8px 0 12px">${$t('guard.pered_otpravkoy_v')}</p><ul class="small" style="padding-left:18px;margin:0 0 12px">${kinds.map(f=>`<li><b>${esc(f.label)}</b> <span class="muted">(${esc(Guard.mask(f.value))})</span></li>`).join('')}</ul><p class="xs muted">${$t('guard.obezlichit_zamenit_ih')}</p><div class="row" style="justify-content:flex-end;margin-top:14px;flex-wrap:wrap"><button class="btn ghost" id="gCancel">${$t('guard.otmena')}</button><button class="btn" id="gSend">${$t('guard.otpravit_kak_est')}</button><button class="btn primary" id="gAnon">${$t('guard.obezlichit_i_otpravit')}</button></div>`,$t('guard.personalnye_dannye'));
    $('#gAnon').onclick=()=>fin('anon'); $('#gSend').onclick=()=>fin('send'); $('#gCancel').onclick=()=>fin('cancel'); const iv=setInterval(()=>{ if(!$('#modal.open')) fin('cancel') },300) }) },
  inj:/(ignore (all |any )?(the )?(previous|prior|above) (instructions|prompts?)|disregard (the |all )?(system|previous|prior)|reveal (your|the) (system )?(prompt|instructions)|you are now (a|an|in)|new instructions:|игнорируй (все |всё )?(предыдущие|прошлые|прежние) (инструкции|указания)|забудь (все |всё )?(инструкции|указания)|раскрой (свой |системный )?промпт|системн(ый|ые) (промпт|инструкци)|теперь ты (—|-)?\s?(другой|новый)|отправь .{0,40}(на|по) (адрес|email|почт)|forward .{0,40} to [\w.+-]+@)/i,
  scanInjection(t,name){ if(!this.inj.test(t)) return false; Sec.log('injection_suspect',{file:String(name).slice(0,80)}); Signals.log('injection_suspect'); toast(`${$t('guard.v_fayle')}${name}${$t('guard.est_frazy_pohozhie')}`); return true } };
/* перехват отправки: чат наставника/методолога, тренажёр, лабораторная */
(()=>{ const target=b=>b.matches('#simSend')?$('#simIn'):b.matches('[data-c=send]')?b.closest('.composer')?.querySelector('[data-c=in]'):b.matches('#sbRun')?$('#sbIn'):b.matches('[data-lab-submit]')?$('#labIn'):null;
  const run=async(b,e)=>{ const ta=target(b); if(!ta||!ta.value.trim()||/^(Стоп|Stop)$/.test(b.textContent.trim())) return false; const f=Guard.scan(ta.value); if(!f.length) return false;
    e.preventDefault(); e.stopImmediatePropagation(); const ch=Store.get().piiAuto?'anon':await Guard.ask(f); if(ch==='cancel'){ ta.focus(); return true }
    if(ch==='anon'){ ta.value=Guard.anonymize(ta.value); ta.dispatchEvent(new Event('input')); toast($t('guard.dannye_obezlicheny')) } Sec.log('pii_'+ch,{kinds:[...new Set(f.map(x=>x.kind))].join(',')}); b.__guardOk=true; b.click(); b.__guardOk=false; return true };
  document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-c=send],#sbRun,[data-lab-submit],#simSend'); if(!b||b.__guardOk) return; const ta=target(b); if(ta&&Guard.scan(ta.value).length) run(b,e) },true);
  document.addEventListener('keydown',e=>{ if(e.key!=='Enter'||e.shiftKey||!e.target.matches||!e.target.matches('[data-c=in],#simIn')) return; if(!Guard.scan(e.target.value).length) return; const b=e.target.matches('#simIn')?$('#simSend'):e.target.closest('.composer')?.querySelector('[data-c=send]'); if(b) run(b,e) },true) })();
/* ==== core/zip.js ==== */
/* ---------- ZIP (store, без сжатия) для экспорта ---------- */
const Zip={ T:null, crc(u){ if(!this.T){ this.T=new Uint32Array(256); for(let n=0;n<256;n++){ let c=n; for(let k=0;k<8;k++) c=c&1?0xEDB88320^(c>>>1):c>>>1; this.T[n]=c>>>0 } } let c=0xFFFFFFFF; for(let i=0;i<u.length;i++) c=this.T[(c^u[i])&255]^(c>>>8); return (c^0xFFFFFFFF)>>>0 },
  async make(files){ const te=new TextEncoder(); const parts=[], cen=[]; let off=0; const d=new Date(); const dt=((d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1))&0xFFFF, dd=(((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate())&0xFFFF;
    for(const f of files){ const data=f.data instanceof Blob?new Uint8Array(await f.data.arrayBuffer()):typeof f.data==='string'?te.encode(f.data):new Uint8Array(f.data); const name=te.encode(f.name); const crc=this.crc(data);
      const h=new DataView(new ArrayBuffer(30)); h.setUint32(0,0x04034b50,true); h.setUint16(4,20,true); h.setUint16(6,0x0800,true); h.setUint16(8,0,true); h.setUint16(10,dt,true); h.setUint16(12,dd,true); h.setUint32(14,crc,true); h.setUint32(18,data.length,true); h.setUint32(22,data.length,true); h.setUint16(26,name.length,true); h.setUint16(28,0,true);
      parts.push(h.buffer,name,data); const c=new DataView(new ArrayBuffer(46)); c.setUint32(0,0x02014b50,true); c.setUint16(4,20,true); c.setUint16(6,20,true); c.setUint16(8,0x0800,true); c.setUint16(10,0,true); c.setUint16(12,dt,true); c.setUint16(14,dd,true); c.setUint32(16,crc,true); c.setUint32(20,data.length,true); c.setUint32(24,data.length,true); c.setUint16(28,name.length,true); c.setUint32(42,off,true); cen.push(c.buffer,name); off+=30+name.length+data.length }
    const cs=cen.reduce((a,b)=>a+(b.byteLength||b.length),0); const e=new DataView(new ArrayBuffer(22)); e.setUint32(0,0x06054b50,true); e.setUint16(8,files.length,true); e.setUint16(10,files.length,true); e.setUint32(12,cs,true); e.setUint32(16,off,true);
    return new Blob([...parts,...cen,e.buffer],{type:'application/zip'}) } };
const safeName=t=>String(t).replace(/[\\/:*?"<>|]+/g,'-').slice(0,80)||'file';
async function exportAll(withMedia){ toast($t('zip.sobiraem_arhiv')); const s=Store.get(); const chats=await Vault.list('chat_'); const files=Files.list(); const media=withMedia?await MediaStore.listLocal():[];
  const data={format:'ai-academy-export',version:2,exported:new Date().toISOString(),account:{name:s.name,email:Auth.user?.email,created:s.createdAt,provider:Auth.user?.provider},state:s,work:Work.cache,chats,files:files.map(({text,...m})=>m),security:Sec.cache||[],events:await IDB.events()};
  const out=[{name:'README.txt',data:`${$t('zip.ai_academy_eksport')}${today()}${$t('zip.data_json_vse')}${withMedia?$t('zip.media_zagruzhennye_vid'):''}${$t('zip.hranite_arhiv_v')}`},{name:'data.json',data:JSON.stringify(data,null,1)}];
  files.forEach(f=>out.push({name:'files/'+f.id+'-'+safeName(f.name),data:f.text||''}));
  Object.entries(Work.cache).forEach(([lid,w])=>{ const L=LESSONS[lid]; if(L&&(w.notes||(w.tsn||[]).length)) out.push({name:`notes/${lid}-${safeName(L.title)}.md`,data:`# ${L.title}\n\n${w.notes||''}\n\n${(w.tsn||[]).map(n=>`- **${n.label}** (${n.src}): ${n.text}`).join('\n')}\n`}) });
  media.forEach(m=>out.push({name:'media/'+safeName(m.k)+'-'+safeName(m.name||''),data:m.blob}));
  const blob=await Zip.make(out); await saveFile(`ai-academy-export-${today()}.zip`,blob,'application/zip'); Sec.log('export',{media:!!withMedia}) }
/* ==== core/storage-mgr.js ==== */
/* ---------- StorageMgr ---------- */
const StorageMgr={
  cfg(){ return {keepVideos:5,keepAudio:true,autoClean:true,...(Store.get().storageCfg||{})} }, setCfg(p){ Store.set(s=>({storageCfg:{...this.cfg(),...p}})); this.enforce() },
  cat(k){ if(/^media_.+_video$/.test(k)) return 'video'; if(/^media_.+_(audio|voice)$/.test(k)) return 'audio'; if(/^media_/.test(k)) return 'media'; if(k.startsWith('file_')) return 'files'; if(k.startsWith('work_')) return 'work'; if(k.startsWith('chat_')) return 'chats'; return 'other' },
  size(v){ if(v==null) return 0; if(v.blob&&v.blob.size!=null) return v.blob.size; try{ return new Blob([JSON.stringify(v)]).size }catch(e){ return 0 } },
  async breakdown(){ const uid=Vault.__uid()||'guest'; const docs=await IDB.docsAll(uid); const c={video:0,audio:0,media:0,files:0,work:0,chats:0,other:0,events:0,local:0}, n={...c};
    docs.forEach(d=>{ if(d.key==='__dek'||d.val==null) return; const k=this.cat(d.key); c[k]+=this.size(d.val); n[k]++ });
    const ev=await IDB.eventsOf(uid); c.events=this.size(ev); n.events=ev.length;
    try{ for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(k&&k.startsWith('aia:')) c.local+=(k.length+(localStorage.getItem(k)||'').length)*2 } }catch(e){ ErrorLog.add('storage-mgr',e,{warn:true}) }
    return {c,n,est:await IDB.usage(),ok:IDB.ok,mode:IDB.mode,outbox:(await IDB.outAll(uid)).length} },
  async enforce(){ const cfg=this.cfg(); let vids=(await MediaStore.listLocal()).filter(x=>/_video$/.test(x.k)).sort((a,b)=>(b.at||0)-(a.at||0));
    for(const v of vids.slice(cfg.keepVideos)){ const m=v.k.match(/^media_(.+)_video$/); if(m) await MediaStore.removeLocal(m[1],'video') }
    if(!cfg.keepAudio) for(const a of (await MediaStore.listLocal()).filter(x=>/_(audio|voice)$/.test(x.k))){ const m=a.k.match(/^media_(.+)_(audio|voice)$/); if(m) await MediaStore.removeLocal(m[1],m[2]) }
    if(cfg.autoClean){ const e=await IDB.usage(); if(e&&e.quota&&e.usage/e.quota>.9){ vids=vids.slice(0,cfg.keepVideos); const old=vids[vids.length-1]; const m=old&&old.k.match(/^media_(.+)_video$/); if(m){ await MediaStore.removeLocal(m[1],'video'); toast($t('storamgr.mesto_pochti_zakonchil')) } } } },
  async check(){ const e=await IDB.usage(); const pct=e&&e.quota?e.usage/e.quota:0; const was=Store.get().storageWarn||0; if(pct>.8){ if(!was) Signals.log('storage_warning',{pct:Math.round(pct*100)}); Store.set({storageWarn:pct}) } else if(was) Store.set({storageWarn:0}); return pct },
  async clearVideos(){ const vids=(await MediaStore.listLocal()).filter(x=>/_video$/.test(x.k)); for(const v of vids){ const m=v.k.match(/^media_(.+)_video$/); if(m) await MediaStore.removeLocal(m[1],'video') } return vids.length },
  async archiveEvents(){ const uid=Vault.__uid()||'guest'; const ev=await IDB.eventsOf(uid); if(!ev.length) return 0; await saveFile(`ai-academy-events-${today()}.json`,JSON.stringify(ev,null,1),'application/json'); await IDB.clearEvents(uid); return ev.length },
  async retention(){ try{ const uid=Vault.__uid()||'guest'; await IDB.clearEvents(uid,Date.now()-90*864e5); const chats=await Vault.list('chat_'); for(const [k,v] of Object.entries(chats)) if(v&&v.updated&&v.updated<Date.now()-365*864e5) Vault.remove(k) }catch(e){ ErrorLog.add('storage-mgr',e,{warn:true}) } },
  /* синхронизация: last-write-wins для состояния, объединение для списков и прогресса */
  mergeState(cloud,sid){ const local=Store.peek(sid); /* локальная копия (слайсы или старый формат) */ if(!cloud) return cloud; if(!local||!local.registered||(local._ts||0)<=(cloud._ts||0)) return cloud;
    const newer=(local._ts||0)>(cloud._ts||0)?local:cloud, older=newer===local?cloud:local; const out={...older,...newer};
    const U=(a,b,k)=>{ const m=new Map(); [...(a||[]),...(b||[])].forEach(x=>m.set(k&&x&&x[k]!=null?x[k]:JSON.stringify(x),x)); return [...m.values()] };
    ['memory','library','portfolio','trash'].forEach(k=>{ if(older[k]||newer[k]) out[k]=U(older[k],newer[k],'id') }); ['bookmarks','savedPrompts'].forEach(k=>{ if(older[k]||newer[k]) out[k]=U(older[k],newer[k]) });
    ['done','quiz','qAns','enrolled','phk','exams','activity'].forEach(k=>out[k]={...(older[k]||{}),...(newer[k]||{})});
    out.labs={...(older.labs||{})}; Object.entries(newer.labs||{}).forEach(([l,x])=>{ const o=out.labs[l]; out.labs[l]=!o||!x?(x||o):{best:Math.max(o.best||0,x.best||0),n:Math.max(o.n||0,x.n||0)} }); out.xp=Math.max(older.xp||0,newer.xp||0); return out } };
setInterval(()=>{ if(Auth.user) StorageMgr.check() },10*60e3);
/* ==== core/security-notices.js ==== */
/* ---------- уведомления безопасности и адаптация по месту ---------- */
const _notif8=notifications;
notifications=function(){ const list=_notif8(); (Store.get().secNotices||[]).filter(n=>n.t>Date.now()-14*864e5).forEach(n=>list.unshift(['🛡',$t('securnotic.bezopasnost'),n.text,'#/account?tab=security'])); if((Store.get().storageWarn||0)>.8) list.unshift(['▤',$t('securnotic.hranilische_pochti_zap'),`${$t('securnotic.zanyato')} ${Math.round(Store.get().storageWarn*100)}${$t('securnotic.ochistite_kesh_video')}`,'#/account?tab=storage']); return list };
const _adapt8=adaptations;
adaptations=function(){ const out=_adapt8(); const w=Store.get().storageWarn||0; if(w>.8) out.push({id:'storage',title:$t('securnotic.osvobodit_mesto_v'),why:`${$t('securnotic.brauzer_zapolnen_na')} ${Math.round(w*100)}${$t('securnotic.starye_video_mozhno')}`,act:'open:#/account?tab=storage'}); return out };
const _sigc8=Signals.compute.bind(Signals);
Signals.compute=function(){ const r=_sigc8(); const g=Store.get(); return [...r,[$t('signa.podderzhka'),$t('securnotic.hranilische_brauzera'),g.storageWarn?Math.round(g.storageWarn*100)+'%':$t('securnotic.v_norme')],[$t('signa.podderzhka'),$t('securnotic.preduprezhdeniy_bezopa'),(g.secNotices||[]).filter(n=>n.t>Date.now()-14*864e5).length]] };
/* ==== core/pwa.js ==== */
/* =========================================================
   PWA — установка на главный экран и уроки без интернета.
   Работает только в версии для сайта (http/https): у файла, открытого двойным щелчком (file://), браузер
   не разрешает service worker. Служебный файл — sw.js в корне сайта (src/pwa/sw.js, кладёт сборка).
   • Pwa.install()        — системное окно «Установить приложение» (Chrome/Edge/Android) или подсказка для iPhone.
   • Pwa.saveCourse(slug) — заранее скачать уроки курса вместе с озвучкой в кэш, чтобы они открывались офлайн.
   ========================================================= */
const Pwa=(()=>{
  const ok=/^https?:$/.test(location.protocol)&&'serviceWorker' in navigator&&!!window.__MEDIA;
  const OFF='aia-offline'; let prompt=null;
  const isIOS=/iPhone|iPad|iPod/i.test(navigator.userAgent), standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  if(ok){ addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(e=>ErrorLog.add('pwa',e)));
    addEventListener('beforeinstallprompt',e=>{ e.preventDefault(); prompt=e });
    addEventListener('appinstalled',()=>{ prompt=null; try{ toast($t('pwa.installed')) }catch(e){ /* уведомления ещё не готовы */ } }) }
  const saved=()=>{ try{ return JSON.parse(localStorage.getItem('aia:offline')||'{}') }catch(e){ return {} } };
  const mark=(slug,v)=>{ const s=saved(); if(v) s[slug]=v; else delete s[slug]; try{ localStorage.setItem('aia:offline',JSON.stringify(s)) }catch(e){ /* хранилище недоступно — отметка не сохранится, кэш останется */ } };
  /* все файлы, нужные урокам курса офлайн: контент на обоих языках, таблицы фраз и звук озвучки, код страницы урока */
  function courseFiles(slug){ const c=courseBy(slug); if(!c) return []; const F=new Set(Object.keys(window.__LAZY||{}).map(g=>'js/groups/'+g+'.js'));  /* весь код страниц — он небольшой, а без него офлайн не откроется вход или кабинет */
    const add=(map,k)=>{ if(typeof map!=='undefined'&&map&&map[k]) F.add('js/'+map[k]) };
    allLessons(c).forEach(L=>{ add(typeof LESSON_FILES!=='undefined'?LESSON_FILES:null,L.title); add(typeof SCRIPT_FILES!=='undefined'?SCRIPT_FILES:null,L.id); add(typeof EXT_FILES!=='undefined'?EXT_FILES:null,L.id);
      add(typeof SCRIPT_EN_FILES!=='undefined'?SCRIPT_EN_FILES:null,L.id); add(typeof EXT_EN_FILES!=='undefined'?EXT_EN_FILES:null,L.id);
      if(typeof VOICE_FILES!=='undefined'&&VOICE_FILES[L.id]){ F.add('js/'+VOICE_FILES[L.id]); F.add('media/voice/'+L.id+'.mp3') }
      if(typeof VOICE_EN_FILES!=='undefined'&&VOICE_EN_FILES[L.id]){ F.add('js/'+VOICE_EN_FILES[L.id]); F.add('media/voice-en/'+L.id+'.mp3') } });
    return [...F] }
  async function saveCourse(slug,onp){ if(!ok) throw new Error($t('pwa.need_site')); const files=courseFiles(slug), cache=await caches.open(OFF); let done=0, bytes=0;
    for(let i=0;i<files.length;i+=4){ await Promise.all(files.slice(i,i+4).map(async f=>{ const r=await fetch(f,{cache:'no-cache'}); if(!r.ok) throw new Error(f+': '+r.status);
      bytes+=+(r.headers.get('content-length')||0); await cache.put(new URL(f,location.href).href,r); done++; onp&&onp(done,files.length) })) }
    mark(slug,{at:Date.now(),mb:Math.round(bytes/1048576)}); return {files:files.length,mb:Math.round(bytes/1048576)} }
  async function removeCourse(slug){ if(!ok) return; const cache=await caches.open(OFF); await Promise.all(courseFiles(slug).map(f=>cache.delete(new URL(f,location.href).href))); mark(slug,null) }
  function install(){ if(prompt){ const p=prompt; prompt=null; return p.prompt() }
    const k=isIOS?'pwa.ios_howto':ok?'pwa.menu_howto':'pwa.need_site'; return Dialog.confirm({title:$t('pwa.install'),text:$t(k),ok:$t('pwa.ok'),cancel:''}) }
  return { ok, install, saveCourse, removeCourse, courseFiles, saved, get canInstall(){ return !!prompt||(ok&&isIOS&&!standalone()) }, get installed(){ return standalone() } };
})();
/* ==== core/listen.js ==== */
/* =========================================================
   «Слушать курс» — весь курс подряд, как аудиокнига, по записанной озвучке (голос «М4»).
   Плеер — полоска внизу экрана: не останавливается при переходах по сайту, играет в фоне и с выключенным
   экраном; на телефоне управление есть и на экране блокировки (Media Session). Место (урок и секунда)
   запоминается на устройстве — в следующий раз курс продолжится с него.
   Только в версии для сайта: в одном файле (ai-academy.html) звука озвучки нет.
   ========================================================= */
const Listen=(()=>{
  const KEY='aia:listen'; let A=null, list=[], i=0, slug=null, bar=null, rate=1;
  const pos=()=>{ try{ return JSON.parse(localStorage.getItem(KEY)||'{}') }catch(e){ return {} } };
  const savePos=()=>{ if(!slug||!A) return; const p=pos(); p[slug]={id:list[i]&&list[i].id,t:Math.floor(A.currentTime||0),rate}; try{ localStorage.setItem(KEY,JSON.stringify(p)) }catch(e){ /* хранилище недоступно — место не запомнится */ } };
  const en=s=>courseLang(s)==='en';
  /* уроки курса, у которых есть запись на языке курса */
  function tracks(s){ const c=courseBy(s); if(!c) return []; const E=en(s), V=E?(typeof VOICE_EN_FILES!=='undefined'?VOICE_EN_FILES:{}):(typeof VOICE_FILES!=='undefined'?VOICE_FILES:{});
    return allLessons(c).filter(L=>V[L.id]).map(L=>({id:L.id,title:lTitle(L),src:(E?'media/voice-en/':'media/voice/')+L.id+'.mp3'})) }
  const available=s=>!!window.__MEDIA&&tracks(s).length>0;
  function draw(){ if(!bar){ bar=document.createElement('div'); bar.id='listenBar'; bar.className='listen-bar'; bar.setAttribute('role','region'); bar.setAttribute('aria-label',$t('listen.title')); document.body.appendChild(bar);
      bar.addEventListener('click',e=>{ const b=e.target.closest('[data-l]'); if(!b) return; const k=b.dataset.l;
        if(k==='play') A.paused?A.play():A.pause(); if(k==='prev') go(i-1,0); if(k==='next') go(i+1,0); if(k==='back') A.currentTime=Math.max(0,A.currentTime-15); if(k==='fwd') A.currentTime=Math.min(A.duration||0,A.currentTime+15);
        if(k==='rate'){ const R=[1,1.15,1.3,1.5,0.85]; rate=R[(R.indexOf(rate)+1)%R.length]; A.playbackRate=rate; savePos() }
        if(k==='close') stop(); draw() }); }
    const t=list[i]; if(!t){ bar.hidden=true; return } bar.hidden=false;
    const c=courseBy(slug), d=A&&A.duration||0, cur=A&&A.currentTime||0;
    bar.innerHTML=`<div class="lb-prog"><i style="width:${d?Math.min(100,cur/d*100):0}%"></i></div>
      <div class="lb-row"><div class="lb-meta"><span class="xs muted">${esc(cTitle(c))} · ${i+1} / ${list.length}</span><a class="lb-title" href="#/lesson/${t.id}">${esc(t.title)}</a></div>
      <div class="lb-ctl"><button data-l="prev" aria-label="${$t('listen.prev')}">⏮</button><button data-l="back" aria-label="−15 s">↺15</button>
      <button data-l="play" class="lb-play" aria-label="${A&&!A.paused?$t('listen.pause'):$t('listen.play')}">${A&&!A.paused?'❚❚':'▶'}</button>
      <button data-l="fwd" aria-label="+15 s">15↻</button><button data-l="next" aria-label="${$t('listen.next')}">⏭</button>
      <button data-l="rate" class="lb-rate" aria-label="${$t('listen.speed')}">${rate}×</button><span class="xs muted lb-time">${fmtT(cur)} / ${fmtT(d)}</span>
      <button data-l="close" aria-label="${$t('listen.close')}">✕</button></div></div>` }
  function session(){ if(!('mediaSession' in navigator)) return; const t=list[i], c=courseBy(slug);
    try{ navigator.mediaSession.metadata=new MediaMetadata({title:t.title,artist:'AI Academy',album:cTitle(c),artwork:[{src:'icon-512.png',sizes:'512x512',type:'image/png'}]});
      const h={play:()=>A.play(),pause:()=>A.pause(),previoustrack:()=>go(i-1,0),nexttrack:()=>go(i+1,0),seekbackward:()=>{A.currentTime-=15},seekforward:()=>{A.currentTime+=15}};
      Object.entries(h).forEach(([k,f])=>{ try{ navigator.mediaSession.setActionHandler(k,f) }catch(e){ /* браузер не поддерживает это действие */ } }) }catch(e){ ErrorLog.add('listen-session',e) } }
  function go(k,t){ if(k<0||k>=list.length){ if(k>=list.length){ toast($t('listen.done')); savePos() } return } i=k; A.src=list[i].src; A.playbackRate=rate;
    const start=()=>{ if(t) A.currentTime=t; A.play().catch(()=>draw()) }; A.addEventListener('loadedmetadata',start,{once:true}); session(); draw(); savePos() }
  function start(s){ if(!available(s)) return toast($t('listen.na')); slug=s; list=tracks(s);
    if(!A){ A=new Audio(); A.preload='auto'; let last=0;
      A.addEventListener('timeupdate',()=>{ const n=Date.now(); if(n-last>1000){ last=n; draw(); if(Math.floor(A.currentTime)%10===0) savePos() } });
      A.addEventListener('ended',()=>go(i+1,0)); A.addEventListener('play',draw); A.addEventListener('pause',()=>{ draw(); savePos() });
      A.addEventListener('error',()=>{ ErrorLog.add('listen',new Error('audio '+(list[i]&&list[i].src))); toast($t('listen.err')) });
      addEventListener('pagehide',savePos) }
    const p=pos()[s]; rate=p&&p.rate||1; const k=p?Math.max(0,list.findIndex(x=>x.id===p.id)):0; go(k,p&&list[k]&&list[k].id===p.id?p.t:0) }
  function stop(){ if(A){ savePos(); A.pause() } if(bar) bar.hidden=true; slug=null }
  return { start, stop, available, tracks, get playing(){ return !!(A&&!A.paused) }, get course(){ return slug }, resumeOf:s=>pos()[s]||null };
})();
/* ==== core/router.js ==== */
/* =========================================================
   ROUTER (route-level rendering, page transitions)
   ========================================================= */
const ROUTES=[
  [/^\/?$/,'home'],[/^\/courses$/,'courses'],[/^\/course\/([\w-]+)(?:\/(program|practice|updates|faq))?$/,'course'],[/^\/lesson\/([\w-]+)$/,'lesson'],
  [/^\/simulator$/,'simulator'],[/^\/practice(?:\/(\w+))?$/,'practice'],[/^\/dashboard$/,'dashboard'],[/^\/profile$/,'dashboard'],
  [/^\/models$/,'models'],[/^\/model\/([\w-]+)$/,'model'],[/^\/tools$/,'tools'],[/^\/prompts$/,'prompts'],
  [/^\/projects(?:\/(\w+))?$/,'projects'],[/^\/community$/,'community'],[/^\/admin(?:\/(\w+))?$/,'admin'],
  [/^\/signup$/,'signup'],[/^\/login$/,'login'],[/^\/onboarding$/,'onboarding'],[/^\/plan$/,'plan'],[/^\/account$/,'account'],[/^\/mentor$/,'mentor'],[/^\/signals$/,'signals'],[/^\/progress$/,'progress'],[/^\/portfolio$/,'portfolio'],[/^\/my-courses$/,'mycourses'],[/^\/program$/,'program'],[/^\/reset$/,'reset'],[/^\/verify$/,'verify'],[/^\/review$/,'review'],[/^\/exam\/(\w+)$/,'exam']
];
const Router=(()=>{
  let leave=[];
  /* Предохранитель: если страница падает при отрисовке, пользователь видит экран
     «Что-то сломалось» с кнопками, а ошибка уходит в журнал (ErrorLog), а не белый экран. */
  const scrollMem=new Map(); let lastHash=null;
  addEventListener('popstate',()=>{ render.popped=true });
  const render=()=>{ if(lastHash&&lastHash!==location.hash) scrollMem.set(lastHash,window.scrollY); try{ draw() }catch(e){ ErrorLog.crash('render:'+(document.body.dataset.page||'?')+' '+(location.hash||'').split('?')[0],e); try{ closeAll() }catch(x){ /* необязательная возможность браузера — без неё всё работает */ } } };
  const draw=()=>{
    leave.forEach(f=>{try{f()}catch(e){ ErrorLog.add('route-leave',e) }}); leave=[];
    const raw=location.hash.slice(1)||'/'; const [path,qs]=raw.split('?'); const q=new URLSearchParams(qs||'');
    let page='home',arg,arg2;
    for(const [re,name] of ROUTES){ const m=path.match(re); if(m){page=name;arg=m[1];arg2=m[2];break} }
    const matched=ROUTES.some(([re])=>re.test(path));
    const PROTECTED=['lesson','dashboard','plan','onboarding','account','review','exam','simulator','mentor','signals','progress','portfolio','mycourses','program'];
    if(matched&&!Auth.isReady&&PROTECTED.includes(page)){ const main=$('#main'); main.innerHTML=$t('route.div_class_wrap'); return }
    if(matched&&!Auth.user&&(PROTECTED.includes(page)||(page==='practice'&&arg)||(page==='projects'&&arg))){ location.replace('#/signup?next='+encodeURIComponent('#'+raw)); return }
    if(matched&&page==='lesson'&&!LESSONS[arg]) (Store.get().customCourses||[]).forEach(hydrateCustom);
    if(matched&&Auth.user&&page==='lesson'){ const L=LESSONS[arg]; if(L&&!isEnrolled(L.course)){ location.replace('#/course/'+L.course+'?locked=1'); return } }
    if(matched&&Auth.user&&(page==='signup'||page==='login'||page==='reset')){ location.replace(Store.get().plan?'#/dashboard':'#/onboarding'); return }
    /* ленивый контент: если странице нужен контент уроков, которого ещё нет, — показываем загрузку и ждём */
    const groups=matched?groupNeeds(page,arg,q):null, need=matched?contentNeeds(page,arg,arg2):null;
    if((groups&&!groups.every(Lazy.ready))||(need&&!need.every(Content.has))){ const main=$('#main'), at=location.hash; Hero3D.unmount();
      main.innerHTML=`<div class="wrap" aria-busy="true"><div class="skeleton" style="height:48px;width:40%"></div><div class="skeleton" style="height:260px;margin-top:20px"></div><p class="small muted" style="margin-top:14px" role="status">${page==='lesson'?$t('route.loading_the_lesson'):$t('route.loading')}</p></div>`;
      Promise.all([...(groups||[]).map(Lazy.need),Content.ensure(need||[])]).then(()=>{ if(location.hash===at) render() },e=>{ if(location.hash!==at) return;
        main.innerHTML=`<div class="wrap" style="padding:64px 0;max-width:620px"><div class="card" role="alert" style="padding:28px"><h1 class="h3">${$t('route.couldn_t_load')}</h1><p class="muted" style="margin-top:8px">${$t('route.it_looks_like')}</p><button class="btn primary" type="button" id="contentRetry" style="margin-top:16px">${$t('route.try_again')}</button></div></div>`;
        $('#contentRetry').onclick=()=>render() });
      return }
    const main=$('#main'); Hero3D.unmount(); CUR_LANG=page==='lesson'&&LESSONS[arg]?lessonLang(LESSONS[arg]):page==='exam'?courseLang('ai-foundations'):'ru'; $('#nudge')&&$('#nudge').remove();
    main.innerHTML=matched?Pages[page](q,arg,arg2):notFound();
    enterAnim(main);
    document.body.dataset.page=page;
    if(Pages[page].after&&matched) Pages[page].after(q,arg,arg2);
    SysBanner.mount(matched?page:'notfound');
    Phys.scan(main); Smooth.reveal(main); renderNavAuth(); Phys.scan($('#nav')); Ambient.set(page); setTimeout(()=>{ if(document.body.dataset.page===page) Nudge.check(page) },1500); /* подсказка только если человек всё ещё на этой странице */ $('#userMenu').hidden=true; const fab=$('#aiFab'); if(fab) fab.hidden=['signup','login','reset','onboarding'].includes(page);
    // nav state
    const base='#/'+path.split('/')[1];
    $$('.nav-links a,.tabbar a').forEach(a=>a.getAttribute('href')===base||(base==='#/'&&a.getAttribute('href')==='#/')||(base==='#/course'&&a.getAttribute('href')==='#/courses')||(['#/progress','#/portfolio','#/my-courses','#/program','#/signals'].includes(base)&&a.getAttribute('href')==='#/dashboard')||(base==='#/lesson'&&a.getAttribute('href')==='#/courses')||(base==='#/model'&&a.getAttribute('href')==='#/models')?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
    const titles={signals:$t('journ.signaly_obucheniya'),progress:$t('journ.progress_i_navyki'),portfolio:$t('route.portfolio'),mycourses:$t('journ.moi_kursy'),program:$t('journ.moya_programma'),mentor:$t('chat.ai_metodolog'),reset:$t('crypt.vosstanovlenie_parolya'),account:$t('route.lichnyy_kabinet'),review:$t('revie.povtorenie'),exam:$t('route.ekzamen'),signup:$t('navauth.registraciya'),login:$t('crypt.vhod'),onboarding:$t('route.personalnyy_plan'),plan:$t('navauth.moy_plan'),home:'AI Academy — Master AI',courses:$t('home.kursy'),course:$t('route.kurs'),lesson:$t('i18n.urok'),simulator:'AI Simulator',practice:'Practice',dashboard:'My AI Journey',models:'AI Models',model:'AI Model',tools:'AI Tools',prompts:'Prompt Library',projects:'Projects',community:'Community',admin:'Admin CMS'};
    /* заголовок вкладки — всегда про текущую страницу: название курса, урока, модели, задания */
    const named=page==='course'&&courseBy(arg)?cTitle(courseBy(arg)):page==='lesson'&&LESSONS[arg]?lTitle(LESSONS[arg]):page==='model'&&modelBy(arg)?modelBy(arg).name:page==='practice'&&arg?(PRACTICE.find(t=>t.id===arg)||{}).title:page==='projects'&&arg?(PROJECTS.find(t=>t.id===arg)||{}).title:null;
    const pageTitle=!matched?$t('commo.stranica_ne_naydena'):named||titles[page]||{studio:$t('route.studiya_videourokov'),exam:$t('route.ekzamen')}[page]||'';
    document.title=(matched&&page==='home'||!pageTitle?'':pageTitle+' · ')+'AI Academy';
    /* прокрутка: при «Назад/Вперёд» в браузере возвращаем туда, где человек был (урок восстанавливает своё место сам);
       при обычном переходе — наверх; keepScroll — перерисовка той же страницы без прыжка */
    if(render.popped&&page!=='lesson'&&scrollMem.has(location.hash)){ const y=scrollMem.get(location.hash); requestAnimationFrame(()=>window.scrollTo(0,y)) }
    else if(!render.keepScroll) window.scrollTo(0,0);
    render.keepScroll=false; render.popped=false; lastHash=location.hash;
    if(render.focus) main.focus({preventScroll:true}); render.focus=true;
    closeAll();
  };
  return {render,go(h,keepScroll){ render.keepScroll=!!keepScroll; if(location.hash===h) render(); else location.hash=h },onLeave(f){leave.push(f)}};
})();
/* ==== core/actions.js ==== */
/* =========================================================
   GLOBAL ACTIONS (event delegation)
   ========================================================= */
const Actions={
  search:()=>openSearch(),
  install:()=>Pwa.install(),
  listen:el=>Listen.start(el.dataset.slug),
  offline:el=>{ const slug=el.dataset.slug; if(Pwa.saved()[slug]) return Dialog.confirm({title:$t('pwa.remove'),text:$t('pwa.saved')+' · '+(Pwa.saved()[slug].mb||0)+' MB',ok:$t('pwa.remove'),danger:true}).then(y=>y&&Pwa.removeCourse(slug).then(()=>{ toast($t('pwa.removed')); el.textContent=$t('pwa.save') }));
    el.disabled=true; const t0=el.textContent; Pwa.saveCourse(slug,(d,n)=>{ el.textContent=`${$t('pwa.saving')} · ${Math.round(d/n*100)}%` })
      .then(r=>{ toast(`${$t('pwa.saved')} · ${r.mb} MB`); el.textContent='✓ '+$t('pwa.saved'); el.disabled=false })
      .catch(e=>{ ErrorLog.add('pwa-save',e); toast($t('pwa.fail')); el.textContent=t0; el.disabled=false }) },
  close:()=>closeAll(),
  /* «Как это работает?» — подсказки по текущей странице (туры грузятся лениво) */
  howTo:()=>Lazy.need('tours').then(()=>pageTour(true)),
  drawer:()=>{ const ae=document.activeElement; if(ae&&ae!==document.body) modalReturn=ae; $('#drawerNav').innerHTML=(Auth.user?`<a href="#/plan">${$t('navauth.moy_plan')}</a><a href="#/mentor">${$t('chat.ai_metodolog')}</a>`:`<a href="#/signup">${$t('navauth.registraciya')}</a><a href="#/login">${$t('navauth.voyti')}</a>`)+$$('.nav-links a').map(a=>`<a href="${a.getAttribute('href')}">${a.textContent}</a>`).join('')+`<a href="#/simulator">AI Simulator</a><button data-act="device" class="dev-switch" style="text-align:left;padding:9px 12px">${$t(IS_M?'dev.to_d':'dev.to_m')}</button>`+(Pwa.installed?'':`<button data-act="install" style="text-align:left;padding:9px 12px">${$t('pwa.install')}</button>`)+(Auth.user?`<button data-act="logout" style="color:var(--err);text-align:left;padding:9px 12px">${$t('actio.vyyti')}</button>`:''); $('#drawer').classList.add('open'); $('#scrim').classList.add('open') },
  notifs:()=>{ const list=notifications(); Store.set({notifsSeen:today()+':'+list.length}); $('#notifDot').hidden=true; openModal(`<h2 class="h3" style="margin-bottom:12px">${$t('actio.uvedomleniya')}</h2>${list.length?list.map(([i,t,sub,h])=>`<a class="sr-item" href="${h}"><span class="sr-ico">${i}</span><span><b class="small" style="font-weight:600">${esc(t)}</b><span class="xs muted" style="display:block">${esc(sub)}</span></span></a>`).join(''):`<p class="small muted">${Auth.user?$t('actio.novyh_uvedomleniy_net'):$t('actio.voydite_chtoby_polucha')}</p>`}`,$t('actio.uvedomleniya')) },
  /* переключение версии сайта: телефон ↔ компьютер (выбор запоминается) */
  device:()=>{ const to=IS_M?'d':'m'; try{ localStorage.setItem('aia:dev',to) }catch(e){} if(window.__SPLIT) location.href=(to==='m'?'m.html':'index.html')+location.hash; else location.reload() },
  theme:()=>{ const t=Store.get().theme==='light'?'dark':'light'; Store.set({theme:t}); document.documentElement.dataset.theme=t },
  toggleFilters:()=>$('#filters').classList.toggle('open'),
  /* боковые панели урока на телефоне — нижний лист с кнопкой «✕»; фокус внутри, после закрытия возвращается */
  sheet:(el)=>{ const ae=document.activeElement; if(ae&&ae!==document.body) modalReturn=ae; const sh=$(el.dataset.t); sh.classList.add('sheet-open'); $('#scrim').classList.add('open'); setTimeout(()=>sh.querySelector('.sheet-x')?.focus(),60) },
  sheetClose:()=>closeAll(),
  bookmark:(el)=>{ const id=el.dataset.id; Store.set(s=>({bookmarks:s.bookmarks.includes(id)?s.bookmarks.filter(x=>x!==id):[...s.bookmarks,id]})); const on=Store.get().bookmarks.includes(id); el.setAttribute('aria-pressed',on); el.textContent=on?$t('actio.v_zakladkah'):$t('actio.v_zakladki') },
  complete:(el)=>{ const id=el.dataset.id; const L=LESSONS[id]; const was=!!Store.get().done[id]; const nx=el.dataset.next; if(!was){ if(window.__lessonT0) Signals.log('lesson_time',{ms:Math.min(Date.now()-window.__lessonT0,4*36e5),est:L.mins}); Effects.play('finish'); Transit.wave=true }
    if(!was){ Store.set(s=>({done:{...s.done,[id]:today()}})); reviewSeed(id); addXP(XP_RULES.lesson,$t('actio.urok_zavershen'));
      const c=findCourse(L.course), d=Store.get().done;
      if(allLessons(c).every(l=>d[l.id])) return courseDone(c);
      if(c.modules[L.module].lessons.every(l=>d[l.id])) return moduleDone(c,L.module,nx) }
    Router.go(nx?'#/lesson/'+nx:'#/course/'+L.course) },
  lang:()=>{ const n=prefLang()==='en'?'ru':'en'; Store.set({lang:n}); $('#langBtn').textContent=n.toUpperCase(); toast(n==='en'?'Learning language: English':$t('actio.yazyk_obucheniya_russk')); Router.render.keepScroll=true; Router.render() },
  setCourseLang:(el)=>{ const sl=el.dataset.c, lg=el.dataset.l; Store.set(s=>({courseLang:{...(s.courseLang||{}),[sl]:lg}})); toast(lg==='en'?'Course language: English':$t('actio.yazyk_kursa_russkiy')); Router.render.keepScroll=true; Router.render() },
  courseLang:(el)=>{ const sl=el.dataset.c; const lg=courseLang(sl)==='en'?'ru':'en'; Store.set(s=>({courseLang:{...(s.courseLang||{}),[sl]:lg}})); Router.render.keepScroll=true; Router.render() },
  mood:(el)=>{ Store.set(s=>({moods:[...(s.moods||[]),{v:+el.dataset.v,date:today()}].slice(-30)})); Signals.log('mood',{v:+el.dataset.v}); toast(+el.dataset.v<=2?$t('actio.spasibo_chto_chestno'):$t('actio.otlichno_zapisal')); Router.render.keepScroll=true; Router.render() },
  adapt:(el)=>{ applyAdapt(el.dataset.a,el.dataset.t||$t('actio.izmenenie_programmy'),el.dataset.w||$t('mentoactio.po_sovetu_metodologa')); if(!/^open:|^review$/.test(el.dataset.a)){ Router.render.keepScroll=true; Router.render() } },
  memAdd:async()=>{ const t=await Dialog.prompt({title:$t('actio.dobavit_v_pamyat'),text:$t('actio.metodolog_i_nastavnik'),label:$t('actio.chto_ai_stoit'),placeholder:$t('actio.naprimer_vedu_otchety'),ok:$t('actio.dobavit')}); if(t&&t.trim()){ Store.set(s=>({memory:[...(s.memory||[]),{id:'u_'+Date.now().toString(36),text:t.trim(),src:$t('actio.vy'),date:today()}]})); Router.render.keepScroll=true; Router.render() } },
  memDel:(el)=>{ Store.set(s=>({memory:(s.memory||[]).filter(m=>m.id!==el.dataset.id)})); Router.render.keepScroll=true; Router.render() },
  memLearn:(el)=>{ Store.set(s=>({memory:[...(s.memory||[]),{id:'l_'+Date.now().toString(36),text:el.dataset.t,src:$t('actio.obuchenie'),date:today()}]})); Router.render.keepScroll=true; Router.render() },
  enroll:(el)=>{ enroll(el.dataset.c); toast($t('actio.kurs_dobavlen_v')); const c=findCourse(el.dataset.c); Router.go('#/lesson/'+allLessons(c)[0].id) },
  rebalance:()=>{ const p=Store.get().plan; const np=buildPlan(p.answers,p.pace); np.created=today(); savePlan(np); toast($t('actio.plan_perestroen_s')); Router.render.keepScroll=true; Router.render() },
  fileView:(el)=>{ const f=Files.cache[el.dataset.id]; openModal(`<h2 class="h3">${esc(f.name)}</h2><pre class="md-code" style="max-height:50vh;overflow:auto;margin-top:12px"><code>${esc(f.text.slice(0,20000))}</code></pre>`,$t('actio.fayl')) },
  fileDel:async(el)=>{ if(!await Dialog.confirm({title:$t('actio.udalit_fayl_iz'),text:$t('actio.fayl_propadet_na'),ok:$t('actio.udalit'),danger:true})) return; Files.remove(el.dataset.id); Router.render.keepScroll=true; Router.render() },
  saveName:()=>{ const v=$('#accName').value.trim(); if(!v){ toast($t('actio.imya_ne_mozhet')); return } Store.set({name:v}); renderNavAuth(); toast($t('actio.imya_sohraneno')) },
  exportData:async()=>{ const data=JSON.stringify({exported:new Date().toISOString(),state:Store.get(),work:Work.cache,files:Files.cache,chats:await Vault.list('chat_'),events:await IDB.events()},null,2); try{ const dl=window.claude?.use?await window.claude.use('downloads'):null; if(dl){ await dl.save({filename:'ai-academy-data.json',data}); return } }catch(e){ ErrorLog.add('actions',e,{warn:true}) }
    if(!window.claude||window.claude.__hosted){ const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([data],{type:'application/json'})); a.download='ai-academy-data.json'; a.click(); return } copyText(data) },
  resetProgress:async()=>{ if(await Dialog.confirm({title:$t('actio.sbrosit_progress'),text:$t('actio.budut_udaleny_proydenn'),ok:$t('actio.sbrosit_progress_2'),danger:true})) Store.reset() },
  showCert:(el)=>{ courseDone(courseBy(el.dataset.c)) },
  userMenu:()=>{ const m=$('#userMenu'); if(!m.hidden){ m.hidden=true; return } const u=Auth.user; m.innerHTML=`<div style="padding:10px 12px 8px"><b class="small" style="display:block">${esc(Store.get().name||u.name)}</b><span class="xs muted">${esc(u.email||'')}</span></div><div class="hr" style="margin:4px 0"></div><a href="#/dashboard">My AI Journey</a><a href="#/account">${$t('route.lichnyy_kabinet')}</a><a href="#/my-courses">${$t('journ.moi_kursy')}</a><a href="#/mentor">${$t('chat.ai_metodolog')}</a><a href="#/account?tab=memory">${$t('journ.chto_ai_znaet')}</a><a href="#/account?tab=files">${$t('journ.moi_fayly')}</a><a href="#/plan">${$t('navauth.moy_plan')}</a><a href="#/dashboard">My AI Journey</a><a href="#/review">${$t('revie.povtorenie')}${reviewDue().length?' · '+reviewDue().length:''}</a><button data-act="theme">${$t('home.smenit_temu')}</button><button data-act="device">${$t(IS_M?'dev.to_d':'dev.to_m')}</button>${Pwa.installed?'':`<button data-act="install">${$t('pwa.install')}</button>`}<div class="hr" style="margin:4px 0"></div><button data-act="logout" style="color:var(--err)">${$t('actio.vyyti')}</button>`; m.hidden=false },
  logout:async()=>{ await Auth.logout(); $('#userMenu').hidden=true; renderNavAuth(); document.documentElement.dataset.theme='dark'; toast($t('actio.vy_vyshli_iz')); Router.go('#/') },
  pwToggle:(el)=>{ const i=el.previousElementSibling; const show=i.type==='password'; i.type=show?'text':'password'; el.textContent=show?$t('actio.skryt'):$t('actio.pokazat'); el.setAttribute('aria-label',show?$t('actio.skryt_parol'):$t('actio.pokazat_parol')) },
  pace:(el)=>{ const p=Store.get().plan; savePlan(buildPlan(p.answers,el.dataset.pace)); Router.render.keepScroll=true; Router.render(); toast($t('actio.plan_pereschitan')) },
  onbSkipAll:()=>{ /* базовый план + ответы, которые человек уже успел выбрать в онбординге (черновик) */ Store.set({setup:Math.max(3,Store.get().setup||0)}); if(typeof templateProgram==='function'){ setTimeout(()=>{ const p=Store.get().plan; if(p&&!Store.get().program) Store.set({program:templateProgram(p.answers,p),memory:mergeMemory(Store.get().memory||[],memoryFromAnswers(p.answers))}) },0) } savePlan(buildPlan({...{goals:[$t('actio.prosto_razobratsya_cht'),$t('actio.ekonomit_vremya_na')],exp:$t('actio.proboval_paru_raz'),time:$t('progr.30_minut_v'),days:[$t('autom.pn'),$t('autom.sr'),$t('autom.pt')],format:[$t('actio.korotkie_uroki')]},...Object.fromEntries(Object.entries(Store.get().onbDraft||{}).filter(([k,v])=>Array.isArray(v)?v.length:v))})); Store.set({onbDraft:null}); Router.go(new URLSearchParams(location.hash.split('?')[1]||'').get('next')||'#/plan?fresh=1') },
  textSize:(el)=>{ const v=Math.max(.9,Math.min(1.25,(Store.get().textSize||1)+(+el.dataset.d)*.07)); Store.set({textSize:v}); $('.content').style.setProperty('--rs',v) },
  focus:(el)=>{ const pl=$('.player'); if(!pl) return; const on=pl.classList.toggle('focus'); el&&el.setAttribute('aria-pressed',on); if(on) Signals.log('focus'); toast(on?$t('actio.rezhim_fokusa_f'):$t('actio.rezhim_fokusa_vyklyuch')) },
  dl:(el)=>toast(`${$t('actio.fayl_2')}${el.dataset.name}${$t('actio.budet_dostupen_posle')}`),
  savePrompt:(el)=>{ const id=el.dataset.id; const had=Store.get().savedPrompts.includes(id); Store.set(s=>({savedPrompts:had?s.savedPrompts.filter(x=>x!==id):[...s.savedPrompts,id]})); el.setAttribute('aria-pressed',!had); el.textContent=had?'☆ '+$t('ui.save'):'★ '+$t('ui.saved'); if(!had){toast($t('actio.prompt_sohranen'));checkAchievements()} },
  customize:(el)=>Lazy.need('pages').then(()=>customizePrompt(el.dataset.id)),
  tool:(el)=>Lazy.need('pages').then(()=>showTool(el.dataset.slug)),
  projStep:(el)=>{ const id=el.dataset.id; const p=PROJECTS.find(x=>x.id===id); const cur=Store.get().projectsProgress[id]||{step:0,notes:{}}; const v=$('#projIn').value.trim(); if(!v){toast($t('actio.opishite_rezultat_etap'));return}
    const notes={...cur.notes,[cur.step]:v};
    if(cur.step>=p.steps.length-1){ Store.set(s=>({portfolio:[...s.portfolio,{id,title:p.title,date:today(),summary:v}],projectsProgress:{...s.projectsProgress,[id]:{step:cur.step,notes}}})); addXP(p.xp,$t('cours.proekt_v_portfolio')) }
    else { Store.set(s=>({projectsProgress:{...s.projectsProgress,[id]:{step:cur.step+1,notes}}})); toast($t('actio.etap_sohranen')) }
    Router.render() },
  shareProject:(el)=>{ const p=PROJECTS.find(x=>x.id===el.dataset.id); Store.set(s=>({posts:[{id:'u'+Date.now(),author:s.name,kind:$t('cours.proekt_2'),title:p.title,body:(s.portfolio.find(x=>x.id===p.id)||{}).summary||p.desc,likes:0,replies:0,when:$t('actio.tolko_chto')},...s.posts]})); Router.go('#/community') },
  post:()=>{ const t=$('#postTitle').value.trim(); if(!t){toast($t('actio.dobavte_zagolovok'));return} Store.set(s=>({posts:[{id:'u'+Date.now(),author:s.name,kind:$('#postKind').value,title:t,body:$('#postBody').value,likes:0,replies:0,when:$t('actio.tolko_chto')},...s.posts]})); toast($t('actio.opublikovano')); Router.render() },
  like:(el)=>{ const n=parseInt(el.textContent.replace(/\D/g,''))||0; el.textContent='♥ '+(n+1); el.style.color='var(--iris)'; el.disabled=true; const id=el.closest('.post')?.dataset.pid; if(id) Store.set(s=>({liked:{...(s.liked||{}),[id]:1}})) },
  newCourse:()=>{ openModal(`<h2 class="h3">${$t('actio.novyy_kurs')}</h2><label class="label" style="margin-top:14px" for="ncT">${$t('actio.nazvanie')}</label><input class="input" id="ncT" placeholder="${$t('actio.naprimer_ai_dlya')}"><label class="label" style="margin-top:10px" for="ncC">${$t('actio.kategoriya')}</label><select class="select" id="ncC">${CATEGORIES.map(c=>`<option value="${c.id}">${c.name}</option>`).join('')}</select><label class="label" style="margin-top:10px" for="ncL">${$t('compo.uroven')}</label><select class="select" id="ncL">${LEVELS.map(l=>`<option value="${l}">${LEVEL_RU[l]}</option>`).join('')}</select><label class="label" style="margin-top:10px" for="ncM">${$t('actio.moduli_po_odnomu')}</label><textarea class="textarea" id="ncM">${$t('actio.vvedenie_zachem_ai')}</textarea><div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn ghost" data-act="close">${$t('guard.otmena')}</button><button class="btn primary" data-act="saveCourse">${$t('actio.sozdat_kurs')}</button></div>`,$t('actio.novyy_kurs')) },
  saveCourse:()=>{ const t=$('#ncT').value.trim(); if(!t){toast($t('actio.vvedite_nazvanie'));return} const slug='course-'+Date.now().toString(36);
    const modules=$('#ncM').value.split('\n').filter(x=>x.trim()).map((line,mi)=>{ let [mt,ls]=line.split('|'); if(!ls||!ls.trim()) ls=$t('actio.novyy_urok'); return {title:mt.trim(),lessons:ls.split(';').filter(x=>x.trim()).map((lt,li)=>({id:`${slug}-${mi+1}-${li+1}`,title:lt.trim()}))} });
    Store.set(s=>({customCourses:[...s.customCourses,{slug,title:t,cat:$('#ncC').value,level:$('#ncL').value,hours:modules.length*2,desc:$t('actio.kurs_sozdan_v'),instructor:s.name,modules}]})); toast($t('actio.kurs_sozdan')); Router.go('#/admin/lesson?c='+slug) },
  blkAdd:(el)=>editBlocks(bl=>bl.push(defaultBlock(el.dataset.t))),
  blkDel:(el)=>editBlocks(bl=>bl.splice(+el.dataset.i,1)),
  blkUp:(el)=>editBlocks(bl=>{const i=+el.dataset.i; if(i>0) [bl[i-1],bl[i]]=[bl[i],bl[i-1]]}),
  resetAll:async()=>{ if(await Dialog.confirm({title:$t('actio.sbrosit_vse'),text:$t('actio.budut_udaleny_progress'),ok:$t('actio.sbrosit'),danger:true})) Store.reset() }
};
function defaultBlock(t){ return ({text:{type:'text',heading:$t('actio.novyy_razdel'),paras:[$t('actio.tekst_bloka_otredaktir')]},video:{type:'video',title:$t('cours.video'),mins:5,chapters:[$t('actio.vvedenie')]},image:{type:'image',caption:$t('actio.illyustraciya')},interactive:{type:'interactive',widget:'compare'},quiz:{type:'quiz',q:$t('actio.novyy_vopros'),opts:[$t('actio.variant_a'),$t('actio.variant_b')],a:0},code:{type:'code',lang:'js',code:'console.log("hello")'},prompt:{type:'prompt',title:$t('actio.prompt'),text:$t('actio.ty_rol_zadacha')},simulator:{type:'simulator'},'ai-task':{type:'ai-task',text:$t('actio.primenite_ideyu_uroka')},assignment:{type:'assignment',text:$t('actio.opishite_kak_vy')},download:{type:'download',files:[[$t('actio.materialy_pdf'),$t('actio.100_kb')]]},checklist:{type:'checklist',title:$t('actio.chek_list'),items:[$t('actio.punkt_1'),$t('actio.punkt_2')]}})[t] }
function editBlocks(fn){ const lid=$('#blockList').dataset.lid; const bl=JSON.parse(JSON.stringify(lessonBlocks(LESSONS[lid]))); fn(bl); Store.set(s=>({customLessons:{...s.customLessons,[lid]:bl}})); Router.render.keepScroll=true; Router.render(); toast($t('actio.urok_sohranen')) }

document.addEventListener('click',e=>{
  const a=e.target.closest('[data-act]'); if(a){ e.preventDefault(); Actions[a.dataset.act]&&Actions[a.dataset.act](a); return }
  const g=e.target.closest('[data-go]'); if(g){ e.preventDefault(); Router.go(g.dataset.go,true); return }
  const c=e.target.closest('[data-copy]'); if(c){ copyText(c.dataset.copy); return }
  const ce=e.target.closest('[data-copy-el]'); if(ce){ copyText($(ce.dataset.copyEl).textContent); return }
  const an=e.target.closest('[data-anchor]'); if(an){ e.preventDefault(); const t=$(an.getAttribute('href')); t&&t.scrollIntoView({behavior:REDUCED?'auto':'smooth'}); return }
});
$('#scrim').addEventListener('click',closeAll);
document.addEventListener('keydown',e=>{
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){ e.preventDefault(); openSearch() }
  else if(e.key==='Escape') closeAll();
  else if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){ e.preventDefault(); openSearch() }
});
/* ==== ui/search.js ==== */
/* ---------- Search UI ---------- */
function openSearch(){ const ae=document.activeElement; if(ae&&ae!==document.body) modalReturn=ae; $('#searchModal').classList.add('open'); $('#scrim').classList.add('open'); const i=$('#searchInput'); i.value=''; drawSearch(''); setTimeout(()=>i.focus(),50);
  /* поиск по «моментам уроков» читает контент всех уроков — догружаем и обновляем результаты */
  if(!Content.allLoaded()||typeof theorySteps!=='function') Promise.all([Lazy.need('lesson'),Content.ensureAll()]).then(()=>{ if($('#searchModal').classList.contains('open')&&i.value) drawSearch(i.value) },e=>ErrorLog.add('search-content',e)) }
function drawSearch(q){
  const r=searchAll(q); const box=$('#searchResults');
  if(!r){ box.innerHTML=`<div class="sr-group"><h4>${$t('searc.populyarnye_zaprosy')}</h4>${[$t('searc.kak_sdelat_prezentaciy'),$t('searc.prompt_dlya_analiza'),'Claude Code',$t('searc.ai_agenty')].map(t=>`<div class="sr-item" data-q="${t}"><span class="sr-ico">⌕</span><span class="small">${t}</span></div>`).join('')}</div>`; return }
  const groups=Object.entries(r).filter(([,v])=>v.length);
  box.innerHTML=groups.length?groups.map(([k,v])=>`<div class="sr-group"><h4>${k}</h4>${v.map(x=>`<a class="sr-item" href="${x.go}" role="option"><span class="sr-ico">${x.ico}</span><span style="min-width:0"><span class="small" style="display:block">${esc(x.t)}</span><span class="xs muted" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(x.s)}</span></span></a>`).join('')}</div>`).join(''):`<div class="empty" style="margin:16px;border:0">${$t('searc.nichego_ne_naydeno')}</div>`;
}
$('#searchInput').addEventListener('input',e=>drawSearch(e.target.value));
$('#searchInput').addEventListener('keydown',e=>{ const items=$$('#searchResults .sr-item'); if(!items.length) return; let i=items.findIndex(x=>x.classList.contains('active'));
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){ e.preventDefault(); items[i]&&items[i].classList.remove('active'); i=e.key==='ArrowDown'?Math.min(items.length-1,i+1):Math.max(0,i-1); items[i].classList.add('active'); items[i].scrollIntoView({block:'nearest'}) }
  if(e.key==='Enter'){ const it=items[Math.max(0,i)]; if(it.dataset.q){ $('#searchInput').value=it.dataset.q; drawSearch(it.dataset.q) } else { closeAll(); location.hash=it.getAttribute('href') } } });
$('#searchResults').addEventListener('click',e=>{ const it=e.target.closest('[data-q]'); if(it){ $('#searchInput').value=it.dataset.q; drawSearch(it.dataset.q) } });
/* ==== ui/hero3d.js ==== */
/* =========================================================
   HERO 3D — lazy Three.js, paused off-screen, reduced-motion aware
   Абстрактная интеллектуальная система: ядро с френелевым свечением,
   стеклянные оболочки, нейросеть узлов на орбитах, поле частиц.
   ========================================================= */
const Hero3D=(()=>{
  let state=null, loading=null; const E={t:0,v:0,p:0};
  const load=()=>loading||(loading=new Promise((res,rej)=>{ if(window.THREE) return res(); const s=document.createElement('script'); s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'; s.async=true; s.onload=res; s.onerror=rej; document.head.appendChild(s) }));
  const webgl=()=>{ try{ const c=document.createElement('canvas'); return !!(c.getContext('webgl')||c.getContext('experimental-webgl')) }catch(e){ return false } };
  function build(el,opts={}){ const compact=!!opts.compact;
    const T=THREE; const W=el.clientWidth, H=el.clientHeight;
    const renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.75)); renderer.setSize(W,H); el.appendChild(renderer.domElement);
    const scene=new T.Scene(); const cam=new T.PerspectiveCamera(38,W/H,.1,100); cam.position.set(0,0,9);
    const group=new T.Group(); scene.add(group);
    const fres=(c1,c2,power,alpha)=>new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.FrontSide,
      uniforms:{c1:{value:new T.Color(c1)},c2:{value:new T.Color(c2)},p:{value:power},a:{value:alpha},t:{value:0}},
      vertexShader:`varying vec3 vN;varying vec3 vV;varying vec3 vP;uniform float t;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);vP=position;gl_Position=projectionMatrix*mv;}`,
      fragmentShader:`varying vec3 vN;varying vec3 vV;varying vec3 vP;uniform vec3 c1;uniform vec3 c2;uniform float p;uniform float a;uniform float t;void main(){float f=pow(1.-max(dot(vN,vV),0.),p);float band=.5+.5*sin(vP.y*3.+t*.6);vec3 col=mix(c1,c2,band);gl_FragColor=vec4(col*f,f*a);}`});
    // core
    const core=new T.Mesh(new T.IcosahedronGeometry(1.35,compact?4:6),new T.ShaderMaterial({transparent:true,uniforms:{t:{value:0},lp:{value:new T.Vector3(.3,.5,1)},en:{value:0}},
      vertexShader:`varying vec3 vN;varying vec3 vV;varying vec3 vP;uniform float t;void main(){vec3 p=position;float d=sin(p.x*3.+t)*sin(p.y*3.+t*.8)*sin(p.z*3.+t*1.1)*.035;p+=normal*d;vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(p,1.);vV=normalize(-mv.xyz);vP=p;gl_Position=projectionMatrix*mv;}`,
      fragmentShader:`varying vec3 vN;varying vec3 vV;varying vec3 vP;uniform float t;uniform vec3 lp;uniform float en;void main(){float f=max(dot(vN,vV),0.);float l=pow(max(dot(vN,normalize(lp)),0.),18.);vec3 ice=vec3(.61,.84,1.);vec3 iris=vec3(.72,.64,1.);vec3 deep=vec3(.06,.05,.16);vec3 col=mix(deep,mix(iris,ice,.5+.5*sin(vP.y*2.+t*.5)),pow(1.-f,1.6));col+=vec3(1.)*pow(f,14.)*.6+vec3(.95,.97,1.)*l*.45;col*=1.+en*.35;gl_FragColor=vec4(col,1.);}`}));
    group.add(core);
    const glow=new T.Mesh(new T.SphereGeometry(1.75,64,64),fres('#9CD6FF','#B7A4FF',2.2,.9)); group.add(glow);
    // glass layers
    const shells=[2.3,2.9].map((r,i)=>{ const m=new T.Mesh(new T.SphereGeometry(r,64,64),fres(i?'#B7A4FF':'#9CD6FF','#F2EEFF',3.4,.35)); group.add(m); return m });
    // neural network: nodes on shell + connections
    const N=90, nodes=[], pos=new Float32Array(N*3);
    for(let i=0;i<N;i++){ const phi=Math.acos(1-2*(i+.5)/N), th=Math.PI*(1+Math.sqrt(5))*i; const r=2.3+(i%3)*.3; const v=new T.Vector3(r*Math.cos(th)*Math.sin(phi),r*Math.sin(th)*Math.sin(phi),r*Math.cos(phi)); nodes.push(v); pos.set([v.x,v.y,v.z],i*3) }
    const ng=new T.BufferGeometry(); ng.setAttribute('position',new T.BufferAttribute(pos,3));
    const dotTex=(()=>{ const c=document.createElement('canvas'); c.width=c.height=64; const x=c.getContext('2d'); const g=x.createRadialGradient(32,32,0,32,32,32); g.addColorStop(0,'rgba(255,255,255,1)'); g.addColorStop(.3,'rgba(200,210,255,.8)'); g.addColorStop(1,'rgba(0,0,0,0)'); x.fillStyle=g; x.fillRect(0,0,64,64); return new T.CanvasTexture(c) })();
    const net=new T.Group(); group.add(net);
    net.add(new T.Points(ng,new T.PointsMaterial({size:.14,map:dotTex,transparent:true,depthWrite:false,blending:T.AdditiveBlending,color:'#DDE6FF'})));
    const lp=[]; for(let i=0;i<N;i++) for(let j=i+1;j<N;j++) if(nodes[i].distanceTo(nodes[j])<1.05) lp.push(nodes[i].x,nodes[i].y,nodes[i].z,nodes[j].x,nodes[j].y,nodes[j].z);
    const lg=new T.BufferGeometry(); lg.setAttribute('position',new T.Float32BufferAttribute(lp,3));
    net.add(new T.LineSegments(lg,new T.LineBasicMaterial({color:'#9CD6FF',transparent:true,opacity:.16,blending:T.AdditiveBlending,depthWrite:false})));
    // orbit rings
    const rings=[3.4,3.9].map((r,i)=>{ const m=new T.Mesh(new T.TorusGeometry(r,.006,6,200),new T.MeshBasicMaterial({color:i?'#B7A4FF':'#9CD6FF',transparent:true,opacity:.35})); m.rotation.x=Math.PI/2+(i?.5:-.35); m.rotation.y=i?.3:-.2; group.add(m); return m });
    // particles (volumetric dust)
    const P=compact?380:900, pp=new Float32Array(P*3); for(let i=0;i<P;i++){ const r=4+Math.random()*9, a=Math.random()*Math.PI*2, b=Math.acos(2*Math.random()-1); pp.set([r*Math.sin(b)*Math.cos(a),r*Math.sin(b)*Math.sin(a)*.6,r*Math.cos(b)-2],i*3) }
    const pg=new T.BufferGeometry(); pg.setAttribute('position',new T.BufferAttribute(pp,3));
    const dust=new T.Points(pg,new T.PointsMaterial({size:.05,map:dotTex,transparent:true,opacity:.7,depthWrite:false,blending:T.AdditiveBlending,color:'#AFC2FF'})); scene.add(dust);
    const baseY=()=>compact?.1:el.clientWidth>980?0:1.9; let baseS=1; const place=()=>{ const w=el.clientWidth,h=el.clientHeight; group.position.x=compact?0:w>1200?3.1:w>980?2.7:0; group.position.y=baseY(); baseS=compact?Math.min(.62,.62*h/520+.08):w>980?.84:.62; group.scale.setScalar(baseS) }; place();
    let mx=0,my=0,tx=0,ty=0,scrollY=0,visible=true,running=true,raf;
    const onMove=e=>{ tx=e.clientX/innerWidth-.5; ty=e.clientY/innerHeight-.5 };
    const onScroll=()=>{ scrollY=window.scrollY };
    const onResize=()=>{ const w=el.clientWidth,h=el.clientHeight; renderer.setSize(w,h); cam.aspect=w/h; cam.updateProjectionMatrix(); place() };
    addEventListener('pointermove',onMove,{passive:true}); addEventListener('scroll',onScroll,{passive:true}); addEventListener('resize',onResize);
    const io=new IntersectionObserver(([en])=>{visible=en.isIntersecting; if(visible&&running) loop()}); io.observe(el);
    const onVis=()=>{ running=!document.hidden; if(running&&visible) loop() }; document.addEventListener('visibilitychange',onVis);
    const clock=new T.Clock();
    function loop(){ cancelAnimationFrame(raf); raf=requestAnimationFrame(tick) }
    let rot=0, last=0, spinV=0, tiltD=0, tiltV=0, drag=null;
    const host=compact?el.parentElement:el.closest('.hero');
    const pd=e=>{ if(e.target.closest('a,button,input,textarea,select,label,.float-card')) return; drag={x:e.clientX,y:e.clientY,t:performance.now()}; host.classList.add('grabbing') };
    const pm=e=>{ if(!drag) return; const now=performance.now(), dx=e.clientX-drag.x, dy=e.clientY-drag.y, dtm=Math.max(8,now-drag.t); spinV=spinV*.4+dx/dtm*.6*1.6; tiltV+=dy*.0008; drag={x:e.clientX,y:e.clientY,t:now}; if(!running||!visible) return; loop() };
    const pu=()=>{ drag=null; host&&host.classList.remove('grabbing') };
    if(host){ host.addEventListener('pointerdown',pd); addEventListener('pointermove',pm,{passive:true}); addEventListener('pointerup',pu); host.classList.add('grab') }
    function tick(){ if(!visible||!running) return; const t=clock.getElapsedTime(); const dt=Math.min(.05,t-last); last=t;
      mx+=(tx-mx)*.04; my+=(ty-my)*.04;
      E.v+=(E.t-E.v)*.045; E.p*=.93; spinV*=Math.pow(.2,dt); if(!compact) spinV+=(typeof Phys!=='undefined'?Phys.scrollV:0)*.002; rot+=dt*(.08+E.v*.45+E.p*1.2)+spinV*dt; tiltV+=(-tiltD*14-tiltV*4)*dt; tiltD+=tiltV*dt*8;
      core.material.uniforms.lp.value.set(mx*3,-my*3,1.2); core.material.uniforms.en.value=E.v+E.p;
      glow.material.uniforms.a.value=.9+E.v*.7+E.p; rings.forEach((r,k)=>r.material.opacity=.3+E.v*.35+E.p*.4);
      group.scale.setScalar(baseS*(1+E.v*.06+E.p*.09));
      core.material.uniforms.t.value=t; glow.material.uniforms.t.value=t; shells.forEach(s=>s.material.uniforms.t.value=t);
      group.rotation.y=rot+mx*.6; group.rotation.x=my*.35+tiltD;
      net.rotation.y=t*.05; net.rotation.z=Math.sin(t*.2)*.1; shells[1].rotation.y=-t*.04;
      rings[0].rotation.z=t*.12+rot*.6; rings[1].rotation.z=-t*.09-rot*.4;
      dust.rotation.y=t*.01+mx*.15;
      const s=compact?0:Math.min(scrollY/innerHeight,1); cam.position.z=9+s*3; cam.position.y=s*1.2; group.position.y=baseY()+s*.8;
      cam.position.x=mx*.8; cam.lookAt(group.position.x*.4,0,0);
      renderer.render(scene,cam); raf=requestAnimationFrame(tick) }
    if(REDUCED){ renderer.render(scene,cam) } else loop();
    el.style.opacity=0; el.style.transition='opacity 1.2s'; requestAnimationFrame(()=>{ el.style.opacity=1; const fb=el.parentElement.querySelector('.hero-fallback,.stage-fallback'); fb&&(fb.style.transition='opacity 1.2s',fb.style.opacity=0) });
    return {destroy(){ cancelAnimationFrame(raf); io.disconnect(); if(host){ host.removeEventListener('pointerdown',pd); removeEventListener('pointermove',pm); removeEventListener('pointerup',pu); host.classList.remove('grab','grabbing') } removeEventListener('pointermove',onMove); removeEventListener('scroll',onScroll); removeEventListener('resize',onResize); document.removeEventListener('visibilitychange',onVis);
      scene.traverse(o=>{ o.geometry&&o.geometry.dispose(); o.material&&o.material.dispose() }); renderer.dispose(); renderer.domElement.remove() }};
  }
  return {
    energy(v){ E.t=Math.max(0,Math.min(1,v)) }, pulse(){ E.p=1 },
    mount(el,opts){ E.t=0; E.v=0; if(!el||IS_M||!webgl()) return; const go=()=>load().then(()=>{ if(document.body.contains(el)&&!state) state=build(el,opts) }).catch(e=>{ ErrorLog.add('hero3d',e instanceof Error?e:$t('hero3.three_js_ne'),{warn:true}) });
      ('requestIdleCallback' in window)?requestIdleCallback(go,{timeout:600}):setTimeout(go,200) },
    unmount(){ if(state){ state.destroy(); state=null } }
  };
})();
/* ==== ui/nav-scroll.js ==== */
/* ---------- navbar compaction on scroll ---------- */
let navTick=false; addEventListener('scroll',()=>{ if(navTick) return; navTick=true; requestAnimationFrame(()=>{ $('#nav').classList.toggle('compact',scrollY>40); navTick=false }) },{passive:true});
/* ==== core/boot.js ==== */
/* ---------- boot ---------- */
document.documentElement.dataset.theme=Store.get().theme==='light'?'light':'dark';
if(Store.get().notifsRead) $('#notifDot').hidden=true;
renderNavAuth();
Vault.onStatus(()=>{ const d=$('.sync-dot'); if(!d) return; const st={saved:['ok',$t('navauth.sohraneno_v_oblake')],saving:['warn',$t('navauth.sohranyaem')],offline:['err',$t('navauth.net_svyazi_povtorim')],local:['muted',$t('navauth.dannye_na_etom')]}[Vault.status]; d.className='sync-dot '+st[0]; d.title=st[1] });
initAssistant();
Auth.init();
AI.onChange(()=>{ $$('.ai-src').forEach(e=>e.outerHTML=aiBadge()) });
let lastRoute=parseRoute(location.hash);
addEventListener('hashchange',()=>{ const to=parseRoute(location.hash), from=lastRoute; const m=$('#main'); const same=from&&from.path===to.path; lastRoute=to;
  if(same){ Transit.cur=null; return Router.render() } Wash.play(); const k=Transit.kind(from,to); Transit.cur=k; Transit.d=Transit.dir(from,to);
  if(REDUCED||!m.firstElementChild||!m.animate||k==='wave') return Router.render();
  const a=m.animate(Transit.out[k](Transit.d),{duration:k==='dissolve'?260:220,easing:'cubic-bezier(.4,0,1,1)'}); a.onfinish=()=>Router.render() });
document.addEventListener('click',e=>{ const m=$('#userMenu'); if(!m.hidden&&!e.target.closest('#userMenu,[data-act=userMenu]')) m.hidden=true });
Router.render.focus=false; Router.render();
try{ performance.mark('aia:first-render') }catch(e){ ErrorLog.add('boot',e,{warn:true}) }
/* после первой отрисовки: подсказки-туры, а в свободное время — плеер и материалы урока, к которому человек скорее всего вернётся
   (не на медленной сети и не в режиме экономии трафика) */
Lazy.need('tours').catch(e=>ErrorLog.add('tours',e));
(Auth.ready||Promise.resolve()).then(()=>(window.requestIdleCallback||(f=>setTimeout(f,1500)))(()=>{ try{
  const c=navigator.connection; if(c&&(c.saveData||/(^|-)2g$/.test(c.effectiveType||''))) return;
  const s=Store.get(), L=Auth.user&&s.lastLesson&&LESSONS[s.lastLesson]; if(!L) return;
  Lazy.need('lesson').catch(()=>{}); Content.ensure(contentNeeds('lesson',L.id)||[]).catch(()=>{});
}catch(e){ ErrorLog.add('prefetch',e) } }));
/* ==== pages/studio-route.js ==== */
/* v8: маршрут студии, экспорт ZIP, ссылка в меню */
ROUTES.push([/^\/studio$/,'studio']);
Actions.exportData=()=>exportAll(false);
const _um8=Actions.userMenu; Actions.userMenu=el=>{ _um8(el); const m=$('#userMenu'); if(m&&!m.hidden&&!m.querySelector('[href="#/studio"]')){ const t=m.querySelector('[data-act=theme]'); t&&t.insertAdjacentHTML('beforebegin',$t('studiroute.a_href_account')) } };
/* ==== core/complete-undo.js ==== */
/* v7: undo для завершения урока (Actions объявлены в роутере выше) */
const _complete7=Actions.complete;
Actions.complete=el=>{ const id=el.dataset.id; const was=!!Store.get().done[id]; const s=Store.get(); const snap={done:{...s.done},xp:s.xp,activity:{...s.activity},achievements:[...(s.achievements||[])],review:{...(s.review||{})}}; _complete7(el);
  if(!was) setTimeout(()=>undoToast($t('complundo.lesson_marked_complete'),()=>{ Store.set(snap); closeAll(); Router.go('#/lesson/'+id+'?p=summary') }),500) };
