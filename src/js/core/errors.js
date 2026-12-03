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
   Каждая запись: категория (cat: load/storage/sync/render/crypto/media/ai/perf/ui/app), модуль (where), страница, время
   первого и последнего случая и счётчик (n) — одинаковые ошибки не плодят записи, а копятся в одной.
   Дополнительно ловятся: несработавшая загрузка скриптов и стилей (load) и долгие зависания интерфейса > 400 мс (perf).
   ErrorLog.report() — технический отчёт для поддержки: окружение (сборка, устройство, сеть, язык), журнал, сводка
   производительности и заполненности хранилища. Без имени, почты, заметок и ответов.
   ========================================================= */
const ErrorLog=(()=>{
  const KEY='aia:errors', MAX=60; let list=[], lastToast=0; const subs=new Set();
  try{ list=JSON.parse(localStorage.getItem(KEY)||'[]') }catch(e){ list=[] }
  const persist=()=>{ try{ localStorage.setItem(KEY,JSON.stringify(list.slice(-MAX))) }catch(e){ /* хранилище недоступно (приватный режим) — журнал живёт только в памяти */ } };
  const msgOf=err=>err==null?'unknown':typeof err==='string'?err:(err.message||String(err));
  const tr=(ru,en)=>typeof tx==='function'?tx(ru,en):ru;
  // шум, который не является ошибкой приложения
  const NOISE=/ResizeObserver loop|^Script error\.?$|AbortError|The play\(\) request was interrupted|NotAllowedError: play\(\)/;
  /* категория — по месту, где случилось: так в журнале сразу видно, что за класс проблем (сеть, хранилище, синхронизация…) */
  const CATS=[[/^(lazy|load|content|net|fetch|sw|pwa)/,'load'],[/^(store|idb|storage|quota|keeper|files)/,'storage'],[/^(vault|hosted|sync|cloud|auth)/,'sync'],
    [/^(render|route|router|boot|crash|page)/,'render'],[/^(crypto|secure|totp)/,'crypto'],[/^(media|voice|listen|video|audio|podcast|tts|slides)/,'media'],
    [/^(ai|mentor|trainer|sim)/,'ai'],[/^perf/,'perf'],[/^(ui|tour|dialog|action|smooth|physics|hero)/,'ui']];
  const catOf=w=>{ const x=String(w).toLowerCase(); for(const [re,c] of CATS) if(re.test(x)) return c; return 'app' };
  /* отпечаток: место + сообщение без чисел и адресов — «та же ошибка», даже если в тексте другой id или номер строки */
  const fp=r=>r.where+'|'+String(r.message).replace(/https?:\/\/\S+/g,'URL').replace(/\d+/g,'#').slice(0,160);
  function add(where,err,opts={}){
    try{
      const message=msgOf(err); if(NOISE.test(message)) return null;
      const rec={t:Date.now(),where:String(where||'app'),cat:opts.cat||catOf(where),message:message.slice(0,500),stack:String(err&&err.stack||'').split('\n').slice(0,6).join('\n').slice(0,1200),page:document.body&&document.body.dataset.page||'',route:(location.hash||'').split('?')[0].slice(0,80)};
      if(opts.warn) rec.level='warn'; /* уровень — до сохранения, иначе после перезагрузки предупреждение выглядит как ошибка */
      if(opts.ctx&&typeof opts.ctx==='object') rec.ctx=JSON.stringify(opts.ctx).slice(0,300);
      const key=fp(rec), prev=list.find(x=>x&&fp(x)===key);
      if(prev){ prev.n=(prev.n||1)+1; prev.t0=prev.t0||prev.t; prev.t=rec.t; prev.route=rec.route; prev.page=rec.page; list=list.filter(x=>x!==prev).concat(prev) } else list.push(rec);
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
  addEventListener('error',e=>{
    /* не загрузился скрипт или стиль (событие ресурса, всплывает только на этапе перехвата) */
    const el=e&&e.target; if(el&&el!==window&&(el.tagName==='SCRIPT'||el.tagName==='LINK')){ const u=String(el.src||el.href||''); if(!/fonts\.(googleapis|gstatic)/.test(u)) add('load:'+el.tagName.toLowerCase(),'не загрузился '+u.replace(/^[^?#]*\/(?=[^/]+$)/,'…/'),{warn:true}); return }
    if(e&&e.error!==undefined||e.message) add('window',e.error||e.message,{notify:true}) },true);
  /* зависания интерфейса: задачи дольше 400 мс (по одной записи на страницу, без уведомлений) */
  try{ new PerformanceObserver(l=>l.getEntries().forEach(en=>{ if(en.duration>400) add('perf:longtask','интерфейс был занят '+Math.round(en.duration)+' мс',{warn:true,cat:'perf'}) })).observe({type:'longtask'}) }catch(e){ /* браузер не умеет отслеживать долгие задачи */ }
  function env(){ const n=navigator, c=n.connection||{}; let build=''; try{ const sc=document.querySelector('script[src*="app.js"]'); build=(sc&&(sc.src.match(/[?&]h=(\w+)/)||[])[1])||'' }catch(e){ /* необязательно */ }
    return {build, device:document.documentElement.dataset.dev==='m'?'phone':'desktop', viewport:innerWidth+'×'+innerHeight, dpr:devicePixelRatio, online:n.onLine, net:c.effectiveType||'', saveData:!!c.saveData,
      cpu:n.hardwareConcurrency||0, memGB:n.deviceMemory||0, lang:document.documentElement.lang||'', reducedMotion:matchMedia('(prefers-reduced-motion: reduce)').matches, hosted:!!window.AIA_HOSTED,
      ua:n.userAgent.replace(/^Mozilla\/5\.0 /,'').slice(0,140), uptimeS:Math.round(performance.now()/1000), at:new Date().toISOString() } }
  function perfSummary(){ try{ const nv=performance.getEntriesByType('navigation')[0]||{}; const fcp=performance.getEntriesByName('first-contentful-paint')[0]; const res=performance.getEntriesByType('resource');
      const mem=performance.memory?{usedMB:Math.round(performance.memory.usedJSHeapSize/1048576),limitMB:Math.round(performance.memory.jsHeapSizeLimit/1048576)}:null;
      return {domReadyMs:Math.round(nv.domContentLoadedEventEnd||0), loadMs:Math.round(nv.loadEventEnd||0), fcpMs:fcp?Math.round(fcp.startTime):null, resources:res.length,
        transferKB:Math.round(res.reduce((a,r)=>a+(r.transferSize||0),0)/1024), domNodes:document.getElementsByTagName('*').length, mem} }catch(e){ return null } }
  function storageSummary(){ try{ let n=0,b=0; for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); n++; b+=k.length+(localStorage.getItem(k)||'').length } return {localStorageKeys:n, localStorageKB:Math.round(b/512)} }catch(e){ return {localStorage:'недоступно'} } }
  async function report(){ const r={app:'AI Academy', env:env(), perf:perfSummary(), metrics:typeof Perf!=='undefined'?Perf.summary():null, storage:storageSummary(), errors:list.slice()};
    try{ if(navigator.storage&&navigator.storage.estimate){ const q=await navigator.storage.estimate(); r.storage.usedMB=+(q.usage/1048576).toFixed(1); r.storage.quotaMB=Math.round(q.quota/1048576) } }catch(e){ /* необязательно */ }
    const by={}; list.forEach(x=>{ by[x.cat||catOf(x.where)]=(by[x.cat||catOf(x.where)]||0)+(x.n||1) }); r.summary=by; return r }
  addEventListener('unhandledrejection',e=>{ add('promise',e.reason,{notify:true}) });
  // если после загрузки #main пуст, а ошибки были — показываем экран ошибки вместо белой страницы
  addEventListener('load',()=>setTimeout(()=>{ try{ const m=document.getElementById('main'); if(m&&!m.children.length&&list.some(r=>r.t>performance.timeOrigin)) crash('boot',list[list.length-1].message) }catch(e){ /* сам журнал ошибок никогда не должен ломать приложение */ } },2500));
  return { add, crash, report, env, catOf, list:()=>list.slice(), clear(){ list=[]; persist(); subs.forEach(f=>{ try{ f(null) }catch(e){ /* сам журнал ошибок никогда не должен ломать приложение */ } }) }, on(f){ subs.add(f); return ()=>subs.delete(f) } };
})();
