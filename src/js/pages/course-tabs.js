/* ---------- вкладки курса: каждая — отдельная страница ---------- */
const COURSE_TABS=[[undefined,'Обзор'],['program','Программа'],['practice','Практика и проект'],['updates','Обновления'],['faq','FAQ']];
const courseTabs=(c,sub)=>`<nav class="ctabs glass" aria-label="Разделы курса">${COURSE_TABS.map(([k,l])=>`<a href="#/course/${c.slug}${k?'/'+k:''}" ${k===sub?'aria-current="page"':''}>${l}</a>`).join('')}</nav>`;

