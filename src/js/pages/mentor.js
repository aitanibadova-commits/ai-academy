/* ---------- AI-методолог: чат на всю ширину ---------- */
Pages.mentor=()=>{ const ad=adaptations(); const moods=['😣','😕','😐','🙂','😄']; const last=(Store.get().moods||[]).slice(-1)[0];
  return `<div class="wrap">${pageHead(backTo('#/dashboard','My AI Journey'),$t('mento.ai_metodolog'),$t('mento.otdelnyy_agent_pro'),`<a class="btn" href="#/signals">${$t('mento.signaly_obucheniya')}</a><a class="btn" href="#/account?tab=memory">${$t('mento.chto_ai_znaet')}</a>`)}
  <div class="mentor-strip">
    <div class="panel pad"><b>${$t('mento.kak_vy_seychas')}</b><p class="small t2" style="margin-top:6px">${$t('mento.vmesto_ugadyvaniya_emo')}</p><div class="row" style="margin-top:16px;gap:10px">${moods.map((m,k)=>`<button class="mood" data-act="mood" data-v="${k+1}" aria-label="${$t('mento.samochuvstvie')} ${k+1} ${$t('mento.iz_5')}" ${last&&last.v===k+1&&last.date===today()?'style="border-color:var(--c2);background:color-mix(in srgb,var(--c2) 20%,transparent)"':''}>${m}</button>`).join('')}</div></div>
    ${ad.length?ad.slice(0,2).map(a=>`<div class="panel pad"><span class="badge iris">${$t('mento.predlozhenie')}</span><b style="display:block;margin-top:12px">${esc(a.title)}</b><p class="small t2" style="margin:6px 0 14px">${$t('mento.potomu_chto')} ${esc(a.why)}.</p><button class="btn primary sm" data-act="adapt" data-a="${a.act}" data-t="${esc(a.title)}" data-w="${esc(a.why)}">${$t('mento.primenit')}</button></div>`).join('')
      :`<div class="panel pad"><span class="badge ok">${$t('mento.vse_po_planu')}</span><p class="small t2" style="margin-top:12px">${$t('mento.seychas_programme_ne')}</p></div>`}
  </div>
  <div class="panel mentor-chat" id="mentorHost"></div></div>${footer()}` };
Pages.mentor.after=()=>{ mountChat($('#mentorHost'),{key:'mentor',role:'mentor',greet:`${$t('mento.ya_vash_ai')}`}) };

