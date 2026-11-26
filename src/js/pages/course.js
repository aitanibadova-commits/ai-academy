/* ---------- COURSE PAGE ---------- */
Pages.course=(q,slug,sub)=>{
  const c=findCourse(slug); if(!c) return notFound();
  const d=Store.get().done; const p=courseProgress(c); const ls=allLessons(c); const next=ls.find(l=>!d[l.id])||ls[0];
  const cat=CATEGORIES.find(x=>x.id===c.cat); const proj=PROJECTS.find(x=>x.course===c.slug); const prac=PRACTICE.filter(x=>x.course===c.slug);
  const faq=[[$t('cours.nuzhen_li_opyt'),c.level==='Beginner'?$t('cours.net_kurs_nachinaetsya'):$t('cours.zhelatelno_proyti_osno')],[$t('cours.kakie_podpiski_ponadob'),$t('cours.bolshinstvo_praktik_mo')],[$t('cours.kak_ustroena_proverka'),$t('cours.snachala_mgnovennaya_o')],[$t('cours.chto_budet_kogda'),$t('cours.kurs_obnovlyaetsya_vy')]];
  return `<div class="wrap course-sub">
  <nav aria-label="${$t('cours.hlebnye_kroshki')}" class="small muted" style="margin-bottom:18px"><a href="#/courses">${$t('home.kursy')}</a> / <a href="#/courses?cat=${c.cat}">${cat.name}</a></nav>
  ${!sub?`<header class="c-hero">
    <div>
      <div class="row" style="gap:6px;margin-bottom:16px">${UI.badgeLevel(c.level)}${c.slug==='ai-foundations'?$t('cours.span_class_badge'):''}<span class="badge">${$t('cours.versiya')} ${c.version}</span><span class="badge iris">${$t('cours.obnovlen')} ${c.updated}</span></div>
      <h1 class="h1">${esc(cTitle(c))}</h1>
      <p class="lead" style="margin-top:16px">${esc(cDesc(c))}</p>
      <div class="lang-sw" role="group" aria-label="${$t('cours.yazyk_kursa')}"><span class="xs muted">${$t('cours.yazyk_kursa_2')}</span>${["ru","en"].map(lg=>`<button class="chip" data-act="setCourseLang" data-c="${c.slug}" data-l="${lg}" aria-pressed="${courseLang(c.slug)===lg}" ${hasLang(c.slug,lg)?"":"disabled"}>${LANGS[lg]}</button>`).join("")}<span class="xs muted">${c.slug==="ai-foundations"?$t('cours.polnaya_versiya_na'):$t('cours.programma_i_uroki')}</span></div>
      <div class="row" style="margin-top:22px">${enrollCta(c,next,p)}<a href="#/simulator" class="btn lg">${$t('cours.otkryt_simulyator')}</a>${Listen.available(c.slug)?`<button class="btn lg" data-act="listen" data-slug="${c.slug}">${Listen.resumeOf(c.slug)?$t('listen.resume'):$t('listen.btn')}</button>`:''}${Pwa.ok?`<button class="btn lg ghost" data-act="offline" data-slug="${c.slug}">${Pwa.saved()[c.slug]?'✓ '+$t('pwa.saved'):$t('pwa.save')}</button>`:''}</div>
    </div>
    <div class="panel pad">
      <div class="row" style="gap:12px;margin-bottom:16px">${c.instructor==='Команда AI Academy'?'<span class="brand-mark" style="width:34px;height:34px" aria-hidden="true"></span>':`<span class="avatar" aria-hidden="true">${esc(c.instructor[0])}</span>`}<div><div class="small">${esc(c.instructor)}</div><div class="xs muted">${$t('cours.avtor_kursa')}</div></div></div>
      <div class="row between small" style="margin-bottom:8px"><span class="muted">${$t('cours.vash_progress')}</span><b>${p}%</b></div>${UI.bar(p)}
      <div class="hr" style="margin:18px 0"></div>
      <div class="xs muted" style="margin-bottom:8px">${$t('cours.navyki')}</div><div class="chips">${c.skills.map(s=>`<span class="badge">${s}</span>`).join('')}</div>
      <div class="xs muted" style="margin:14px 0 8px">${$t('cours.modeli')}</div><div class="chips">${c.models.map(m=>{const M=MODELS.find(x=>x.name===m);return M?`<a class="badge ice" href="#/model/${M.slug}">${m}</a>`:`<span class="badge">${m}</span>`}).join('')}</div>
    </div>
  </header>
  <div class="kv" style="margin-top:var(--s5)" data-s3d><div><b>${c.lessonCount}</b><span class="xs muted">${$t('searc.urokov')}</span></div><div><b>${c.hours} ${$t('compo.ch')}</b><span class="xs muted">${$t('cours.dlitelnost')}</span></div><div><b>${c.practices}</b><span class="xs muted">${$t('cours.praktik_i_trenazherov')}</span></div><div><b>${c.projects}</b><span class="xs muted">${$t('cours.proekt_v_portfolio')}</span></div></div>`:`<div class="c-mini"><div><h1 class="h1" style="font-size:clamp(2rem,4vw,3.2rem)">${esc(cTitle(c))}</h1><p class="t2" style="margin-top:10px">${c.lessonCount} ${$t('cours.urokov')} ${c.hours} ${$t('cours.ch_progress')} ${p}%</p></div><div class="row">${enrollCta(c,next,p)}</div></div>`}

  ${courseTabs(c,sub)}

${!sub?`  <section id="get" class="section" style="padding-top:var(--s5)">
    <div class="grid g3">
      <div><h2 class="h3" style="margin-bottom:12px">${$t('cours.chto_vy_poluchite')}</h2><ul class="t2 small" style="padding-left:18px;margin:0;line-height:1.9"><li>${$t('cours.navyk_podtverzhdennyy_')}</li><li>${$t('cours.proekt_v_portfolio_2')}</li><li>${$t('cours.sertifikat_ai_academy')}</li><li>${$t('cours.biblioteku_gotovyh_pro')}</li></ul></div>
      <div><h2 class="h3" style="margin-bottom:12px">${$t('cours.chemu_nauchites')}</h2><ul class="t2 small" style="padding-left:18px;margin:0;line-height:1.9">${c.modules.slice(0,4).map(m=>`<li>${esc(m.title)}</li>`).join('')}</ul></div>
      <div><h2 class="h3" style="margin-bottom:12px">${$t('cours.dlya_kogo_kurs')}</h2><p class="t2 small">${c.level==='Beginner'?$t('cours.dlya_teh_kto'):$t('cours.dlya_teh_kto_2')} ${$t('cours.napravlenie')} ${cat.name.toLowerCase()}.</p></div>
    </div>
  </section>`:''}

${sub==='program'?`  <section id="program" class="section" style="padding-top:0">
    ${UI.sectionHead($t('cours.programma_obucheniya'),`${c.modules.length} ${$t('cours.moduley')} ${c.lessonCount} ${$t('cours.urokov_praktika_v')}`)}
    ${c.modules.map((m,mi)=>{ const dn=m.lessons.filter(l=>d[l.id]).length; const mp=Math.round(dn/m.lessons.length*100); const mins=m.lessons.reduce((a,l)=>a+l.mins,0);
      const st=mp===100?$t('cours.span_class_badge_2'):mp>0?$t('cours.span_class_badge_3'):$t('cours.span_class_badge_4');
      return `<details class="module" ${mi===0||(mp>0&&mp<100)?'open':''}><summary><span class="mnum">${$t('cours.modul')}<b>${String(mi+1).padStart(2,'0')}</b></span><span><span style="font-weight:600;display:block">${esc(mTitle(c,mi))}</span><span class="xs muted">${m.lessons.length} ${$t('cours.urokov')} ${mins} ${$t('cours.min_praktika')}${m.project?$t('cours.proekt'):''}</span><span style="display:block;max-width:260px;margin-top:8px">${UI.bar(mp)}</span></span>${st}</summary>
      ${m.lessons.map((l,li)=>`<a class="lesson-row ${isEnrolled(c.slug)?'':'locked'}" href="${isEnrolled(c.slug)?'#/lesson/'+l.id:Auth.user?'#/course/'+c.slug+'?locked=1':'#/signup?next='+encodeURIComponent('#/course/'+c.slug+'?enroll=1')}"><span class="status ${d[l.id]?'done':l.id===next.id&&isEnrolled(c.slug)?'cur':''}" aria-label="${d[l.id]?$t('cours.proyden'):$t('cours.ne_proyden')}">${d[l.id]?'✓':isEnrolled(c.slug)?'':'🔒'}</span><span>${String(li+1).padStart(2,'0')} — ${esc(lTitle(l))}</span><span class="xs muted">${isPro(l)?$t('cours.video_keys_test'):l.kind==='video'?$t('cours.video'):l.kind==='interactive'?$t('catal.interaktiv'):$t('cours.tekst')} · ${l.mins} ${$t('cours.min')}</span></a>`).join('')}
      ${c.slug==='ai-foundations'&&mi<5?(()=>{ const e=(Store.get().exams||{})[mi+1]; return `<div class="lesson-row" style="background:var(--surface)"><span class="status ${e?.passed?'done':''}" style="${e?.passed?'':'border-style:dashed'}">${e?.passed?'✓':'✎'}</span><span>${$t('cours.ekzamen_modulya')} ${examQuestions(mi+1).length} ${$t('cours.voprosov_porog')} ${EXAM_PASS}%${e?` ${$t('cours.luchshiy')} ${e.best}%`:''}</span><a class="btn sm" href="#/exam/${mi+1}">${e?$t('cours.peresdat'):$t('cours.sdat')}</a></div>` })():`<div class="lesson-row" style="background:var(--surface)"><span class="status" style="border-style:dashed">⟡</span><span>${esc(m.practice)}</span><a class="btn sm" href="#/practice">${$t('cours.otkryt')}</a></div>`}
      </details>`}).join('')}
  </section>`:''}

${!sub?`  ${c.slug==='ai-foundations'?(()=>{ const cc=courseCert(c); return `<section class="section" style="padding-top:0">${UI.sectionHead($t('cours.sertifikat'),$t('cours.vydaetsya_za_realnyy'))}<div class="grid g3"><div class="tile"><b class="small">${$t('cours.21_urok')}</b><p class="xs muted" style="margin-top:4px">${$t('cours.video_razbor_keys')}</p></div><div class="tile"><b class="small">${$t('cours.5_ekzamenov_finalnyy')}</b><p class="xs muted" style="margin-top:4px">${$t('cours.voprosy_na_primenenie')}</p></div><div class="tile"><b class="small">${$t('cours.itogovyy_proekt')}</b><p class="xs muted" style="margin-top:4px">${$t('cours.ai_sistema_dlya')}</p></div></div>${cc.ok?$t('cours.p_class_small'):`<p class="small muted" style="margin-top:12px">${$t('cours.ostalos')} ${cc.missing.slice(0,3).map(esc).join(' · ')}${cc.missing.length>3?' …':''}</p>`}<a class="btn sm" style="margin-top:10px" href="#/exam/final">${$t('cours.finalnyy_ekzamen')}</a></section>` })():''}`:''}
${sub==='practice'?`  <section id="practice" class="section" style="padding-top:0">${UI.sectionHead($t('catal.praktika'),$t('cours.zadaniya_s_ocenkoy'))}
    <div class="grid g2">${(prac.length?prac:PRACTICE.slice(0,2)).map(t=>`<a class="tile link" href="#/practice/${t.id}"><div class="row between"><b style="font-weight:600">${esc(t.title)}</b><span class="badge iris">+${t.xp} XP</span></div><p class="small muted" style="margin-top:6px">${esc(t.brief)} · ${t.mins} ${$t('cours.min')}</p></a>`).join('')}</div></section>

  ${proj?`<section id="project" class="section" style="padding-top:0">${UI.sectionHead($t('cours.proekt_2'),$t('cours.final_napravleniya_rab'))}<div class="panel pad row between"><div><b style="font-size:1.1rem">${esc(proj.title)}</b><p class="muted small" style="margin-top:6px;max-width:60ch">${esc(proj.desc)}</p></div><a class="btn primary" href="#/projects/${proj.id}">${$t('cours.otkryt_proekt')}</a></div></section>`:''}

  <section id="tools" class="section" style="padding-top:0">${UI.sectionHead($t('cours.ai_tools_v'),'')}<div class="row">${c.models.map(m=>{const t=TOOLS.find(x=>x.name===m);return `<a class="tile link row" style="gap:10px;padding:10px 14px 10px 10px" href="${t?'#/tools?t='+t.slug:'#/tools'}">${UI.logo(m)}<span class="small">${esc(m)}</span></a>`}).join('')}</div></section>`:''}

${sub==='updates'?`  <section id="changes" class="section" style="padding-top:0">${UI.sectionHead($t('cours.chto_izmenilos'),`Last updated: ${c.updated} · Version ${c.version}`)}
    ${c.changelog.map(v=>`<div class="row" style="align-items:flex-start;gap:24px;padding:14px 0;border-top:1px solid var(--line)"><div style="width:130px"><b>v${v.v}</b><div class="xs muted">${v.date}</div></div><ul class="small t2" style="margin:0;padding-left:18px;flex:1">${v.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul></div>`).join('')}</section>`:''}

${sub==='faq'?`  <section id="faq" class="section faq" style="padding-top:0">${UI.sectionHead('FAQ','')}${faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>`:''}
  </div>${footer()}`;
};

Pages.course.after=(q,slug,sub)=>{ if(q.get('enroll')==='1'&&Auth.user&&!isEnrolled(slug)){ enroll(slug); toast($t('cours.kurs_poluchen_on')); Router.go('#/course/'+slug,true) }
  else if(q.get('locked')==='1'&&!isEnrolled(slug)) toast(Auth.user?$t('cours.poluchite_kurs_chtoby'):$t('cours.zaregistriruytes_chtob')) };
