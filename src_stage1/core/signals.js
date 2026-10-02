/* core/signals.js — Сигналы обучения и адаптация: счётчики событий, рекомендации методолога, уведомления. */
/* planNotifications: напоминания по учёбе (повторение, отставание, план на сегодня, экзамены, серия) */
function planNotifications(){ const s=Store.get(), out=[]; if(!Auth.user) return out; const d=reviewDue().length; if(d) out.push(['↻',`Повторение: ${d} карточ.`,'Пара минут закрепят материал','#/review']);
  const t=planToday(); if(t?.behind) out.push(['⚠',`Отставание от плана: ${t.behind} шаг.`,'Перестройте план с сегодняшнего дня',t.behind>=3?'#/dashboard':'#/plan']);
  if(t?.study&&t.items[0]) out.push(['▶',`Сегодня по плану: ${itemTitle(t.items[0])}`,`≈ ${t.budget} мин на сегодня`,itemHref(t.items[0])]);
  const c=courseBy('ai-foundations'); c.modules.slice(0,5).forEach((m,mi)=>{ if(m.lessons.every(l=>s.done[l.id])&&!(s.exams||{})[mi+1]?.passed) out.push(['✎',`Экзамен модуля ${mi+1} открыт`,m.title,'#/exam/'+(mi+1)]) });
  if(streak()>0&&!s.activity[today()]) out.push(['◉',`Сохраните серию: ${streak()} дн.`,'Один урок или повторение сегодня','#/dashboard']);
  return out }
/* notifications: колокольчик — учёба + новые видео к урокам + безопасность и хранилище (самые важные — сверху) */
function notifications(){ const list=planNotifications();
  { const w=Store.get().sig?.notifyVideo||[]; w.forEach(lid=>{ if(!(lid in MediaStore.shared)) MediaStore.loadShared(lid); const sh=MediaStore.shared[lid]; if(sh?.video?.id&&LESSONS[lid]) list.unshift(['▶',tx('Вышло видео к уроку','A lesson video is out'),lTitle(LESSONS[lid]),'#/lesson/'+lid+'?p=video&tab=video']) }); }
  (Store.get().secNotices||[]).filter(n=>n.t>Date.now()-14*864e5).forEach(n=>list.unshift(['🛡','Безопасность',n.text,'#/account?tab=security'])); if((Store.get().storageWarn||0)>.8) list.unshift(['▤','Хранилище почти заполнено',`Занято ${Math.round(Store.get().storageWarn*100)}% — очистите кэш видео`,'#/account?tab=storage']);
  return list }
