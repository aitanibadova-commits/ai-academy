/* =========================================================
   Вопросы анкеты: общий вид вопроса + доопрос по ходу обучения.
   • qHtml(Q, A) / qBind(root, A, onChange) — один вопрос анкеты (варианты, несколько вариантов, шкала, текст).
     Используется в онбординге (3 шага) и в карточке доопроса.
   • FollowUp — после регистрации задаём только 3 шага; остальные вопросы анкеты (ONB2) спрашиваем
     по 2 штуки, когда человек уже учится: партия N становится доступной после FOLLOWUP_DUE[N] пройденных уроков.
     Карточка появляется в «My AI Journey» и в итогах урока. Кнопки: «Сохранить ответы» и «Спросить позже» (через 2 дня).
     Ответы пишутся в Store.plan.answers и в память методолога. План сам не перестраивается: если ответ влияет
     на план (PLAN_KEYS), показываем кнопку «Пересобрать план» — решение за человеком.
   ========================================================= */
const qAnswered=(A,id)=>{ const v=A[id]; return Array.isArray(v)?v.length>0:v!=null&&v!=='' };
function qHtml(Q,A,filter=''){
  const val=A[Q.id]; const sel=o=>Q.type==='multi'?(val||[]).includes(o):val===o; let body='';
  if(Q.type==='text') body=`<textarea class="textarea" data-qtext style="min-height:96px" placeholder="${esc(Q.ph||'')}" aria-label="${esc(Q.title)}">${esc(val||'')}</textarea>`;
  else if(Q.type==='scale') body=`<div class="scale" role="group" aria-label="${esc(Q.title)}">${Q.labels.map((l,k)=>`<button type="button" class="ob-opt" data-o="${k+1}" aria-pressed="${val==k+1}"><b>${k+1}</b><span>${esc(l)}</span></button>`).join('')}</div>`;
  else { const opts=Q.options.filter(o=>!filter||o[0].toLowerCase().includes(filter.toLowerCase()));
    body=`${Q.search?`<input class="input" data-qsearch placeholder="${$t('follo.nayti_variant')}" value="${esc(filter)}" style="max-width:320px;margin-bottom:14px" aria-label="${$t('follo.nayti_variant_2')} ${esc(Q.title)}" enterkeyhint="search">`:''}<div class="opts ${Q.compact?'compact':''}" role="group" aria-label="${esc(Q.title)}">${opts.map(o=>`<button type="button" class="ob-opt" data-o="${esc(o[0])}" aria-pressed="${sel(o[0])}">${o[1]?`<span class="opt-ico" aria-hidden="true">${o[1]}</span>`:''}<span>${esc(o[0])}</span><span class="opt-check" aria-hidden="true">✓</span></button>`).join('')||$t('follo.p_class_muted')}</div>`; }
  return `<div class="onb-q" data-qid="${Q.id}"><h2 class="h3">${esc(Q.title)}${Q.optional?$t('follo.span_class_xs'):''}</h2><p class="muted small" style="margin:6px 0 14px">${esc(Q.hint||'')}${Q.type==='multi'?$t('follo.span_class_xs_2'):''}</p>${body}<p class="field-err" data-qerr role="alert"></p></div>`;
}
/** qBind — оживляет вопросы внутри root: клики по вариантам, поиск, текст. onChange(id) — после каждого изменения. */
function qBind(root,A,onChange){
  const filters={};
  const redraw=id=>{ const Q=ONB2.find(x=>x.id===id); const el=root.querySelector(`[data-qid="${id}"]`); if(!Q||!el) return; el.outerHTML=qHtml(Q,A,filters[id]||'') };
  root.addEventListener('click',e=>{ const b=e.target.closest('.ob-opt'); if(!b||!root.contains(b)) return; const box=b.closest('[data-qid]'); if(!box) return; const id=box.dataset.qid; const Q=ONB2.find(x=>x.id===id); if(!Q) return; const o=b.dataset.o;
    if(Q.type==='multi'){ A[id]=A[id]||[]; const k=A[id].indexOf(o); k<0?A[id].push(o):A[id].splice(k,1) } else A[id]=Q.type==='scale'?+o:o;
    redraw(id); const nb=root.querySelector(`[data-qid="${id}"] .ob-opt[data-o="${CSS.escape(o)}"]`); nb&&nb.focus(); try{ Effects.play('tick',nb||b) }catch(x){ /* необязательная возможность браузера — без неё всё работает */ } onChange&&onChange(id) });
  root.addEventListener('input',e=>{ const box=e.target.closest('[data-qid]'); if(!box) return; const id=box.dataset.qid;
    if(e.target.matches('[data-qtext]')){ A[id]=e.target.value; onChange&&onChange(id) }
    else if(e.target.matches('[data-qsearch]')){ filters[id]=e.target.value; const pos=e.target.selectionStart; redraw(id); const n=root.querySelector(`[data-qid="${id}"] [data-qsearch]`); if(n){ n.focus(); n.setSelectionRange(pos,pos) } } });
}
/** qMissing — первый обязательный вопрос без ответа (и подсветка ошибки у него) */
function qMissing(root,qs,A){ for(const Q of qs){ const el=root.querySelector(`[data-qid="${Q.id}"] [data-qerr]`); if(el) el.textContent=''; }
  const miss=qs.find(Q=>!Q.optional&&!qAnswered(A,Q.id)); if(miss){ const el=root.querySelector(`[data-qid="${miss.id}"] [data-qerr]`); if(el) el.textContent=$t('follo.vyberite_variant_chtob'); root.querySelector(`[data-qid="${miss.id}"]`)?.scrollIntoView({block:'center',behavior:REDUCED?'auto':'smooth'}) }
  return miss }

