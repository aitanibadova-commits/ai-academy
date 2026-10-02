/* core/plan.js — Учебный план и программа: сборка плана по ответам, «сегодня по плану», повторение, память наставника. */
function buildPlan(a,pace='normal'){
  const score={}; const add=(arr,w)=>arr.forEach(s=>score[s]=(score[s]||0)+w);
  (a.goals||[]).forEach(g=>{ const G=GOALS.find(x=>x[0]===g); G&&add(G[2],3) });
  add(ROLE_MAP[a.role]||[],2); add(OUTCOME_MAP[a.outcome]||[],2);
  const expI=ONBOARDING[2].options.findIndex(o=>o[0]===a.exp);
  if(expI<=2) score['ai-foundations']=(score['ai-foundations']||0)+100;
  if(expI>=3){ delete score['ai-foundations']; add(['prompt-engineering'],3) }
  if(expI>=4) add(['ai-agents'],3);
  const hours=(TIME_OPTS.find(t=>t[0]===a.time)||TIME_OPTS[1])[1]*({slow:.65,normal:1,fast:1.5}[pace]);
  const n=hours<=2.5?2:hours>=7?4:3;
  let courses=Object.entries(score).sort((x,y)=>y[1]-x[1]).map(x=>x[0]).filter(s=>courseBy(s)).slice(0,n);
  if(!courses.length) courses=['ai-foundations','prompt-engineering'];
  const order=['ai-foundations','prompt-engineering']; courses.sort((x,y)=>{ const ix=order.indexOf(x), iy=order.indexOf(y); if(x==='ai-agents') return 1; if(y==='ai-agents') return -1; return (ix<0?9:ix)-(iy<0?9:iy) });
  const budget=hours*60; const items=[];
  courses.forEach(slug=>{ const c=courseBy(slug);
    c.modules.forEach((m,mi)=>{ m.lessons.forEach(l=>items.push({t:'lesson',id:l.id,title:l.title,mins:Math.max(15,Math.round(c.hours*60*.7/c.lessonCount)),course:slug})); /* урок + тест + задание, по нормативу курса */
      const pr=PRACTICE.find(p=>p.course===slug&&!items.some(i=>i.id===p.id)); if(pr&&mi%2===1) items.push({t:'practice',id:pr.id,title:pr.title,mins:pr.mins,course:slug}) });
    const pj=PROJECTS.find(p=>p.course===slug); if(pj) items.push({t:'project',id:pj.id,title:pj.title,mins:120,course:slug});
  });
  const weeks=[]; let w={items:[],mins:0};
  items.forEach(it=>{ if(w.mins+it.mins>budget&&w.items.length){ weeks.push(w); w={items:[],mins:0} } w.items.push(it); w.mins+=it.mins }); if(w.items.length) weeks.push(w);
  const reasons={}; courses.forEach(s=>{ reasons[s]=(a.goals||[]).filter(g=>{const G=GOALS.find(x=>x[0]===g);return G&&G[2].includes(s)}) });
  const skills=[...new Set(courses.flatMap(s=>courseBy(s).skills))];
  return {answers:a,pace,hours:Math.round(hours*10)/10,courses,weeks,reasons,skills,created:Store.get().plan?.created||today(),updated:today()};
}
function planWeekIndex(p){ const d=Store.get().done, pr=Store.get().practice, pf=Store.get().portfolio;
  const isDone=it=>it.t==='lesson'?!!d[it.id]:it.t==='practice'?!!pr[it.id]:pf.some(x=>x.id===it.id);
  const i=p.weeks.findIndex(w=>w.items.some(it=>!isDone(it))); return {i:i<0?p.weeks.length-1:i,isDone} }
