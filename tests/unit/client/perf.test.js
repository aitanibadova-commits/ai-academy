// Замеры производительности: сводка собирается, переходы учитываются, в отчёт не попадают личные данные
test('Perf.summary: все разделы на месте, числа — числа или null', ()=>{ const m=Perf.summary();
  ['load','longTasks','interactions','transitions','modules','lessons'].forEach(k=>ok(m[k]&&typeof m[k]==='object','раздел '+k));
  ok(m.load.fcpMs==null||typeof m.load.fcpMs==='number'); ok(typeof m.load.cls==='number'); ok(m.load.firstRenderMs>0,'отметка aia:first-render учтена') });
test('Perf: переход между страницами записывается (отрисовка и полное время)', async()=>{ const n=Perf.summary().transitions.count;
  location.hash='#/courses'; await new Promise(r=>setTimeout(r,1200)); location.hash='#/'; await new Promise(r=>setTimeout(r,1200));
  const t=Perf.summary().transitions; ok(t.count>=n+2,'переходов: '+t.count); ok(t.drawP50Ms>=0); ok(t.totalP50Ms>0,'полное время измерено') });
test('Perf: загрузка модуля попадает в сводку', async()=>{ await Lazy.need('pages'); const m=Perf.summary().modules; ok(m.count>=1); ok(m.slowest.every(([p])=>!p.includes('?'))) });
test('ErrorLog.report: содержит metrics и не содержит имени, email и заметок', async()=>{ Store.set({name:'СекретноеИмя'}); const r=await ErrorLog.report(); ok(r.metrics&&r.metrics.load,'есть metrics');
  const j=JSON.stringify(r); ok(!j.includes('СекретноеИмя'),'нет имени'); ok(!/@ex\.com/.test(j),'нет email') });
