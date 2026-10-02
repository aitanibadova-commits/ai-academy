/* ---------- Сигналы обучения ---------- */
Pages.signals=()=>{ const sig=Signals.compute(); const groups=[...new Set(sig.map(x=>x[0]))];
  const desc={'Активность':$t('signa.kogda_i_kak'),'Темп':$t('signa.skorost_prohozhdeniya_'),'Понимание':$t('signa.naskolko_prochno_zakre'),'Практика':$t('signa.skolko_vy_delaete'),'Формат':$t('signa.kakie_formaty_vam'),'Поддержка':$t('signa.kak_vy_polzuetes')};
  return `<div class="wrap">${pageHead(backTo('#/mentor',$t('mento.ai_metodolog')),$t('mento.signaly_obucheniya'),`${sig.length} ${$t('signa.signalov_po_kotorym')}`)}
  <div class="sig-grid">${groups.map(g=>`<div class="panel pad sig-card"><h3>${g}</h3><p class="small muted" style="margin:-8px 0 14px">${desc[g]||''}</p>${sig.filter(x=>x[0]===g).map(x=>`<div class="sig-row"><span class="t2">${x[1]}</span><b>${esc(String(x[2]))}</b></div>`).join('')}</div>`).join('')}</div></div>${footer()}` };

