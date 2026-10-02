/* ---------- PROJECTS ---------- */
Pages.projects=(q,id)=>{
  if(id){ const p=PROJECTS.find(x=>x.id===id); if(!p) return notFound(); const pr=Store.get().projectsProgress[id]||{step:0,notes:{}}; const done=Store.get().portfolio.some(x=>x.id===id);
    return `<div class="wrap" style="max-width:900px"><a class="small muted" href="#/projects">${$t('proje.proekty')}</a><h1 class="h2" style="margin:12px 0 6px">${esc(p.title)}</h1><p class="lead">${esc(p.desc)}</p>
    <div class="stepper" style="margin:22px 0">${p.steps.map((s,i)=>`<span class="st ${i<pr.step||done?'done':i===pr.step?'cur':''}"><i>${i<pr.step||done?'✓':i+1}</i>${s}</span>`).join('')}</div>
    ${done?`<div class="panel pad"><b style="color:var(--ok)">${$t('proje.proekt_v_portfolio')}</b><p class="small t2" style="margin-top:6px">${$t('proje.vy_mozhete_opublikovat')}</p><div class="row" style="margin-top:12px"><a class="btn" href="#/dashboard">${$t('proje.otkryt_portfolio')}</a><button class="btn primary" data-act="shareProject" data-id="${id}">${$t('proje.opublikovat_v_communit')}</button></div></div>`:
    `<div class="panel pad"><b>${pr.step+1}. ${p.steps[pr.step]}</b><p class="small t2" style="margin:6px 0 12px">${[$t('proje.opishite_cel_auditoriy'),$t('proje.soberite_dannye_i'),$t('proje.sozdayte_osnovnoy_rezu'),$t('proje.proverte_rezultat_po'),$t('proje.oformite_keys_zadacha')][pr.step]}</p>
      <textarea class="textarea" id="projIn" style="min-height:200px" aria-label="${$t('proje.rezultat_etapa')}">${esc(pr.notes[pr.step]||'')}</textarea>
      <div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn primary" data-act="projStep" data-id="${id}">${pr.step===p.steps.length-1?$t('proje.dobavit_v_portfolio'):$t('proje.sohranit_i_dalshe')}</button></div></div>`}</div>`; }
  const pf=Store.get().portfolio;
  return `<div class="wrap"><h1 class="h1">Projects</h1><p class="lead" style="margin-top:10px">${$t('proje.final_kazhdogo_napravl')}</p>
  <div class="grid g2" style="margin-top:var(--s6)">${PROJECTS.map(p=>{const d=pf.some(x=>x.id===p.id);const s=(Store.get().projectsProgress[p.id]||{}).step||0;const [a,b]=pal(p.id);
    return `<a class="tile link" href="#/projects/${p.id}" style="display:grid;grid-template-columns:64px 1fr;gap:16px;padding:20px" data-tilt><span style="width:64px;height:64px;border-radius:18px;background:radial-gradient(circle at 30% 30%,#fff,${a} 35%,${b} 80%);opacity:.85"></span><span><span class="row between"><b>${esc(p.title)}</b>${d?$t('proje.span_class_badge'):s?`<span class="badge iris">${$t('proje.etap')} ${s+1}/5</span>`:`<span class="badge">+${p.xp} XP</span>`}</span><span class="small t2" style="display:block;margin-top:6px">${esc(p.desc)}</span><span class="xs muted">${$t('proje.kurs')} ${esc(findCourse(p.course).title)}</span></span></a>`}).join('')}</div></div>${footer()}`;
};