function nextPlanItem(){ const p=Store.get().plan; if(!p) return null; const {isDone}=planWeekIndex(p); for(const w of p.weeks) for(const it of w.items) if(!isDone(it)) return it; return null }
const itemHref=it=>it.t==='lesson'?`#/lesson/${it.id}`:it.t==='practice'?`#/practice/${it.id}`:`#/projects/${it.id}`;
/* ---------- Review (интервальное повторение ошибок) ---------- */
const BOX_DAYS=[1,3,7,14,30];
function reviewAdd(key){ Store.set(s=>({review:{...(s.review||{}),[key]:{box:0,due:addDays(1)}}})) }
function reviewDue(){ const r=Store.get().review||{}; return Object.entries(r).filter(([,v])=>v.due<=today()).map(([k])=>k) }
/* writePlan: сохранить план и записать курсы плана как начатые */
/* savePlan: сохранить план; если план меняют вне онбординга — предложить «Отменить» */
function savePlan(p){ const prev=Store.get().plan; const r=writePlan(p); if(prev&&prev.answers&&location.hash.indexOf('onboarding')<0&&location.hash.indexOf('fresh=1')<0) setTimeout(()=>undoToast(tx('План изменён','Plan updated'),()=>{ writePlan(prev); Router.render.keepScroll=true; Router.render() }),350); return r }
function writePlan(p){ Store.set(s=>({plan:p,enrolled:{...Object.fromEntries(p.courses.map(c=>[c,today()])),...(s.enrolled||{})}})) }
/* ---------- Автоматизация: сегодня по плану, отставание, уведомления ---------- */
function planToday(){ const p=Store.get().plan; if(!p) return null; const {isDone}=planWeekIndex(p); const days=p.answers.days||[]; const dn=['Вс','Пн','Вт','Ср','Чт','Пт','Сб'][new Date().getDay()];
  const study=!days.length||days.includes(dn); const budget=Math.round(p.hours*60/Math.max(1,days.length||3)); const items=[]; let m=0;
  for(const w of p.weeks) for(const it of w.items){ if(isDone(it)) continue; if(m>=budget&&items.length) break; items.push(it); m+=it.mins } 
  const since=Math.floor((Date.now()-new Date(p.created).getTime())/864e5); const expected=Math.min(p.weeks.length-1,Math.floor(since/7)); const cw=planWeekIndex(p).i;
  const behind=cw<expected?p.weeks.slice(cw,expected).reduce((a,w)=>a+w.items.filter(x=>!isDone(x)).length,0):0;
  return {study,budget,items:items.slice(0,4),behind,dn} }
/* ---------- программа: AI-методолог + детерминированная основа ---------- */
function templateProgram(A,plan){ const ind=A.industry||'', role=(A.role||'').toLowerCase(); const tasks=A.tasks||[];
  const courses=plan.courses.map(s=>courseBy(s).title);
  return {by:'template',summary:`${role?`Программа для роли «${role}»${ind?` в сфере «${ind}»`:''}.`:'Базовая программа — пройдите полный опрос, и методолог сделает её точнее под вашу работу.'} Начинаем с основ работы с моделями, затем — ваши ключевые задачи: ${tasks.slice(0,3).join(', ').toLowerCase()||'рабочие сценарии'}. Итог — ${String(A.outcome||'рабочая AI-система').toLowerCase()}.`,
    focus:[...(A.goals||[]).slice(0,3)],rhythm:`${A.time||'30 минут в день'}, ${(A.days||[]).join(', ')||'3 дня в неделю'}, ${String(A.when||'в удобное время').toLowerCase()}. Одно занятие — ${A.session||'20–30 минут'}.`,
    projects:[{title:A.taskText?'Ваш первый проект':'Проект по вашей главной задаче',brief:A.taskText||`Автоматизировать задачу «${(tasks[0]||'отчёты').toLowerCase()}»${ind?` в сфере «${ind}»`:''}: промпт, шаблон, проверка качества, измеренный эффект.`},{title:'Итоговый проект',brief:`${A.outcome||'AI-система для вашей работы'}: документ с процессом «до/после», промптами и метриками.`}],
    examples:(tasks.length?tasks:['Отчёты','Письма и переписка']).slice(0,4).map(t=>({topic:t,example:`${t}${ind?` в сфере «${ind}»`:''}: ${role?`роль «${role}», `:''}реальные данные вашей команды, формат результата — под того, кто будет его читать.`})),
    tips:[A.obstacle==='Бросаю на середине'?'Каждое занятие заканчивайте на действии: сохраните промпт или сдайте лабораторную — так легче вернуться.':'Начинайте занятие с 2 минут повторения — это разогревает память.',A.obstacle==='Нет своих задач для практики'?'В каждом уроке есть готовые материалы — но попробуйте хотя бы раз в неделю подставить свою задачу.':'Раз в неделю переносите одну технику из курса в реальную задачу.',A.sensitive==='Да, постоянно'?'Перед любым запросом обезличивайте данные — шаблон есть в уроке про безопасность.':'Держите личную библиотеку удачных промптов.'],
    firstWeek:`Пройти ${plan.weeks[0]?.items.length||5} шагов первой недели: ${courses[0]}.`,courses};
}
async function generateProgram(A,plan){ const base=templateProgram(A,plan); if(AI.current.id==='mock') return base;
  try{ const out=await Promise.race([AI.complete({tier:'default',system:'',messages:[{role:'user',content:`PROGRAM. Ты — AI-методолог образовательной платформы. Составь УНИКАЛЬНУЮ программу для конкретного человека по его ответам. Пиши по-русски, конкретно, с примерами из его отрасли и роли, без общих слов.
Ответы опроса: ${JSON.stringify(A)}
Курсы и порядок, которые подобрала платформа: ${plan.courses.map(s=>courseBy(s).title).join(' → ')}; недель: ${plan.weeks.length}; часов в неделю: ${plan.hours}.
Верни ТОЛЬКО JSON без markdown:
{"summary": "3 предложения: для кого программа, логика пути, итог",
 "focus": ["3 фокусных навыка"],
 "rhythm": "ритм занятий с учётом времени, дней и того, что мешает",
 "projects": [{"title":"…","brief":"2 предложения, на его реальной задаче"},{"title":"…","brief":"…"}],
 "examples": [{"topic":"тема курса","example":"конкретный пример применения в его работе"}] (4 шт.),
 "tips": ["3 совета против его главного препятствия и с учётом мотивации"],
 "firstWeek": "цель первой недели одним предложением"}`}]}),new Promise((_,r)=>setTimeout(()=>r('timeout'),30000))]);
    const j=JSON.parse(String(out).replace(/```json|```/g,'').trim()); if(!j.summary) throw 0; return {...base,...j,by:'ai'} }catch(e){ return base } }
