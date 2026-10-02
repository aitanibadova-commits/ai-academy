/* core/router.js — Роутер: таблица маршрутов, рендер страницы, переходы. */
/* =========================================================
   PAGES
   ========================================================= */
const Pages={};
function parseRoute(h){ const raw=(h||'').slice(1)||'/'; const [path]=raw.split('?'); for(const [re,name] of ROUTES){ const m=path.match(re); if(m) return {page:name,arg:m[1],path} } return {page:'home',path} }
/* =========================================================
   ROUTER (route-level rendering, page transitions)
   ========================================================= */
const ROUTES=[
  [/^\/?$/,'home'],[/^\/courses$/,'courses'],[/^\/course\/([\w-]+)(?:\/(program|practice|updates|faq))?$/,'course'],[/^\/lesson\/([\w-]+)$/,'lesson'],
  [/^\/simulator$/,'simulator'],[/^\/practice(?:\/(\w+))?$/,'practice'],[/^\/dashboard$/,'dashboard'],[/^\/profile$/,'dashboard'],
  [/^\/models$/,'models'],[/^\/model\/([\w-]+)$/,'model'],[/^\/tools$/,'tools'],[/^\/prompts$/,'prompts'],
  [/^\/projects(?:\/(\w+))?$/,'projects'],[/^\/community$/,'community'],[/^\/admin(?:\/(\w+))?$/,'admin'],
  [/^\/signup$/,'signup'],[/^\/login$/,'login'],[/^\/onboarding$/,'onboarding'],[/^\/plan$/,'plan'],[/^\/account$/,'account'],[/^\/mentor$/,'mentor'],[/^\/signals$/,'signals'],[/^\/progress$/,'progress'],[/^\/portfolio$/,'portfolio'],[/^\/my-courses$/,'mycourses'],[/^\/program$/,'program'],[/^\/reset$/,'reset'],[/^\/review$/,'review'],[/^\/exam\/(\w+)$/,'exam']
,[/^\/studio$/,'studio']];
/* DATA: данные разделов, которые грузятся при первом заходе (см. manifest.json → lazy) */
const DATA={prompts:'data/prompts.js',community:'data/community.js',onboarding:'data/onboarding.js',admin:'data/admin.js'};
const needData=(...names)=>Loader.all(names.map(n=>DATA[n]));
/* both: объединить несколько «что догрузить» (null — ничего не нужно) */
const both=(...ps)=>{ ps=ps.filter(Boolean); return ps.length?Promise.all(ps):null };
/* ROUTE_DATA: что нужно загрузить до показа страницы. Возвращает Promise или null (всё уже есть). */
const ROUTE_DATA={
  lesson:(q,id)=>{ const L=LESSONS[id]; return L?Content.ensure(id):null },
  exam:(q,m)=>m==='final'?Content.ensureCourse('ai-foundations'):Content.ensure((courseBy('ai-foundations').modules[+m-1]?.lessons||[]).map(L=>L.id)),
  review:()=>Content.ensure(Object.keys(Store.get().review||{}).map(k=>k.split(':')[0])),
  account:q=>q.get('tab')==='media'?Content.ensure(Object.keys(Work.cache)):null,
  prompts:()=>needData('prompts'),
  model:()=>needData('prompts'),
  portfolio:()=>needData('prompts'),
  community:()=>needData('community'),
  onboarding:()=>needData('onboarding'),
  admin:()=>both(needData('admin','prompts'),Content.ensureAll()),
  studio:()=>Content.ensureAll()
};
const Router=(()=>{
  let leave=[];
  const render=()=>{
    leave.forEach(f=>{try{f()}catch(e){}}); leave=[];
    const raw=location.hash.slice(1)||'/'; const [path,qs]=raw.split('?'); const q=new URLSearchParams(qs||'');
    let page='home',arg,arg2;
    for(const [re,name] of ROUTES){ const m=path.match(re); if(m){page=name;arg=m[1];arg2=m[2];break} }
    const matched=ROUTES.some(([re])=>re.test(path));
    const PROTECTED=['lesson','dashboard','plan','onboarding','account','review','exam','simulator','mentor','signals','progress','portfolio','mycourses','program'];
    if(matched&&!Auth.isReady&&PROTECTED.includes(page)){ const main=$('#main'); main.innerHTML='<div class="wrap"><div class="skeleton" style="height:48px;width:40%"></div><div class="skeleton" style="height:260px;margin-top:20px"></div><p class="small muted" style="margin-top:14px">Загружаем ваш кабинет…</p></div>'; return }
    if(matched&&!Auth.user&&(PROTECTED.includes(page)||(page==='practice'&&arg)||(page==='projects'&&arg))){ location.replace('#/signup?next='+encodeURIComponent('#'+raw)); return }
    if(matched&&page==='lesson'&&!LESSONS[arg]) (Store.get().customCourses||[]).forEach(hydrateCustom);
    if(matched&&Auth.user&&page==='lesson'){ const L=LESSONS[arg]; if(L&&!isEnrolled(L.course)){ location.replace('#/course/'+L.course+'?locked=1'); return } }
    if(matched&&Auth.user&&(page==='signup'||page==='login'||page==='reset')){ location.replace(Store.get().plan?'#/dashboard':'#/onboarding'); return }
    const main=$('#main'); Hero3D.unmount(); CUR_LANG=page==='lesson'&&LESSONS[arg]?lessonLang(LESSONS[arg]):page==='exam'?courseLang('ai-foundations'):'ru'; $('#nudge')&&$('#nudge').remove();
    /* данные страницы: если их ещё нет — показываем «загрузку», догружаем и рисуем заново */
    const need=matched&&ROUTE_DATA[page]?ROUTE_DATA[page](q,arg,arg2):null;
    if(need){ const tok=render.tok=(render.tok||0)+1; main.innerHTML=loadingView(page); document.body.dataset.page=page;
      need.then(()=>{ if(render.tok===tok) render() },err=>{ if(render.tok!==tok) return; main.innerHTML=loadErrorView(err); $('#loadRetry').onclick=()=>render() }); return }
    main.innerHTML=matched?Pages[page](q,arg,arg2):notFound();
    enterAnim(main);
    document.body.dataset.page=page;
    if(Pages[page].after&&matched) Pages[page].after(q,arg,arg2);
    if(matched) autoPageTour(page);
    Phys.scan(main); renderNavAuth(); Phys.scan($('#nav')); Ambient.set(page); setTimeout(()=>Nudge.check(page),1500); $('#userMenu').hidden=true; const fab=$('#aiFab'); if(fab) fab.hidden=['signup','login','reset','onboarding'].includes(page);
    // nav state
    const base='#/'+path.split('/')[1];
    $$('.nav-links a,.tabbar a').forEach(a=>a.getAttribute('href')===base||(base==='#/'&&a.getAttribute('href')==='#/')||(base==='#/course'&&a.getAttribute('href')==='#/courses')||(['#/progress','#/portfolio','#/my-courses','#/program','#/signals'].includes(base)&&a.getAttribute('href')==='#/dashboard')||(base==='#/lesson'&&a.getAttribute('href')==='#/courses')||(base==='#/model'&&a.getAttribute('href')==='#/models')?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
    const titles={signals:'Сигналы обучения',progress:'Прогресс и навыки',portfolio:'Портфолио',mycourses:'Мои курсы',program:'Моя программа',mentor:'AI-методолог',reset:'Восстановление пароля',account:'Личный кабинет',review:'Повторение',exam:'Экзамен',signup:'Регистрация',login:'Вход',onboarding:'Персональный план',plan:'Мой план',home:'AI Academy — Master AI',courses:'Курсы',course:'Курс',lesson:'Урок',simulator:'AI Simulator',practice:'Practice',dashboard:'My AI Journey',models:'AI Models',model:'AI Model',tools:'AI Tools',prompts:'Prompt Library',projects:'Projects',community:'Community',admin:'Admin CMS'};
    document.title=(page==='home'?'':titles[page]+' · ')+'AI Academy';
    if(!render.keepScroll) window.scrollTo(0,0); render.keepScroll=false;
    if(render.focus) main.focus({preventScroll:true}); render.focus=true;
    closeAll();
  };
  return {render,go(h,keepScroll){ render.keepScroll=!!keepScroll; if(location.hash===h) render(); else location.hash=h },onLeave(f){leave.push(f)}};
})();
let lastRoute=parseRoute(location.hash);
