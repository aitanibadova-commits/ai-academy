/* pages/dashboard.js — My AI Journey (кабинет-хаб) и его разделы: прогресс, портфолио, мои курсы, программа, методолог, сигналы. */
/* ---------- My AI Journey: просторный хаб ---------- */
Pages.dashboard=()=>{ const s=Store.get(); const lv=levelOf(s.xp); const doneN=Object.keys(s.done).length; const total=Object.keys(LESSONS).length; const pct=Math.round(doneN/total*100);
  const cur=s.lastLesson&&LESSONS[s.lastLesson]; const cc=cur&&findCourse(cur.course); const p=s.plan; const t=p?planToday():null; const wi=p?planWeekIndex(p):null;
  const ad=adaptations(); const inProg=COURSES.filter(c=>courseProgress(c)>0||isEnrolled(c.slug)); const exams=Object.values(s.exams||{}).filter(e=>e.passed).length; const labs=Object.values(s.labs||{}).filter(x=>x&&x.best>=70).length;
  const certs=COURSES.filter(c=>courseProgress(c)===100&&courseCert(c).ok).length; const mem=(s.memory||[]).length; const due=reviewDue().length;
  const rb=cur?resumeBits(cur):''; const nNotes=Object.values(Work.cache).reduce((a,w)=>a+(w.tsn||[]).length,0)+(s.library||[]).length;
  return `<div class="wrap">
  ${pageHead(`Привет, ${esc(s.name||'')}`,'My AI Journey','Ваш личный кабинет обучения. Каждый раздел — отдельная страница: откройте то, что нужно сейчас.',`<span class="badge iris">${lv.name} · ${s.xp} XP</span><span class="badge">Серия ${streak()} дн.</span>`)}
  <section class="panel hub-hero" data-s3d>
    <div class="ring" style="--p:${pct}"><span>${pct}%</span></div>
    <div>${cur?`<div class="xs muted">Продолжить с того места, где остановились</div><h2 class="h2" style="margin:8px 0 6px;font-size:clamp(1.5rem,2.6vw,2.2rem)">${esc(lTitle(cur))}</h2><p class="t2">${esc(cTitle(cc))} · пройдено ${courseProgress(cc)}%</p>`
      :`<div class="xs muted">Первый шаг</div><h2 class="h2" style="margin:8px 0 6px;font-size:clamp(1.5rem,2.6vw,2.2rem)">${p?'Начните первый урок по плану':'Выберите первый курс'}</h2><p class="t2">${p?'План уже собран — осталось начать.':'Или пройдите опрос, и платформа соберёт план под вас.'}</p>`}
      ${t?`<p class="small t2" style="margin-top:14px">${t.study?`Сегодня (${t.dn}) по плану ≈ ${t.budget} мин`:`Сегодня (${t.dn}) — день отдыха по плану`}${t.behind?` · <b style="color:var(--sun)">отставание ${t.behind} шаг.</b>`:''}</p>`:''}</div>
    <div class="stack" style="min-width:220px">${cur?`${rb?`<span class="xs muted resume-note">↺ ${esc(rb)}</span>`:''}<a class="btn primary lg magnetic" href="#/lesson/${cur.id}">Продолжить урок</a>`:`<a class="btn primary lg magnetic" href="${p&&nextPlanItem()?itemHref(nextPlanItem()):'#/courses'}">${p?'Начать':'Каталог курсов'}</a>`}${p?'':'<a class="btn lg" href="#/onboarding">Собрать план</a>'}</div>
  </section>
  ${ad.length?`<div class="panel pad row between" style="margin-top:var(--s5)"><div class="row" style="gap:16px;flex-wrap:nowrap"><span class="brand-mark" style="width:38px;height:38px;flex:none"></span><div><b>Методолог предлагает: ${esc(ad[0].title.toLowerCase())}</b><p class="small t2" style="margin-top:4px">Потому что ${esc(ad[0].why)}.</p></div></div><div class="row"><button class="btn primary" data-act="adapt" data-a="${ad[0].act}" data-t="${esc(ad[0].title)}" data-w="${esc(ad[0].why)}">Применить</button><a class="btn" href="#/mentor">Обсудить</a></div></div>`:''}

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

  <div class="hub-sec"><h2 class="h2">Персональный AI</h2><div class="hub hub-2" style="margin-top:0">${hubTile('#/account?tab=media','◉',tx('Медиа и заметки','Media & notes'),tx('Прогресс видео, слайдов и подкастов, заметки с таймкодами и сохранённые фрагменты.','Video, slides and podcast progress, timestamped notes and saved clips.'),nNotes,tx('заметок и фрагментов','notes & clips'),'#22D3EE','#B46BFF')}
    ${hubTile('#/mentor','☾','AI-методолог','Отдельный агент про ваш путь: стратегия, темп, мотивация. Может перестроить план.',ad.length||'✓',ad.length?'предложений':'всё по плану','#B46BFF','#6C7CFF')}
    ${hubTile('#/signals','∿','Сигналы обучения','35 сигналов: темп, точность, время суток, практика — по ним программа меняется сама.',Signals.compute().length,'сигналов','#2DD4BF','#6C7CFF')}
    ${hubTile('#/account?tab=memory','◎','Что AI знает обо мне','Факты, на которые опираются наставник и методолог. Можно исправить или удалить.',mem,'фактов','#FF8FD0','#B46BFF')}
    ${hubTile('#/account?tab=files','▤','Мои файлы','Документы для наставника и лабораторных — в вашем хранилище.',Files.list().length,'файлов','#8FD8FF','#34E0A1')}
  </div></div>

  <div class="hub-sec">${UI.sectionHead('Рекомендуем дальше','Под ваш следующий навык',`<a class="btn" href="#/my-courses">Все мои курсы</a>`)}<div class="grid g3">${recommendCourses().map(UI.courseCard).join('')}</div></div>
  </div>${footer()}` };
