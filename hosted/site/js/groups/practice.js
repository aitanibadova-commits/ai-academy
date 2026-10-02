/* ==== data/i18n/practice.js ==== */
/* Тексты интерфейса — группа «practice».
   Ключ → [русский, английский]. Нет английского — показывается русский (как и раньше).
   Используются в коде через $t('ключ'); язык — тот же, что у tx(): язык урока/курса (CUR_LANG). */
I18N.add({
 "pract.trenazhery_gde_vy":["Тренажёры, где вы делаете сами. Оценка мгновенная, разбор — от AI."],
 "pract.kak_eto_rabotaet":["Как это работает?"],
 "pract.zadacha":["Задача."],
 "pract.sozdayte_prompt_dlya":["Создайте prompt для анализа маркетинговой кампании."],
 "pract.vash_prompt":["Ваш промпт"],
 "pract.naprimer_ty_marketolog":["Например: Ты — маркетолог-аналитик. Проанализируй кампанию… Контекст: … Формат ответа: таблица + 3 вывода"],
 "pract.horoshiy_prompt_rol":["Хороший промпт: роль, задача, контекст, ограничения и формат ответа."],
 "pract.poluchit_razbor_ai":["Получить разбор AI"],
 "pract.pokazat_primer":["Показать пример"],
 "pract.prakticheskie_zadaniya":["Практические задания"],
 "pract.zadaniy_v_6":["заданий в 6 шагов: Research → Prompt → Analysis → Generation → Editing → Final result"],
 "pract.min":["мин"],
 "pract.ty_marketing_analitik":["Ты — маркетинг-аналитик с опытом в performance-рекламе.\nЗадача: проанализируй результаты кампании и предложи улучшения.\n\nКонтекст: запуск CRM для кофеен, 3 канала (Meta, Google, email), бюджет 300 000 ₽, 4 недели, цель — 150 заявок.\nДанные: {{таблица метрик}}\n\nОграничения: не более 400 слов, без общих советов.\nФормат:\n1. Вывод в 2 предложения\n2. Таблица: канал | CPL | конверсия | вывод\n3. Три улучшения с ожидаемым эффектом в %"],
 "pract.snachala_napishite_pro":["Сначала напишите промпт"],
 "pract.evaluate_ty_ocenivaesh":["EVALUATE. Ты оцениваешь промпт ученика для задачи «анализ маркетинговой кампании». Верни ТОЛЬКО JSON без markdown: {\"summary\":string,\"strengths\":[string],\"improvements\":[string],\"rewrite\":string}. rewrite — улучшенная версия промпта. По-русски."],
 "pract.razbor_ai":["Разбор AI"],
 "pract.silnye_storony":["Сильные стороны"],
 "pract.uluchsheniya":["Улучшения"],
 "pract.podstavit_uluchshennuy":["Подставить улучшенную версию"],
 "pract.soberite_ishodnye_dann":["Соберите исходные данные: рынок, аудитория, конкуренты. Попросите AI задать уточняющие вопросы."],
 "pract.napishite_osnovnoy_pro":["Напишите основной промпт: роль, задача, контекст, ограничения, формат."],
 "pract.proanaliziruyte_otvet_":["Проанализируйте ответ: что верно, что сомнительно, чего не хватает."],
 "pract.sgeneriruyte_itogovyy_":["Сгенерируйте итоговый артефакт на основе анализа."],
 "pract.otredaktiruyte_uberite":["Отредактируйте: уберите общие фразы, добавьте цифры и сроки."],
 "pract.soberite_finalnyy_rezu":["Соберите финальный результат для отправки на проверку."],
 "pract.vse_zadaniya":["Все задания"],
 "pract.predyduschiy_rezultat":["Предыдущий результат:"],
 "pract.shag":["Шаг"],
 "pract.iz_6":["из 6"],
 "pract.rezultat_shaga":["Результат шага"],
 "pract.nazad":["Назад"],
 "pract.sprosit_ai":["Спросить AI"],
 "pract.vashi_zametki_i":["Ваши заметки и результат шага"],
 "pract.otpravit_na_ocenku":["Отправить на оценку"],
 "pract.dalee":["Далее"],
 "pract.zapolnite_shag_chtoby":["Заполните шаг, чтобы продолжить"],
 "pract.ty_nastavnik_na":["Ты — наставник на практическом задании «"],
 "pract.shag_2":["». Шаг:"],
 "pract.day_korotkuyu_konkretn":[". Дай короткую конкретную подсказку (до 80 слов), по-русски, не делай задание за ученика."],
 "pract.s_chego_nachat":["С чего начать этот шаг?"],
 "pract.evaluate_oceni_vypolne":["EVALUATE. Оцени выполнение практического задания. Верни ТОЛЬКО JSON: {\"score\":number 0-100,\"summary\":string,\"strengths\":[string],\"improvements\":[string]}. По-русски."],
 "pract.zadanie":["Задание:"],
 "pract.praktika":["практика"],
 "pract.iz_100":["из 100"],
 "pract.chto_poluchilos":["Что получилось"],
 "pract.posmotret_progress":["Посмотреть прогресс"],
 "pract.drugie_zadaniya":["Другие задания"]
});
/* ==== pages/practice.js ==== */
/* ---------- PRACTICE: Prompt Trainer + tasks ---------- */
Pages.practice=(q,id)=>{
  if(id) return practiceTask(id);
  const pre=q.get('p')||'';
  return `<div class="wrap">
    <h1 class="h1">Practice</h1><p class="lead" style="margin-top:10px">${$t('pract.trenazhery_gde_vy')}</p>
    <section class="section" style="padding-top:var(--s6)">
      <div class="panel" style="padding:clamp(18px,3vw,32px)">
        <div class="row between" style="gap:10px;flex-wrap:wrap"><h2 class="h3">Prompt Trainer</h2><span class="row" style="gap:8px">${aiBadge()}<button type="button" class="btn sm ghost" data-act="howTo">${$t('pract.kak_eto_rabotaet')}</button></span></div>
        <div class="callout" style="margin:14px 0"><b style="color:var(--text)">${$t('pract.zadacha')}</b> ${$t('pract.sozdayte_prompt_dlya')}</div>
        <div class="grid g2" style="gap:var(--s6);align-items:start">
          <div><label class="label" for="trainIn">${$t('pract.vash_prompt')}</label><textarea class="textarea" id="trainIn" style="min-height:260px" placeholder="${$t('pract.naprimer_ty_marketolog')}" aria-describedby="trainHint">${esc(pre)}</textarea><p class="xs muted" id="trainHint" style="margin-top:6px">${$t('pract.horoshiy_prompt_rol')}</p>
            <div class="row" style="margin-top:12px"><button class="btn primary" id="trainEval">${$t('pract.poluchit_razbor_ai')}</button><button class="btn ghost" id="trainEx">${$t('pract.pokazat_primer')}</button></div></div>
          <div><div id="trainScore"></div><div id="trainAI" style="margin-top:16px"></div></div>
        </div>
      </div>
    </section>
    <section style="padding-bottom:var(--s8)">${UI.sectionHead($t('pract.prakticheskie_zadaniya'),`${PRACTICE.length} ${$t('pract.zadaniy_v_6')}`,'<a class="btn ghost" href="#/simulator">AI Simulator</a>')}
      <div class="grid g3">${PRACTICE.map(t=>{const r=Store.get().practice[t.id];return `<a class="tile link" href="#/practice/${t.id}"><div class="row between"><span class="xs muted">${esc(findCourse(t.course).title)}</span>${r?`<span class="badge ok">${r.score}</span>`:`<span class="badge">+${t.xp} XP</span>`}</div><b style="display:block;margin-top:8px;font-weight:600">${esc(t.title)}</b><p class="small muted" style="margin-top:4px">${esc(t.brief)}</p><span class="xs muted">${t.mins} ${$t('pract.min')}</span></a>`}).join('')}</div>
    </section></div>${footer()}`;
};
Pages.practice.after=(q,id)=>{
  if(id) return practiceTaskAfter(id);
  const ta=$('#trainIn'); const r=()=>$('#trainScore').innerHTML=scoreView(scorePrompt(ta.value)); ta.addEventListener('input',r); r();
  $('#trainEx').addEventListener('click',()=>{ ta.value=$t('pract.ty_marketing_analitik'); r() });
  $('#trainEval').addEventListener('click',async()=>{ const v=ta.value.trim(); if(!v){toast($t('pract.snachala_napishite_pro'));return} const sc=scorePrompt(v); const box=$('#trainAI'); box.innerHTML='<div class="skeleton" style="height:90px"></div>';
    const txt=await AI.complete({system:$t('pract.evaluate_ty_ocenivaesh'),messages:[{role:'user',content:v}]});
    let j; try{ j=JSON.parse(txt.replace(/```json|```/g,'').trim()) }catch(e){ j={summary:txt,strengths:[],improvements:[]} }
    box.innerHTML=`<div class="panel pad"><b>${$t('pract.razbor_ai')}</b><p class="small t2" style="margin-top:6px">${esc(j.summary)}</p>${j.strengths?.length?`<div class="xs muted" style="margin-top:10px">${$t('pract.silnye_storony')}</div><ul class="small" style="margin:4px 0;padding-left:18px">${j.strengths.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${j.improvements?.length?`<div class="xs muted" style="margin-top:10px">${$t('pract.uluchsheniya')}</div><ul class="small" style="margin:4px 0;padding-left:18px">${j.improvements.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${j.rewrite?`<button class="btn sm" style="margin-top:10px" id="useRewrite">${$t('pract.podstavit_uluchshennuy')}</button>`:''}</div>`;
    if(j.rewrite) $('#useRewrite').addEventListener('click',()=>{ta.value=j.rewrite;r()});
    const prevB=Store.get().bestPrompt||0; Store.set({bestPrompt:Math.max(prevB,sc.total)}); if(sc.total>prevB) addXP(XP_RULES.prompt+Math.round(sc.total/10),'Prompt Trainer') });
};
const PRACTICE_HINTS=[$t('pract.soberite_ishodnye_dann'),$t('pract.napishite_osnovnoy_pro'),$t('pract.proanaliziruyte_otvet_'),$t('pract.sgeneriruyte_itogovyy_'),$t('pract.otredaktiruyte_uberite'),$t('pract.soberite_finalnyy_rezu')];
function practiceTask(id){
  const t=PRACTICE.find(x=>x.id===id); if(!t) return notFound();
  const prev=Store.get().practice[id];

  return `<div class="wrap" style="max-width:900px">
    <a href="#/practice" class="small muted">${$t('pract.vse_zadaniya')}</a>
    <h1 class="h2" style="margin:12px 0 6px">${esc(t.title)}</h1><p class="lead">${esc(t.brief)}</p>
    <div class="stepper" style="margin:22px 0" id="stepper">${PRACTICE_STEPS.map((s,i)=>`<span class="st ${i===0?'cur':''}" data-st="${i}"><i>${i+1}</i>${s}</span>`).join('')}</div>
    <div class="panel pad" id="stepBody"></div>
    ${prev?`<p class="small muted" style="margin-top:12px">${$t('pract.predyduschiy_rezultat')} ${prev.score}/100</p>`:''}
  </div>`;
}
function practiceTaskAfter(id){
  const t=PRACTICE.find(x=>x.id===id); const answers=Array(6).fill(''); let step=0;
  const draw=()=>{ $$('#stepper .st').forEach((e,i)=>{e.className='st '+(i<step?'done':i===step?'cur':''); $('i',e).textContent=i<step?'✓':i+1});
    if(step<6){ $('#stepBody').innerHTML=`<div class="row between"><b>${step+1}. ${PRACTICE_STEPS[step]}</b><span class="xs muted">${$t('pract.shag')} ${step+1} ${$t('pract.iz_6')}</span></div><p class="small t2" style="margin:8px 0 12px">${PRACTICE_HINTS[step]}</p>
      <textarea class="textarea" id="stepIn" style="min-height:180px" placeholder="${step===1?$t('pract.vash_prompt'):$t('pract.vashi_zametki_i')}" aria-label="${$t('pract.rezultat_shaga')}">${esc(answers[step])}</textarea>
      ${step===1?'<div id="stepScore" class="xs muted" style="margin-top:8px"></div>':''}
      <div class="row between" style="margin-top:14px"><button class="btn ghost" id="stepBack" ${step?'':'disabled'}>${$t('pract.nazad')}</button><div class="row"><button class="btn" id="stepAsk">${$t('pract.sprosit_ai')}</button><button class="btn primary" id="stepNext">${step===5?$t('pract.otpravit_na_ocenku'):$t('pract.dalee')}</button></div></div><div id="stepAI" style="margin-top:12px"></div>`;
      const ta=$('#stepIn'); ta.focus(); if(step===1){ const f=()=>$('#stepScore').textContent='Prompt Score: '+scorePrompt(ta.value).total; ta.addEventListener('input',f); f() }
      $('#stepBack').onclick=()=>{answers[step]=ta.value;step--;draw()};
      $('#stepNext').onclick=()=>{ answers[step]=ta.value; if(!ta.value.trim()){toast($t('pract.zapolnite_shag_chtoby'));return} step++; draw() };
      $('#stepAsk').onclick=async()=>{ const box=$('#stepAI'); box.innerHTML='<div class="msg ai typing"></div>'; const el=$('.msg',box);
        const out=await AI.complete({system:`${$t('pract.ty_nastavnik_na')}${t.title}${$t('pract.shag_2')} ${PRACTICE_STEPS[step]}${$t('pract.day_korotkuyu_konkretn')}`,messages:[{role:'user',content:ta.value||$t('pract.s_chego_nachat')}],onText:x=>el.textContent=x}); el.textContent=out; el.classList.remove('typing') };
    } else evaluate(); };
  const evaluate=async()=>{
    $('#stepBody').innerHTML='<b>AI evaluation</b><div class="skeleton" style="height:120px;margin-top:12px"></div>';
    const ps=scorePrompt(answers[1]).total; const filled=answers.filter(a=>a.trim().length>40).length;
    const txt=await AI.complete({system:$t('pract.evaluate_oceni_vypolne'),messages:[{role:'user',content:`${$t('pract.zadanie')} ${t.brief}\n\n`+answers.map((a,i)=>`${PRACTICE_STEPS[i]}:\n${a}`).join('\n\n')}]});
    let j; try{ j=JSON.parse(txt.replace(/```json|```/g,'').trim()) }catch(e){ j={summary:txt,strengths:[],improvements:[]} }
    const score=Math.round(typeof j.score==='number'?j.score*.6+ps*.25+filled/6*15:ps*.6+filled/6*40);
    const pv=Store.get().practice[t.id]; Store.set(s=>({practice:{...s.practice,[t.id]:{score:Math.max(score,pv?.score||0),date:today()}}})); if(!pv||score>(pv.score||0)) addXP(Math.max(1,Math.round(t.xp*(score-(pv?.score||0))/100)),$t('pract.praktika'));
    $('#stepBody').innerHTML=`<div class="row" style="gap:24px"><div class="score-wrap"><div class="score-dial" style="--p:${score}"></div><div class="val"><div><b>${score}</b><span class="xs muted">${$t('pract.iz_100')}</span></div></div></div><div style="flex:1;min-width:220px"><b>AI evaluation</b><p class="small t2" style="margin-top:6px">${esc(j.summary)}</p></div></div>
      <div class="grid g2" style="margin-top:18px"><div><div class="xs muted">${$t('pract.chto_poluchilos')}</div><ul class="small" style="padding-left:18px">${(j.strengths||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div><div class="xs muted">Improvements</div><ul class="small" style="padding-left:18px">${(j.improvements||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>
      <div class="row" style="margin-top:16px"><a class="btn primary" href="#/dashboard">${$t('pract.posmotret_progress')}</a><a class="btn" href="#/practice">${$t('pract.drugie_zadaniya')}</a></div>`;
  };
  draw();
}
Lazy.mark("practice");
