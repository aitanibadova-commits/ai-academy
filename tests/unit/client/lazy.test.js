// Ленивая загрузка: один файл — один раз, одновременные запросы, повтор после сбоя, контент без регистрации, замеры
test('Lazy.need: одновременные вызовы получают один Promise и файл грузится один раз', async()=>{
  const a=Lazy.need('pages'), b=Lazy.need('pages'); eq(a,b,'тот же Promise'); await a;
  eq(document.querySelectorAll('script[src*="groups/pages.js"]').length,1,'один <script> группы'); ok(Lazy.ready('pages')) });
test('Lazy.need: уже загруженная группа не грузится повторно', async()=>{ const n=document.querySelectorAll('script[src*="groups/"]').length; await Lazy.need('pages'); eq(document.querySelectorAll('script[src*="groups/"]').length,n) });
test('Lazy.need: неизвестная группа — сразу выполненный Promise', async()=>{ await Lazy.need('нет-такой'); ok(true) });
test('Lazy.script: нет файла → одна повторная попытка, затем отказ; следующий вызов пробует заново', async()=>{
  const p='data/__нет_такого_файла.js'; const t0=performance.now(); await throws(()=>Lazy.script(p)); ok(performance.now()-t0>=700,'была пауза перед повтором');
  const st=Lazy.stats().filter(x=>x.path===p); eq(st.length,1); eq(st[0].ok,false); eq(st[0].att,2,'две попытки');
  const again=Lazy.script(p); await throws(()=>again); eq(Lazy.stats().filter(x=>x.path===p).length,2,'второй вызов — новая загрузка') });
test('Content.ensure: файл выполнился, но урока в нём нет → отказ, а не вечное ожидание', async()=>{
  LESSON_FILES['__пустой_урок']='data/script-index.js'; const t=setTimeout(()=>{},0);
  const r=await Promise.race([Content.ensure(['__пустой_урок']).then(()=>'ok',()=>'rejected'), new Promise(res=>setTimeout(()=>res('hang'),8000))]);
  delete LESSON_FILES['__пустой_урок']; eq(r,'rejected') });
test('Lazy.stats: записи о загрузках без лишних данных (путь без ?h=, время, успех, попытки)', ()=>{ const s=Lazy.stats(); ok(s.length>0); s.forEach(x=>{ ok(!x.path.includes('?'),'путь без параметров'); deepEq(Object.keys(x).sort(),['att','ms','ok','path']) }) });