function recommendCourses(){ const sl=skillLevels(); const next=SKILLS.find(k=>sl[k]<2)||SKILLS[4]; const r=COURSES.filter(c=>c.skills.includes(next)&&courseProgress(c)<100); return (r.length?r:COURSES.slice(3,6)).slice(0,3) }
/* ---------- Прогресс и навыки ---------- */
Pages.progress=()=>{ const s=Store.get(); const lv=levelOf(s.xp); const sl=skillLevels(); const nextSkill=SKILLS.find(k=>sl[k]<2)||SKILLS[4]; const doneN=Object.keys(s.done).length; const total=Object.keys(LESSONS).length;
  const heat=Array.from({length:84},(_,i)=>{const d=new Date(Date.now()-(83-i)*864e5).toISOString().slice(0,10);const v=s.activity[d]||0;return `<i class="${v>=3?'l3':v===2?'l2':v?'l1':''}" title="${d}"></i>`}).join('');
  return `<div class="wrap">${pageHead(backTo('#/dashboard','My AI Journey'),'Прогресс и навыки','Как растут ваши навыки и насколько регулярно вы учитесь.')}
  <div class="grid g4">${[['XP',s.xp,`до следующего уровня: ${Math.max(0,lv.next-s.xp)}`,Math.min(100,Math.round((s.xp-lv.prev)/(lv.next-lv.prev||1)*100))],['Уроков пройдено',doneN,`из ${total}`,Math.round(doneN/total*100)],['Проекты',s.portfolio.length,'в портфолио',null],['Практика',Object.keys(s.practice).length,'заданий с оценкой',null]].map(([k,v,sub,b])=>`<div class="panel pad stat" data-tilt><span class="xs muted">${k}</span><b style="font-size:2.4rem">${v}</b>${b!=null?UI.bar(b):''}<span class="xs muted">${sub}</span></div>`).join('')}</div>
  <section class="section" style="padding-bottom:0"><div class="panel pad"><div class="row between" style="margin-bottom:var(--s5)"><h2 class="h2" style="font-size:clamp(1.5rem,2.4vw,2rem)">AI Skill Map</h2><span class="small muted">0 → Beginner → Intermediate → Advanced → Expert</span></div>
    <div class="skillmap">${SKILLS.map(k=>`<div class="skill-node ${k===nextSkill?'active':''}"><span class="nd">${sl[k]}</span><span><b style="font-weight:600;font-size:1.05rem">${k}</b><span class="small muted" style="display:block">${['Не начат','Beginner','Intermediate','Advanced','Expert'][sl[k]]}${k===nextSkill?' · рекомендовано следующим':''}</span></span>${UI.lvlDots(sl[k])}</div>`).join('')}</div></div></section>
  <section class="section" style="padding-bottom:0"><div class="grid g2">
    <div class="panel pad"><h2 class="h3" style="margin-bottom:var(--s4)">Активность за 12 недель</h2><div class="heat" style="grid-template-columns:repeat(12,1fr);grid-auto-flow:column;grid-template-rows:repeat(7,1fr)" aria-label="Активность за 12 недель">${heat}</div><p class="small t2" style="margin-top:var(--s4)">Серия: ${streak()} дн. Лучший способ её сохранить — 10 минут в день.</p></div>
    <div class="panel pad"><h2 class="h3" style="margin-bottom:var(--s3)">Достижения</h2>${ACHIEVEMENTS.map(a=>`<div class="ach ${s.achievements.includes(a.id)||a.test(s)?'got':''}"><span class="medal">${a.ico}</span><span><b class="small" style="font-weight:600">${a.name}</b><span class="xs muted" style="display:block">${a.desc}</span></span></div>`).join('')}</div>
  </div></section></div>${footer()}` };
