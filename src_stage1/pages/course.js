/* pages/course.js — Страница курса: вкладки, программа, завершение модуля/курса. */
/* ---------- COURSE PAGE ---------- */
Pages.course=(q,slug,sub)=>{
  const c=findCourse(slug); if(!c) return notFound();
  const d=Store.get().done; const p=courseProgress(c); const ls=allLessons(c); const next=ls.find(l=>!d[l.id])||ls[0];
  const cat=CATEGORIES.find(x=>x.id===c.cat); const proj=PROJECTS.find(x=>x.course===c.slug); const prac=PRACTICE.filter(x=>x.course===c.slug);
  const faq=[['Нужен ли опыт?',c.level==='Beginner'?'Нет. Курс начинается с основ и объясняет всё на примерах.':'Желательно пройти «Основы AI» или иметь опыт ежедневной работы с AI-ассистентом.'],['Какие подписки понадобятся?','Большинство практик можно пройти на бесплатных планах. Где нужен платный план, это отмечено в уроке.'],['Как устроена проверка практики?','Сначала мгновенная оценка по критериям, затем развёрнутый разбор от AI с конкретными улучшениями.'],['Что будет, когда выйдет новая версия модели?','Курс обновляется: вы увидите изменения в changelog и отметку «обновлено» на затронутых уроках.']];
  return `<div class="wrap course-sub">
  <nav aria-label="Хлебные крошки" class="small muted" style="margin-bottom:18px"><a href="#/courses">Курсы</a> / <a href="#/courses?cat=${c.cat}">${cat.name}</a></nav>
  ${!sub?`<header class="c-hero">
    <div>
      <div class="row" style="gap:6px;margin-bottom:16px">${UI.badgeLevel(c.level)}${c.slug==='ai-foundations'?'<span class="badge ok">Профессиональный курс · лабораторные, экзамены, проект</span>':''}<span class="badge">Версия ${c.version}</span><span class="badge iris">Обновлён: ${c.updated}</span></div>
      <h1 class="h1">${esc(cTitle(c))}</h1>
      <p class="lead" style="margin-top:16px">${esc(cDesc(c))}</p>
      <div class="lang-sw" role="group" aria-label="Язык курса"><span class="xs muted">Язык курса:</span>${["ru","en"].map(lg=>`<button class="chip" data-act="setCourseLang" data-c="${c.slug}" data-l="${lg}" aria-pressed="${courseLang(c.slug)===lg}" ${hasLang(c.slug,lg)?"":"disabled"}>${LANGS[lg]}</button>`).join("")}<span class="xs muted">${c.slug==="ai-foundations"?"Полная версия на обоих языках: уроки, видеоуроки с озвучкой, тесты, лабораторные, экзамены":"Программа и уроки на выбранном языке"}</span></div>
      <div class="row" style="margin-top:22px">${enrollCta(c,next,p)}<a href="#/simulator" class="btn lg">Открыть симулятор</a></div>
    </div>
    <div class="panel pad">
      <div class="row" style="gap:12px;margin-bottom:16px"><span class="avatar" aria-hidden="true">${esc(c.instructor[0])}</span><div><div class="small">${esc(c.instructor)}</div><div class="xs muted">Автор курса</div></div></div>
      <div class="row between small" style="margin-bottom:8px"><span class="muted">Ваш прогресс</span><b>${p}%</b></div>${UI.bar(p)}
      <div class="hr" style="margin:18px 0"></div>
      <div class="xs muted" style="margin-bottom:8px">Навыки</div><div class="chips">${c.skills.map(s=>`<span class="badge">${s}</span>`).join('')}</div>
      <div class="xs muted" style="margin:14px 0 8px">Модели</div><div class="chips">${c.models.map(m=>{const M=MODELS.find(x=>x.name===m);return M?`<a class="badge ice" href="#/model/${M.slug}">${m}</a>`:`<span class="badge">${m}</span>`}).join('')}</div>
    </div>
  </header>
  <div class="kv" style="margin-top:var(--s5)" data-s3d><div><b>${c.lessonCount}</b><span class="xs muted">уроков</span></div><div><b>${c.hours} ч</b><span class="xs muted">длительность</span></div><div><b>${c.practices}</b><span class="xs muted">практик и тренажёров</span></div><div><b>${c.projects}</b><span class="xs muted">проект в портфолио</span></div></div>`:`<div class="c-mini"><div><h1 class="h1" style="font-size:clamp(2rem,4vw,3.2rem)">${esc(cTitle(c))}</h1><p class="t2" style="margin-top:10px">${c.lessonCount} уроков · ${c.hours} ч · прогресс ${p}%</p></div><div class="row">${enrollCta(c,next,p)}</div></div>`}

  ${courseTabs(c,sub)}

${!sub?`  <section id="get" class="section" style="padding-top:var(--s5)">
    <div class="grid g3">
      <div><h2 class="h3" style="margin-bottom:12px">Что вы получите</h2><ul class="t2 small" style="padding-left:18px;margin:0;line-height:1.9"><li>Навык, подтверждённый практикой</li><li>Проект в портфолио</li><li>Сертификат AI Academy</li><li>Библиотеку готовых промптов</li></ul></div>
      <div><h2 class="h3" style="margin-bottom:12px">Чему научитесь</h2><ul class="t2 small" style="padding-left:18px;margin:0;line-height:1.9">${c.modules.slice(0,4).map(m=>`<li>${esc(m.title)}</li>`).join('')}</ul></div>
      <div><h2 class="h3" style="margin-bottom:12px">Для кого курс</h2><p class="t2 small">${c.level==='Beginner'?'Для тех, кто только начинает и хочет уверенно применять AI в работе уже через неделю.':'Для тех, кто уже пользуется AI и хочет системный профессиональный результат.'} Направление: ${cat.name.toLowerCase()}.</p></div>
    </div>
  </section>`:''}

${sub==='program'?`  <section id="program" class="section" style="padding-top:0">
    ${UI.sectionHead('Программа обучения',`${c.modules.length} модулей · ${c.lessonCount} уроков · практика в каждом модуле`)}
    ${c.modules.map((m,mi)=>{ const dn=m.lessons.filter(l=>d[l.id]).length; const mp=Math.round(dn/m.lessons.length*100); const mins=m.lessons.reduce((a,l)=>a+l.mins,0);
      const st=mp===100?'<span class="badge ok">Пройден</span>':mp>0?'<span class="badge iris">В процессе</span>':'<span class="badge">Не начат</span>';
      return `<details class="module" ${mi===0||(mp>0&&mp<100)?'open':''}><summary><span class="mnum">Модуль<b>${String(mi+1).padStart(2,'0')}</b></span><span><span style="font-weight:600;display:block">${esc(mTitle(c,mi))}</span><span class="xs muted">${m.lessons.length} уроков · ${mins} мин · практика${m.project?' · проект':''}</span><span style="display:block;max-width:260px;margin-top:8px">${UI.bar(mp)}</span></span>${st}</summary>
      ${m.lessons.map((l,li)=>`<a class="lesson-row ${isEnrolled(c.slug)?'':'locked'}" href="${isEnrolled(c.slug)?'#/lesson/'+l.id:Auth.user?'#/course/'+c.slug+'?locked=1':'#/signup?next='+encodeURIComponent('#/course/'+c.slug+'?enroll=1')}"><span class="status ${d[l.id]?'done':l.id===next.id&&isEnrolled(c.slug)?'cur':''}" aria-label="${d[l.id]?'Пройден':'Не пройден'}">${d[l.id]?'✓':isEnrolled(c.slug)?'':'🔒'}</span><span>${String(li+1).padStart(2,'0')} — ${esc(lTitle(l))}</span><span class="xs muted">${isPro(l)?'Видео · кейс · тест · лаб.':l.kind==='video'?'Видео':l.kind==='interactive'?'Интерактив':'Текст'} · ${l.mins} мин</span></a>`).join('')}
      ${c.slug==='ai-foundations'&&mi<5?(()=>{ const e=(Store.get().exams||{})[mi+1]; return `<div class="lesson-row" style="background:var(--surface)"><span class="status ${e?.passed?'done':''}" style="${e?.passed?'':'border-style:dashed'}">${e?.passed?'✓':'✎'}</span><span>Экзамен модуля · ${examQuestions(mi+1).length} вопросов · порог ${EXAM_PASS}%${e?` · лучший ${e.best}%`:''}</span><a class="btn sm" href="#/exam/${mi+1}">${e?'Пересдать':'Сдать'}</a></div>` })():`<div class="lesson-row" style="background:var(--surface)"><span class="status" style="border-style:dashed">⟡</span><span>${esc(m.practice)}</span><a class="btn sm" href="#/practice">Открыть</a></div>`}
      </details>`}).join('')}
  </section>`:''}

${!sub?`  ${c.slug==='ai-foundations'?(()=>{ const cc=courseCert(c); return `<section class="section" style="padding-top:0">${UI.sectionHead('Сертификат','Выдаётся за реальный результат, а не за просмотр')}<div class="grid g3"><div class="tile"><b class="small">21 урок</b><p class="xs muted" style="margin-top:4px">Видео, разбор, кейс, тест из 3 вопросов и лабораторная в каждом</p></div><div class="tile"><b class="small">5 экзаменов + финальный</b><p class="xs muted" style="margin-top:4px">Вопросы на применение, порог 70%, разбор ошибок и повторение</p></div><div class="tile"><b class="small">Итоговый проект</b><p class="xs muted" style="margin-top:4px">AI-система для вашей работы, оценка по рубрике</p></div></div>${cc.ok?'<p class="small" style="margin-top:12px;color:var(--ok)">Все требования выполнены.</p>':`<p class="small muted" style="margin-top:12px">Осталось: ${cc.missing.slice(0,3).map(esc).join(' · ')}${cc.missing.length>3?' …':''}</p>`}<a class="btn sm" style="margin-top:10px" href="#/exam/final">Финальный экзамен</a></section>` })():''}`:''}
${sub==='practice'?`  <section id="practice" class="section" style="padding-top:0">${UI.sectionHead('Практика','Задания с оценкой AI: Research → Prompt → Analysis → Generation → Editing → Final result')}
    <div class="grid g2">${(prac.length?prac:PRACTICE.slice(0,2)).map(t=>`<a class="tile link" href="#/practice/${t.id}"><div class="row between"><b style="font-weight:600">${esc(t.title)}</b><span class="badge iris">+${t.xp} XP</span></div><p class="small muted" style="margin-top:6px">${esc(t.brief)} · ${t.mins} мин</p></a>`).join('')}</div></section>

  ${proj?`<section id="project" class="section" style="padding-top:0">${UI.sectionHead('Проект','Финал направления — работа, которую можно показать')}<div class="panel pad row between"><div><b style="font-size:1.1rem">${esc(proj.title)}</b><p class="muted small" style="margin-top:6px;max-width:60ch">${esc(proj.desc)}</p></div><a class="btn primary" href="#/projects/${proj.id}">Открыть проект</a></div></section>`:''}

  <section id="tools" class="section" style="padding-top:0">${UI.sectionHead('AI tools в курсе','')}<div class="row">${c.models.map(m=>{const t=TOOLS.find(x=>x.name===m);return `<a class="tile link row" style="gap:10px;padding:10px 14px 10px 10px" href="${t?'#/tools?t='+t.slug:'#/tools'}">${UI.logo(m)}<span class="small">${esc(m)}</span></a>`}).join('')}</div></section>`:''}

${sub==='updates'?`  <section id="changes" class="section" style="padding-top:0">${UI.sectionHead('Что изменилось',`Last updated: ${c.updated} · Version ${c.version}`)}
    ${c.changelog.map(v=>`<div class="row" style="align-items:flex-start;gap:24px;padding:14px 0;border-top:1px solid var(--line)"><div style="width:130px"><b>v${v.v}</b><div class="xs muted">${v.date}</div></div><ul class="small t2" style="margin:0;padding-left:18px;flex:1">${v.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul></div>`).join('')}</section>`:''}

${sub==='faq'?`  <section id="faq" class="section faq" style="padding-top:0">${UI.sectionHead('FAQ','')}${faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>`:''}
  </div>${footer()}`;
};
Pages.course.after=(q,slug,sub)=>{ if(q.get('enroll')==='1'&&Auth.user&&!isEnrolled(slug)){ enroll(slug); toast('Курс получен — он в вашем кабинете'); Router.go('#/course/'+slug,true) }
  else if(q.get('locked')==='1'&&!isEnrolled(slug)) toast(Auth.user?'Получите курс, чтобы открыть уроки':'Зарегистрируйтесь, чтобы получить курс') };
function moduleDone(c,mi,nx){ const m=c.modules[mi]; const nm=c.modules[mi+1]; const pr=PRACTICE.find(p=>p.course===c.slug);
  openModal(`<div style="text-align:center;padding:8px 0"><div class="medal3d" aria-hidden="true"></div><span class="xs muted">Модуль ${String(mi+1).padStart(2,'0')}</span><h2 class="h2" style="margin:4px 0 8px">${esc(m.title)} — пройден</h2><p class="t2 small" style="max-width:44ch;margin:0 auto">${m.lessons.length} уроков позади. ${nm?`Дальше: «${esc(nm.title)}».`:''}</p>
  <div class="row" style="justify-content:center;margin-top:20px">${pr?`<a class="btn" href="#/practice/${pr.id}">Закрепить на практике</a>`:''}<a class="btn primary" href="${nx?'#/lesson/'+nx:'#/course/'+c.slug}">${nm?'Следующий модуль':'К курсу'}</a></div></div>`,'Модуль пройден') }
function courseDone(c){ const cc=courseCert(c); if(!cc.ok){ openModal(`<div style="text-align:center"><div class="medal3d" style="filter:grayscale(.6)"></div><h2 class="h2">Все уроки пройдены</h2><p class="t2" style="margin:8px 0 14px">Для сертификата осталось:</p><ul style="text-align:left;max-width:360px;margin:0 auto" class="small">${cc.missing.map(m=>`<li>${esc(m)}</li>`).join('')}</ul><div class="row" style="justify-content:center;margin-top:18px"><a class="btn primary" href="#/course/${c.slug}">К курсу</a></div></div>`,'Требования к сертификату'); return }
  const name=Store.get().name||Auth.user?.name||''; const nxc=Store.get().plan?.courses.find(s=>s!==c.slug&&courseProgress(courseBy(s))<100);
  openModal(`<div class="cert" data-tilt><div class="row between"><span class="brand" style="font-size:13px"><span class="brand-mark" style="width:20px;height:20px"></span>AI Academy</span><span class="xs muted">${new Date().toLocaleDateString('ru-RU')}</span></div>
    <p class="xs muted" style="margin-top:28px">Сертификат подтверждает, что</p><p class="display" style="font-size:1.8rem;margin:4px 0 10px">${esc(name)}</p><p class="small t2">прошёл(ла) курс</p><p style="font-weight:600;font-size:1.15rem;margin-top:4px">${esc(c.title)}</p>
    <p class="xs muted" style="margin-top:22px">${c.lessonCount} уроков · ${c.hours} ч · версия ${c.version} · ID ${hash(name+c.slug).toString(36).toUpperCase()}</p></div>
    <div class="row" style="justify-content:flex-end;margin-top:16px"><a class="btn" href="#/dashboard">В мой профиль</a>${nxc?`<a class="btn primary" href="#/course/${nxc}">Следующий курс плана</a>`:''}</div>`,'Сертификат'); Phys.scan($('#modal')) }
/* ---------- вкладки курса: каждая — отдельная страница ---------- */
const COURSE_TABS=[[undefined,'Обзор'],['program','Программа'],['practice','Практика и проект'],['updates','Обновления'],['faq','FAQ']];
const courseTabs=(c,sub)=>`<nav class="ctabs glass" aria-label="Разделы курса">${COURSE_TABS.map(([k,l])=>`<a href="#/course/${c.slug}${k?'/'+k:''}" ${k===sub?'aria-current="page"':''}>${l}</a>`).join('')}</nav>`;
