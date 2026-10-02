/* core/content.js — Контент уроков курса «AI Pro» грузится по требованию: один файл на урок (data/lessons/<id>.js),
   в нём оба языка. После загрузки урок попадает в справочники ниже — остальной код читает их как раньше.
   Пока контент не загружен, страницы каталога/курса/кабинета берут сводку из LESSON_META (data/lesson-meta.js). */
const PRO={}, PRO_EN={}, PRO_X={}, PRO_X_EN={}, NARR={}, NARR_EN={};
const Content={
  loaded:new Set(),
  /* add — вызывается из файла урока */
  add(id,title,d){ if(d.pro_ru) PRO[title]=d.pro_ru; if(d.pro_en) PRO_EN[title]=d.pro_en; if(d.x_ru) PRO_X[title]=d.x_ru; if(d.x_en) PRO_X_EN[title]=d.x_en;
    if(d.narr_ru) NARR[title]=d.narr_ru; if(d.narr_en) NARR_EN[title]=d.narr_en; this.loaded.add(id); KB.reset() },
  /* has(id): контент урока на месте (уроки без отдельного файла — всегда да) */
  has(id){ return !LESSON_META[id]||this.loaded.has(id) },
  /* ensure(ids) → Promise или null, если всё уже есть */
  ensure(ids){ return Loader.all([].concat(ids).filter(id=>id&&!this.has(id)).map(id=>'data/lessons/'+id+'.js')) },
  ensureCourse(slug){ return this.ensure(Object.keys(LESSON_META).filter(id=>LESSONS[id]?.course===slug)) },
  ensureAll(){ return this.ensure(Object.keys(LESSON_META)) },
  /* prefetch: тихо подгрузить, когда браузер свободен (например, следующий урок) */
  prefetch(ids){ const go=()=>{ const p=this.ensure(ids); p&&p.catch(()=>{}) }; window.requestIdleCallback?requestIdleCallback(go,{timeout:4000}):setTimeout(go,1500) }
};
