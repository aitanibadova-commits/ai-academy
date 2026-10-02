/* ==== data/i18n/methodologist.js ==== */
/* Тексты интерфейса — группа «methodologist».
   Ключ → [русский, английский]. Нет английского — показывается русский (как и раньше).
   Используются в коде через $t('ключ'); язык — тот же, что у tx(): язык урока/курса (CUR_LANG). */
I18N.add({
 "progr.proyti_opros":["Пройти опрос"],
 "progr.moya_programma":["Моя программа"],
 "progr.programmu_sostavlyaet_":["Программу составляет AI-методолог по вашим ответам в опросе."],
 "progr.fokus":["Фокус"],
 "progr.ritm":["Ритм"],
 "progr.pervaya_nedelya":["Первая неделя"],
 "progr.vashi_proekty":["Ваши проекты"],
 "progr.primery_iz_vashey":["Примеры из вашей работы"],
 "progr.sovety_metodologa":["Советы методолога"],
 "progr.kak_programma_menyalas":["Как программа менялась"],
 "progr.moy_plan":["Мой план"],
 "progr.obsudit_s_metodologom":["Обсудить с методологом"],
 "progr.sostavleno_ai_metodolo":["Составлено AI-методологом"],
 "progr.personalnaya_programma":["Персональная программа"],
 "progr.p_class_t2":["<p class=\"t2\">Пока без изменений. Программа перестраивается по сигналам обучения и по вашим решениям в разговоре с методологом.</p>"],
 "mento.kak_vy_seychas":["Как вы сейчас?"],
 "mento.vmesto_ugadyvaniya_emo":["Вместо угадывания эмоций — честный вопрос. Влияет на нагрузку."],
 "mento.ai_metodolog":["AI-методолог"],
 "mento.otdelnyy_agent_pro":["Отдельный агент про ваш путь: стратегия, темп, мотивация. Видит ваши сигналы обучения и может перестроить план."],
 "mento.signaly_obucheniya":["Сигналы обучения"],
 "mento.chto_ai_znaet":["Что AI знает обо мне"],
 "mento.samochuvstvie":["Самочувствие"],
 "mento.iz_5":["из 5"],
 "mento.predlozhenie":["Предложение"],
 "mento.potomu_chto":["Потому что"],
 "mento.primenit":["Применить"],
 "mento.vse_po_planu":["Всё по плану"],
 "mento.seychas_programme_ne":["Сейчас программе не нужны изменения. Обсудите стратегию, темп или мотивацию в чате ниже."],
 "mento.ya_vash_ai":["Я ваш AI-методолог. Помогу выстроить путь, вернуть мотивацию и подобрать темп. С чего начнём — как идёт обучение сейчас?"],
 "signa.kogda_i_kak":["Когда и как регулярно вы учитесь"],
 "signa.skorost_prohozhdeniya_":["Скорость прохождения относительно плана"],
 "signa.naskolko_prochno_zakre":["Насколько прочно закрепляются знания"],
 "signa.skolko_vy_delaete":["Сколько вы делаете руками"],
 "signa.kakie_formaty_vam":["Какие форматы вам ближе"],
 "signa.kak_vy_polzuetes":["Как вы пользуетесь помощью AI"],
 "signa.signalov_po_kotorym":["сигналов, по которым программа подстраивается под вас. Всё считается из ваших действий на платформе — без камер и без догадок."]
});
/* ==== pages/program.js ==== */
/* ---------- Программа от методолога ---------- */
Pages.program=()=>{ const p=Store.get().program;
  if(!p) return `<div class="wrap">${pageHead(backTo('#/dashboard','My AI Journey'),$t('progr.moya_programma'),$t('progr.programmu_sostavlyaet_'))}<div class="panel pad" style="text-align:center"><a class="btn primary lg" href="#/onboarding">${$t('progr.proyti_opros')}</a></div></div>${footer()}`;
  const ad=(Store.get().adapt||[]).slice(-8).reverse();
  return `<div class="wrap">${pageHead(backTo('#/plan',$t('progr.moy_plan')),$t('progr.moya_programma'),esc(p.summary),`<a class="btn" href="#/mentor">${$t('progr.obsudit_s_metodologom')}</a>`)}
  <div class="grid g2">
    <div class="panel pad" data-tilt><span class="xs muted">${p.by==='ai'?$t('progr.sostavleno_ai_metodolo'):$t('progr.personalnaya_programma')}</span><h2 class="h3" style="margin:10px 0 14px">${$t('progr.fokus')}</h2><div class="chips">${(p.focus||[]).map(f=>`<span class="badge iris" style="height:30px;padding:0 14px">${esc(f)}</span>`).join('')}</div>
      <h2 class="h3" style="margin:var(--s5) 0 8px">${$t('progr.ritm')}</h2><p class="t2">${esc(p.rhythm||'')}</p><h2 class="h3" style="margin:var(--s5) 0 8px">${$t('progr.pervaya_nedelya')}</h2><p class="t2">${esc(p.firstWeek||'')}</p></div>
    <div class="panel pad" data-tilt><h2 class="h3" style="margin-bottom:var(--s4)">${$t('progr.vashi_proekty')}</h2>${(p.projects||[]).map((x,k)=>`<div class="tile" style="margin-top:${k?'14px':'0'}"><b>${esc(x.title)}</b><p class="small t2" style="margin-top:6px">${esc(x.brief)}</p></div>`).join('')}</div>
  </div>
  <section class="section" style="padding-bottom:0"><h2 class="h2" style="margin-bottom:var(--s5);font-size:clamp(1.5rem,2.4vw,2rem)">${$t('progr.primery_iz_vashey')}</h2><div class="grid g2">${(p.examples||[]).map(e=>`<div class="panel pad"><span class="badge ice">${esc(e.topic)}</span><p class="t2" style="margin-top:12px">${esc(e.example)}</p></div>`).join('')}</div></section>
  <section class="section" style="padding-bottom:0"><div class="grid g2"><div class="panel pad"><h2 class="h3" style="margin-bottom:var(--s4)">${$t('progr.sovety_metodologa')}</h2><ul class="t2" style="padding-left:20px;margin:0;line-height:1.9">${(p.tips||[]).map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>
    <div class="panel pad"><h2 class="h3" style="margin-bottom:var(--s4)">${$t('progr.kak_programma_menyalas')}</h2>${ad.length?ad.map(a=>`<div class="sig-row"><span>${esc(a.title)}<span class="xs muted" style="display:block">${esc(a.why)}</span></span><span class="xs muted">${esc(a.date)}</span></div>`).join(''):$t('progr.p_class_t2')}</div></div></section>
  </div>${footer()}` };