const FollowUp=(()=>{
  /** pending() — ближайшая доступная партия вопросов {k, qs} или null */
  function pending(){ const s=Store.get(), p=s.plan; if(!p||!p.answers||!Auth.user) return null; const A=p.answers; const n=Object.keys(s.done||{}).length; const snooze=s.fuSnooze||{}, skip=s.fuSkip||{};
    for(let k=0;k<FOLLOWUP_BATCHES.length;k++){ if(n<FOLLOWUP_DUE[k]) break; if((snooze[k]||0)>Date.now()) continue;
      const qs=FOLLOWUP_BATCHES[k].map(id=>ONB2.find(q=>q.id===id)).filter(Q=>Q&&(!Q.when||Q.when(A))&&!qAnswered(A,Q.id)&&!skip[Q.id]);
      if(qs.length) return {k,qs} }
    return null }
  function html(where){ const pd=pending(); if(!pd) return ''; const A=JSON.parse(JSON.stringify(Store.get().plan.answers));
    return `<section class="panel pad fu-card" data-fu-k="${pd.k}" data-fu-where="${where||''}" aria-labelledby="fuH${pd.k}">
      <span class="kick">${$t('follo.metodolog')} ${pd.qs.length===1?$t('follo.1_vopros'):pd.qs.length+$t('follo.voprosa')} ${$t('follo.menshe_minuty')}</span>
      <h2 class="h3" id="fuH${pd.k}" style="margin:6px 0 4px">${$t('follo.esche_para_voprosov')}</h2>
      <p class="small muted">${$t('follo.otvety_popadut_v')}</p>
      <div class="fu-qs" style="margin-top:18px">${pd.qs.map(Q=>qHtml(Q,A)).join('')}</div>
      <div class="row" style="gap:10px;margin-top:8px;flex-wrap:wrap"><button type="button" class="btn primary" data-fu="save">${$t('follo.sohranit_otvety')}</button><button type="button" class="btn ghost" data-fu="later">${$t('follo.sprosit_pozzhe')}</button></div></section>` }
  /* карточка оживает сама: следим за появлением .fu-card в документе */
  const drafts=new WeakMap();
  function bind(card){ if(drafts.has(card)) return; const A=JSON.parse(JSON.stringify(Store.get().plan?.answers||{})); drafts.set(card,A); qBind(card,A) }
  new MutationObserver(()=>document.querySelectorAll('.fu-card').forEach(bind)).observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener('click',e=>{ const b=e.target.closest('[data-fu]'); if(!b) return; const card=b.closest('.fu-card'); if(!card) return; const k=+card.dataset.fuK; const pd=pending();
    if(b.dataset.fu==='later'){ Store.set(s=>({fuSnooze:{...(s.fuSnooze||{}),[k]:Date.now()+2*864e5}})); card.remove(); toast($t('follo.horosho_sprosim_cherez')); return }
    if(b.dataset.fu==='rebuild'){ const s=Store.get(); if(s.plan){ savePlan(buildPlan(s.plan.answers,s.plan.pace)) } card.remove(); toast($t('follo.plan_peresobran_s')); return }
    if(b.dataset.fu==='save'){ const A=drafts.get(card)||{}; const qs=pd&&pd.k===k?pd.qs:[]; const s=Store.get(); if(!s.plan) return;
      const prev=s.plan.answers||{}; const next={...prev}; const skip={...(s.fuSkip||{})}; let n=0, planChanged=false;
      qs.forEach(Q=>{ if(qAnswered(A,Q.id)){ next[Q.id]=A[Q.id]; n++; if(PLAN_KEYS.includes(Q.id)) planChanged=true } else skip[Q.id]=1 });
      Store.set({plan:{...s.plan,answers:next},fuSkip:skip,memory:mergeMemory(s.memory||[],memoryFromAnswers(next))}); Signals.log('followup',{n});
      card.innerHTML=`<p class="small"><b>${$t('follo.spasibo_uchli')}</b> ${n?$t('follo.otvety_sohraneny_v'):$t('follo.voprosy_bolshe_ne')}</p>${planChanged?`<div class="row" style="gap:10px;margin-top:12px;flex-wrap:wrap"><button type="button" class="btn primary sm" data-fu="rebuild">${$t('follo.peresobrat_plan_s')}</button><a class="btn ghost sm" href="#/plan">${$t('follo.posmotret_plan')}</a></div>`:''}`;
      card.setAttribute('role','status') } });
  return { pending, html };
})();
