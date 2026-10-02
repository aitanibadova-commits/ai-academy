/* =========================================================
   ПЛАН ОБУЧЕНИЯ: сборка плана из ответов онбординга (данные анкеты — data/onboarding.js)
   =========================================================

/**
 * buildPlan(answers, pace) — детерминированно собирает учебный план из ответов онбординга.
 * Шаги:
 *  1. Каждый курс получает баллы: цель (GOALS) ×3, роль (ROLE_MAP) ×2, желаемый результат (OUTCOME_MAP) ×2.
 *  2. Опыт (ответ answers.exp): новичкам (индекс ≤2) обязательно «AI-основы»; опытным (≥3) — без основ,
 *     плюс промпт-инжиниринг; продвинутым (≥4) — агенты.
 *  3. Часы в неделю = ответ answers.time × темп (slow 0.65 / normal 1 / fast 1.5) → 2–4 курса.
 *  4. Курсы упорядочиваются: основы → промпты → прочее → агенты в конце.
 *  5. Элементы (уроки, практика через модуль, проект курса) раскладываются по неделям
 *     так, чтобы сумма минут недели не превышала недельного бюджета.
 * Инварианты: всегда хотя бы один курс; план не зависит от AI (работает офлайн);
 * created сохраняется при перестройке плана, updated = сегодня.
 * Возвращает {answers, pace, hours, courses, weeks:[{items,mins}], reasons, skills, created, updated}.
 */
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
const fmtDate=d=>d.toLocaleDateString('ru-RU',{day:'numeric',month:'long'});

