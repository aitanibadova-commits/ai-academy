/* ---------- Запись на курс ---------- */
function enrollCta(c,next,p){ if(!Auth.user) return `<a href="#/signup?next=${encodeURIComponent('#/course/'+c.slug+'?enroll=1')}" class="btn primary lg magnetic">${$t('enrol.zaregistrirovatsya_i_p')}</a>`;
  if(!isEnrolled(c.slug)) return `<button class="btn primary lg magnetic" data-act="enroll" data-c="${c.slug}">${$t('enrol.poluchit_kurs_besplatn')}</button>`;
  return `<a href="#/lesson/${next.id}" class="btn primary lg magnetic">${p?$t('home.prodolzhit_obuchenie'):$t('enrol.nachat_pervyy_urok')}</a>` }
function enroll(slug){ if(isEnrolled(slug)) return; Store.set(s=>({enrolled:{...(s.enrolled||{}),[slug]:today()},courseLang:{...(s.courseLang||{}),[slug]:courseLang(slug)}})); addXP(10,$t('enrol.zapis_na_kurs')) }

