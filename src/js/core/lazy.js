/* =========================================================
   Lazy — подгрузка кода и контента по требованию.
   Что грузится сразу: каркас, данные каталога, ядро и лёгкие страницы (js/data.js + js/app.js).
   Что подгружается: группы страниц (плеер урока, кабинет, студия, админка, симулятор, тренажёр,
   онбординг, методолог) — js/groups/<имя>.js, и контент уроков — по файлу на урок (см. Content).
   Почему не import(): ES-модули не открываются из файла на диске (file://) — браузер их блокирует,
   а обычные <script> работают везде: и по ссылке, и при двойном клике по index.html.
   • Lazy.need('lesson') → Promise; зависимости группы грузятся раньше неё; каждый файл — один раз (одновременные вызовы
     получают один и тот же Promise); при сбое сети — одна повторная попытка, потом Promise отклоняется (роутер показывает
     «Повторить», следующий вызов грузит заново). Группа, чей код упал при запуске, тоже отклоняется, а не ждёт вечно.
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
  const embedded=path=>{ path=path.split('?')[0]; const el=document.querySelector('script[type="text/plain"][data-lazy="'+path+'"]'); if(!el) return null;
    return new Promise((res,rej)=>{ try{ const s=document.createElement('script'); s.text=el.textContent; el.remove(); document.head.appendChild(s); res() }catch(e){ rej(e) } }) };
  function load(path,attempt){ const emb=embedded(path); if(emb) return emb; return new Promise((res,rej)=>{ const s=document.createElement('script'); s.src=base+path+(attempt?(path.includes('?')?'&':'?')+'r='+attempt:''); s.async=false;
    s.onload=()=>res(); s.onerror=()=>{ s.remove(); rej(new Error($t('lazy.ne_udalos_zagruzit')+path)) }; document.head.appendChild(s) }) }
  /* замеры загрузки (для отчёта диагностики, см. core/perf.js): путь без ?h=, время, успех, число попыток; последние 200 */
  const stats=[]; const rec=(path,t0,ok,att)=>{ stats.push({path:path.split('?')[0],ms:Math.round(performance.now()-t0),ok,att}); if(stats.length>200) stats.shift() };
  function script(path){
    if(window.__INLINE) return Promise.resolve();
    if(!files.has(path)){ const t0=performance.now(); let att=1;
      files.set(path, load(path,0).catch(()=>{ att=2; return new Promise(r=>setTimeout(r,800)).then(()=>load(path,1)) })
        .then(()=>rec(path,t0,true,att), e=>{ files.delete(path); rec(path,t0,false,att); ErrorLog.add('lazy',e); throw e })) }
    return files.get(path);
  }
  const waitMark=name=>marks.has(name)?Promise.resolve():new Promise(r=>{ if(!markWait.has(name)) markWait.set(name,[]); markWait.get(name).push(r) });
  const hooks=new Map();
  function mark(name){ marks.add(name); (hooks.get(name)||[]).forEach(f=>{ try{ f() }catch(e){ ErrorLog.add('lazy-hook:'+name,e) } }); hooks.delete(name); (markWait.get(name)||[]).forEach(f=>f()); markWait.delete(name) }
  /** after(name, fn) — выполнить fn сразу после загрузки группы (или сейчас, если она уже загружена или её нет). Сама группу не грузит. */
  function after(name,fn){ if(marks.has(name)||!GROUPS[name]) return fn(); if(!hooks.has(name)) hooks.set(name,[]); hooks.get(name).push(fn) }
  function need(name){
    const g=GROUPS[name]; if(!g||marks.has(name)) return Promise.resolve();
    /* Файл группы выполняется до события load (async=false), а в его конце стоит Lazy.mark(имя). Если к load отметки нет —
       код группы упал при запуске: раньше ожидание отметки длилось бесконечно (вечный скелет), теперь — ошибка и экран «Повторить». */
    const path='groups/'+name+'.js'+(g.h?'?h='+g.h:'');
    if(!groups.has(name)) groups.set(name, Promise.all((g.deps||[]).map(need)).then(()=>window.__INLINE?waitMark(name):script(path).then(()=>{
        if(marks.has(name)) return; files.delete(path); const e=new Error('группа «'+name+'» загрузилась, но не запустилась'); ErrorLog.add('lazy',e); throw e }))
      .catch(e=>{ groups.delete(name); throw e }));
    return groups.get(name);
  }
  return { script, need, mark, after, ready:name=>marks.has(name)||!GROUPS[name], stats:()=>stats.slice() };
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
