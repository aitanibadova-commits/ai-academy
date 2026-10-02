/* core/lessons.js — Модель урока: блоки, этапы (фазы), шаги теории, тесты, длительность этапов. */
/* ---------- Lesson content (LessonBlock[]) ---------- */
function lessonBlocks(L){
  const custom=Store.get().customLessons[L.id]; if(custom) return custom;
  if(isPro(L)) return proBlocks(L);
  if(lessonLang(L)==='en') return genericBlocksEn(L);
  const c=courseBy(L.course)||{models:['Claude'],title:''};
  const B=[];
  B.push({type:'videos',list:[],q:L.title+' нейросеть '+(c.models[0]||'')});
  const special={
    'Что такое AI':['Искусственный интеллект в этом курсе — это языковые и мультимодальные модели, которые продолжают текст, анализируют файлы и выполняют действия через инструменты.','Модель не «знает» ответ как база данных — она предсказывает наиболее вероятное продолжение, опираясь на закономерности из обучения и на то, что вы дали ей в запросе. Отсюда два следствия: качество ответа сильно зависит от вашего запроса, а факты нужно проверять.'],
    'Как работают LLM':['Большая языковая модель читает текст как последовательность токенов и шаг за шагом предсказывает следующий. Всё «понимание» — это результат обучения на огромных объёмах текста и последующей настройки на полезные ответы.','Практический вывод: модель лучше справляется с задачами, где вы описали, что считается хорошим результатом.'],
    'Context Window':['Контекстное окно — объём текста, который модель видит одновременно: системные инструкции, ваш промпт, файлы и история диалога.','Когда контекст переполняется, ранние детали теряются. Сдвиньте ползунок ниже, чтобы увидеть, что помещается в окно.'],
    'Tokens':['Модель считает не слова, а токены — фрагменты текста. В английском токен в среднем около ¾ слова, в русском токенов на слово обычно больше.','Токены определяют стоимость запросов к API и то, сколько текста поместится в контекст. Введите текст в счётчик ниже.'],
    'Limitations':['Главные ограничения: галлюцинации (уверенные, но неверные ответы), устаревшие знания после даты обучения, ошибки в точных вычислениях и чувствительность к формулировке.','Правило: чем выше цена ошибки, тем строже проверка — источники, пересчёт, второй взгляд человека.'],
    'Prompt Engineering':['Хороший промпт отвечает на четыре вопроса: кто выполняет задачу (роль), что нужно сделать (задача), что модели нужно знать (контекст) и как выглядит результат (формат).','Ниже — шаблон. Скопируйте его и попробуйте в тренажёре промптов: система оценит структуру, ясность, контекст, ограничения, формат и конкретику.']
  };
  const paras=special[L.title]||[`В этом уроке разбираем тему «${L.title}» на реальной рабочей задаче. Сначала — зачем это нужно и где даёт эффект, затем — пошаговый разбор с ${c.models[0]}, и в конце — короткое самостоятельное задание.`,
    `Ключевая идея: результат зависит не от «волшебной фразы», а от того, насколько ясно вы описали задачу, контекст и критерии качества. Мы будем каждый раз проверять ответ модели по этим критериям.`];
  B.push({type:'text',heading:L.title,paras});
  if(L.title==='Tokens') B.push({type:'interactive',widget:'tokens'});
  if(L.title==='Context Window') B.push({type:'interactive',widget:'context'});
  if(L.kind==='interactive'&&!special[L.title]) B.push({type:'interactive',widget:'compare'});
  B.push({type:'prompt',title:'Шаблон для этого урока',text:`Ты — {{роль}}.\nЗадача: ${L.title.toLowerCase()} для {{ситуация}}.\nКонтекст: {{контекст}}\nФормат: список из 5 пунктов, каждый — действие и ожидаемый результат.`});
  if(c.cat==='dev'||c.cat==='analytics') B.push({type:'code',lang:c.cat==='dev'?'typescript':'sql',code:c.cat==='dev'?`// Запрос к AI через слой провайдеров платформы\nconst answer = await ai.complete({\n  system: "Ты — senior-разработчик. Отвечай кодом и кратким объяснением.",\n  messages: [{ role: "user", content: task }],\n});`:`-- Выручка по когортам\nSELECT date_trunc('month', first_order) AS cohort,\n       COUNT(DISTINCT user_id) AS users,\n       SUM(revenue) AS revenue\nFROM orders_by_user\nGROUP BY 1\nORDER BY 1;`});
  B.push({type:'quiz',q:`Что сильнее всего повышает качество ответа в теме «${L.title}»?`,opts:['Длинный промпт','Чёткая задача, контекст и формат результата','Вежливые формулировки','Повторить запрос несколько раз'],a:1});
  B.push({type:'checklist',title:'Перед следующим уроком',items:['Посмотрел пример и повторил его','Сохранил шаблон промпта','Выполнил мини-задание']});
  B.push(genericLab(L));
  if(L.idx===0) B.push({type:'download',files:[['Конспект урока.pdf','240 КБ'],['Шаблоны промптов.md','12 КБ']]});
  return B;
}
const BLOCK_TYPES=['text','video','image','interactive','quiz','code','prompt','simulator','ai-task','assignment','download','checklist'];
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
function quizByKey(k){ const [lid,bi]=k.split(':'); const L=LESSONS[lid]; if(!L) return null; const b=lessonBlocks(L)[+bi]; return b&&b.type==='quiz'?{L,b}:null }
/* ---------- Exams ---------- */
const EXAM_PASS=70;
/* examCount: число вопросов экзамена без загрузки контента (для страницы курса) */
const examCount=m=>EXAM_META[m]??examQuestions(m).length;
function examQuestions(mi){ const c=courseBy('ai-foundations'); const mods=mi==='final'?c.modules.slice(0,5):[c.modules[+mi-1]]; const qs=[];
  mods.forEach(m=>m.lessons.forEach(L=>{ const P=isPro(L)?proData(L):null; P&&P.quiz.forEach((q,qi)=>qs.push({L,q,qi})) }));
  let pool=qs; if(mi==='final'){ pool=qs.filter((_,k)=>k%2===0).slice(0,25) } return pool }
