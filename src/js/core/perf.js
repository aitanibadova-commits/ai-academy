/* =========================================================
   Perf — замеры производительности в браузере ученика (только стандартные API браузера, без внешних сервисов).
   Что меряется:
     • загрузка: TTFB, DOM готов, load, первая отрисовка (FCP), крупнейшая отрисовка (LCP), отметка aia:first-render,
       сдвиги вёрстки (CLS);
     • долгие задачи (>50 мс): число, суммарное и наибольшее время;
     • отклик на действия (Event Timing, события дольше 40 мс): число, 75-й процентиль, максимум, самые медленные типы;
     • переходы между страницами: время отрисовки страницы и полное время от смены адреса до кадра на экране
       (в полное время входит анимация ухода ~220 мс — она часть дизайна);
     • загрузка модулей (Lazy.stats) и контента уроков (Content.stats);
     • память JS — только если браузер её сообщает (Chromium: performance.memory).
   Данные живут только в памяти этой вкладки и попадают в отчёт диагностики (ErrorLog.report → «Скачать отчёт»).
   Никаких адресов с параметрами, текстов, имён и ответов: только названия страниц, пути файлов кода и миллисекунды.
   Это замеры одного устройства, а не мониторинг всех пользователей — для этого нужен сервер сбора, которого здесь нет.
   ========================================================= */
const Perf=(()=>{
  const st={lcp:0, cls:0, long:{n:0,total:0,max:0}, ev:[], pages:[]}; let navAt=0;
  const obs=(type,fn,extra)=>{ try{ new PerformanceObserver(l=>l.getEntries().forEach(fn)).observe({type,buffered:true,...(extra||{})}) }catch(e){ /* браузер не поддерживает этот вид замеров — пропускаем */ } };
  obs('largest-contentful-paint',e=>{ st.lcp=e.startTime });
  obs('layout-shift',e=>{ if(!e.hadRecentInput) st.cls+=e.value });
  obs('longtask',e=>{ st.long.n++; st.long.total+=e.duration; if(e.duration>st.long.max) st.long.max=e.duration });
  obs('event',e=>{ if(!e.interactionId) return; st.ev.push({type:e.name,ms:Math.round(e.duration)}); if(st.ev.length>150) st.ev.shift() },{durationThreshold:40});
  addEventListener('hashchange',()=>{ navAt=performance.now() },true);
  /** page(имя, мс отрисовки) — вызывает маршрутизатор после отрисовки страницы */
  function page(name,drawMs){ const r={page:name,drawMs:Math.round(drawMs)}; st.pages.push(r); if(st.pages.length>120) st.pages.shift();
    if(navAt){ const s=navAt; navAt=0; requestAnimationFrame(()=>{ r.totalMs=Math.round(performance.now()-s) }) } }
  const pct=(a,p)=>{ if(!a.length) return null; const s=a.slice().sort((x,y)=>x-y); return Math.round(s[Math.min(s.length-1,Math.floor(p/100*s.length))]) };
  const top=(rows,key,n)=>rows.slice().sort((a,b)=>b[key]-a[key]).slice(0,n);
  function summary(){
    const nv=(performance.getEntriesByType&&performance.getEntriesByType('navigation')[0])||{}, fcp=performance.getEntriesByName('first-contentful-paint')[0], fr=performance.getEntriesByName('aia:first-render')[0];
    const draw=st.pages.map(r=>r.drawMs), total=st.pages.filter(r=>r.totalMs!=null).map(r=>r.totalMs);
    const mods=typeof Lazy!=='undefined'&&Lazy.stats?Lazy.stats():[], les=typeof Content!=='undefined'&&Content.stats?Content.stats():[];
    const evMs=st.ev.map(e=>e.ms), byType={}; st.ev.forEach(e=>{ byType[e.type]=Math.max(byType[e.type]||0,e.ms) });
    let mem=null; try{ if(performance.memory) mem={usedMB:+(performance.memory.usedJSHeapSize/1048576).toFixed(1),limitMB:Math.round(performance.memory.jsHeapSizeLimit/1048576)} }catch(e){ /* недоступно */ }
    return {
      load:{ttfbMs:nv.responseStart?Math.round(nv.responseStart):null, domReadyMs:nv.domContentLoadedEventEnd?Math.round(nv.domContentLoadedEventEnd):null, loadMs:nv.loadEventEnd?Math.round(nv.loadEventEnd):null,
        fcpMs:fcp?Math.round(fcp.startTime):null, lcpMs:st.lcp?Math.round(st.lcp):null, firstRenderMs:fr?Math.round(fr.startTime):null, cls:+st.cls.toFixed(3)},
      longTasks:{count:st.long.n, totalMs:Math.round(st.long.total), maxMs:Math.round(st.long.max)},
      interactions:{count:evMs.length, p75Ms:pct(evMs,75), maxMs:evMs.length?Math.max(...evMs):null, slowestTypes:Object.entries(byType).sort((a,b)=>b[1]-a[1]).slice(0,3)},
      transitions:{count:st.pages.length, drawP50Ms:pct(draw,50), drawP95Ms:pct(draw,95), totalP50Ms:pct(total,50), totalP95Ms:pct(total,95), slowest:top(st.pages,'drawMs',3).map(r=>[r.page,r.drawMs])},
      modules:{count:mods.length, failed:mods.filter(m=>!m.ok).length, retried:mods.filter(m=>m.att>1).length, p50Ms:pct(mods.filter(m=>m.ok).map(m=>m.ms),50), p95Ms:pct(mods.filter(m=>m.ok).map(m=>m.ms),95), slowest:top(mods.filter(m=>m.ok),'ms',3).map(m=>[m.path,m.ms])},
      lessons:{count:les.length, p50Ms:pct(les.map(x=>x.ms),50), maxMs:les.length?Math.max(...les.map(x=>x.ms)):null},
      memory:mem };
  }
  return { page, summary };
})();
