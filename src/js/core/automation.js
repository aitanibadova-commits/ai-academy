/* ---------- Автоматизация: сегодня по плану, отставание, уведомления ---------- */
/**
 * planToday() — что делать сегодня по плану.
 *  study   — сегодня учебный день? (если дни не выбраны — каждый день учебный)
 *  budget  — минут на сегодня = недельные часы / число учебных дней
 *  items   — первые невыполненные шаги плана, пока не набран бюджет (максимум 4)
 *  behind  — отставание: сколько невыполненных шагов в неделях, которые по календарю уже должны быть пройдены
 *            (ожидаемая неделя = дни с создания плана / 7)
 * Возвращает null, если плана нет. Ничего не меняет в состоянии.
 */
function planToday(){ const p=Store.get().plan; if(!p) return null; const {isDone}=planWeekIndex(p); const days=p.answers.days||[]; const dn=[$t('autom.vs'),$t('autom.pn'),$t('autom.vt'),$t('autom.sr'),$t('autom.cht'),$t('autom.pt'),$t('autom.sb')][new Date().getDay()];
  const study=!days.length||days.includes(dn); const budget=Math.round(p.hours*60/Math.max(1,days.length||3)); const items=[]; let m=0;
  for(const w of p.weeks) for(const it of w.items){ if(isDone(it)) continue; if(m>=budget&&items.length) break; items.push(it); m+=it.mins } 
  const since=Math.floor((Date.now()-new Date(p.created).getTime())/864e5); const expected=Math.min(p.weeks.length-1,Math.floor(since/7)); const cw=planWeekIndex(p).i;
  const behind=cw<expected?p.weeks.slice(cw,expected).reduce((a,w)=>a+w.items.filter(x=>!isDone(x)).length,0):0;
  return {study,budget,items:items.slice(0,4),behind,dn} }
/**
 * notifications() — список уведомлений [иконка, заголовок, текст, ссылка], собирается заново при каждом открытии.
 * База: повторения, отставание от плана, шаг на сегодня, открытые экзамены, серия дней.
 * Дополняется слоями ниже по порядку загрузки: core/notify-video.js (вышли видео) →
 * core/security-notices.js (безопасность и хранилище). Сам ничего не сохраняет.
 */
function notifications(){ const s=Store.get(), out=[]; if(!Auth.user) return out; const d=reviewDue().length; if(d) out.push(['↻',`${$t('autom.povtorenie')} ${d} ${$t('autom.kartoch')}`,$t('autom.para_minut_zakrepyat'),'#/review']);
  const t=planToday(); if(t?.behind) out.push(['⚠',`${$t('autom.otstavanie_ot_plana')} ${t.behind} ${$t('autom.shag')}`,$t('autom.perestroyte_plan_s'),t.behind>=3?'#/dashboard':'#/plan']);
  if(t?.study&&t.items[0]) out.push(['▶',`${$t('autom.segodnya_po_planu')} ${itemTitle(t.items[0])}`,`≈ ${t.budget} ${$t('autom.min_na_segodnya')}`,itemHref(t.items[0])]);
  const c=courseBy('ai-foundations'); c.modules.slice(0,5).forEach((m,mi)=>{ if(m.lessons.every(l=>s.done[l.id])&&!(s.exams||{})[mi+1]?.passed) out.push(['✎',`${$t('autom.ekzamen_modulya')} ${mi+1} ${$t('autom.otkryt')}`,m.title,'#/exam/'+(mi+1)]) });
  if(streak()>0&&!s.activity[today()]) out.push(['◉',`${$t('autom.sohranite_seriyu')} ${streak()} ${$t('autom.dn')}`,$t('autom.odin_urok_ili'),'#/dashboard']);
  return out }

