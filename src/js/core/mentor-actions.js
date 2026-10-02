/* ---------- методолог: системный промпт, действия, офлайн-режим ---------- */
function mentorSystem(){ const s=Store.get(); const sig=Signals.compute().map(x=>`${x[1]}: ${x[2]}`).join('; '); const p=s.plan; const pr=s.program;
  return `Ты — AI-методолог образовательной платформы AI Academy. Ты не объясняешь темы уроков (для этого есть наставник) — ты помогаешь с ПУТЁМ: стратегия обучения, темп, мотивация, привычки, как совместить учёбу с работой, что делать, когда застрял или выгорел. Опирайся на данные ниже, называй конкретные сигналы, давай 1–3 конкретных шага. Тон обратной связи, который выбрал ученик: ${s.plan?.answers?.feedback||'спокойно и по делу'}. Отвечай на языке вопроса, Markdown, до 180 слов.
Если уместно изменить программу — вставь в ответ одну метку действия, она станет кнопкой: [[pace:slow]], [[pace:normal]], [[pace:fast]], [[rebalance]] (перестроить план с сегодня), [[review]] (повторение), [[open:#/onboarding]] (изменить цели), [[open:#/plan]]. Не придумывай других меток. Не обещай того, чего платформа не умеет.
<память>\n${memoryText()||'нет данных'}\n</память>
<сигналы>${sig}</сигналы>
<план>${p?`Курсы: ${p.courses.map(x=>courseBy(x).title).join(' → ')}; неделя ${planWeekIndex(p).i+1} из ${p.weeks.length}; темп ${p.pace}; ${p.hours} ч/нед`:'нет плана'}</план>
${pr?`<программа>${pr.summary} Проекты: ${(pr.projects||[]).map(x=>x.title).join('; ')}</программа>`:''}
<предложения_системы>${adaptations().map(a=>a.title+' — '+a.why).join('; ')||'нет'}</предложения_системы>` }
function mentorOffline(){ const ad=adaptations(); const t=Store.get().plan?planToday():null;
  return `**Методолог работает без модели** — ниже выводы по вашим сигналам.\n\n${t?`- Сегодня по плану: ${t.study?`≈ ${t.budget} мин`:'день отдыха'}.\n`:''}${t?.behind?`- Отставание: ${t.behind} шаг.\n`:''}${ad.length?ad.map(a=>`- ${a.title}: ${a.why}. [[${a.act}]]`).join('\n'):'- Всё идёт по плану. Продолжайте в выбранном ритме.'}` }
const ACT_LABEL={'pace:slow':'Снизить темп','pace:normal':'Оптимальный темп','pace:fast':'Ускорить темп','rebalance':'Перестроить план','review':'Открыть повторение','open:#/onboarding':'Изменить цели','open:#/plan':'Открыть план','open:#/practice':'К практике'};
function actionize(html){ return html.replace(/\[\[(pace:(?:slow|normal|fast)|rebalance|review|open:#\/[\w\/?=&%-]*)\]\]/g,(m,a)=>`<button class="btn sm mentor-act" data-act="adapt" data-a="${a}" data-t="${esc(ACT_LABEL[a]||'Открыть')}" data-w="по совету методолога">${esc(ACT_LABEL[a]||'Открыть')}</button>`) }
const _tSys=Tutor.system.bind(Tutor), _tAsk=Tutor.ask.bind(Tutor);
Tutor.system=function(ctx){ if(ctx.role==='mentor') return mentorSystem(); const s=Store.get(); const L=ctx.lessonId?LESSONS[ctx.lessonId]:null; const en=L&&lessonLang(L)==='en';
  return _tSys(ctx)+`\n<что_известно_об_ученике>\n${memoryText()||'—'}\n</что_известно_об_ученике>\nТон обратной связи: ${s.plan?.answers?.feedback||'спокойно и по делу'}. Глубина объяснений: ${s.plan?.answers?.depth||'баланс'}.${en?'\nКурс идёт на английском: отвечай по-английски, если ученик не пишет на другом языке.':''}` };
Tutor.ask=async function(o){ Signals.log(o.ctx.role==='mentor'?'mentor':'tutor'); if(o.ctx.role==='mentor'&&AI.current.id==='mock') return mentorOffline(); return _tAsk(o) };
const _chatSuggest0=chatSuggest; chatSuggest=function(ctx){ return ctx.role==='mentor'?['Я отстаю — что делать?','Как не бросить на середине?','Подходит ли мне мой темп?','Какой проект сделать для портфолио?']:_chatSuggest0(ctx) };

