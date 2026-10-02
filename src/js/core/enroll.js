/* ---------- Запись на курс ---------- */
function enrollCta(c,next,p){ if(!Auth.user) return `<a href="#/signup?next=${encodeURIComponent('#/course/'+c.slug+'?enroll=1')}" class="btn primary lg magnetic">Зарегистрироваться и получить курс</a>`;
  if(!isEnrolled(c.slug)) return `<button class="btn primary lg magnetic" data-act="enroll" data-c="${c.slug}">Получить курс бесплатно</button>`;
  return `<a href="#/lesson/${next.id}" class="btn primary lg magnetic">${p?'Продолжить обучение':'Начать первый урок'}</a>` }
function enroll(slug){ if(isEnrolled(slug)) return; Store.set(s=>({enrolled:{...(s.enrolled||{}),[slug]:today()},courseLang:{...(s.courseLang||{}),[slug]:courseLang(slug)}})); addXP(10,'запись на курс') }

