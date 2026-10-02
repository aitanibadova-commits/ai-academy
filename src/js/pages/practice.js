/* ---------- PRACTICE: Prompt Trainer + tasks ---------- */
Pages.practice=(q,id)=>{
  if(id) return practiceTask(id);
  const pre=q.get('p')||'';
  return `<div class="wrap">
    <h1 class="h1">Practice</h1><p class="lead" style="margin-top:10px">Тренажёры, где вы делаете сами. Оценка мгновенная, разбор — от AI.</p>
    <section class="section" style="padding-top:var(--s6)">
      <div class="panel" style="padding:clamp(18px,3vw,32px)">
        <div class="row between" style="gap:10px;flex-wrap:wrap"><h2 class="h3">Prompt Trainer</h2><span class="row" style="gap:8px">${aiBadge()}<button type="button" class="btn sm ghost" data-act="howTo">Как это работает?</button></span></div>
        <div class="callout" style="margin:14px 0"><b style="color:var(--text)">Задача.</b> Создайте prompt для анализа маркетинговой кампании.</div>
        <div class="grid g2" style="gap:var(--s6);align-items:start">
          <div><label class="label" for="trainIn">Ваш промпт</label><textarea class="textarea" id="trainIn" style="min-height:260px" placeholder="Например: Ты — маркетолог-аналитик. Проанализируй кампанию… Контекст: … Формат ответа: таблица + 3 вывода" aria-describedby="trainHint">${esc(pre)}</textarea><p class="xs muted" id="trainHint" style="margin-top:6px">Хороший промпт: роль, задача, контекст, ограничения и формат ответа.</p>
            <div class="row" style="margin-top:12px"><button class="btn primary" id="trainEval">Получить разбор AI</button><button class="btn ghost" id="trainEx">Показать пример</button></div></div>
          <div><div id="trainScore"></div><div id="trainAI" style="margin-top:16px"></div></div>
        </div>
      </div>
    </section>
    <section style="padding-bottom:var(--s8)">${UI.sectionHead('Практические задания',`${PRACTICE.length} заданий в 6 шагов: Research → Prompt → Analysis → Generation → Editing → Final result`,'<a class="btn ghost" href="#/simulator">AI Simulator</a>')}
      <div class="grid g3">${PRACTICE.map(t=>{const r=Store.get().practice[t.id];return `<a class="tile link" href="#/practice/${t.id}"><div class="row between"><span class="xs muted">${esc(findCourse(t.course).title)}</span>${r?`<span class="badge ok">${r.score}</span>`:`<span class="badge">+${t.xp} XP</span>`}</div><b style="display:block;margin-top:8px;font-weight:600">${esc(t.title)}</b><p class="small muted" style="margin-top:4px">${esc(t.brief)}</p><span class="xs muted">${t.mins} мин</span></a>`}).join('')}</div>
    </section></div>${footer()}`;
};
Pages.practice.after=(q,id)=>{
  if(id) return practiceTaskAfter(id);
  const ta=$('#trainIn'); const r=()=>$('#trainScore').innerHTML=scoreView(scorePrompt(ta.value)); ta.addEventListener('input',r); r();
  $('#trainEx').addEventListener('click',()=>{ ta.value='Ты — маркетинг-аналитик с опытом в performance-рекламе.\nЗадача: проанализируй результаты кампании и предложи улучшения.\n\nКонтекст: запуск CRM для кофеен, 3 канала (Meta, Google, email), бюджет 300 000 ₽, 4 недели, цель — 150 заявок.\nДанные: {{таблица метрик}}\n\nОграничения: не более 400 слов, без общих советов.\nФормат:\n1. Вывод в 2 предложения\n2. Таблица: канал | CPL | конверсия | вывод\n3. Три улучшения с ожидаемым эффектом в %'; r() });
  $('#trainEval').addEventListener('click',async()=>{ const v=ta.value.trim(); if(!v){toast('Сначала напишите промпт');return} const sc=scorePrompt(v); const box=$('#trainAI'); box.innerHTML='<div class="skeleton" style="height:90px"></div>';
    const txt=await AI.complete({system:'EVALUATE. Ты оцениваешь промпт ученика для задачи «анализ маркетинговой кампании». Верни ТОЛЬКО JSON без markdown: {"summary":string,"strengths":[string],"improvements":[string],"rewrite":string}. rewrite — улучшенная версия промпта. По-русски.',messages:[{role:'user',content:v}]});
    let j; try{ j=JSON.parse(txt.replace(/```json|```/g,'').trim()) }catch(e){ j={summary:txt,strengths:[],improvements:[]} }
    box.innerHTML=`<div class="panel pad"><b>Разбор AI</b><p class="small t2" style="margin-top:6px">${esc(j.summary)}</p>${j.strengths?.length?`<div class="xs muted" style="margin-top:10px">Сильные стороны</div><ul class="small" style="margin:4px 0;padding-left:18px">${j.strengths.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${j.improvements?.length?`<div class="xs muted" style="margin-top:10px">Улучшения</div><ul class="small" style="margin:4px 0;padding-left:18px">${j.improvements.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${j.rewrite?`<button class="btn sm" style="margin-top:10px" id="useRewrite">Подставить улучшенную версию</button>`:''}</div>`;
    if(j.rewrite) $('#useRewrite').addEventListener('click',()=>{ta.value=j.rewrite;r()});
    const prevB=Store.get().bestPrompt||0; Store.set({bestPrompt:Math.max(prevB,sc.total)}); if(sc.total>prevB) addXP(XP_RULES.prompt+Math.round(sc.total/10),'Prompt Trainer') });
};
const PRACTICE_HINTS=['Соберите исходные данные: рынок, аудитория, конкуренты. Попросите AI задать уточняющие вопросы.','Напишите основной промпт: роль, задача, контекст, ограничения, формат.','Проанализируйте ответ: что верно, что сомнительно, чего не хватает.','Сгенерируйте итоговый артефакт на основе анализа.','Отредактируйте: уберите общие фразы, добавьте цифры и сроки.','Соберите финальный результат для отправки на проверку.'];
function practiceTask(id){
  const t=PRACTICE.find(x=>x.id===id); if(!t) return notFound();
  const prev=Store.get().practice[id];

  return `<div class="wrap" style="max-width:900px">
    <a href="#/practice" class="small muted">Все задания</a>
    <h1 class="h2" style="margin:12px 0 6px">${esc(t.title)}</h1><p class="lead">${esc(t.brief)}</p>
    <div class="stepper" style="margin:22px 0" id="stepper">${PRACTICE_STEPS.map((s,i)=>`<span class="st ${i===0?'cur':''}" data-st="${i}"><i>${i+1}</i>${s}</span>`).join('')}</div>
    <div class="panel pad" id="stepBody"></div>
    ${prev?`<p class="small muted" style="margin-top:12px">Предыдущий результат: ${prev.score}/100</p>`:''}
  </div>`;
}
function practiceTaskAfter(id){
  const t=PRACTICE.find(x=>x.id===id); const answers=Array(6).fill(''); let step=0;
  const draw=()=>{ $$('#stepper .st').forEach((e,i)=>{e.className='st '+(i<step?'done':i===step?'cur':''); $('i',e).textContent=i<step?'✓':i+1});
    if(step<6){ $('#stepBody').innerHTML=`<div class="row between"><b>${step+1}. ${PRACTICE_STEPS[step]}</b><span class="xs muted">Шаг ${step+1} из 6</span></div><p class="small t2" style="margin:8px 0 12px">${PRACTICE_HINTS[step]}</p>
      <textarea class="textarea" id="stepIn" style="min-height:180px" placeholder="${step===1?'Ваш промпт':'Ваши заметки и результат шага'}" aria-label="Результат шага">${esc(answers[step])}</textarea>
      ${step===1?'<div id="stepScore" class="xs muted" style="margin-top:8px"></div>':''}
      <div class="row between" style="margin-top:14px"><button class="btn ghost" id="stepBack" ${step?'':'disabled'}>Назад</button><div class="row"><button class="btn" id="stepAsk">Спросить AI</button><button class="btn primary" id="stepNext">${step===5?'Отправить на оценку':'Далее'}</button></div></div><div id="stepAI" style="margin-top:12px"></div>`;
      const ta=$('#stepIn'); ta.focus(); if(step===1){ const f=()=>$('#stepScore').textContent='Prompt Score: '+scorePrompt(ta.value).total; ta.addEventListener('input',f); f() }
      $('#stepBack').onclick=()=>{answers[step]=ta.value;step--;draw()};
      $('#stepNext').onclick=()=>{ answers[step]=ta.value; if(!ta.value.trim()){toast('Заполните шаг, чтобы продолжить');return} step++; draw() };
      $('#stepAsk').onclick=async()=>{ const box=$('#stepAI'); box.innerHTML='<div class="msg ai typing"></div>'; const el=$('.msg',box);
        const out=await AI.complete({system:`Ты — наставник на практическом задании «${t.title}». Шаг: ${PRACTICE_STEPS[step]}. Дай короткую конкретную подсказку (до 80 слов), по-русски, не делай задание за ученика.`,messages:[{role:'user',content:ta.value||'С чего начать этот шаг?'}],onText:x=>el.textContent=x}); el.textContent=out; el.classList.remove('typing') };
    } else evaluate(); };
  const evaluate=async()=>{
    $('#stepBody').innerHTML='<b>AI evaluation</b><div class="skeleton" style="height:120px;margin-top:12px"></div>';
    const ps=scorePrompt(answers[1]).total; const filled=answers.filter(a=>a.trim().length>40).length;
    const txt=await AI.complete({system:'EVALUATE. Оцени выполнение практического задания. Верни ТОЛЬКО JSON: {"score":number 0-100,"summary":string,"strengths":[string],"improvements":[string]}. По-русски.',messages:[{role:'user',content:`Задание: ${t.brief}\n\n`+answers.map((a,i)=>`${PRACTICE_STEPS[i]}:\n${a}`).join('\n\n')}]});
    let j; try{ j=JSON.parse(txt.replace(/```json|```/g,'').trim()) }catch(e){ j={summary:txt,strengths:[],improvements:[]} }
    const score=Math.round(typeof j.score==='number'?j.score*.6+ps*.25+filled/6*15:ps*.6+filled/6*40);
    const pv=Store.get().practice[t.id]; Store.set(s=>({practice:{...s.practice,[t.id]:{score:Math.max(score,pv?.score||0),date:today()}}})); if(!pv||score>(pv.score||0)) addXP(Math.max(1,Math.round(t.xp*(score-(pv?.score||0))/100)),'практика');
    $('#stepBody').innerHTML=`<div class="row" style="gap:24px"><div class="score-wrap"><div class="score-dial" style="--p:${score}"></div><div class="val"><div><b>${score}</b><span class="xs muted">из 100</span></div></div></div><div style="flex:1;min-width:220px"><b>AI evaluation</b><p class="small t2" style="margin-top:6px">${esc(j.summary)}</p></div></div>
      <div class="grid g2" style="margin-top:18px"><div><div class="xs muted">Что получилось</div><ul class="small" style="padding-left:18px">${(j.strengths||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div><div class="xs muted">Improvements</div><ul class="small" style="padding-left:18px">${(j.improvements||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></div>
      <div class="row" style="margin-top:16px"><a class="btn primary" href="#/dashboard">Посмотреть прогресс</a><a class="btn" href="#/practice">Другие задания</a></div>`;
  };
  draw();
}

