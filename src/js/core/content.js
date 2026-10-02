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
const Content=(()=>{
  const have=new Set(), waiters=new Map(); let ver=0; const subs=new Set();
  function lesson(title,d){
    PRO[title]=d.ru; if(d.en) PRO_EN[title]=d.en; if(d.x) PRO_X[title]=d.x; if(d.x_en) PRO_X_EN[title]=d.x_en; if(d.narr) NARR[title]=d.narr; if(d.narr_en) NARR_EN[title]=d.narr_en;
    have.add(title); ver++; (waiters.get(title)||[]).forEach(f=>f()); waiters.delete(title); subs.forEach(f=>{ try{ f(title) }catch(e){ ErrorLog.add('content-sub',e) } });
  }
  const has=t=>have.has(t)||!LESSON_FILES[t];
  const wait=t=>has(t)?Promise.resolve():new Promise(r=>{ if(!waiters.has(t)) waiters.set(t,[]); waiters.get(t).push(r) });
  /** ensure(titles) — догрузить контент этих уроков; Promise выполняется, когда все зарегистрированы. */
  function ensure(titles){ const need=[...new Set(titles||[])].filter(t=>!has(t)); if(!need.length) return Promise.resolve();
    return Promise.all(need.map(t=>Lazy.script(LESSON_FILES[t]).then(()=>wait(t)))) }
  const all=()=>Object.keys(LESSON_FILES);
  return { lesson, has, ensure, ensureAll:()=>ensure(all()), allLoaded:()=>all().every(has), get ver(){ return ver }, on(f){ subs.add(f); return ()=>subs.delete(f) } };
})();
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
  if(page==='lesson'){ const L=LESSONS[arg]; if(!L||!isPro(L)) return null; return titles([L,nextLessonOf(L)]) }
  if(page==='course'&&arg2==='program'){ const c=courseBy(arg); return c?titles(allLessons(c)):null }
  if(page==='exam'){ const c=courseBy('ai-foundations'); if(!c) return null; if(arg==='final') return titles(allLessons(c)); const m=c.modules[(+arg)-1]; return m?titles(m.lessons):null }
  if(page==='studio') return Object.keys(LESSON_FILES);
  return null;
}
