// Диагностика: категории, склейка одинаковых ошибок, отчёт без личных данных, экран сбоя
test('категория определяется по месту ошибки', ()=>{ eq(ErrorLog.catOf('lazy'),'load'); eq(ErrorLog.catOf('store'),'storage'); eq(ErrorLog.catOf('vault'),'sync'); eq(ErrorLog.catOf('render:lesson'),'render'); eq(ErrorLog.catOf('crypto'),'crypto'); eq(ErrorLog.catOf('listen'),'media'); eq(ErrorLog.catOf('что-то'),'app') });
test('одинаковые ошибки (даже с разными числами) копятся в одной записи', ()=>{ ErrorLog.clear();
  ErrorLog.add('test','Не найден урок 17',{warn:true}); ErrorLog.add('other','другая',{warn:true}); ErrorLog.add('test','Не найден урок 42',{warn:true});
  const L=ErrorLog.list(); eq(L.length,2); const r=L.find(x=>x.where==='test'); eq(r.n,2); ok(r.t0&&r.t>=r.t0); eq(L[L.length-1].where,'test','свежая — в конце') });
test('журнал ограничен 60 записями', ()=>{ ErrorLog.clear(); for(let i=0;i<80;i++) ErrorLog.add('m'+i,'e'+String.fromCharCode(65+i%26)+i,{warn:true}); ok(ErrorLog.list().length<=60) });
test('отчёт: окружение, сводка по категориям, без имени и почты', async()=>{ ErrorLog.clear(); Store.set({name:'Секретное Имя'}); ErrorLog.add('vault','сбой',{warn:true});
  const r=await ErrorLog.report(); ok(r.env&&r.env.device&&r.env.viewport); ok(r.summary.sync===1); ok(r.perf&&typeof r.perf.domNodes==='number'); ok(!JSON.stringify(r).includes('Секретное Имя'),'имени в отчёте нет') });
test('не загрузившийся скрипт попадает в журнал как load', async()=>{ ErrorLog.clear(); const s=document.createElement('script'); s.src='js/нет-такого-файла.js'; document.head.appendChild(s);
  await new Promise(r=>setTimeout(r,500)); ok(ErrorLog.list().some(x=>x.cat==='load'), JSON.stringify(ErrorLog.list().map(x=>x.where))) });
test('ErrorLog.add никогда не бросает исключение', ()=>{ ErrorLog.add(null,null); ErrorLog.add({},{toString(){ throw new Error('x') }}); ok(true) });
test('экран сбоя страницы: сообщение экранировано, есть «Перезагрузить» и «На главную»', ()=>{ ErrorLog.crash('test','<img src=x onerror=alert(1)>'); const m=document.getElementById('main');
  ok(m.querySelector('[role=alert]')); ok(m.querySelector('#crashReload')&&m.querySelector('#crashHome')); ok(!m.querySelector('img[src=x]')) });
