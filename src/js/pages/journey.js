/* ---------- My AI Journey: просторный хаб ---------- */
/* Точки расширения дашборда: другие модули добавляют сюда свою разметку (resume-widgets.js — заметку «где остановились»
   и плитку «Медиа»), а не ищут место вставки в готовом HTML по тексту заголовка. */
const DashExt={ resume:cur=>'', aiTiles:()=>'' };
Pages.dashboard=()=>{ const s=Store.get(); const lv=levelOf(s.xp); const doneN=Object.keys(s.done).length; const total=Object.keys(LESSONS).length; const pct=Math.round(doneN/total*100);
  const cur=s.lastLesson&&LESSONS[s.lastLesson]; const cc=cur&&findCourse(cur.course); const p=s.plan; const t=p?planToday():null; const wi=p?planWeekIndex(p):null;
  const ad=adaptations(); const inProg=COURSES.filter(c=>courseProgress(c)>0||isEnrolled(c.slug)); const exams=Object.values(s.exams||{}).filter(e=>e.passed).length; const labs=Object.values(s.labs||{}).filter(x=>x&&x.best>=70).length;
  const certs=COURSES.filter(c=>courseProgress(c)===100&&courseCert(c).ok).length; const mem=(s.memory||[]).length; const due=reviewDue().length;
  return `<div class="wrap">
  ${pageHead(`${$t('chat.privet')} ${esc(s.name||'')}`,'My AI Journey',$t('journ.vash_lichnyy_kabinet'),`<span class="badge iris">${lv.name} · ${s.xp} XP</span><span class="badge">${$t('journ.seriya')} ${streak()} ${$t('autom.dn')}</span>`)}
  <section class="panel hub-hero" data-s3d>
    <div class="ring" style="--p:${pct}"><span>${pct}%</span></div>
    <div>${cur?`<div class="xs muted">${$t('journ.prodolzhit_s_togo')}</div><h2 class="h2" style="margin:8px 0 6px;font-size:clamp(1.5rem,2.6vw,2.2rem)">${esc(lTitle(cur))}</h2><p class="t2">${esc(cTitle(cc))} ${$t('journ.proydeno')} ${courseProgress(cc)}%</p>`
      :`<div class="xs muted">${$t('store.pervyy_shag')}</div><h2 class="h2" style="margin:8px 0 6px;font-size:clamp(1.5rem,2.6vw,2.2rem)">${p?$t('journ.nachnite_pervyy_urok'):$t('journ.vyberite_pervyy_kurs')}</h2><p class="t2">${p?$t('journ.plan_uzhe_sobran'):$t('journ.ili_proydite_opros')}</p>`}
      ${t?`<p class="small t2" style="margin-top:14px">${t.study?`${$t('journ.segodnya')}${t.dn}${$t('journ.po_planu')} ${t.budget} ${$t('cours.min')}`:`${$t('journ.segodnya')}${t.dn}${$t('journ.den_otdyha_po')}`}${t.behind?` · <b style="color:var(--sun)">${$t('journ.otstavanie')} ${t.behind} ${$t('autom.shag')}</b>`:''}</p>`:''}</div>
    <div class="stack" style="min-width:220px">${cur?`${DashExt.resume(cur)}<a class="btn primary lg magnetic" href="#/lesson/${cur.id}">${$t('journ.prodolzhit_urok')}</a>`:`<a class="btn primary lg magnetic" href="${p&&nextPlanItem()?itemHref(nextPlanItem()):'#/courses'}">${p?$t('journ.nachat'):$t('catal.katalog_kursov')}</a>`}${p?'':$t('journ.a_class_btn')}</div>
  </section>
  ${ad.length?`<div class="panel pad row between" style="margin-top:var(--s5)"><div class="row" style="gap:16px;flex-wrap:nowrap"><span class="brand-mark" style="width:38px;height:38px;flex:none"></span><div><b>${$t('journ.metodolog_predlagaet')} ${esc(ad[0].title.toLowerCase())}</b><p class="small t2" style="margin-top:4px">${$t('journ.potomu_chto')} ${esc(ad[0].why)}.</p></div></div><div class="row"><button class="btn primary" data-act="adapt" data-a="${ad[0].act}" data-t="${esc(ad[0].title)}" data-w="${esc(ad[0].why)}">${$t('journ.primenit')}</button><a class="btn" href="#/mentor">${$t('journ.obsudit')}</a></div></div>`:''}

  ${FollowUp.html('dashboard')}
  <div class="hub-sec"><h2 class="h2">${$t('home.obuchenie')}</h2><div class="hub hub-2" style="margin-top:0">
    ${hubTile('#/plan','◷',$t('navauth.moy_plan'),p?`${$t('journ.nedelya')} ${wi.i+1} ${$t('exams.iz')} ${p.weeks.length}${$t('journ.marshrut_po_kursam')}`:$t('journ.otvette_na_voprosy'),p?`${Math.round(p.weeks.reduce((a,w)=>a+w.items.filter(wi.isDone).length,0)/Math.max(1,p.weeks.reduce((a,w)=>a+w.items.length,0))*100)}%`:'—',p?$t('journ.vypolneno'):$t('mentoactio.net_plana'),'#34E0A1','#3B9CFF')}
    ${hubTile('#/program','✦',$t('journ.moya_programma'),s.program?$t('journ.sostavlena_ai_metodolo'):$t('journ.poyavitsya_posle_opros'),s.program?(s.program.projects||[]).length:'—',$t('journ.proekta'),'#B46BFF','#FF5FA2')}
    ${hubTile('#/my-courses','▦',$t('journ.moi_kursy'),$t('journ.kursy_na_kotorye'),inProg.length,$t('journ.v_rabote'),'#22D3EE','#6C7CFF')}
    ${hubTile('#/review','↻',$t('revie.povtorenie'),$t('journ.voprosy_v_kotoryh'),due,$t('journ.na_segodnya'),'#FFB547','#FF5F7E')}
  </div></div>

  <div class="hub-sec"><h2 class="h2">${$t('journ.rezultaty')}</h2><div class="hub" style="margin-top:0">
    ${hubTile('#/progress','◈',$t('journ.progress_i_navyki'),$t('journ.karta_navykov_aktivnos'),lv.name,`${s.xp} XP`,'#6C7CFF','#22D3EE')}
    ${hubTile('#/account?tab=learning','✎',$t('journ.ekzameny_i_laboratorny'),$t('journ.vse_ocenki_po'),`${exams}/6`,`${$t('journ.ekzamenov')} ${labs} ${$t('journ.lab')}`,'#FF9F43','#FF5FA2')}
    ${hubTile('#/portfolio','❖',$t('journ.portfolio_i_sertifikat'),$t('journ.proekty_kotorye_mozhno'),(s.portfolio||[]).length,`${$t('journ.proektov')} ${certs} ${$t('journ.sert')}`,'#3BB8FF','#B46BFF')}
  </div></div>

  <div class="hub-sec"><h2 class="h2">${$t('journ.personalnyy_ai')}</h2><div class="hub hub-2" style="margin-top:0">${DashExt.aiTiles()}
    ${hubTile('#/mentor','☾',$t('chat.ai_metodolog'),$t('journ.otdelnyy_agent_pro'),ad.length||'✓',ad.length?$t('journ.predlozheniy'):$t('journ.vse_po_planu'),'#B46BFF','#6C7CFF')}
    ${hubTile('#/signals','∿',$t('journ.signaly_obucheniya'),$t('journ.35_signalov_temp'),Signals.compute().length,$t('journ.signalov'),'#2DD4BF','#6C7CFF')}
    ${hubTile('#/account?tab=memory','◎',$t('journ.chto_ai_znaet'),$t('journ.fakty_na_kotorye'),mem,$t('journ.faktov'),'#FF8FD0','#B46BFF')}
    ${hubTile('#/account?tab=files','▤',$t('journ.moi_fayly'),$t('journ.dokumenty_dlya_nastavn'),Files.list().length,$t('journ.faylov'),'#8FD8FF','#34E0A1')}
  </div></div>

  <div class="hub-sec">${UI.sectionHead($t('journ.rekomenduem_dalshe'),$t('journ.pod_vash_sleduyuschiy'),`<a class="btn" href="#/my-courses">${$t('journ.vse_moi_kursy')}</a>`)}<div class="grid g3">${recommendCourses().map(UI.courseCard).join('')}</div></div>
  </div>${footer()}` };
function recommendCourses(){ const sl=skillLevels(); const next=SKILLS.find(k=>sl[k]<2)||SKILLS[4]; const r=COURSES.filter(c=>c.skills.includes(next)&&courseProgress(c)<100); return (r.length?r:COURSES.slice(3,6)).slice(0,3) }

