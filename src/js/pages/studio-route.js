/* v8: маршрут студии, экспорт ZIP, ссылка в меню */
ROUTES.push([/^\/studio$/,'studio']);
Actions.exportData=()=>exportAll(false);
const _um8=Actions.userMenu; Actions.userMenu=el=>{ _um8(el); const m=$('#userMenu'); if(m&&!m.hidden&&!m.querySelector('[href="#/studio"]')){ const t=m.querySelector('[data-act=theme]'); t&&t.insertAdjacentHTML('beforebegin',$t('studiroute.a_href_account')) } };