function buildSlides(L){ const B=lessonBlocks(L); const c=findCourse(L.course); const S=[]; const lg=lessonLang(L);
  const lead=B.find(b=>b.type==='lead'); S.push({k:'title',h:lTitle(L),sub:cTitle(c),say:lead?lead.text:(B.find(b=>b.type==='text')?.paras[0]||lTitle(L))});
  B.forEach(b=>{ if(b.type==='section') S.push({k:'point',h:b.h,bul:splitSent(b.p).slice(0,3),say:b.p});
    if(b.type==='text') b.paras.forEach(p=>S.push({k:'point',h:b.heading||L.title,bul:splitSent(p).slice(0,3),say:p}));
    if(b.type==='case') S.push({k:'case',h:b.title,bul:[[T(lg,'before'),b.before],[T(lg,'did'),b.after],[T(lg,'result'),b.result]],say:T(lg,'caseSay',{t:b.title,b:b.before,a:b.after,r:b.result})});
    if(b.type==='mistakes') S.push({k:'list',h:T(lg,'mistakes'),bul:b.items,say:T(lg,'mistakes')+'. '+b.items.map(x=>x.replace(/\.?$/,'.')).join(' ')}) });
  S.push({k:'end',h:T(lg,'endH'),bul:T(lg,'endB'),say:T(lg,'endSay')});
  return S }
/* =========================================================
   УРОК ПО ЭТАПАМ: Цели → Видеоурок → Теория → Проверка → Тренажёр → Лабораторная → Итоги
   ========================================================= */