/* ==== pages/mentor.js ==== */
/* ---------- AI-методолог: чат на всю ширину ---------- */
Pages.mentor=()=>{ const ad=adaptations(); const moods=['😣','😕','😐','🙂','😄']; const last=(Store.get().moods||[]).slice(-1)[0];
  return `<div class="wrap">${pageHead(backTo('#/dashboard','My AI Journey'),$t('mento.ai_metodolog'),$t('mento.otdelnyy_agent_pro'),`<a class="btn" href="#/signals">${$t('mento.signaly_obucheniya')}</a><a class="btn" href="#/account?tab=memory">${$t('mento.chto_ai_znaet')}</a>`)}
  <div class="mentor-strip">
    <div class="panel pad"><b>${$t('mento.kak_vy_seychas')}</b><p class="small t2" style="margin-top:6px">${$t('mento.vmesto_ugadyvaniya_emo')}</p><div class="row" style="margin-top:16px;gap:10px">${moods.map((m,k)=>`<button class="mood" data-act="mood" data-v="${k+1}" aria-label="${$t('mento.samochuvstvie')} ${k+1} ${$t('mento.iz_5')}" ${last&&last.v===k+1&&last.date===today()?'style="border-color:var(--c2);background:color-mix(in srgb,var(--c2) 20%,transparent)"':''}>${m}</button>`).join('')}</div></div>
    ${ad.length?ad.slice(0,2).map(a=>`<div class="panel pad"><span class="badge iris">${$t('mento.predlozhenie')}</span><b style="display:block;margin-top:12px">${esc(a.title)}</b><p class="small t2" style="margin:6px 0 14px">${$t('mento.potomu_chto')} ${esc(a.why)}.</p><button class="btn primary sm" data-act="adapt" data-a="${a.act}" data-t="${esc(a.title)}" data-w="${esc(a.why)}">${$t('mento.primenit')}</button></div>`).join('')
      :`<div class="panel pad"><span class="badge ok">${$t('mento.vse_po_planu')}</span><p class="small t2" style="margin-top:12px">${$t('mento.seychas_programme_ne')}</p></div>`}
  </div>
  <div class="panel mentor-chat" id="mentorHost"></div></div>${footer()}` };
Pages.mentor.after=()=>{ mountChat($('#mentorHost'),{key:'mentor',role:'mentor',greet:`${$t('mento.ya_vash_ai')}`}) };
/* ==== pages/signals.js ==== */
/* ---------- Сигналы обучения ---------- */
Pages.signals=()=>{ const sig=Signals.compute(); const groups=[...new Set(sig.map(x=>x[0]))];
  const desc={'Активность':$t('signa.kogda_i_kak'),'Темп':$t('signa.skorost_prohozhdeniya_'),'Понимание':$t('signa.naskolko_prochno_zakre'),'Практика':$t('signa.skolko_vy_delaete'),'Формат':$t('signa.kakie_formaty_vam'),'Поддержка':$t('signa.kak_vy_polzuetes')};
  return `<div class="wrap">${pageHead(backTo('#/mentor',$t('mento.ai_metodolog')),$t('mento.signaly_obucheniya'),`${sig.length} ${$t('signa.signalov_po_kotorym')}`)}
  <div class="sig-grid">${groups.map(g=>`<div class="panel pad sig-card"><h3>${g}</h3><p class="small muted" style="margin:-8px 0 14px">${desc[g]||''}</p>${sig.filter(x=>x[0]===g).map(x=>`<div class="sig-row"><span class="t2">${x[1]}</span><b>${esc(String(x[2]))}</b></div>`).join('')}</div>`).join('')}</div></div>${footer()}` };
Lazy.mark("methodologist");
