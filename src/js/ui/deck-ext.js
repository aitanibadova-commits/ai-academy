/* =========================================================
   Продолжение видеоурока (+5 минут): углубление, пошаговый разбор задачи и ответы на частые вопросы.
   Текст — data/ext/<курс>/<модуль>-<номер>.js (Content.ext → EXTS[id]), грузится вместе с уроком (contentNeeds).
   Слайды продолжения вставляются после основных разделов, перед разбором кейса; раскадровка pro-уроков со
   сценарием озвучки (NARR) сначала собирается как раньше, а продолжение добавляется уже после — озвучка не сбивается.
   ========================================================= */
const _deckBuildExt=Deck.build.bind(Deck);
Deck.build=function(L){ const S=_deckBuildExt(L); if(S.__ext) return S;
  const E=lessonLang(L)==='ru'?EXTS[L.id]:null; if(!E) return S;
  const add=[], pt=(chapter,title,p,extra)=>{ const sn=splitSent(p); add.push({kind:'point',chapter,title,body:sn[0],bullets:sn.slice(1,3),say:(extra||'')+p}) };
  (E.s||[]).forEach(([h,p])=>pt(h,h,p));
  if(E.walk){ const w=E.walk, ch=w.title; add.push({kind:'hook',chapter:ch,title:w.title,body:w.task,say:w.task});
    const v={kind:'flow',title:w.title,steps:w.steps.map(x=>x[0])}; add.push({kind:'viz',chapter:ch,title:w.title,visual:v,say:vizSay(v)});
    w.steps.forEach(([h,p],k)=>pt(ch,`${k+1}. ${h}`,p)) }
  (E.faq||[]).forEach(([q,a])=>pt($t('motio.faq'),q,a,q+' '));
  let at=S.findIndex(s=>s.kind==='case'); if(at<0) at=Math.max(1,S.length-1);
  S.splice(at,0,...add); S.__ext=true; return S };