/* ---------- сигналы обучения ---------- */
const Signals={
  /* log: записывает событие обучения в state.sig (счётчики) и в журнал IndexedDB.
     Сначала — счётчики режимов урока (медленный режим, заметки, микро-проверки), затем общие счётчики,
     в конце — для лабораторной показывается «Отменить» (снимок кладёт bindLab в window.__labSnap). */
  log(type,data={}){ if(type==='slow_mode_on'){ const s=Store.get(); Store.set({sig:{...(s.sig||{}),slowLog:[...((s.sig||{}).slowLog||[]),today()].slice(-40)}}) } if(type==='note_at_timestamp'){ const s=Store.get(); Store.set({sig:{...(s.sig||{}),tsNotes:((s.sig||{}).tsNotes||0)+1}}) } if(type==='micro_bad'||type==='micro_ok'){ const s=Store.get(); const g=s.sig||{}; Store.set({sig:{...g,[type==='micro_ok'?'mOk':'mBad']:(g[type==='micro_ok'?'mOk':'mBad']||0)+1}}) }
    const s=Store.get(); const sig={...(s.sig||{})}; const h=new Date().getHours(), dow=new Date().getDay();
    sig.events=(sig.events||0)+1; sig.hours={...(sig.hours||{}),[h]:((sig.hours||{})[h]||0)+1}; if(dow===0||dow===6) sig.weekend=(sig.weekend||0)+1;
    const inc=k=>sig[k]=(sig[k]||0)+1;
    ({quiz_ok:()=>inc('qOk'),quiz_bad:()=>inc('qBad'),lab:()=>{ inc('labs'); sig.labSum=(sig.labSum||0)+(data.score||0) },run:()=>inc('runs'),skip_video:()=>inc('skipVideo'),skip_practice:()=>inc('skipPractice'),video_done:()=>inc('videoDone'),tutor:()=>inc('tutorQs'),mentor:()=>inc('mentorQs'),review_ok:()=>inc('revOk'),review_bad:()=>inc('revBad'),exam:()=>{ inc('exams'); if(data.passed) inc('examsPassed') },focus:()=>inc('focus'),podcast:()=>inc('podcast'),lesson_time:()=>{ sig.lessonMs=(sig.lessonMs||0)+data.ms; sig.lessonEst=(sig.lessonEst||0)+data.est*60000; inc('lessonSessions') }}[type]||(()=>{}))();
    if(type==='visit'){ const last=sig.lastVisit; const ns=!last||Date.now()-last>36e5*2; if(ns){ inc('sessions'); if(last) sig.gapDays=Math.floor((Date.now()-last)/864e5); if(h>=23||h<5) inc('late') } sig.lastVisit=Date.now() }
    Store.set({sig}); if(typeof IDB!=='undefined') IDB.event(type,data);
    if(type==='lab'&&window.__labSnap){ const sn=window.__labSnap; window.__labSnap=null; setTimeout(()=>undoToast(tx(`Лабораторная отправлена · ${data?.score??''}/100`,`Lab submitted · ${data?.score??''}/100`),()=>{ Work.set(sn.lid,{attempts:sn.attempts}); Store.set(s=>({labs:{...(s.labs||{}),[sn.lid]:sn.labs||undefined},xp:sn.xp,portfolio:sn.portfolio,phk:{...(s.phk||{}),[sn.lid]:sn.phk||{}},phases:{...(s.phases||{}),[sn.lid]:sn.ph||[]}})); if(LX&&LX.id===sn.lid) l7Show(LX.ph) }),200) } },
  /* compute: таблица сигналов для страницы «Сигналы обучения» — [группа, показатель, значение] */
  compute(){ const s=Store.get(), g=s.sig||{}; const hours=g.hours||{}; const pref=Object.entries(hours).sort((a,b)=>b[1]-a[1])[0]; const total=Object.values(hours).reduce((a,b)=>a+b,0)||1;
    const act14=Object.keys(s.activity||{}).filter(d=>d>=new Date(Date.now()-14*864e5).toISOString().slice(0,10)).length; const t=planToday&&s.plan?planToday():null; const labs=Object.values(s.labs||{}).filter(x=>x&&x.n);
    const rev=s.review||{}; const moods=(s.moods||[]).slice(-5);
    const L7=Object.values(s.done||{}).filter(d=>d>=new Date(Date.now()-7*864e5).toISOString().slice(0,10)).length;
    return [
     ['Активность','Визитов (сессий)',g.sessions||1],['Активность','Дней с прошлого визита',g.gapDays||0],['Активность','Активных дней за 14 дней',act14],['Активность','Серия дней',streak()],['Активность','Любимый час занятий',pref?pref[0]+':00':'—'],['Активность','Доля поздних занятий (23:00–5:00)',Math.round((g.late||0)/Math.max(1,g.sessions||1)*100)+'%'],['Активность','Доля занятий в выходные',Math.round((g.weekend||0)/total*100)+'%'],
     ['Темп','Уроков пройдено',Object.keys(s.done||{}).length],['Темп','Уроков за 7 дней',L7],['Темп','Отставание от плана, шагов',t?.behind||0],['Темп','Время на урок / норматив',g.lessonEst?Math.round(g.lessonMs/g.lessonEst*100)+'%':'—'],['Темп','Минут обучения всего',Math.round((g.lessonMs||0)/60000)],['Темп','Выбранный темп',{slow:'спокойный',normal:'оптимальный',fast:'интенсив'}[s.plan?.pace]||'—'],
     ['Понимание','Точность ответов в тестах',(g.qOk||0)+(g.qBad||0)?Math.round((g.qOk||0)/((g.qOk||0)+(g.qBad||0))*100)+'%':'—'],['Понимание','Ошибок в тестах',g.qBad||0],['Понимание','Карточек в повторении',Object.keys(rev).length],['Понимание','Повторений сегодня',reviewDue().length],['Понимание','Успешность повторения',(g.revOk||0)+(g.revBad||0)?Math.round((g.revOk||0)/((g.revOk||0)+(g.revBad||0))*100)+'%':'—'],['Понимание','Экзаменов сдано',Object.values(s.exams||{}).filter(e=>e.passed).length],
     ['Практика','Лабораторных отправлено',g.labs||0],['Практика','Средний балл лабораторных',labs.length?Math.round(labs.reduce((a,x)=>a+(x.best||0),0)/labs.length):'—'],['Практика','Попыток на зачёт',labs.length?(labs.reduce((a,x)=>a+x.n,0)/Math.max(1,labs.filter(x=>x.best>=70).length)).toFixed(1):'—'],['Практика','Запусков в тренажёре',g.runs||0],['Практика','Пропущено тренажёров',g.skipPractice||0],['Практика','Проектов в портфолио',(s.portfolio||[]).length],
     ['Формат','Видеоуроков досмотрено',g.videoDone||0],['Формат','Видеоуроков пропущено',g.skipVideo||0],['Формат','Подкастов прослушано',g.podcast||0],['Формат','Режим фокуса',g.focus||0],['Формат','Размер текста',Math.round((s.textSize||1)*100)+'%'],
     ['Поддержка','Вопросов наставнику',g.tutorQs||0],['Поддержка','Разговоров с методологом',g.mentorQs||0],['Поддержка','Файлов в хранилище',Files.list().length],['Поддержка','Самочувствие (последнее)',moods.length?['','очень тяжело','тяжело','нормально','хорошо','отлично'][moods[moods.length-1].v]:'—'],['Поддержка','Тренд самочувствия',moods.length>1?(moods[moods.length-1].v-moods[0].v>0?'растёт':moods[moods.length-1].v-moods[0].v<0?'падает':'ровно'):'—'],
     ['Понимание','Микро-проверки: точность',(g.mOk||0)+(g.mBad||0)?Math.round((g.mOk||0)/((g.mOk||0)+(g.mBad||0))*100)+'%':'—'],['Формат','Медленный режим за 7 дней',slowWeek()],['Формат','Заметок к таймкодам',g.tsNotes||0],
     ['Поддержка','Хранилище браузера',s.storageWarn?Math.round(s.storageWarn*100)+'%':'в норме'],['Поддержка','Предупреждений безопасности (14 дней)',(s.secNotices||[]).filter(n=>n.t>Date.now()-14*864e5).length]] } };