/* ---------- память: что AI знает обо мне ---------- */
function memoryFromAnswers(A){ const f=[]; const add=(t)=>t&&f.push({id:'o_'+hash(t).toString(36),text:t,src:'опрос',date:today()});
  add(A.role&&`Работает как: ${A.role}${A.industry?`, отрасль — ${A.industry}`:''}${A.team?`, команда: ${A.team.toLowerCase()}`:''}`);
  add(A.goals?.length&&`Цели: ${A.goals.join(', ').toLowerCase()}`); add(A.outcome&&`Хочет через 3 месяца: ${A.outcome.toLowerCase()}`); add(A.motivation&&`Мотивация: ${A.motivation.toLowerCase()}`);
  add(A.deadline&&A.deadline!=='Нет, учусь для себя'&&`Срок: ${A.deadline.toLowerCase()}`); add(A.tasks?.length&&`Больше всего времени занимают: ${A.tasks.join(', ').toLowerCase()}`);
  add(A.taskText&&`Первая задача для AI: ${A.taskText}`); add(A.stack?.length&&`Стек: ${A.stack.join(', ')}`); add(A.channels?.length&&`Каналы: ${A.channels.join(', ')}`); add(A.sales&&`Продажи: ${A.sales}`);
  add(A.sensitive==='Да, постоянно'&&'Постоянно работает с конфиденциальными данными — важна безопасность');
  add(A.exp&&`Опыт с AI: ${A.exp.toLowerCase()}${A.promptSkill?`, уверенность в промптах ${A.promptSkill}/5`:''}`); add(A.tools?.length&&`Пользовался: ${A.tools.join(', ')}`);
  add(A.code&&`Программирование: ${A.code.toLowerCase()}`); add(A.english&&`Английский: ${A.english.toLowerCase()}`);
  add(A.format?.length&&`Предпочитает: ${A.format.join(', ').toLowerCase()}; глубина — ${(A.depth||'баланс').toLowerCase()}`); add(A.practiceStyle&&`Лучше запоминает: ${A.practiceStyle.toLowerCase()}`);
  add(A.feedback&&`Обратная связь: ${A.feedback.toLowerCase()}`); add(A.time&&`Время: ${A.time}; дни: ${(A.days||[]).join(', ')}; ${String(A.when||'').toLowerCase()}; занятие ${A.session||''}`);
  add(A.obstacle&&A.obstacle!=='Ничего не мешает'&&`Обычно мешает: ${A.obstacle.toLowerCase()}`); return f }
function mergeMemory(old,fresh){ const keep=old.filter(m=>m.src!=='опрос'); const ids=new Set(keep.map(m=>m.id)); return [...fresh.filter(f=>!ids.has(f.id)),...keep] }
function memoryText(){ return (Store.get().memory||[]).slice(0,30).map(m=>'- '+m.text).join('\n') }
