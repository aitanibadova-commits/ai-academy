/* ---------- AI TOOLS ---------- */
Pages.tools=(q)=>{
  const cat=q.get('cat')||''; const sel=q.get('t'); const list=TOOLS.filter(t=>!cat||t.cat===cat);
  return `<div class="wrap"><h1 class="h1">AI Tools</h1><p class="lead" style="margin-top:10px">${TOOLS.length} ${$t('tools.instrumentov_s_razboro')}</p>
  <div class="chips" style="margin:var(--s5) 0">${['',...TOOL_CATS].map(c=>`<button class="chip" data-go="#/tools${c?'?cat='+c:''}" aria-pressed="${cat===c}">${c||$t('tools.vse')}</button>`).join('')}</div>
  <div class="grid g4">${list.map(t=>`<button class="tile link" style="text-align:left" data-act="tool" data-slug="${t.slug}"><div class="row between">${UI.logo(t.name)}<span class="badge">${t.pricing}</span></div><b style="display:block;margin-top:12px">${esc(t.name)}</b><span class="xs muted">${t.cat}</span><p class="small t2" style="margin-top:6px">${esc(t.desc)}</p><div style="margin-top:8px">${UI.stars(+t.rating)}</div></button>`).join('')}</div></div>${footer()}`;
};
Pages.tools.after=(q)=>{ const s=q.get('t'); if(s) showTool(s) };
function showTool(slug){ const t=TOOLS.find(x=>x.slug===slug); if(!t) return; const rel=COURSES.filter(c=>c.models.includes(t.name)); const m=MODELS.find(x=>x.name===t.name);
  openModal(`<div class="row" style="gap:16px">${UI.logo(t.name,true)}<div><h2 class="h2">${esc(t.name)}</h2><span class="muted small">${t.cat} · ${t.pricing}</span></div></div><p class="t2" style="margin-top:16px">${esc(t.desc)}</p>
  <div class="grid g2" style="margin-top:16px"><div><div class="xs muted">${$t('tools.scenarii')}</div><div class="chips" style="margin-top:6px">${t.uses.map(u=>`<span class="badge">${u}</span>`).join('')}</div></div><div><div class="xs muted">${$t('tools.reyting')}</div><div style="margin-top:6px">${UI.stars(+t.rating)}</div></div></div>
  <div class="xs muted" style="margin-top:18px">${$t('tools.svyazannye_kursy_i')}</div>${rel.map(c=>`<a class="pl-les" href="#/course/${c.slug}">◧ ${esc(c.title)}</a>`).join('')||$t('tools.p_class_small')}${m?`<a class="btn sm" style="margin-top:12px" href="#/model/${m.slug}">${$t('tools.polnyy_gayd_po')} ${esc(m.name)}</a>`:''}
  <div class="row" style="margin-top:20px;justify-content:flex-end"><button class="btn" data-act="close">${$t('tools.zakryt')}</button></div>`,t.name) }

