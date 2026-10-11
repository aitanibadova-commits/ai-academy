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
/* EXTS[id урока] — продолжение видеоурока (+5 минут): data/ext/<курс>/<модуль>-<номер>.js → Content.ext(id, {s, walk, faq}); ключ загрузки 'ext:'+id (EXT_FILES). */
const EXTS={};
const Content=(()=>{
  const have=new Set(), waiters=new Map(); let ver=0; const subs=new Set();
  function lesson(title,d){
    PRO[title]=d.ru; if(d.en) PRO_EN[title]=d.en; if(d.x) PRO_X[title]=d.x; if(d.x_en) PRO_X_EN[title]=d.x_en; if(d.narr) NARR[title]=d.narr; if(d.narr_en) NARR_EN[title]=d.narr_en;
    have.add(title); ver++; (waiters.get(title)||[]).forEach(f=>f()); waiters.delete(title); subs.forEach(f=>{ try{ f(title) }catch(e){ ErrorLog.add('content-sub',e) } });
  }
  function ext(id,d){ EXTS[id]=d; const t='ext:'+id; have.add(t); ver++; (waiters.get(t)||[]).forEach(f=>f()); waiters.delete(t); subs.forEach(f=>{ try{ f(t) }catch(e){ ErrorLog.add('content-sub',e) } }) }
  function script(id,d){ SCRIPTS[id]=d; const t='script:'+id; have.add(t); ver++; (waiters.get(t)||[]).forEach(f=>f()); waiters.delete(t); subs.forEach(f=>{ try{ f(t) }catch(e){ ErrorLog.add('content-sub',e) } }) }
  const fileOf=t=>LESSON_FILES[t]||(typeof SCRIPT_FILES!=='undefined'&&t.startsWith('script:')&&SCRIPT_FILES[t.slice(7)])||(typeof EXT_FILES!=='undefined'&&t.startsWith('ext:')&&EXT_FILES[t.slice(4)])||null;
  const has=t=>have.has(t)||!fileOf(t);
  const wait=t=>has(t)?Promise.resolve():new Promise(r=>{ if(!waiters.has(t)) waiters.set(t,[]); waiters.get(t).push(r) });
  /** ensure(titles) — догрузить контент этих уроков; Promise выполняется, когда все зарегистрированы. */
  function ensure(titles){ const need=[...new Set(titles||[])].filter(t=>!has(t)); if(!need.length) return Promise.resolve();
    return Promise.all(need.map(t=>Lazy.script(fileOf(t)).then(()=>wait(t)))) }
  const all=()=>Object.keys(LESSON_FILES);
  return { lesson, script, ext, has, ensure, ensureAll:()=>ensure(all()), allLoaded:()=>all().every(has), get ver(){ return ver }, on(f){ subs.add(f); return ()=>subs.delete(f) } };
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
  /* для обычных уроков — сценарий видеоурока (он же теория), если он есть */
  const scripts=ls=>ls.filter(l=>l&&!isPro(l)&&typeof SCRIPT_FILES!=='undefined'&&SCRIPT_FILES[l.id]).map(l=>'script:'+l.id);
  const exts=ls=>ls.filter(l=>l&&typeof EXT_FILES!=='undefined'&&EXT_FILES[l.id]).map(l=>'ext:'+l.id);
  if(page==='lesson'){ const L=LESSONS[arg]; if(!L) return null; const n=[...titles([L,nextLessonOf(L)]),...scripts([L,nextLessonOf(L)]),...exts([L,nextLessonOf(L)])]; return n.length?n:null }
  if(page==='course'&&arg2==='program'){ const c=courseBy(arg); return c?titles(allLessons(c)):null }
  if(page==='exam'){ const c=courseBy('ai-foundations'); if(!c) return null; if(arg==='final') return titles(allLessons(c)); const m=c.modules[(+arg)-1]; return m?titles(m.lessons):null }
  if(page==='studio') return [...Object.keys(LESSON_FILES),...(typeof SCRIPT_FILES!=='undefined'?Object.keys(SCRIPT_FILES).map(id=>'script:'+id):[]),...(typeof EXT_FILES!=='undefined'?Object.keys(EXT_FILES).map(id=>'ext:'+id):[])];
  return null;
}