/* ---------- живая программа: правила адаптации ---------- */
/* planAdaptations: предложения перестроить план по сигналам (точность, темп, настроение, повторения).
   Возвращает [{id,title,why,act}], act — действие для applyAdapt. Без плана — пусто. */
function planAdaptations(){ const s=Store.get(), g=s.sig||{}, out=[]; if(!s.plan) return out; const t=planToday(); const acc=(g.qOk||0)+(g.qBad||0)>=6?(g.qOk||0)/((g.qOk||0)+(g.qBad||0)):null;
  const ratio=g.lessonEst>0&&(g.lessonSessions||0)>=3?g.lessonMs/g.lessonEst:null; const mood=(s.moods||[]).slice(-1)[0];
  if(t.behind>=3) out.push({id:'behind',title:'Перестроить план с сегодняшнего дня',why:`вы отстаёте на ${t.behind} шаг.`,act:'rebalance'});
  if(ratio&&ratio<.6&&acc&&acc>.85&&s.plan.pace!=='fast') out.push({id:'fast',title:'Ускорить темп',why:'вы проходите уроки быстрее норматива и почти без ошибок',act:'pace:fast'});
  if(acc!=null&&acc<.6&&s.plan.pace!=='slow') out.push({id:'slow',title:'Снизить темп и добавить повторение',why:`точность в тестах ${Math.round(acc*100)}% — лучше закрепить базу`,act:'pace:slow'});
  if((g.skipPractice||0)>=2) out.push({id:'practice',title:'Вернуть практику в каждый урок',why:'тренажёр пропущен несколько раз, а навык растёт именно там',act:'open:#/practice'});
  if((g.late||0)>=3&&(g.late||0)/Math.max(1,g.sessions||1)>.4) out.push({id:'late',title:'Перенести занятия на более раннее время',why:'больше 40% занятий после 23:00 — сон важнее для памяти',act:'open:#/onboarding'});
  if((g.gapDays||0)>=3) out.push({id:'comeback',title:'Мягкое возвращение: 10 минут повторения',why:`вас не было ${g.gapDays} дн.`,act:'review'});
  if(mood&&mood.v<=2) out.push({id:'mood',title:'Облегчённый день',why:'вы отметили, что сейчас тяжело — сегодня хватит одного короткого шага',act:'review'});
  if(reviewDue().length>=8) out.push({id:'review',title:'Разобрать накопившиеся повторения',why:`${reviewDue().length} карточек ждут`,act:'review'});
  return out }