/* ---------- Портфолио ---------- */
Pages.portfolio=()=>{ const s=Store.get(); const certs=COURSES.filter(c=>courseProgress(c)===100&&courseCert(c).ok);
  return `<div class="wrap">${pageHead(backTo('#/dashboard','My AI Journey'),'Портфолио и сертификаты','Работы, которые можно показать работодателю или руководителю.',`<a class="btn" href="#/projects">Все проекты</a>`)}
  <h2 class="h3" style="margin-bottom:var(--s4)">Проекты</h2>
  ${s.portfolio.length?`<div class="grid g2">${s.portfolio.map(p=>`<div class="panel pad" data-tilt><span class="badge iris">${esc(p.date)}</span><h3 class="h3" style="margin:14px 0 8px">${esc(p.title)}</h3><p class="t2">${esc((p.summary||'').slice(0,260))}</p></div>`).join('')}</div>`:`<div class="panel pad" style="text-align:center"><p class="lead" style="margin:0 auto">Завершите проект курса — он появится здесь.</p><a class="btn primary" style="margin-top:var(--s5)" href="#/projects">К проектам</a></div>`}
  <section class="section" style="padding-bottom:0"><h2 class="h3" style="margin-bottom:var(--s4)">Сертификаты</h2>${certs.length?`<div class="grid g3">${certs.map(c=>`<div class="panel pad"><div class="medal3d" style="width:64px;height:64px;margin:0 0 14px"></div><b>${esc(cTitle(c))}</b><button class="btn sm" style="margin-top:14px" data-act="showCert" data-c="${c.slug}">Открыть</button></div>`).join('')}</div>`:'<p class="t2">Сертификат выдаётся за реальный результат: все уроки, экзамены и итоговый проект курса.</p>'}</section>
  <section class="section" style="padding-bottom:0"><h2 class="h3" style="margin-bottom:var(--s4)">Сохранённые промпты</h2>${s.savedPrompts.length?`<div class="grid g3">${s.savedPrompts.map(id=>{const p=PROMPTS.find(x=>x.id===id);return p?`<a class="tile link" href="#/prompts?q=${encodeURIComponent(p.title)}"><b>✦ ${esc(p.title)}</b><p class="small muted" style="margin-top:6px">${esc(p.task||p.cat||'')}</p></a>`:''}).join('')}</div>`:'<p class="t2">Сохраняйте промпты из <a href="#/prompts" style="color:var(--ice)">библиотеки</a> — они соберутся здесь.</p>'}</section>
  </div>${footer()}` };
