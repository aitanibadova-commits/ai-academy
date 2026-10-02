/* ---------- вкладки курса: каждая — отдельная страница ---------- */
const COURSE_TABS=[[undefined,$t('courstabs.obzor')],['program',$t('i18n.programma')],['practice',$t('courstabs.praktika_i_proekt')],['updates',$t('courstabs.obnovleniya')],['faq','FAQ']];
const courseTabs=(c,sub)=>`<nav class="ctabs glass" aria-label="${$t('courstabs.razdely_kursa')}">${COURSE_TABS.map(([k,l])=>`<a href="#/course/${c.slug}${k?'/'+k:''}" ${k===sub?'aria-current="page"':''}>${l}</a>`).join('')}</nav>`;

