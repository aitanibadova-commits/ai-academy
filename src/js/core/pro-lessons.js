/* =========================================================
   PRO LESSONS — блоки, лабораторные, экзамены, повторение
   ========================================================= */
/* «pro»-урок (с полным контентом) определяется по метаданным — без загрузки контента */
const isPro=L=>!!(L&&L.course==='ai-foundations'&&lessonMeta(L)?.pro);
function proBlocks(L){ const P=proData(L); const B=[];
  B.push({type:'lead',text:P.lead});
  B.push({type:'videos',list:P.video||[],q:P.q||L.title});
  P.s.forEach(([h,p])=>B.push({type:'section',h,p}));
  if(P.widget) B.push({type:'interactive',widget:P.widget});
  if(P.cs) B.push({type:'case',...P.cs});
  if(P.err) B.push({type:'mistakes',items:P.err});
  if(P.tpl) B.push({type:'tpl',...P.tpl});
  P.quiz.forEach(([q,opts,a,ex])=>B.push({type:'quiz',q,opts,a,ex}));
  B.push({type:'lab',...P.lab});
  const X=typeof proX==='function'?proX(L):null; if(X) X.quiz2.forEach(([q,opts,a,ex])=>B.push({type:'quiz',q,opts,a,ex,x:1})); /* v7: доп. вопросы после лабораторной — ключи старых ответов не сдвигаются */
  return B }
function genericLab(L){ return {type:'lab',title:'Применение на вашей задаче',brief:`Примените тему «${L.title}» к реальной задаче из вашей работы: опишите ситуацию, решение с AI и как вы проверите результат.`,input:'Ваш рабочий контекст (обезличьте конфиденциальные данные).',deliver:'Описание задачи, промпт или последовательность шагов, пример ожидаемого результата, критерии проверки.',
  rubric:[['Конкретика',30,'Реальная задача, данные, ограничения',['компан','клиент','данн','наш','мы']],['Структура решения',25,'Роль, задача, контекст, формат или шаги',['ты','задача','формат','контекст','шаг']],['Проверяемость',25,'Критерии качества и способ проверки',['критери','провер','метрик','тест']],['Применимость',20,'Можно внедрить сразу',['внедр','использ','неделю','сразу']]],
  ref:'Сильный ответ описывает конкретный процесс с цифрами, даёт готовый промпт по пяти элементам (роль, задача, контекст, критерии, формат), показывает пример результата и называет 2–3 критерия, по которым вы проверите качество перед использованием.'} }
function labResultHtml(a,b,st,lg='ru'){ return `<div class="panel pad lab-res"><div class="row" style="gap:22px;align-items:center"><div class="score-wrap"><div class="score-dial" style="--p:${a.score}"></div><div class="val"><div><b>${a.score}</b><span class="xs muted">${a.score>=70?T(lg,'passed'):T(lg,'failed')}</span></div></div></div>
  <div style="flex:1;min-width:220px">${a.scores.map(s=>`<div class="crit" style="grid-template-columns:150px 1fr 36px"><span class="muted xs">${esc(s.name)}</span>${UI.bar(s.score)}<span class="xs" style="text-align:right">${s.score}</span></div>`).join('')}</div></div>
  <p class="small t2" style="margin-top:14px">${esc(a.summary)}</p>${a.improvements?.length?`<div class="xs muted" style="margin-top:10px">${T(lg,'improve')}</div><ul class="small" style="margin:4px 0;padding-left:18px">${a.improvements.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
  <div class="row" style="margin-top:12px"><span class="xs muted">${T(lg,'attempt')} ${st.attempts.length} · ${a.by==='ai'?T(lg,'byAi'):T(lg,'byAuto')}</span><button class="btn sm" data-lab-ref>${T(lg,'compare')}</button></div>
  <div data-lab-refbox hidden><div class="ex-grid" style="margin-top:12px"><div class="ex"><span class="xs muted">${T(lg,'yours')}</span><pre style="white-space:pre-wrap;font-family:var(--f-code);font-size:12px;margin:0">${esc(a.text)}</pre></div><div class="ex good"><span class="xs" style="color:var(--ok)">${T(lg,'ref')}</span><pre style="white-space:pre-wrap;font-family:var(--f-code);font-size:12px;margin:0">${esc(b.ref)}</pre></div></div></div></div>` }
function heuristicGrade(b,text,lg='ru'){ const low=text.toLowerCase(); const len=text.trim().length;
  const scores=b.rubric.map(([name,w,d,kw])=>{ const hits=(kw||[]).filter(k=>low.includes(k.toLowerCase())).length; const need=Math.max(1,Math.ceil((kw||[]).length*.5));
    let sc=Math.round(25+60*Math.min(1,hits/need)+Math.min(15,len/60)); if(len<80) sc=Math.min(sc,35); return {name,score:Math.max(0,Math.min(100,sc)),w} });
  const total=Math.round(scores.reduce((a,s)=>a+s.score*s.w,0)/scores.reduce((a,s)=>a+s.w,0));
  const weak=scores.filter(s=>s.score<70).map(s=>{ const r=b.rubric.find(x=>x[0]===s.name); return `${s.name}: ${r[2].toLowerCase()}` });
  return {score:total,scores,summary:total>=70?T(lg,'gradeOk'):T(lg,'gradeLow'),improvements:weak.slice(0,4),by:'auto'} }
async function gradeLab(b,text,lg='ru'){
  if(AI.current.id==='mock') return heuristicGrade(b,text,lg);
  try{ const out=await AI.complete({tier:'default',system:`GRADE. Ты — строгий, но справедливый экзаменатор профессионального курса по работе с LLM. Оцени решение ученика по рубрике. Учитывай качество и применимость, а не только наличие слов. Задание: ${b.brief}\nВходные материалы: ${b.input}\nЧто сдать: ${b.deliver}\nРубрика: ${b.rubric.map(([n,w,d])=>`${n} (${w}%): ${d}`).join('; ')}\nЭталон (для ориентира, не требуй дословного совпадения): ${b.ref}\nВерни ТОЛЬКО JSON без markdown: {"scores":[{"name":string,"score":0-100}],"summary":string (2 предложения),"improvements":[string] (до 4 конкретных пунктов)}. ${lg==='en'?'Write summary and improvements in English; keep score names exactly as in the rubric.':'По-русски.'}`,messages:[{role:'user',content:text}]});
    const j=JSON.parse(out.replace(/```json|```/g,'').trim()); const scores=b.rubric.map(([n,w])=>{ const f=(j.scores||[]).find(s=>s.name===n)||(j.scores||[])[b.rubric.findIndex(r=>r[0]===n)]||{score:50}; return {name:n,score:Math.max(0,Math.min(100,Math.round(+f.score||0))),w} });
    const total=Math.round(scores.reduce((a,s)=>a+s.score*s.w,0)/scores.reduce((a,s)=>a+s.w,0)); return {score:total,scores,summary:j.summary||'',improvements:j.improvements||[],by:'ai'} }
  catch(e){ return heuristicGrade(b,text,lg) } }

