/* ---------- CATALOG ---------- */
Pages.courses=(q)=>{
  const all=[...COURSES,...Store.get().customCourses.map(hydrateCustom)];
  const f={lang:q.get('lang')||'',cat:q.get('cat')||'',level:q.get('level')||'',model:q.get('model')||'',dur:q.get('dur')||'',format:q.get('format')||'',skill:q.get('skill')||'',sort:q.get('sort')||'pop',q:q.get('q')||''};
  let list=all.filter(c=>(!f.lang||hasLang(c.slug,f.lang))&&(!f.cat||c.cat===f.cat)&&(!f.level||c.level===f.level)&&(!f.model||c.models.includes(f.model))&&(!f.format||c.format===f.format)&&(!f.skill||c.skills.includes(f.skill))
    &&(!f.dur||(f.dur==='s'?c.hours<=12:f.dur==='m'?c.hours>12&&c.hours<=16:c.hours>16))&&(!f.q||(c.title+c.desc).toLowerCase().includes(f.q.toLowerCase())));
  list.sort((a,b)=>f.sort==='pop'?b.popularity-a.popularity:f.sort==='new'?b.version.localeCompare(a.version):a.hours-b.hours);
  const opt=(k,v,l)=>`<option value="${esc(v)}" ${f[k]===v?'selected':''}>${esc(l)}</option>`;
  const sel=(k,label,opts)=>`<fieldset><legend>${label}</legend><select class="select" data-filter="${k}" aria-label="${label}">${opt(k,'','Все')}${opts.map(([v,l])=>opt(k,v,l)).join('')}</select></fieldset>`;
  const models=[...new Set(COURSES.flatMap(c=>c.models))];
  return `<div class="wrap">
    <div class="row between" style="margin-bottom:var(--s6);align-items:flex-end"><div><h1 class="h1">Каталог курсов</h1><p class="lead" style="margin-top:12px">${all.length} курсов, ${all.reduce((a,c)=>a+c.modules.length,0)} модулей, ${all.reduce((a,c)=>a+c.lessonCount,0)} уроков. В каждом — практика и проект.</p></div></div>
    <div class="catalog">
      <aside class="filters" id="filters" aria-label="Фильтры">
        <fieldset><legend>Поиск по курсам</legend><input class="input" data-filter="q" type="search" value="${esc(f.q)}" placeholder="Название или тема" aria-label="Поиск по курсам"></fieldset>
        <fieldset><legend>Категория / профессия</legend><div class="chips">${CATEGORIES.map(c=>`<button class="chip" data-chip="cat" data-v="${c.id}" aria-pressed="${f.cat===c.id}">${c.name.replace('AI для ','')}</button>`).join('')}</div></fieldset>
        ${sel('level','Уровень',LEVELS.map(l=>[l,LEVEL_RU[l]]))}
        ${sel('model','Модель',models.map(m=>[m,m]))}
        ${sel('skill','Навык',SKILLS.map(s=>[s,s]))}
        ${sel('dur','Длительность',[['s','до 12 часов'],['m','12–16 часов'],['l','больше 16 часов']])}
        ${sel('lang','Язык обучения',[['ru','Русский'],['en','English']])}
        ${sel('format','Формат',[['Видео + практика','Видео + практика'],['Интерактив','Интерактив'],['Проектный','Проектный']])}
        ${sel('sort','Сортировка',[['pop','По популярности'],['new','Сначала обновлённые'],['short','Сначала короткие']])}
        <button class="btn sm ghost" data-go="#/courses">Сбросить фильтры</button>
      </aside>
      <div>
        <div class="row between" style="margin-bottom:14px"><span class="small muted" aria-live="polite">Найдено: ${list.length}</span><button class="btn sm" data-act="toggleFilters" style="display:${innerWidth<=980?'inline-flex':'none'}">Фильтры</button></div>
        ${list.length?`<div class="grid g2" style="grid-template-columns:repeat(auto-fill,minmax(270px,1fr))">${list.map(UI.courseCard).join('')}</div>`:`<div class="empty"><p>Под эти фильтры курсов нет.</p><button class="btn" style="margin-top:14px" data-go="#/courses">Сбросить фильтры</button></div>`}
      </div>
    </div></div>${footer()}`;
};
Pages.courses.after=(q)=>{
  const upd=(k,v)=>{ const p=new URLSearchParams(q); v?p.set(k,v):p.delete(k); Router.go('#/courses?'+p.toString(),true) };
  $$('[data-filter]').forEach(el=>el.addEventListener(el.tagName==='INPUT'?'change':'change',()=>upd(el.dataset.filter,el.value)));
  $$('[data-chip]').forEach(el=>el.addEventListener('click',()=>upd(el.dataset.chip,el.getAttribute('aria-pressed')==='true'?'':el.dataset.v)));
};
function hydrateCustom(c){ const modules=c.modules.map((m,mi)=>({title:m.title,practice:'Практика',project:false,lessons:m.lessons.map((l,li)=>{ const L={id:l.id,title:l.title,course:c.slug,module:mi,idx:li,mins:8,kind:'text'}; LESSONS[l.id]=L; return L })}));
  return {...c,modules,lessonCount:modules.reduce((a,m)=>a+m.lessons.length,0),practices:modules.length,projects:0,popularity:0,rating:'—',format:'Интерактив',version:'1.0',updated:'Сентябрь 2026',changelog:[{v:'1.0',date:'Сентябрь 2026',items:['Курс создан в Admin CMS']}],models:c.models||['Claude'],skills:c.skills||['Prompt Engineering']} }
function findCourse(slug){ return courseBy(slug)||Store.get().customCourses.map(hydrateCustom).find(c=>c.slug===slug) }