const THEORY_TYPES=['section','text','interactive','case','mistakes','tpl','prompt','code','checklist','image','download','assignment','simulator'];
/* v7: этапы хранятся по ключу (урок может иметь 5–9 этапов в своём порядке); старые массивы читаются как раньше */
const LEGACY_PH=['intro','video','theory','check','practice','lab','summary'];
const phMap=id=>{ const s=Store.get(); const m={...((s.phk||{})[id]||{})}; ((s.phases||{})[id]||[]).forEach((v,k)=>{ if(v&&LEGACY_PH[k]) m[LEGACY_PH[k]]=1 }); return m };
const setPhase=(id,k)=>{ const key=typeof k==='number'?LEGACY_PH[k]:k; if(!key||phMap(id)[key]) return; Store.set(s=>({phk:{...(s.phk||{}),[id]:{...phMap(id),[key]:1}}})); window.__l7upd&&window.__l7upd() };
function quizStats(L){ const B=lessonBlocks(L); let n=0,ok=0,ans=0; B.forEach((b,bi)=>{ if(b.type==='quiz'){ n++; const v=Store.get().quiz[L.id+':'+bi]; if(v!==undefined) ok++; if((Store.get().qAns||{})[L.id+':'+bi]!==undefined) ans++ } }); return {n,ok,ans,need:Math.ceil(n*2/3)} }
function genericBlocksEn(L){ const c=courseBy(L.course)||{models:['Claude'],cat:''}; const t=lTitle(L,'en'); const B=[];
  B.push({type:'videos',list:[],q:t+' AI '+(c.models[0]||'')});
  B.push({type:'text',heading:t,paras:[`In this lesson we work through “${t}” on a real work task. First — why it matters and where it pays off, then a step-by-step walkthrough with ${c.models[0]}, and finally a short hands-on assignment.`,'The key idea: results depend not on a “magic phrase” but on how clearly you describe the task, the context and the quality criteria. Each time, we will check the model’s answer against those criteria.']});
  B.push({type:'prompt',title:'Template for this lesson',text:`You are a {{role}}.\nTask: ${t.toLowerCase()} for {{situation}}.\nContext: {{context}}\nFormat: a list of 5 items, each an action and its expected result.`});
  B.push({type:'quiz',q:`What most improves the quality of an answer on “${t}”?`,opts:['A long prompt','A clear task, context and result format','Polite wording','Repeating the request several times'],a:1,ex:'Context and format matter more than length.'});
  B.push({type:'checklist',title:'Before the next lesson',items:['Watched the example and repeated it','Saved the prompt template','Completed the mini-assignment']});
  B.push({type:'lab',title:'Apply it to your own task',brief:`Apply “${t}” to a real task from your work: describe the situation, the AI-assisted solution and how you will check the result.`,input:'Your work context (anonymize confidential data).',deliver:'The task, a prompt or sequence of steps, an example of the expected result, review criteria.',
    rubric:[['Specificity',30,'A real task, data, constraints',['company','client','data','our','we']],['Solution structure',25,'Role, task, context, format or steps',['you are','task','format','context','step']],['Verifiability',25,'Quality criteria and how to check',['criteri','check','metric','test']],['Applicability',20,'Can be put to use right away',['implement','use','week','today']]],
    ref:'A strong answer describes a concrete process with numbers, gives a ready prompt with all five elements (role, task, context, criteria, format), shows an example result and names 2–3 criteria you will use to check quality before relying on it.'});
  return B }
/* lessonType: short | practical | deep | capstone. До загрузки контента — из LESSON_META. */
function lessonType(L){ if(!isPro(L)) return 'short'; const M=LESSON_META[L.id]; if(M&&!PRO[L.title]) return (lessonLang(L)==='en'&&M.typeEn)||M.type; if(PRO[L.title]?.lab?.capstone) return 'capstone'; return [1,2].includes(L.module)?'practical':'deep' }
/* состав и порядок этапов зависят от урока: короткие — 5, практические — практика до теории, глубокие — 9 */
/* PHASES_FOR: этапы урока по его типу. До загрузки контента — из LESSON_META. */
function PHASES_FOR(L){ const M=LESSON_META[L.id]; if(M&&!PRO[L.title]) return ((lessonLang(L)==='en'&&M.phasesEn)||M.phases).slice(); const t=lessonType(L);
  if(t==='capstone') return ['intro','theory','deep','practice','lab','summary'];
  if(t==='practical') return ['intro','practice','video','theory','deep','check','lab','summary'];
  if(t==='deep') return ['intro','video','theory','deep','podcast','check','practice','lab','summary'];
  const hasLab=lessonBlocks(L).some(b=>b.type==='lab'); return hasLab&&L.kind!=='video'?['intro','video','theory','check','lab','summary']:['intro','video','theory','check','summary'] }