/* ---------- Мои курсы ---------- */
Pages.mycourses=()=>{ const mine=COURSES.filter(c=>isEnrolled(c.slug)||courseProgress(c)>0); const rest=recommendCourses().filter(c=>!mine.includes(c));
  return `<div class="wrap">${pageHead(backTo('#/dashboard','My AI Journey'),'Мои курсы','Курсы в вашем кабинете и прогресс по каждому.',`<a class="btn" href="#/courses">Каталог</a>`)}
  ${mine.length?`<div class="grid g3">${mine.map(UI.courseCard).join('')}</div>`:`<div class="panel pad" style="text-align:center"><p class="lead" style="margin:0 auto">Вы ещё не записаны ни на один курс.</p><a class="btn primary" style="margin-top:var(--s5)" href="#/courses">Выбрать курс</a></div>`}
  ${rest.length?`<section class="section" style="padding-bottom:0">${UI.sectionHead('Что взять следующим','Под навык, который стоит прокачать дальше')}<div class="grid g3">${rest.map(UI.courseCard).join('')}</div></section>`:''}
  </div>${footer()}` };
/* ---------- Программа от методолога ---------- */
Pages.program=()=>{ const p=Store.get().program;
  if(!p) return `<div class="wrap">${pageHead(backTo('#/dashboard','My AI Journey'),'Моя программа','Программу составляет AI-методолог по вашим ответам в опросе.')}<div class="panel pad" style="text-align:center"><a class="btn primary lg" href="#/onboarding">Пройти опрос</a></div></div>${footer()}`;
  const ad=(Store.get().adapt||[]).slice(-8).reverse();
  return `<div class="wrap">${pageHead(backTo('#/plan','Мой план'),'Моя программа',esc(p.summary),`<a class="btn" href="#/mentor">Обсудить с методологом</a>`)}
  <div class="grid g2">
    <div class="panel pad" data-tilt><span class="xs muted">${p.by==='ai'?'Составлено AI-методологом':'Персональная программа'}</span><h2 class="h3" style="margin:10px 0 14px">Фокус</h2><div class="chips">${(p.focus||[]).map(f=>`<span class="badge iris" style="height:30px;padding:0 14px">${esc(f)}</span>`).join('')}</div>
      <h2 class="h3" style="margin:var(--s5) 0 8px">Ритм</h2><p class="t2">${esc(p.rhythm||'')}</p><h2 class="h3" style="margin:var(--s5) 0 8px">Первая неделя</h2><p class="t2">${esc(p.firstWeek||'')}</p></div>
    <div class="panel pad" data-tilt><h2 class="h3" style="margin-bottom:var(--s4)">Ваши проекты</h2>${(p.projects||[]).map((x,k)=>`<div class="tile" style="margin-top:${k?'14px':'0'}"><b>${esc(x.title)}</b><p class="small t2" style="margin-top:6px">${esc(x.brief)}</p></div>`).join('')}</div>
  </div>
  <section class="section" style="padding-bottom:0"><h2 class="h2" style="margin-bottom:var(--s5);font-size:clamp(1.5rem,2.4vw,2rem)">Примеры из вашей работы</h2><div class="grid g2">${(p.examples||[]).map(e=>`<div class="panel pad"><span class="badge ice">${esc(e.topic)}</span><p class="t2" style="margin-top:12px">${esc(e.example)}</p></div>`).join('')}</div></section>
  <section class="section" style="padding-bottom:0"><div class="grid g2"><div class="panel pad"><h2 class="h3" style="margin-bottom:var(--s4)">Советы методолога</h2><ul class="t2" style="padding-left:20px;margin:0;line-height:1.9">${(p.tips||[]).map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>
    <div class="panel pad"><h2 class="h3" style="margin-bottom:var(--s4)">Как программа менялась</h2>${ad.length?ad.map(a=>`<div class="sig-row"><span>${esc(a.title)}<span class="xs muted" style="display:block">${esc(a.why)}</span></span><span class="xs muted">${esc(a.date)}</span></div>`).join(''):'<p class="t2">Пока без изменений. Программа перестраивается по сигналам обучения и по вашим решениям в разговоре с методологом.</p>'}</div></div></section>
  </div>${footer()}` };
