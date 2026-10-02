/* ---------- Мои курсы ---------- */
Pages.mycourses=()=>{ const mine=COURSES.filter(c=>isEnrolled(c.slug)||courseProgress(c)>0); const rest=recommendCourses().filter(c=>!mine.includes(c));
  return `<div class="wrap">${pageHead(backTo('#/dashboard','My AI Journey'),$t('mycours.moi_kursy'),$t('mycours.kursy_v_vashem'),`<a class="btn" href="#/courses">${$t('mycours.katalog')}</a>`)}
  ${mine.length?`<div class="grid g3">${mine.map(UI.courseCard).join('')}</div>`:`<div class="panel pad" style="text-align:center"><p class="lead" style="margin:0 auto">${$t('mycours.vy_esche_ne')}</p><a class="btn primary" style="margin-top:var(--s5)" href="#/courses">${$t('mycours.vybrat_kurs')}</a></div>`}
  ${rest.length?`<section class="section" style="padding-bottom:0">${UI.sectionHead($t('mycours.chto_vzyat_sleduyuschi'),$t('mycours.pod_navyk_kotoryy'))}<div class="grid g3">${rest.map(UI.courseCard).join('')}</div></section>`:''}
  </div>${footer()}` };

