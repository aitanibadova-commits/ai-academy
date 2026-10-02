/* ---------- Мои курсы ---------- */
Pages.mycourses=()=>{ const mine=COURSES.filter(c=>isEnrolled(c.slug)||courseProgress(c)>0); const rest=recommendCourses().filter(c=>!mine.includes(c));
  return `<div class="wrap">${pageHead(backTo('#/dashboard','My AI Journey'),'Мои курсы','Курсы в вашем кабинете и прогресс по каждому.',`<a class="btn" href="#/courses">Каталог</a>`)}
  ${mine.length?`<div class="grid g3">${mine.map(UI.courseCard).join('')}</div>`:`<div class="panel pad" style="text-align:center"><p class="lead" style="margin:0 auto">Вы ещё не записаны ни на один курс.</p><a class="btn primary" style="margin-top:var(--s5)" href="#/courses">Выбрать курс</a></div>`}
  ${rest.length?`<section class="section" style="padding-bottom:0">${UI.sectionHead('Что взять следующим','Под навык, который стоит прокачать дальше')}<div class="grid g3">${rest.map(UI.courseCard).join('')}</div></section>`:''}
  </div>${footer()}` };