/* ---------- AI-методолог: чат на всю ширину ---------- */
Pages.mentor=()=>{ const ad=adaptations(); const moods=['😣','😕','😐','🙂','😄']; const last=(Store.get().moods||[]).slice(-1)[0];
  return `<div class="wrap">${pageHead(backTo('#/dashboard','My AI Journey'),'AI-методолог','Отдельный агент про ваш путь: стратегия, темп, мотивация. Видит ваши сигналы обучения и может перестроить план.',`<a class="btn" href="#/signals">Сигналы обучения</a><a class="btn" href="#/account?tab=memory">Что AI знает обо мне</a>`)}
  <div class="mentor-strip">
    <div class="panel pad"><b>Как вы сейчас?</b><p class="small t2" style="margin-top:6px">Вместо угадывания эмоций — честный вопрос. Влияет на нагрузку.</p><div class="row" style="margin-top:16px;gap:10px">${moods.map((m,k)=>`<button class="mood" data-act="mood" data-v="${k+1}" aria-label="Самочувствие ${k+1} из 5" ${last&&last.v===k+1&&last.date===today()?'style="border-color:var(--c2);background:color-mix(in srgb,var(--c2) 20%,transparent)"':''}>${m}</button>`).join('')}</div></div>
    ${ad.length?ad.slice(0,2).map(a=>`<div class="panel pad"><span class="badge iris">Предложение</span><b style="display:block;margin-top:12px">${esc(a.title)}</b><p class="small t2" style="margin:6px 0 14px">Потому что ${esc(a.why)}.</p><button class="btn primary sm" data-act="adapt" data-a="${a.act}" data-t="${esc(a.title)}" data-w="${esc(a.why)}">Применить</button></div>`).join('')
      :`<div class="panel pad"><span class="badge ok">Всё по плану</span><p class="small t2" style="margin-top:12px">Сейчас программе не нужны изменения. Обсудите стратегию, темп или мотивацию в чате ниже.</p></div>`}
  </div>
  <div class="panel mentor-chat" id="mentorHost"></div></div>${footer()}` };
Pages.mentor.after=()=>{ mountChat($('#mentorHost'),{key:'mentor',role:'mentor',greet:`Я ваш AI-методолог. Помогу выстроить путь, вернуть мотивацию и подобрать темп. С чего начнём — как идёт обучение сейчас?`}) };
/* ---------- Сигналы обучения ---------- */
Pages.signals=()=>{ const sig=Signals.compute(); const groups=[...new Set(sig.map(x=>x[0]))];
  const desc={'Активность':'Когда и как регулярно вы учитесь','Темп':'Скорость прохождения относительно плана','Понимание':'Насколько прочно закрепляются знания','Практика':'Сколько вы делаете руками','Формат':'Какие форматы вам ближе','Поддержка':'Как вы пользуетесь помощью AI'};
  return `<div class="wrap">${pageHead(backTo('#/mentor','AI-методолог'),'Сигналы обучения',`${sig.length} сигналов, по которым программа подстраивается под вас. Всё считается из ваших действий на платформе — без камер и без догадок.`)}
  <div class="sig-grid">${groups.map(g=>`<div class="panel pad sig-card"><h3>${g}</h3><p class="small muted" style="margin:-8px 0 14px">${desc[g]||''}</p>${sig.filter(x=>x[0]===g).map(x=>`<div class="sig-row"><span class="t2">${x[1]}</span><b>${esc(String(x[2]))}</b></div>`).join('')}</div>`).join('')}</div></div>${footer()}` };