/* adaptations: все рекомендации методолога — правила плана, медленный режим за неделю, заполненность хранилища */
function adaptations(){ const out=planAdaptations();
  { const s=Store.get(); const n=slowWeek(); if(n>=3&&s.plan&&s.plan.pace!=='slow'&&!out.some(a=>a.act==='pace:slow')) out.push({id:'slowmode',title:'Снизить темп',why:`медленный режим включался ${n} раз за неделю — дадим каждой теме больше времени`,act:'pace:slow'}); }
  { const w=Store.get().storageWarn||0; if(w>.8) out.push({id:'storage',title:'Освободить место в хранилище',why:`браузер заполнен на ${Math.round(w*100)}% — старые видео можно удалить, прогресс не пострадает`,act:'open:#/account?tab=storage'}); }
  return out }
function applyAdapt(act,title,why){ const s=Store.get(); if(!s.plan&&(act==='rebalance'||act.startsWith('pace:'))){ toast('Сначала соберите план — пройдите короткий опрос'); Router.go('#/onboarding'); return } if(act==='rebalance'){ const np=buildPlan(s.plan.answers,s.plan.pace); np.created=today(); savePlan(np) }
  else if(act.startsWith('pace:')) savePlan(buildPlan(s.plan.answers,act.slice(5)));
  else if(act==='review'){ Router.go('#/review') } else if(act.startsWith('open:')){ Router.go(act.slice(5)) }
  if(!act.startsWith('open:')&&act!=='review') Store.set(st=>({adapt:[...(st.adapt||[]),{date:today(),title,why}].slice(-20)})); toast('Готово: '+title.toLowerCase()) }

/* ---------- страница AI-методолога ---------- */
window.__sessionStart=Date.now();
/* поиск находит «тот момент в уроке»: разделы теории, реплики подкаста, ваши заметки */

/* сигналы и адаптация: медленный режим ≥3 раз за неделю → предложить снизить темп */
const slowWeek=()=>((Store.get().sig||{}).slowLog||[]).filter(d=>d>=new Date(Date.now()-7*864e5).toISOString().slice(0,10)).length;
