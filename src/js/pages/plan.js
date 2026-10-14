/* ---------- PLAN ---------- */
Pages.plan=(q)=>{
  const p=Store.get().plan; if(!p) return `<div class="wrap"><div class="empty"><h1 class="h2">${$t('plan.plana_poka_net')}</h1><p style="margin-top:8px">${$t('plan.tri_korotkih_shaga')}</p><a class="btn primary" style="margin-top:16px" href="#/onboarding">${$t('plan.proyti_opros')}</a></div></div>`;
  const {i:cw,isDone}=planWeekIndex(p); const total=p.weeks.reduce((a,w)=>a+w.items.length,0); const doneN=p.weeks.reduce((a,w)=>a+w.items.filter(isDone).length,0);
  const finish=new Date(Date.now()+(p.weeks.length-cw)*7*864e5); const nx=nextPlanItem(); const days=p.answers.days||[];
  const perDay=days.length?Math.round(p.hours*60/days.length):Math.round(p.hours*60/3);
  return `<div class="wrap">${(Store.get().setup||0)<4?setupBar(3):''}
  <div class="plan-hero" data-s3d>
    <div><span class="badge iris" style="margin-bottom:14px"><span class="dot"></span>${q.get('fresh')?$t('plan.plan_gotov'):$t('plan.obnovlen')+fmtDate(new Date(p.updated))}</span>
      <h1 class="h1">${$t('plan.vash_plan')} ${esc(Store.get().name)}</h1>
      <p class="lead" style="margin-top:12px">${p.courses.length} ${p.courses.length>2?$t('plan.kursa'):$t('plan.kursa')} ${$t('plan.v_pravilnom_poryadke')} ${esc(p.answers.outcome?$t('plan.cel')+p.answers.outcome.toLowerCase()+'.':'')}</p>
      <div class="row" style="margin-top:22px">${nx?`<a class="btn primary lg magnetic" href="${itemHref(nx)}">${doneN?$t('plan.prodolzhit'):(Store.get().setup||0)<4?$t('plan.pereyti_k_pervomu'):$t('plan.nachat_nedelyu_1')}</a>`:$t('plan.span_class_badge')}<a class="btn lg" href="#/onboarding">${$t('plan.izmenit_otvety')}</a></div>
    </div>
    <div class="kv" style="grid-template-columns:1fr 1fr"><div><b>${p.weeks.length}</b><span class="xs muted">${$t('plan.nedel')}</span></div><div><b>${String(p.hours).replace('.',CUR_LANG==='en'?'.':',')} ${$t('plan.ch')}</b><span class="xs muted">${$t('plan.v_nedelyu')}</span></div><div style="border-top:1px solid var(--line)"><b>${Math.round(doneN/total*100)}%</b><span class="xs muted">${$t('plan.vypolneno')}</span></div><div style="border-top:1px solid var(--line)"><b style="font-size:1.05rem;padding-top:6px">${fmtDate(finish)}</b><span class="xs muted">${$t('plan.finish_pri_vashem')}</span></div></div>
  </div>

  ${Store.get().program?`<a class="hub-tile" href="#/program" style="--a:#B46BFF;--b:#FF5FA2;min-height:0;margin-top:var(--s6)" data-tilt><span class="row between" style="gap:18px"><span class="row" style="gap:16px;flex-wrap:nowrap"><span class="ic">✦</span><span><h3 style="margin:0">${$t('plan.moya_programma')}</h3><p>${esc((Store.get().program.summary||'').slice(0,150))}…</p></span></span><span class="go">${$t('plan.otkryt')}</span></span></a>`:''}<div class="row between" style="margin:var(--s5) 0 var(--s4)"><div class="chips" role="group" aria-label="${$t('plan.temp')}">${[['slow',$t('plan.spokoynyy')],['normal',$t('plan.optimalnyy')],['fast',$t('plan.intensiv')]].map(([k,l])=>`<button class="chip" data-act="pace" data-pace="${k}" aria-pressed="${p.pace===k}">${l}</button>`).join('')}</div>
    <span class="small muted">${$t('plan.dni')} ${days.join(', ')||$t('plan.lyubye')} · ≈${perDay} ${$t('plan.min_za_zanyatie')}${p.answers.when?' · '+p.answers.when.toLowerCase():''}</span></div>

  <div class="dash">
    <div class="span-5">
      <h2 class="h3" style="margin-bottom:12px">${$t('plan.marshrut')}</h2>
      ${p.courses.map((s,k)=>{ const c=courseBy(s); const pr=courseProgress(c); return `<a class="route-step tile link" href="#/course/${s}" data-tilt><span class="route-n">${k+1}</span><span style="min-width:0"><b style="font-weight:600;display:block">${esc(cTitle(c))}</b><span class="xs muted">${c.lessonCount} ${$t('plan.urokov')} ${c.hours} ${$t('plan.ch')}${s==='ai-foundations'?$t('plan.professionalnyy_kurs'):''}</span>${p.reasons[s]?.length?`<span class="xs" style="display:block;color:var(--text-2);margin-top:4px">${$t('plan.pod_celi')} ${esc(p.reasons[s].slice(0,3).join(', ').toLowerCase())}</span>`:''}<span style="display:block;margin-top:8px">${UI.bar(pr)}</span></span></a>` }).join('')}
      <h2 class="h3" style="margin:22px 0 10px">${$t('plan.navyki_na_vyhode')}</h2><div class="chips">${p.skills.map(s=>`<span class="badge">${s}</span>`).join('')}</div>
      <div class="panel pad" style="margin-top:20px"><div class="row between"><b class="small">${$t('plan.sovet_nastavnika')}</b>${aiBadge()}</div><p class="small t2" id="planTip" style="margin-top:8px">${$t('plan.poluchite_personalnyy_')}</p><button class="btn sm" style="margin-top:10px" id="planTipBtn">${$t('plan.poluchit_sovet')}</button></div>
    </div>
    <div class="span-7">
      <h2 class="h3" style="margin-bottom:12px">${$t('plan.po_nedelyam')}</h2>
      ${p.weeks.map((w,k)=>{ const dn=w.items.filter(isDone).length; const full=dn===w.items.length; const d0=new Date(Date.now()+(k-cw)*7*864e5);
        return `<details class="week ${k===cw?'current':''}" ${k===cw?'open':''}><summary><span class="wk-n ${full?'done':''}">${full?'✓':k+1}</span><span><b style="font-weight:600">${$t('plan.nedelya')} ${k+1}${k===cw?$t('plan.seychas'):''}</b><span class="xs muted" style="display:block">${w.items.length} ${$t('plan.shagov')} ${Math.round(w.mins/60*10)/10} ${$t('plan.ch')}${k>=cw?$t('plan.s')+fmtDate(d0):''}</span></span><span class="xs muted">${dn}/${w.items.length}</span></summary>
        <div>${w.items.map(it=>`<a class="lesson-row" href="${itemHref(it)}"><span class="status ${isDone(it)?'done':''}">${isDone(it)?'✓':''}</span><span>${esc(itemTitle(it))}<span class="xs muted" style="display:block">${it.t==='lesson'?$t('plan.urok'):it.t==='practice'?$t('plan.praktika'):$t('commu.proekt')} · ${esc(courseBy(it.course).title)}</span></span><span class="xs muted">${it.mins} ${$t('plan.min')}</span></a>`).join('')}</div></details>` }).join('')}
    </div>
  </div></div>${footer()}`;
};
Pages.plan.after=()=>{ const b=$('#planTipBtn'); if(!b) return; b.onclick=async()=>{ const p=Store.get().plan; b.disabled=true; const el=$('#planTip'); el.textContent='';
  const out=await AI.complete({system:TUTOR_SYS()+$t('plan.day_sovet_po'),messages:[{role:'user',content:`${$t('plan.otvety_oprosa')} ${JSON.stringify(p.answers)}${$t('plan.kursy')} ${p.courses.map(s=>courseBy(s).title).join(', ')}${$t('plan.nedel_2')} ${p.weeks.length}.`}],onText:t=>el.textContent=t}); el.textContent=out; b.disabled=false } };

