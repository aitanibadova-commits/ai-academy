/* сигналы и адаптация: медленный режим ≥3 раз за неделю → предложить снизить темп */
const _slog7=Signals.log.bind(Signals);
Signals.log=function(type,data){ if(type==='slow_mode_on'){ const s=Store.get(); Store.set({sig:{...(s.sig||{}),slowLog:[...((s.sig||{}).slowLog||[]),today()].slice(-40)}}) } if(type==='note_at_timestamp'){ const s=Store.get(); Store.set({sig:{...(s.sig||{}),tsNotes:((s.sig||{}).tsNotes||0)+1}}) } if(type==='micro_bad'||type==='micro_ok'){ const s=Store.get(); const g=s.sig||{}; Store.set({sig:{...g,[type==='micro_ok'?'mOk':'mBad']:(g[type==='micro_ok'?'mOk':'mBad']||0)+1}}) } return _slog7(type,data) };
const slowWeek=()=>((Store.get().sig||{}).slowLog||[]).filter(d=>d>=new Date(Date.now()-7*864e5).toISOString().slice(0,10)).length;
const _sigc7=Signals.compute.bind(Signals);
Signals.compute=function(){ const r=_sigc7(); const g=Store.get().sig||{}; const m=(g.mOk||0)+(g.mBad||0); return [...r,[$t('signa.ponimanie'),$t('signaext.mikro_proverki_tochnos'),m?Math.round((g.mOk||0)/m*100)+'%':'—'],[$t('catal.format'),$t('signaext.medlennyy_rezhim_za'),slowWeek()],[$t('catal.format'),$t('signaext.zametok_k_taymkodam'),g.tsNotes||0]] };
const _adapt7=adaptations;
adaptations=function(){ const out=_adapt7(); const s=Store.get(); const n=slowWeek(); if(n>=3&&s.plan&&s.plan.pace!=='slow'&&!out.some(a=>a.act==='pace:slow')) out.push({id:'slowmode',title:$t('mentoactio.snizit_temp'),why:`${$t('signaext.medlennyy_rezhim_vklyu')} ${n} ${$t('signaext.raz_za_nedelyu')}`,act:'pace:slow'}); return out };

/* undo: завершение урока, смена плана */
const _savePlan7=savePlan;
savePlan=function(p){ const prev=Store.get().plan; const r=_savePlan7(p); if(prev&&prev.answers&&location.hash.indexOf('onboarding')<0&&location.hash.indexOf('fresh=1')<0) setTimeout(()=>undoToast($t('signaext.plan_updated'),()=>{ _savePlan7(prev); Router.render.keepScroll=true; Router.render() }),350); return r };
/* undo для отправки лабораторной */
const _slog7b=Signals.log;
Signals.log=function(type,data){ const r=_slog7b(type,data); if(type==='lab'&&window.__labSnap){ const sn=window.__labSnap; window.__labSnap=null; setTimeout(()=>undoToast($t('signaext.lab_submitted_0',[data?.score??'']),()=>{ Work.set(sn.lid,{attempts:sn.attempts}); Store.set(s=>({labs:{...(s.labs||{}),[sn.lid]:sn.labs||undefined},xp:sn.xp,portfolio:sn.portfolio,phk:{...(s.phk||{}),[sn.lid]:sn.phk||{}},phases:{...(s.phases||{}),[sn.lid]:sn.ph||[]}})); if(typeof LX!=='undefined'&&LX&&LX.id===sn.lid) l7Show(LX.ph) }),200) } return r };
