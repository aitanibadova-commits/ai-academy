/* ---------- сигналы обучения ---------- */
/**
 * Signals — «сигналы обучения»: счётчики поведения ученика в Store.sig (только на этом аккаунте).
 *  log(type, data) — учитывает событие: ответы в тестах (quiz_ok/bad), лабораторные, запуски тренажёра,
 *    пропуски видео/практики, вопросы наставнику, повторения, экзамены, время в уроке, визиты
 *    (новая сессия — если с прошлого визита прошло > 2 ч; поздние занятия 23:00–5:00 считаются только на новой сессии).
 *    Дополнительно событие пишется в журнал IndexedDB (IDB.event), если он доступен.
 *  compute() — превращает счётчики в таблицу [группа, показатель, значение] для страницы «Сигналы».
 * Расширения: core/signals-ext.js (медленный режим, микро-проверки, undo лабораторной),
 * core/security-notices.js (хранилище и безопасность).
 * Сигналы используются в adaptations() для предложений перестроить план.
 */
const Signals={ log(type,data={}){ const s=Store.get(); const sig={...(s.sig||{})}; const h=new Date().getHours(), dow=new Date().getDay();
    sig.events=(sig.events||0)+1; sig.hours={...(sig.hours||{}),[h]:((sig.hours||{})[h]||0)+1}; if(dow===0||dow===6) sig.weekend=(sig.weekend||0)+1;
    const inc=k=>sig[k]=(sig[k]||0)+1;
    ({quiz_ok:()=>inc('qOk'),quiz_bad:()=>inc('qBad'),lab:()=>{ inc('labs'); sig.labSum=(sig.labSum||0)+(data.score||0) },run:()=>inc('runs'),skip_video:()=>inc('skipVideo'),skip_practice:()=>inc('skipPractice'),video_done:()=>inc('videoDone'),tutor:()=>inc('tutorQs'),mentor:()=>inc('mentorQs'),review_ok:()=>inc('revOk'),review_bad:()=>inc('revBad'),exam:()=>{ inc('exams'); if(data.passed) inc('examsPassed') },focus:()=>inc('focus'),podcast:()=>inc('podcast'),lesson_time:()=>{ sig.lessonMs=(sig.lessonMs||0)+data.ms; sig.lessonEst=(sig.lessonEst||0)+data.est*60000; inc('lessonSessions') }}[type]||(()=>{}))();
    if(type==='visit'){ const last=sig.lastVisit; const ns=!last||Date.now()-last>36e5*2; if(ns){ inc('sessions'); if(last) sig.gapDays=Math.floor((Date.now()-last)/864e5); if(h>=23||h<5) inc('late') } sig.lastVisit=Date.now() }
    Store.set({sig}); if(typeof IDB!=='undefined') IDB.event(type,data) },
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
     ['Поддержка','Вопросов наставнику',g.tutorQs||0],['Поддержка','Разговоров с методологом',g.mentorQs||0],['Поддержка','Файлов в хранилище',Files.list().length],['Поддержка','Самочувствие (последнее)',moods.length?['','очень тяжело','тяжело','нормально','хорошо','отлично'][moods[moods.length-1].v]:'—'],['Поддержка','Тренд самочувствия',moods.length>1?(moods[moods.length-1].v-moods[0].v>0?'растёт':moods[moods.length-1].v-moods[0].v<0?'падает':'ровно'):'—']] } };

