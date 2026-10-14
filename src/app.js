/* app.js — Запуск приложения: тема, навигация, вход, первый рендер, туры. Подключается последним. */
/* ---------- boot ---------- */
document.documentElement.dataset.theme=Store.get().theme==='light'?'light':'dark';
if(Store.get().notifsRead) $('#notifDot').hidden=true;
renderNavAuth();
Vault.onStatus(()=>{ const d=$('.sync-dot'); if(!d) return; const st={saved:['ok','Сохранено в облаке'],saving:['warn','Сохраняем…'],offline:['err','Нет связи — повторим автоматически'],local:['muted','Данные на этом устройстве']}[Vault.status]; d.className='sync-dot '+st[0]; d.title=st[1] });
initAssistant();
Auth.init();
AI.onChange(()=>{ $$('.ai-src').forEach(e=>e.outerHTML=aiBadge()) });
addEventListener('hashchange',()=>{ const to=parseRoute(location.hash), from=lastRoute; const m=$('#main'); const same=from&&from.path===to.path; lastRoute=to;
  if(same){ Transit.cur=null; return Router.render() } Wash.play(); const k=Transit.kind(from,to); Transit.cur=k; Transit.d=Transit.dir(from,to);
  if(REDUCED||!m.firstElementChild||!m.animate||k==='wave') return Router.render();
  const a=m.animate(Transit.out[k](Transit.d),{duration:k==='dissolve'?260:220,easing:'cubic-bezier(.4,0,1,1)'}); a.onfinish=()=>Router.render() });
document.addEventListener('click',e=>{ const m=$('#userMenu'); if(!m.hidden&&!e.target.closest('#userMenu,[data-act=userMenu]')) m.hidden=true });
Router.render.focus=false;
 Router.render();
/* v7: undo для завершения урока (Actions объявлены в роутере выше) */
/* v8: маршрут студии, экспорт ZIP, ссылка в меню */
/* длительность урока = сумма реальных этапов (25–45 мин; capstone — отдельно) */
/* длительность уроков «AI Pro» — из сводки (считается по этапам урока при сборке, см. tools/gen_meta.py) */
Object.values(LESSONS).forEach(L=>{ const m=LESSON_META[L.id]; if(m) L.mins=typeof m.mins==='object'?(m.mins[courseLang(L.course)]||m.mins.ru):m.mins });
/* первый заход на сайт: роутер отрисовал страницу раньше, чем подключились туры */
(Auth.ready||Promise.resolve()).then(()=>setTimeout(()=>{ if(Tour.cur) return; if(!Tour.cur) $('#tour')?.remove(); const pg=document.body.dataset.page; if(pg==='lesson') startTour(); else if(pg==='home'||Auth.user) pageTour(false) },1600));
/* письма на своём хостинге: статус сервера приходит после первой отрисовки — показать плашку «подтвердите почту», если нужно */
if(typeof Hosted!=='undefined'&&Hosted&&Hosted.status) Hosted.status.then(()=>(Auth.ready||Promise.resolve()).then(()=>SysBanner.verify(document.body.dataset.page)));
