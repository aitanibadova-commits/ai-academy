/* pages/projects.js — Проекты. */
/* ---------- PROJECTS ---------- */
Pages.projects=(q,id)=>{
  if(id){ const p=PROJECTS.find(x=>x.id===id); if(!p) return notFound(); const pr=Store.get().projectsProgress[id]||{step:0,notes:{}}; const done=Store.get().portfolio.some(x=>x.id===id);
    return `<div class="wrap" style="max-width:900px"><a class="small muted" href="#/projects">Проекты</a><h1 class="h2" style="margin:12px 0 6px">${esc(p.title)}</h1><p class="lead">${esc(p.desc)}</p>
    <div class="stepper" style="margin:22px 0">${p.steps.map((s,i)=>`<span class="st ${i<pr.step||done?'done':i===pr.step?'cur':''}"><i>${i<pr.step||done?'✓':i+1}</i>${s}</span>`).join('')}</div>
    ${done?`<div class="panel pad"><b style="color:var(--ok)">Проект в портфолио</b><p class="small t2" style="margin-top:6px">Вы можете опубликовать его в сообществе.</p><div class="row" style="margin-top:12px"><a class="btn" href="#/dashboard">Открыть портфолио</a><button class="btn primary" data-act="shareProject" data-id="${id}">Опубликовать в Community</button></div></div>`:
    `<div class="panel pad"><b>${pr.step+1}. ${p.steps[pr.step]}</b><p class="small t2" style="margin:6px 0 12px">${['Опишите цель, аудиторию и критерий успеха проекта.','Соберите данные и инсайты с помощью AI. Зафиксируйте источники.','Создайте основной результат: документ, прототип, кампанию или workflow.','Проверьте результат по чек-листу и попросите AI найти слабые места.','Оформите кейс: задача → процесс → результат → что бы улучшили.'][pr.step]}</p>
      <textarea class="textarea" id="projIn" style="min-height:200px" aria-label="Результат этапа">${esc(pr.notes[pr.step]||'')}</textarea>
      <div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn primary" data-act="projStep" data-id="${id}">${pr.step===p.steps.length-1?'Добавить в портфолио':'Сохранить и дальше'}</button></div></div>`}</div>`; }
  const pf=Store.get().portfolio;
  return `<div class="wrap"><h1 class="h1">Projects</h1><p class="lead" style="margin-top:10px">Финал каждого направления — проект, который попадает в ваше портфолио.</p>
  <div class="grid g2" style="margin-top:var(--s6)">${PROJECTS.map(p=>{const d=pf.some(x=>x.id===p.id);const s=(Store.get().projectsProgress[p.id]||{}).step||0;const [a,b]=pal(p.id);
    return `<a class="tile link" href="#/projects/${p.id}" style="display:grid;grid-template-columns:64px 1fr;gap:16px;padding:20px" data-tilt><span style="width:64px;height:64px;border-radius:18px;background:radial-gradient(circle at 30% 30%,#fff,${a} 35%,${b} 80%);opacity:.85"></span><span><span class="row between"><b>${esc(p.title)}</b>${d?'<span class="badge ok">В портфолио</span>':s?`<span class="badge iris">Этап ${s+1}/5</span>`:`<span class="badge">+${p.xp} XP</span>`}</span><span class="small t2" style="display:block;margin-top:6px">${esc(p.desc)}</span><span class="xs muted">Курс: ${esc(findCourse(p.course).title)}</span></span></a>`}).join('')}</div></div>${footer()}`;
};
