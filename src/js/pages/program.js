/* ---------- Программа от методолога ---------- */
Pages.program=()=>{ const p=Store.get().program;
  if(!p) return `<div class="wrap">${pageHead(backTo('#/dashboard','My AI Journey'),$t('progr.moya_programma'),$t('progr.programmu_sostavlyaet_'))}<div class="panel pad" style="text-align:center"><a class="btn primary lg" href="#/onboarding">${$t('progr.proyti_opros')}</a></div></div>${footer()}`;
  const ad=(Store.get().adapt||[]).slice(-8).reverse();
  return `<div class="wrap">${pageHead(backTo('#/plan',$t('progr.moy_plan')),$t('progr.moya_programma'),esc(p.summary),`<a class="btn" href="#/mentor">${$t('progr.obsudit_s_metodologom')}</a>`)}
  <div class="grid g2">
    <div class="panel pad" data-tilt><span class="xs muted">${p.by==='ai'?$t('progr.sostavleno_ai_metodolo'):$t('progr.personalnaya_programma')}</span><h2 class="h3" style="margin:10px 0 14px">${$t('progr.fokus')}</h2><div class="chips">${(p.focus||[]).map(f=>`<span class="badge iris" style="height:30px;padding:0 14px">${esc(f)}</span>`).join('')}</div>
      <h2 class="h3" style="margin:var(--s5) 0 8px">${$t('progr.ritm')}</h2><p class="t2">${esc(p.rhythm||'')}</p><h2 class="h3" style="margin:var(--s5) 0 8px">${$t('progr.pervaya_nedelya')}</h2><p class="t2">${esc(p.firstWeek||'')}</p></div>
    <div class="panel pad" data-tilt><h2 class="h3" style="margin-bottom:var(--s4)">${$t('progr.vashi_proekty')}</h2>${(p.projects||[]).map((x,k)=>`<div class="tile" style="margin-top:${k?'14px':'0'}"><b>${esc(x.title)}</b><p class="small t2" style="margin-top:6px">${esc(x.brief)}</p></div>`).join('')}</div>
  </div>
  <section class="section" style="padding-bottom:0"><h2 class="h2" style="margin-bottom:var(--s5);font-size:clamp(1.5rem,2.4vw,2rem)">${$t('progr.primery_iz_vashey')}</h2><div class="grid g2">${(p.examples||[]).map(e=>`<div class="panel pad"><span class="badge ice">${esc(e.topic)}</span><p class="t2" style="margin-top:12px">${esc(e.example)}</p></div>`).join('')}</div></section>
  <section class="section" style="padding-bottom:0"><div class="grid g2"><div class="panel pad"><h2 class="h3" style="margin-bottom:var(--s4)">${$t('progr.sovety_metodologa')}</h2><ul class="t2" style="padding-left:20px;margin:0;line-height:1.9">${(p.tips||[]).map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>
    <div class="panel pad"><h2 class="h3" style="margin-bottom:var(--s4)">${$t('progr.kak_programma_menyalas')}</h2>${ad.length?ad.map(a=>`<div class="sig-row"><span>${esc(a.title)}<span class="xs muted" style="display:block">${esc(a.why)}</span></span><span class="xs muted">${esc(a.date)}</span></div>`).join(''):$t('progr.p_class_t2')}</div></div></section>
  </div>${footer()}` };

