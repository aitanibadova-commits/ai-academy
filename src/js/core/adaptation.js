/* ---------- живая программа: правила адаптации ---------- */
/**
 * adaptations() — правила «живой программы»: по сигналам предлагает изменить план. Ничего не меняет сам —
 * только возвращает предложения [{id, title, why, act}], пользователь применяет их кнопкой (applyAdapt).
 * Правила (пороги подобраны так, чтобы не дёргать человека по мелочам):
 *  • отставание ≥ 3 шагов → перестроить план с сегодняшнего дня (act 'rebalance');
 *  • уроки быстрее норматива (<60% времени, ≥3 сессий) и точность > 85% → ускорить темп;
 *  • точность в тестах < 60% (минимум 6 ответов) → снизить темп;
 *  • тренажёр пропущен ≥ 2 раз → вернуть практику;
 *  • > 40% занятий после 23:00 (минимум 3) → предложить другое время;
 *  • перерыв ≥ 3 дней → мягкое возвращение через повторение;
 *  • самочувствие «тяжело» → облегчённый день;
 *  • ≥ 8 карточек к повторению → разобрать повторения.
 * Слои: core/signals-ext.js (медленный режим ≥3 раз за неделю), core/security-notices.js (хранилище > 80%).
 */
function adaptations(){ const s=Store.get(), g=s.sig||{}, out=[]; if(!s.plan) return out; const t=planToday(); const acc=(g.qOk||0)+(g.qBad||0)>=6?(g.qOk||0)/((g.qOk||0)+(g.qBad||0)):null;
  const ratio=g.lessonEst>0&&(g.lessonSessions||0)>=3?g.lessonMs/g.lessonEst:null; const mood=(s.moods||[]).slice(-1)[0];
  if(t.behind>=3) out.push({id:'behind',title:$t('adapt.perestroit_plan_s'),why:`${$t('adapt.vy_otstaete_na')} ${t.behind} ${$t('autom.shag')}`,act:'rebalance'});
  if(ratio&&ratio<.6&&acc&&acc>.85&&s.plan.pace!=='fast') out.push({id:'fast',title:$t('adapt.uskorit_temp'),why:$t('adapt.vy_prohodite_uroki'),act:'pace:fast'});
  if(acc!=null&&acc<.6&&s.plan.pace!=='slow') out.push({id:'slow',title:$t('adapt.snizit_temp_i'),why:`${$t('adapt.tochnost_v_testah')} ${Math.round(acc*100)}${$t('adapt.luchshe_zakrepit_bazu')}`,act:'pace:slow'});
  if((g.skipPractice||0)>=2) out.push({id:'practice',title:$t('adapt.vernut_praktiku_v'),why:$t('adapt.trenazher_propuschen_n'),act:'open:#/practice'});
  if((g.late||0)>=3&&(g.late||0)/Math.max(1,g.sessions||1)>.4) out.push({id:'late',title:$t('adapt.perenesti_zanyatiya_na'),why:$t('adapt.bolshe_40_zanyatiy'),act:'open:#/onboarding?ask=when,days,session'});
  if((g.gapDays||0)>=3) out.push({id:'comeback',title:$t('adapt.myagkoe_vozvraschenie_'),why:`${$t('adapt.vas_ne_bylo')} ${g.gapDays} ${$t('autom.dn')}`,act:'review'});
  if(mood&&mood.v<=2) out.push({id:'mood',title:$t('adapt.oblegchennyy_den'),why:$t('adapt.vy_otmetili_chto'),act:'review'});
  if(reviewDue().length>=8) out.push({id:'review',title:$t('adapt.razobrat_nakopivshiesy'),why:`${reviewDue().length} ${$t('adapt.kartochek_zhdut')}`,act:'review'});
  return out }
/** applyAdapt(act, title, why) — применяет предложение: 'rebalance' (новый план с сегодняшнего дня),
 *  'pace:slow|normal|fast' (тот же план в другом темпе), 'review' (открыть повторение), 'open:#/…' (перейти).
 *  Изменения плана записываются в журнал Store.adapt (последние 20). Без плана — отправляет в онбординг. */
function applyAdapt(act,title,why){ const s=Store.get(); if(!s.plan&&(act==='rebalance'||act.startsWith('pace:'))){ toast($t('adapt.snachala_soberite_plan')); Router.go('#/onboarding'); return } if(act==='rebalance'){ const np=buildPlan(s.plan.answers,s.plan.pace); np.created=today(); savePlan(np) }
  else if(act.startsWith('pace:')) savePlan(buildPlan(s.plan.answers,act.slice(5)));
  else if(act==='review'){ Router.go('#/review') } else if(act.startsWith('open:')){ Router.go(act.slice(5)) }
  if(!act.startsWith('open:')&&act!=='review') Store.set(st=>({adapt:[...(st.adapt||[]),{date:today(),title,why}].slice(-20)})); toast($t('adapt.gotovo')+title.toLowerCase()) }