const PH_DEF={intro:['Старт','Start'],video:['Видеоурок','Video lesson'],theory:['Теория','Theory'],deep:['Глубже','Go deeper'],podcast:['Подкаст','Podcast'],check:['Проверка','Check'],practice:['Тренажёр','Practice'],lab:['Лабораторная','Lab'],summary:['Итоги','Wrap-up']};
const phName=(L,k)=>k==='practice'&&lessonType(L)==='practical'?tx('Попробуйте сами','Try it first'):tx(...PH_DEF[k]);
function theorySteps(L){ const P=isPro(L)?proData(L):null, X=proX(L), out=[];
  if(!P) return [{k:'blocks',h:tx('Материал урока','Lesson material')}];
  P.s.forEach(([h,p],i)=>out.push({k:'sec',h,p,ref:'s'+i,micro:X&&i<4?X.micro[i]:null,mi:i}));
  if(X) X.sx.forEach(([h,p],i)=>out.push({k:'sec',h,p,ref:'x'+i,micro:X.micro[4+i],mi:4+i,x:1}));
  if(P.widget) out.splice(Math.min(2,out.length),0,{k:'widget',h:tx('Попробуйте руками','Try it hands-on'),w:P.widget,ref:'w'});
  if(P.cs) out.push({k:'case',h:tx('Кейс: ','Case: ')+P.cs.title,ref:'case'});
  out.push({k:'tools',h:tx('Ошибки и рабочие шаблоны','Mistakes & working templates'),ref:'tools'});
  return out }
const secRef=sec=>sec<4?'s'+sec:'x'+(sec-4);
function subByRef(L,ref){ const st=theorySteps(L); if(/^\d+$/.test(ref)) return Math.min(+ref,st.length-1); const k=st.findIndex(s=>s.ref===ref); return k<0?0:k }
/* ориентировочное время этапов, нормированное к длительности урока */
function phaseRaw(L){ const X=proX(L), P=isPro(L)?proData(L):null; const pod=podTimeline(podLines(L)); return {intro:3,video:Math.max(3,Math.round(Deck.build(L).length*.45)),theory:P?(P.s.length+(X?2:0))*2.2+(P.cs?2:0)+3:6,deep:X?5:3,podcast:Math.max(3,Math.round(pod[pod.length-1]/60)),check:Math.max(2,Math.round(quizStats(L).n*.9)),practice:7,lab:P?.lab?.capstone?50:12,summary:3} }
function phaseWeights(L){ const X=proX(L), P=isPro(L)?proData(L):null; const ks=PHASES_FOR(L);
  const raw=phaseRaw(L);
  const sum=ks.reduce((a,k)=>a+(raw[k]||4),0), f=L.mins/sum; return Object.fromEntries(ks.map(k=>[k,Math.max(1,Math.round((raw[k]||4)*f))])) }
function phaseTakeaways(L,k){ const X=proX(L), P=isPro(L)?proData(L):null; const first=t=>splitSent(t)[0]||t;
  if(!P) return [tx('Этап пройден — всё, что вы сделали, сохранено в уроке.','Step done — everything you did is saved in the lesson.')];
  if(k==='intro') return (X?.learn||P.s.map(x=>x[0])).slice(0,2);
  if(k==='video'||k==='theory') return P.s.slice(0,2).map(([h,p])=>`${h}: ${first(p)}`);
  if(k==='deep') return X?[first(X.why[0]),`${X.edge[0][0]} — ${first(X.edge[0][1])}`]:[];
  if(k==='podcast') return X?[X.pod[X.pod.length-1][1]]:[];
  if(k==='check'){ const s=quizStats(L); return [tx(`Верных ответов: ${s.ok} из ${s.n}.`,`Correct answers: ${s.ok} of ${s.n}.`),tx('Вопросы с ошибками вернутся в интервальном повторении.','Questions you missed will come back in spaced review.')] }
  if(k==='practice'){ const r=(Work.get(L.id).runs||[]).length; return [r?tx(`Запусков в тренажёре: ${r}. Все версии промпта сохранены.`,`Practice runs: ${r}. Every prompt version is saved.`):tx('Черновик промпта сохранён — его можно взять в лабораторную одной кнопкой.','Your prompt draft is saved — pull it into the lab with one click.')] }
  if(k==='lab'){ const b=(Store.get().labs||{})[L.id]?.best; return b!=null?[tx(`Лучший балл лабораторной: ${b}/100.`,`Best lab score: ${b}/100.`)]:[] }
  return [] }
