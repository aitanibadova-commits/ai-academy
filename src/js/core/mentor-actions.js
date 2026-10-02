/* ---------- методолог: системный промпт, действия, офлайн-режим ---------- */
function mentorSystem(){ const s=Store.get(); const sig=Signals.compute().map(x=>`${x[1]}: ${x[2]}`).join('; '); const p=s.plan; const pr=s.program;
  return `${$t('mentoactio.ty_ai_metodolog')} ${s.plan?.answers?.feedback||$t('mentoactio.spokoyno_i_po')}${$t('mentoactio.otvechay_na_yazyke')}
<${$t('mentoactio.pamyat')}>\n${memoryText()||$t('mentoactio.net_dannyh')}\n<${$t('mentoactio.pamyat_2')}>
<${$t('mentoactio.signaly')}>${sig}<${$t('mentoactio.signaly_2')}>
<${$t('mentoactio.plan')}>${p?`${$t('mentoactio.kursy')} ${p.courses.map(x=>courseBy(x).title).join(' → ')}${$t('mentoactio.nedelya')} ${planWeekIndex(p).i+1} ${$t('exams.iz')} ${p.weeks.length}${$t('mentoactio.temp')} ${p.pace}; ${p.hours} ${$t('mentoactio.ch_ned')}`:$t('mentoactio.net_plana')}<${$t('mentoactio.plan_2')}>
${pr?`<${$t('mentoactio.programma')}>${pr.summary} ${$t('mentoactio.proekty')} ${(pr.projects||[]).map(x=>x.title).join('; ')}<${$t('mentoactio.programma_2')}>`:''}
<${$t('mentoactio.predlozheniya_sistemy')}>${adaptations().map(a=>a.title+' — '+a.why).join('; ')||$t('mento.net')}<${$t('mentoactio.predlozheniya_sistemy_2')}>` }
function mentorOffline(){ const ad=adaptations(); const t=Store.get().plan?planToday():null;
  return `${$t('mentoactio.metodolog_rabotaet_bez')}${t?`${$t('mentoactio.segodnya_po_planu')} ${t.study?`≈ ${t.budget} ${$t('cours.min')}`:$t('mentoactio.den_otdyha')}.\n`:''}${t?.behind?`${$t('mentoactio.otstavanie')} ${t.behind} ${$t('mentoactio.shag')}`:''}${ad.length?ad.map(a=>`- ${a.title}: ${a.why}. [[${a.act}]]`).join('\n'):$t('mentoactio.vse_idet_po')}` }
const ACT_LABEL={'pace:slow':$t('mentoactio.snizit_temp'),'pace:normal':$t('mentoactio.optimalnyy_temp'),'pace:fast':$t('adapt.uskorit_temp'),'rebalance':$t('mentoactio.perestroit_plan'),'review':$t('mentoactio.otkryt_povtorenie'),'open:#/onboarding':$t('mentoactio.izmenit_celi'),'open:#/plan':$t('mentoactio.otkryt_plan'),'open:#/practice':$t('mentoactio.k_praktike')};
function actionize(html){ return html.replace(/\[\[(pace:(?:slow|normal|fast)|rebalance|review|open:#\/[\w\/?=&%-]*)\]\]/g,(m,a)=>`<button class="btn sm mentor-act" data-act="adapt" data-a="${a}" data-t="${esc(ACT_LABEL[a]||$t('cours.otkryt'))}" data-w="${$t('mentoactio.po_sovetu_metodologa')}">${esc(ACT_LABEL[a]||$t('cours.otkryt'))}</button>`) }
const _tSys=Tutor.system.bind(Tutor), _tAsk=Tutor.ask.bind(Tutor);
Tutor.system=function(ctx){ if(ctx.role==='mentor') return mentorSystem(); const s=Store.get(); const L=ctx.lessonId?LESSONS[ctx.lessonId]:null; const en=L&&lessonLang(L)==='en';
  return _tSys(ctx)+`\n<${$t('mentoactio.chto_izvestno_ob')}>\n${memoryText()||'—'}\n<${$t('mentoactio.chto_izvestno_ob_2')}>${$t('mentoactio.ton_obratnoy_svyazi')} ${s.plan?.answers?.feedback||$t('mentoactio.spokoyno_i_po')}${$t('mentoactio.glubina_obyasneniy')} ${s.plan?.answers?.depth||$t('memor.balans')}.${en?$t('mentoactio.kurs_idet_na'):''}` };
Tutor.ask=async function(o){ Signals.log(o.ctx.role==='mentor'?'mentor':'tutor'); if(o.ctx.role==='mentor'&&AI.current.id==='mock') return mentorOffline(); return _tAsk(o) };
const _chatSuggest0=chatSuggest; chatSuggest=function(ctx){ return ctx.role==='mentor'?[$t('mentoactio.ya_otstayu_chto'),$t('mentoactio.kak_ne_brosit'),$t('mentoactio.podhodit_li_mne'),$t('mentoactio.kakoy_proekt_sdelat')]:_chatSuggest0(ctx) };

