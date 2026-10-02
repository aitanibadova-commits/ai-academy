/* ---------- My AI Journey: просторный хаб ---------- */
Pages.dashboard=()=>{ const s=Store.get(); const lv=levelOf(s.xp); const doneN=Object.keys(s.done).length; const total=Object.keys(LESSONS).length; const pct=Math.round(doneN/total*100);
  const cur=s.lastLesson&&LESSONS[s.lastLesson]; const cc=cur&&findCourse(cur.course); const p=s.plan; const t=p?planToday():null; const wi=p?planWeekIndex(p):null;
  const ad=adaptations(); const inProg=COURSES.filter(c=>courseProgress(c)>0||isEnrolled(c.slug)); const exams=Object.values(s.exams||{}).filter(e=>e.passed).length; const labs=Object.values(s.labs||{}).filter(x=>x&&x.best>=70).length;
  const certs=COURSES.filter(c=>courseProgress(c)===100&&courseCert(c).ok).length; const mem=(s.memory||[]).length; const due=reviewDue().length;
  return `<div class="wrap">
  ${pageHead(`Привет, ${esc(s.name||'')}`,'My AI Journey','Ваш личный кабинет обучения. Каждый раздел — отдельная страница: откройте то, что нужно сейчас.',`<span class="badge iris">${lv.name} · ${s.xp} XP</span><span class="badge">Серия ${streak()} дн.</span>`)}
  <section class="panel hub-hero" data-s3d>
    <div class="ring" style="--p:${pct}"><span>${pct}%</span></div>
    <div>${cur?`<div class="xs muted">Продолжить с того места, где остановились</div><h2 class="h2" style="margin:8px 0 6px;font-size:clamp(1.5rem,2.6vw,2.2rem)">${esc(lTitle(cur))}</h2><p class="t2">${esc(cTitle(cc))} · пройдено ${courseProgress(cc)}%</p>`
      :`<div class="xs muted">Первый шаг</div><h2 class="h2" style="margin:8px 0 6px;font-size:clamp(1.5rem,2.6vw,2.2rem)">${p?'Начните первый урок по плану':'Выберите первый курс'}</h2><p class="t2">${p?'План уже собран — осталось начать.':'Или пройдите опрос, и платформа соберёт план под вас.'}</p>`}
      ${t?`<p class="small t2" style="margin-top:14px">${t.study?`Сегодня (${t.dn}) по плану ≈ ${t.budget} мин`:`Сегодня (${t.dn}) — день отдыха по плану`}${t.behind?` · <b style="color:var(--sun)">отставание ${t.behind} шаг.</b>`:''}</p>`:''}</div>
    <div class="stack" style="min-width:220px">${cur?`<a class="btn primary lg magnetic" href="#/lesson/${cur.id}">Продолжить урок</a>`:`<a class="btn primary lg magnetic" href="${p&&nextPlanItem()?itemHref(nextPlanItem()):'#/courses'}">${p?'Начать':'Каталог курсов'}</a>`}${p?'':'<a class="btn lg" href="#/onboarding">Собрать план</a>'}</div>
  </section>
  ${ad.length?`<div class="panel pad row between" style="margin-top:var(--s5)"><div class="row" style="gap:16px;flex-wrap:nowrap"><span class="brand-mark" style="width:38px;height:38px;flex:none"></span><div><b>Методолог предлагает: ${esc(ad[0].title.toLowerCase())}</b><p class="small t2" style="margin-top:4px">Потому что ${esc(ad[0].why)}.</p></div></div><div class="row"><button class="btn primary" data-act="adapt" data-a="${ad[0].act}" data-t="${esc(ad[0].title)}" data-w="${esc(ad[0].why)}">Применить</button><a class="btn" href="#/mentor">Обсудить</a></div></div>`:''}

  ${FollowUp.html('dashboard')}
  <div class="hub-sec"><h2 class="h2">Обучение</h2><div class="hub hub-2" style="margin-top:0">
    ${hubTile('#/plan','◷','Мой план',p?`Неделя ${wi.i+1} из ${p.weeks.length}. Маршрут по курсам, занятия по дням и темп.`:'Ответьте на вопросы — и план разложится по неделям.',p?`${Math.round(p.weeks.reduce((a,w)=>a+w.items.filter(wi.isDone).length,0)/Math.max(1,p.weeks.reduce((a,w)=>a+w.items.length,0))*100)}%`:'—',p?'выполнено':'нет плана','#34E0A1','#3B9CFF')}
    ${hubTile('#/program','✦','Моя программа',s.program?'Составлена AI-методологом под вашу роль, отрасль и задачи: проекты, примеры, советы.':'Появится после опроса — уникальная для вас.',s.program?(s.program.projects||[]).length:'—','проекта','#B46BFF','#FF5FA2')}
    ${hubTile('#/my-courses','▦','Мои курсы','Курсы, на которые вы записаны, прогресс и что взять следующим.',inProg.length,'в работе','#22D3EE','#6C7CFF')}
    ${hubTile('#/review','↻','Повторение','Вопросы, в которых вы ошиблись, возвращаются через 1, 3, 7, 14 и 30 дней.',due,'на сегодня','#FFB547','#FF5F7E')}
  </div></div>

  <div class="hub-sec"><h2 class="h2">Результаты</h2><div class="hub" style="margin-top:0">
    ${hubTile('#/progress','◈','Прогресс и навыки','Карта навыков, активность по дням, уровень и достижения.',lv.name,`${s.xp} XP`,'#6C7CFF','#22D3EE')}
    ${hubTile('#/account?tab=learning','✎','Экзамены и лабораторные','Все оценки по рубрикам, попытки и пересдачи.',`${exams}/6`,`экзаменов · ${labs} лаб.`,'#FF9F43','#FF5FA2')}
    ${hubTile('#/portfolio','❖','Портфолио и сертификаты','Проекты, которые можно показать, сертификаты и сохранённые промпты.',(s.portfolio||[]).length,`проектов · ${certs} серт.`,'#3BB8FF','#B46BFF')}
  </div></div>

  <div class="hub-sec"><h2 class="h2">Персональный AI</h2><div class="hub hub-2" style="margin-top:0">
    ${hubTile('#/mentor','☾','AI-методолог','Отдельный агент про ваш путь: стратегия, темп, мотивация. Может перестроить план.',ad.length||'✓',ad.length?'предложений':'всё по плану','#B46BFF','#6C7CFF')}
    ${hubTile('#/signals','∿','Сигналы обучения','35 сигналов: темп, точность, время суток, практика — по ним программа меняется сама.',Signals.compute().length,'сигналов','#2DD4BF','#6C7CFF')}
    ${hubTile('#/account?tab=memory','◎','Что AI знает обо мне','Факты, на которые опираются наставник и методолог. Можно исправить или удалить.',mem,'фактов','#FF8FD0','#B46BFF')}
    ${hubTile('#/account?tab=files','▤','Мои файлы','Документы для наставника и лабораторных — в вашем хранилище.',Files.list().length,'файлов','#8FD8FF','#34E0A1')}
  </div></div>

  <div class="hub-sec">${UI.sectionHead('Рекомендуем дальше','Под ваш следующий навык',`<a class="btn" href="#/my-courses">Все мои курсы</a>`)}<div class="grid g3">${recommendCourses().map(UI.courseCard).join('')}</div></div>
  </div>${footer()}` };
function recommendCourses(){ const sl=skillLevels(); const next=SKILLS.find(k=>sl[k]<2)||SKILLS[4]; const r=COURSES.filter(c=>c.skills.includes(next)&&courseProgress(c)<100); return (r.length?r:COURSES.slice(3,6)).slice(0,3) }

