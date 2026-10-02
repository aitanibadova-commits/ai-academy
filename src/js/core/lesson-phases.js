/* ---------- Этапы урока: состав, теория по шагам, длительность этапов, итоги (ленивая группа «lesson») ---------- */
/* состав и порядок этапов зависят от урока: короткие — 5, практические — практика до теории, глубокие — 9 */
function PHASES_FOR(L){ const t=lessonType(L);
  if(t==='capstone') return ['intro','theory','deep','practice','lab','summary'];
  if(t==='practical') return ['intro','practice','video','theory','deep','check','lab','summary'];
  if(t==='deep') return ['intro','video','theory','deep','podcast','check','practice','lab','summary'];
  const hasLab=lessonBlocks(L).some(b=>b.type==='lab'); return hasLab&&L.kind!=='video'?['intro','video','theory','check','lab','summary']:['intro','video','theory','check','summary'] }

/* ---------- Режим урока ----------
   «Простой» — только главное: старт, видео/слайды, теория, проверка, итоги; боковые панели (программа курса,
   наставник, заметки, ресурсы), подкаст, тренажёр и лабораторная скрыты. «Продвинутый» — все этапы и панели (как раньше).
   По умолчанию: простой для тех, кто ещё не прошёл ни одного урока; для остальных — продвинутый (привычный вид).
   Переключатель — в шапке урока; выбор запоминается (Store.lessonMode). Итоговый проект (capstone) всегда целиком. */
const LessonMode={ get(){ const s=Store.get(); if(s.lessonMode) return s.lessonMode; const m=Object.keys(s.done||{}).length?'advanced':'simple'; Store.set({lessonMode:m}); return m },
  simple(){ return this.get()==='simple' }, set(m){ Store.set({lessonMode:m}); Signals.log('lesson_mode',{m}) } };
const SIMPLE_KEYS=['intro','video','theory','check','summary'];
/** lessonKeys(L) — этапы урока с учётом режима (PHASES_FOR — полный состав) */
function lessonKeys(L){ const all=PHASES_FOR(L); if(!LessonMode.simple()||lessonType(L)==='capstone') return all; const k=all.filter(x=>SIMPLE_KEYS.includes(x)); return k.length>=3?k:all }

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
