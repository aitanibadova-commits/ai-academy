/* pages/models.js — AI-модели: каталог и карточка модели. */
/* ---------- DASHBOARD: MY AI JOURNEY ---------- */

/* ---------- AI MODELS ---------- */
Pages.models=()=>`<div class="wrap"><h1 class="h1">AI Models</h1><p class="lead" style="margin-top:10px">Отдельный курс по каждой модели: возможности, ограничения, тарифы, уроки, симулятор и changelog.</p>
  <div class="grid g4" style="margin-top:var(--s6)">${MODELS.map(m=>`<a class="tile link" href="#/model/${m.slug}" data-tilt><div class="row between">${UI.logo(m.name)}<span class="xs muted">${m.updated}</span></div><b style="display:block;margin-top:14px;font-size:1.05rem">${esc(m.name)}</b><span class="xs muted">${esc(m.vendor)} · ${esc(m.type)}</span><p class="small t2" style="margin-top:8px">${esc(m.desc)}</p></a>`).join('')}</div></div>${footer()}`;
Pages.model=(q,slug)=>{
  const m=modelBy(slug); if(!m) return notFound(); const courses=COURSES.filter(c=>c.models.includes(m.name)); const prompts=PROMPTS.filter(p=>p.model===m.name).slice(0,4);
  const simMode=/Код/.test(m.type)?'code':/Изображ/.test(m.type)?'image':'chat';
  return `<div class="wrap"><a class="small muted" href="#/models">AI Models</a>
  <header class="row" style="gap:20px;margin:18px 0 var(--s6)">${UI.logo(m.name,true)}<div><h1 class="h1">${esc(m.name)}</h1><p class="muted">${esc(m.vendor)} · ${esc(m.type)} · обновлено ${m.updated.toLowerCase()}</p></div><div style="margin-left:auto" class="row"><a class="btn primary" href="#/simulator?mode=${simMode}">Тренироваться в симуляторе</a></div></header>
  <p class="lead">${esc(m.desc)}</p>
  <div class="grid g3" style="margin-top:var(--s6)">
    <div class="panel pad"><b>Возможности</b><ul class="small t2" style="padding-left:18px;line-height:1.9">${m.strengths.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
    <div class="panel pad"><b>Ограничения</b><ul class="small t2" style="padding-left:18px;line-height:1.9">${m.limits.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>
    <div class="panel pad"><b>Тарифы</b><p class="small t2" style="margin-top:8px">${esc(m.pricing)}</p><p class="xs muted" style="margin-top:10px">Цены меняются — сверяйте на сайте вендора.</p></div>
  </div>
  <section class="section">${UI.sectionHead('Уроки и курсы','')}${courses.length?`<div class="grid g3">${courses.map(UI.courseCard).join('')}</div>`:`<div class="grid g3">${m.bestFor.map((b,i)=>`<div class="tile"><span class="xs muted">Модуль ${i+1}</span><b style="display:block;margin-top:6px">${esc(b)}</b><span class="xs muted">3 урока · практика</span></div>`).join('')}</div>`}</section>
  <section style="padding-bottom:var(--s7)">${UI.sectionHead('Готовые промпты','',`<a class="btn ghost" href="#/prompts">Библиотека</a>`)}<div class="grid g2">${(prompts.length?prompts:PROMPTS.slice(0,4)).map(promptCard).join('')}</div></section>
  <section>${UI.sectionHead('Changelog','')}${m.changelog.map(c=>`<div class="row" style="gap:24px;padding:14px 0;border-top:1px solid var(--line)"><b style="width:130px" class="small">${c.date}</b><span class="small t2">${esc(c.text)}</span></div>`).join('')}</section></div>${footer()}`;
};
