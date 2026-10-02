/* =========================================================
   ROUTER (route-level rendering, page transitions)
   ========================================================= */
const ROUTES=[
  [/^\/?$/,'home'],[/^\/courses$/,'courses'],[/^\/course\/([\w-]+)(?:\/(program|practice|updates|faq))?$/,'course'],[/^\/lesson\/([\w-]+)$/,'lesson'],
  [/^\/simulator$/,'simulator'],[/^\/practice(?:\/(\w+))?$/,'practice'],[/^\/dashboard$/,'dashboard'],[/^\/profile$/,'dashboard'],
  [/^\/models$/,'models'],[/^\/model\/([\w-]+)$/,'model'],[/^\/tools$/,'tools'],[/^\/prompts$/,'prompts'],
  [/^\/projects(?:\/(\w+))?$/,'projects'],[/^\/community$/,'community'],[/^\/admin(?:\/(\w+))?$/,'admin'],
  [/^\/signup$/,'signup'],[/^\/login$/,'login'],[/^\/onboarding$/,'onboarding'],[/^\/plan$/,'plan'],[/^\/account$/,'account'],[/^\/mentor$/,'mentor'],[/^\/signals$/,'signals'],[/^\/progress$/,'progress'],[/^\/portfolio$/,'portfolio'],[/^\/my-courses$/,'mycourses'],[/^\/program$/,'program'],[/^\/reset$/,'reset'],[/^\/review$/,'review'],[/^\/exam\/(\w+)$/,'exam']
];
const Router=(()=>{
  let leave=[];
  /* Предохранитель: если страница падает при отрисовке, пользователь видит экран
     «Что-то сломалось» с кнопками, а ошибка уходит в журнал (ErrorLog), а не белый экран. */
  const scrollMem=new Map(); let lastHash=null;
  addEventListener('popstate',()=>{ render.popped=true });
  const render=()=>{ if(lastHash&&lastHash!==location.hash) scrollMem.set(lastHash,window.scrollY); try{ draw() }catch(e){ ErrorLog.crash('render:'+(document.body.dataset.page||'?')+' '+(location.hash||'').split('?')[0],e); try{ closeAll() }catch(x){ /* необязательная возможность браузера — без неё всё работает */ } } };
  const draw=()=>{
    leave.forEach(f=>{try{f()}catch(e){ ErrorLog.add('route-leave',e) }}); leave=[];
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
    /* ленивый контент: если странице нужен контент уроков, которого ещё нет, — показываем загрузку и ждём */
    const groups=matched?groupNeeds(page,arg,q):null, need=matched?contentNeeds(page,arg,arg2):null;
    if((groups&&!groups.every(Lazy.ready))||(need&&!need.every(Content.has))){ const main=$('#main'), at=location.hash; Hero3D.unmount();
      main.innerHTML=`<div class="wrap" aria-busy="true"><div class="skeleton" style="height:48px;width:40%"></div><div class="skeleton" style="height:260px;margin-top:20px"></div><p class="small muted" style="margin-top:14px" role="status">${page==='lesson'?tx('Загружаем урок…','Loading the lesson…'):tx('Загружаем раздел…','Loading…')}</p></div>`;
      Promise.all([...(groups||[]).map(Lazy.need),Content.ensure(need||[])]).then(()=>{ if(location.hash===at) render() },e=>{ if(location.hash!==at) return;
        main.innerHTML=`<div class="wrap" style="padding:64px 0;max-width:620px"><div class="card" role="alert" style="padding:28px"><h1 class="h3">${tx('Не удалось загрузить материалы','Couldn’t load the materials')}</h1><p class="muted" style="margin-top:8px">${tx('Похоже, пропало подключение к интернету. Ваш прогресс сохранён.','It looks like the connection dropped. Your progress is saved.')}</p><button class="btn primary" type="button" id="contentRetry" style="margin-top:16px">${tx('Повторить','Try again')}</button></div></div>`;
        $('#contentRetry').onclick=()=>render() });
      return }
    const main=$('#main'); Hero3D.unmount(); CUR_LANG=page==='lesson'&&LESSONS[arg]?lessonLang(LESSONS[arg]):page==='exam'?courseLang('ai-foundations'):'ru'; $('#nudge')&&$('#nudge').remove();
    main.innerHTML=matched?Pages[page](q,arg,arg2):notFound();
    enterAnim(main);
    document.body.dataset.page=page;
    if(Pages[page].after&&matched) Pages[page].after(q,arg,arg2);
    SysBanner.mount(matched?page:'notfound');
    Phys.scan(main); renderNavAuth(); Phys.scan($('#nav')); Ambient.set(page); setTimeout(()=>{ if(document.body.dataset.page===page) Nudge.check(page) },1500); /* подсказка только если человек всё ещё на этой странице */ $('#userMenu').hidden=true; const fab=$('#aiFab'); if(fab) fab.hidden=['signup','login','reset','onboarding'].includes(page);
    // nav state
    const base='#/'+path.split('/')[1];
    $$('.nav-links a,.tabbar a').forEach(a=>a.getAttribute('href')===base||(base==='#/'&&a.getAttribute('href')==='#/')||(base==='#/course'&&a.getAttribute('href')==='#/courses')||(['#/progress','#/portfolio','#/my-courses','#/program','#/signals'].includes(base)&&a.getAttribute('href')==='#/dashboard')||(base==='#/lesson'&&a.getAttribute('href')==='#/courses')||(base==='#/model'&&a.getAttribute('href')==='#/models')?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
    const titles={signals:'Сигналы обучения',progress:'Прогресс и навыки',portfolio:'Портфолио',mycourses:'Мои курсы',program:'Моя программа',mentor:'AI-методолог',reset:'Восстановление пароля',account:'Личный кабинет',review:'Повторение',exam:'Экзамен',signup:'Регистрация',login:'Вход',onboarding:'Персональный план',plan:'Мой план',home:'AI Academy — Master AI',courses:'Курсы',course:'Курс',lesson:'Урок',simulator:'AI Simulator',practice:'Practice',dashboard:'My AI Journey',models:'AI Models',model:'AI Model',tools:'AI Tools',prompts:'Prompt Library',projects:'Projects',community:'Community',admin:'Admin CMS'};
    /* заголовок вкладки — всегда про текущую страницу: название курса, урока, модели, задания */
    const named=page==='course'&&courseBy(arg)?cTitle(courseBy(arg)):page==='lesson'&&LESSONS[arg]?lTitle(LESSONS[arg]):page==='model'&&modelBy(arg)?modelBy(arg).name:page==='practice'&&arg?(PRACTICE.find(t=>t.id===arg)||{}).title:page==='projects'&&arg?(PROJECTS.find(t=>t.id===arg)||{}).title:null;
    const pageTitle=!matched?'Страница не найдена':named||titles[page]||{studio:'Студия видеоуроков',exam:'Экзамен'}[page]||'';
    document.title=(matched&&page==='home'||!pageTitle?'':pageTitle+' · ')+'AI Academy';
    /* прокрутка: при «Назад/Вперёд» в браузере возвращаем туда, где человек был (урок восстанавливает своё место сам);
       при обычном переходе — наверх; keepScroll — перерисовка той же страницы без прыжка */
    if(render.popped&&page!=='lesson'&&scrollMem.has(location.hash)){ const y=scrollMem.get(location.hash); requestAnimationFrame(()=>window.scrollTo(0,y)) }
    else if(!render.keepScroll) window.scrollTo(0,0);
    render.keepScroll=false; render.popped=false; lastHash=location.hash;
    if(render.focus) main.focus({preventScroll:true}); render.focus=true;
    closeAll();
  };
  return {render,go(h,keepScroll){ render.keepScroll=!!keepScroll; if(location.hash===h) render(); else location.hash=h },onLeave(f){leave.push(f)}};
})();

