/* ---------- Comfort: «продолжить» везде, кабинет «Медиа», undo, голос, поиск по моментам ---------- */
function resumeBits(L){ if(!L) return ''; const w=Work.get(L.id), pos=w.pos||{}; const b=[]; if(pos.ph&&PH_DEF[pos.ph]) b.push(`${$t('resum.step')} «${phName(L,pos.ph)}»${pos.ph==='theory'&&pos.sub?`, ${$t('resum.part')} ${pos.sub+1}`:''}`);
  if(w.vid?.t>5) b.push(`${$t('resum.video')} ${fmtT(w.vid.t)}`); else if(w.slide) b.push(`${$t('resum.slide')} ${w.slide+1}`); if(w.podT>3) b.push(`${$t('resum.podcast')} ${fmtT(w.podT)}`); return b.join(' · ') }
