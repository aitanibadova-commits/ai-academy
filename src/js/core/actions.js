/* =========================================================
   GLOBAL ACTIONS (event delegation)
   ========================================================= */
const Actions={
  search:()=>openSearch(),
  close:()=>closeAll(),
  /* «Как это работает?» — подсказки по текущей странице (туры грузятся лениво) */
  howTo:()=>Lazy.need('tours').then(()=>pageTour(true)),
  drawer:()=>{ const ae=document.activeElement; if(ae&&ae!==document.body) modalReturn=ae; $('#drawerNav').innerHTML=(Auth.user?`<a href="#/plan">Мой план</a><a href="#/mentor">AI-методолог</a>`:`<a href="#/signup">Регистрация</a><a href="#/login">Войти</a>`)+$$('.nav-links a').map(a=>`<a href="${a.getAttribute('href')}">${a.textContent}</a>`).join('')+`<a href="#/simulator">AI Simulator</a><a href="#/admin">Admin CMS</a>`+(Auth.user?`<button data-act="logout" style="color:var(--err);text-align:left;padding:9px 12px">Выйти</button>`:''); $('#drawer').classList.add('open'); $('#scrim').classList.add('open') },
  notifs:()=>{ const list=notifications(); Store.set({notifsSeen:today()+':'+list.length}); $('#notifDot').hidden=true; openModal(`<h2 class="h3" style="margin-bottom:12px">Уведомления</h2>${list.length?list.map(([i,t,sub,h])=>`<a class="sr-item" href="${h}"><span class="sr-ico">${i}</span><span><b class="small" style="font-weight:600">${esc(t)}</b><span class="xs muted" style="display:block">${esc(sub)}</span></span></a>`).join(''):`<p class="small muted">${Auth.user?'Новых уведомлений нет.':'Войдите, чтобы получать напоминания по плану.'}</p>`}`,'Уведомления') },
  theme:()=>{ const t=Store.get().theme==='light'?'dark':'light'; Store.set({theme:t}); document.documentElement.dataset.theme=t },
  toggleFilters:()=>$('#filters').classList.toggle('open'),
  /* боковые панели урока на телефоне — нижний лист с кнопкой «✕»; фокус внутри, после закрытия возвращается */
  sheet:(el)=>{ const ae=document.activeElement; if(ae&&ae!==document.body) modalReturn=ae; const sh=$(el.dataset.t); sh.classList.add('sheet-open'); $('#scrim').classList.add('open'); setTimeout(()=>sh.querySelector('.sheet-x')?.focus(),60) },
  sheetClose:()=>closeAll(),
  bookmark:(el)=>{ const id=el.dataset.id; Store.set(s=>({bookmarks:s.bookmarks.includes(id)?s.bookmarks.filter(x=>x!==id):[...s.bookmarks,id]})); const on=Store.get().bookmarks.includes(id); el.setAttribute('aria-pressed',on); el.textContent=on?'★ В закладках':'☆ В закладки' },
  complete:(el)=>{ const id=el.dataset.id; const L=LESSONS[id]; const was=!!Store.get().done[id]; const nx=el.dataset.next; if(!was){ if(window.__lessonT0) Signals.log('lesson_time',{ms:Math.min(Date.now()-window.__lessonT0,4*36e5),est:L.mins}); Effects.play('finish'); Transit.wave=true }
    if(!was){ Store.set(s=>({done:{...s.done,[id]:today()}})); addXP(XP_RULES.lesson,'урок завершён');
      const c=findCourse(L.course), d=Store.get().done;
      if(allLessons(c).every(l=>d[l.id])) return courseDone(c);
      if(c.modules[L.module].lessons.every(l=>d[l.id])) return moduleDone(c,L.module,nx) }
    Router.go(nx?'#/lesson/'+nx:'#/course/'+L.course) },
  lang:()=>{ const n=prefLang()==='en'?'ru':'en'; Store.set({lang:n}); $('#langBtn').textContent=n.toUpperCase(); toast(n==='en'?'Learning language: English':'Язык обучения: русский'); Router.render.keepScroll=true; Router.render() },
  setCourseLang:(el)=>{ const sl=el.dataset.c, lg=el.dataset.l; Store.set(s=>({courseLang:{...(s.courseLang||{}),[sl]:lg}})); toast(lg==='en'?'Course language: English':'Язык курса: русский'); Router.render.keepScroll=true; Router.render() },
  courseLang:(el)=>{ const sl=el.dataset.c; const lg=courseLang(sl)==='en'?'ru':'en'; Store.set(s=>({courseLang:{...(s.courseLang||{}),[sl]:lg}})); Router.render.keepScroll=true; Router.render() },
  mood:(el)=>{ Store.set(s=>({moods:[...(s.moods||[]),{v:+el.dataset.v,date:today()}].slice(-30)})); Signals.log('mood',{v:+el.dataset.v}); toast(+el.dataset.v<=2?'Спасибо, что честно. Сегодня облегчим нагрузку.':'Отлично, записал.'); Router.render.keepScroll=true; Router.render() },
  adapt:(el)=>{ applyAdapt(el.dataset.a,el.dataset.t||'Изменение программы',el.dataset.w||'по совету методолога'); if(!/^open:|^review$/.test(el.dataset.a)){ Router.render.keepScroll=true; Router.render() } },
  memAdd:async()=>{ const t=await Dialog.prompt({title:'Добавить в память',text:'Методолог и наставник будут учитывать это в советах и примерах. Удалить запись можно в любой момент.',label:'Что AI стоит знать о вас?',placeholder:'Например: веду отчёты в Google Таблицах, руковожу командой из 5 человек',ok:'Добавить'}); if(t&&t.trim()){ Store.set(s=>({memory:[...(s.memory||[]),{id:'u_'+Date.now().toString(36),text:t.trim(),src:'вы',date:today()}]})); Router.render.keepScroll=true; Router.render() } },
  memDel:(el)=>{ Store.set(s=>({memory:(s.memory||[]).filter(m=>m.id!==el.dataset.id)})); Router.render.keepScroll=true; Router.render() },
  memLearn:(el)=>{ Store.set(s=>({memory:[...(s.memory||[]),{id:'l_'+Date.now().toString(36),text:el.dataset.t,src:'обучение',date:today()}]})); Router.render.keepScroll=true; Router.render() },
  enroll:(el)=>{ enroll(el.dataset.c); toast('Курс добавлен в ваш кабинет'); const c=findCourse(el.dataset.c); Router.go('#/lesson/'+allLessons(c)[0].id) },
  rebalance:()=>{ const p=Store.get().plan; const np=buildPlan(p.answers,p.pace); np.created=today(); savePlan(np); toast('План перестроен с сегодняшнего дня'); Router.render.keepScroll=true; Router.render() },
  fileView:(el)=>{ const f=Files.cache[el.dataset.id]; openModal(`<h2 class="h3">${esc(f.name)}</h2><pre class="md-code" style="max-height:50vh;overflow:auto;margin-top:12px"><code>${esc(f.text.slice(0,20000))}</code></pre>`,'Файл') },
  fileDel:async(el)=>{ if(!await Dialog.confirm({title:'Удалить файл из хранилища?',text:'Файл пропадёт на всех ваших устройствах. Это действие нельзя отменить.',ok:'Удалить',danger:true})) return; Files.remove(el.dataset.id); Router.render.keepScroll=true; Router.render() },
  saveName:()=>{ const v=$('#accName').value.trim(); if(!v){ toast('Имя не может быть пустым'); return } Store.set({name:v}); renderNavAuth(); toast('Имя сохранено') },
  exportData:async()=>{ const data=JSON.stringify({exported:new Date().toISOString(),state:Store.get(),work:Work.cache,files:Files.cache,chats:await Vault.list('chat_'),events:await IDB.events()},null,2); try{ const dl=window.claude?.use?await window.claude.use('downloads'):null; if(dl){ await dl.save({filename:'ai-academy-data.json',data}); return } }catch(e){ ErrorLog.add('actions',e,{warn:true}) }
    if(!window.claude){ const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([data],{type:'application/json'})); a.download='ai-academy-data.json'; a.click(); return } copyText(data) },
  resetProgress:async()=>{ if(await Dialog.confirm({title:'Сбросить прогресс?',text:'Будут удалены пройденные уроки, результаты, заметки и план. Аккаунт сохранится. Это действие нельзя отменить.',ok:'Сбросить прогресс',danger:true})) Store.reset() },
  showCert:(el)=>{ courseDone(courseBy(el.dataset.c)) },
  userMenu:()=>{ const m=$('#userMenu'); if(!m.hidden){ m.hidden=true; return } const u=Auth.user; m.innerHTML=`<div style="padding:10px 12px 8px"><b class="small" style="display:block">${esc(Store.get().name||u.name)}</b><span class="xs muted">${esc(u.email||'')}</span></div><div class="hr" style="margin:4px 0"></div><a href="#/dashboard">My AI Journey</a><a href="#/account">Личный кабинет</a><a href="#/my-courses">Мои курсы</a><a href="#/mentor">AI-методолог</a><a href="#/account?tab=memory">Что AI знает обо мне</a><a href="#/account?tab=files">Мои файлы</a><a href="#/plan">Мой план</a><a href="#/dashboard">My AI Journey</a><a href="#/review">Повторение${reviewDue().length?' · '+reviewDue().length:''}</a><button data-act="theme">Сменить тему</button><div class="hr" style="margin:4px 0"></div><button data-act="logout" style="color:var(--err)">Выйти</button>`; m.hidden=false },
  logout:async()=>{ await Auth.logout(); $('#userMenu').hidden=true; renderNavAuth(); document.documentElement.dataset.theme='dark'; toast('Вы вышли из аккаунта'); Router.go('#/') },
  pwToggle:(el)=>{ const i=el.previousElementSibling; const show=i.type==='password'; i.type=show?'text':'password'; el.textContent=show?'Скрыть':'Показать'; el.setAttribute('aria-label',show?'Скрыть пароль':'Показать пароль') },
  pace:(el)=>{ const p=Store.get().plan; savePlan(buildPlan(p.answers,el.dataset.pace)); Router.render.keepScroll=true; Router.render(); toast('План пересчитан') },
  onbSkipAll:()=>{ /* базовый план + ответы, которые человек уже успел выбрать в онбординге (черновик) */ Store.set({setup:Math.max(3,Store.get().setup||0)}); if(typeof templateProgram==='function'){ setTimeout(()=>{ const p=Store.get().plan; if(p&&!Store.get().program) Store.set({program:templateProgram(p.answers,p),memory:mergeMemory(Store.get().memory||[],memoryFromAnswers(p.answers))}) },0) } savePlan(buildPlan({...{goals:['Просто разобраться, что такое AI','Экономить время на рутине'],exp:'Пробовал пару раз',time:'30 минут в день',days:['Пн','Ср','Пт'],format:['Короткие уроки']},...Object.fromEntries(Object.entries(Store.get().onbDraft||{}).filter(([k,v])=>Array.isArray(v)?v.length:v))})); Store.set({onbDraft:null}); Router.go(new URLSearchParams(location.hash.split('?')[1]||'').get('next')||'#/plan?fresh=1') },
  textSize:(el)=>{ const v=Math.max(.9,Math.min(1.25,(Store.get().textSize||1)+(+el.dataset.d)*.07)); Store.set({textSize:v}); $('.content').style.setProperty('--rs',v) },
  focus:(el)=>{ const pl=$('.player'); if(!pl) return; const on=pl.classList.toggle('focus'); el&&el.setAttribute('aria-pressed',on); if(on) Signals.log('focus'); toast(on?'Режим фокуса: F — выйти':'Режим фокуса выключен') },
  dl:(el)=>toast(`Файл «${el.dataset.name}» будет доступен после подключения хранилища`),
  savePrompt:(el)=>{ const id=el.dataset.id; const had=Store.get().savedPrompts.includes(id); Store.set(s=>({savedPrompts:had?s.savedPrompts.filter(x=>x!==id):[...s.savedPrompts,id]})); el.setAttribute('aria-pressed',!had); el.textContent=had?'☆ Save':'★ Saved'; if(!had){toast('Промпт сохранён');checkAchievements()} },
  customize:(el)=>customizePrompt(el.dataset.id),
  tool:(el)=>showTool(el.dataset.slug),
  projStep:(el)=>{ const id=el.dataset.id; const p=PROJECTS.find(x=>x.id===id); const cur=Store.get().projectsProgress[id]||{step:0,notes:{}}; const v=$('#projIn').value.trim(); if(!v){toast('Опишите результат этапа');return}
    const notes={...cur.notes,[cur.step]:v};
    if(cur.step>=p.steps.length-1){ Store.set(s=>({portfolio:[...s.portfolio,{id,title:p.title,date:today(),summary:v}],projectsProgress:{...s.projectsProgress,[id]:{step:cur.step,notes}}})); addXP(p.xp,'проект в портфолио') }
    else { Store.set(s=>({projectsProgress:{...s.projectsProgress,[id]:{step:cur.step+1,notes}}})); toast('Этап сохранён') }
    Router.render() },
  shareProject:(el)=>{ const p=PROJECTS.find(x=>x.id===el.dataset.id); Store.set(s=>({posts:[{id:'u'+Date.now(),author:s.name,kind:'Проект',title:p.title,body:(s.portfolio.find(x=>x.id===p.id)||{}).summary||p.desc,likes:0,replies:0,when:'только что'},...s.posts]})); Router.go('#/community') },
  post:()=>{ const t=$('#postTitle').value.trim(); if(!t){toast('Добавьте заголовок');return} Store.set(s=>({posts:[{id:'u'+Date.now(),author:s.name,kind:$('#postKind').value,title:t,body:$('#postBody').value,likes:0,replies:0,when:'только что'},...s.posts]})); toast('Опубликовано'); Router.render() },
  like:(el)=>{ const n=parseInt(el.textContent.replace(/\D/g,''))||0; el.textContent='♥ '+(n+1); el.style.color='var(--iris)'; el.disabled=true; const id=el.closest('.post')?.dataset.pid; if(id) Store.set(s=>({liked:{...(s.liked||{}),[id]:1}})) },
  newCourse:()=>{ openModal(`<h2 class="h3">Новый курс</h2><label class="label" style="margin-top:14px" for="ncT">Название</label><input class="input" id="ncT" placeholder="Например: AI для юристов"><label class="label" style="margin-top:10px" for="ncC">Категория</label><select class="select" id="ncC">${CATEGORIES.map(c=>`<option value="${c.id}">${c.name}</option>`).join('')}</select><label class="label" style="margin-top:10px" for="ncL">Уровень</label><select class="select" id="ncL">${LEVELS.map(l=>`<option value="${l}">${LEVEL_RU[l]}</option>`).join('')}</select><label class="label" style="margin-top:10px" for="ncM">Модули — по одному на строку, уроки через «;» после «|»</label><textarea class="textarea" id="ncM">Введение|Зачем AI юристу;Риски и конфиденциальность
Договоры|Анализ договора;Поиск рискованных условий</textarea><div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn ghost" data-act="close">Отмена</button><button class="btn primary" data-act="saveCourse">Создать курс</button></div>`,'Новый курс') },
  saveCourse:()=>{ const t=$('#ncT').value.trim(); if(!t){toast('Введите название');return} const slug='course-'+Date.now().toString(36);
    const modules=$('#ncM').value.split('\n').filter(x=>x.trim()).map((line,mi)=>{ let [mt,ls]=line.split('|'); if(!ls||!ls.trim()) ls='Новый урок'; return {title:mt.trim(),lessons:ls.split(';').filter(x=>x.trim()).map((lt,li)=>({id:`${slug}-${mi+1}-${li+1}`,title:lt.trim()}))} });
    Store.set(s=>({customCourses:[...s.customCourses,{slug,title:t,cat:$('#ncC').value,level:$('#ncL').value,hours:modules.length*2,desc:'Курс создан в Admin CMS.',instructor:s.name,modules}]})); toast('Курс создан'); Router.go('#/admin/lesson?c='+slug) },
  blkAdd:(el)=>editBlocks(bl=>bl.push(defaultBlock(el.dataset.t))),
  blkDel:(el)=>editBlocks(bl=>bl.splice(+el.dataset.i,1)),
  blkUp:(el)=>editBlocks(bl=>{const i=+el.dataset.i; if(i>0) [bl[i-1],bl[i]]=[bl[i],bl[i-1]]}),
  resetAll:async()=>{ if(await Dialog.confirm({title:'Сбросить всё?',text:'Будут удалены прогресс, заметки и созданные курсы. Это действие нельзя отменить.',ok:'Сбросить',danger:true})) Store.reset() }
};
function defaultBlock(t){ return ({text:{type:'text',heading:'Новый раздел',paras:['Текст блока. Отредактируйте в полной версии CMS.']},video:{type:'video',title:'Видео',mins:5,chapters:['Введение']},image:{type:'image',caption:'Иллюстрация'},interactive:{type:'interactive',widget:'compare'},quiz:{type:'quiz',q:'Новый вопрос?',opts:['Вариант A','Вариант B'],a:0},code:{type:'code',lang:'js',code:'console.log("hello")'},prompt:{type:'prompt',title:'Промпт',text:'Ты — {{роль}}. Задача: {{задача}}.'},simulator:{type:'simulator'},'ai-task':{type:'ai-task',text:'Примените идею урока к своей задаче.'},assignment:{type:'assignment',text:'Опишите, как вы примените урок.'},download:{type:'download',files:[['Материалы.pdf','100 КБ']]},checklist:{type:'checklist',title:'Чек-лист',items:['Пункт 1','Пункт 2']}})[t] }
function editBlocks(fn){ const lid=$('#blockList').dataset.lid; const bl=JSON.parse(JSON.stringify(lessonBlocks(LESSONS[lid]))); fn(bl); Store.set(s=>({customLessons:{...s.customLessons,[lid]:bl}})); Router.render.keepScroll=true; Router.render(); toast('Урок сохранён') }

document.addEventListener('click',e=>{
  const a=e.target.closest('[data-act]'); if(a){ e.preventDefault(); Actions[a.dataset.act]&&Actions[a.dataset.act](a); return }
  const g=e.target.closest('[data-go]'); if(g){ e.preventDefault(); Router.go(g.dataset.go,true); return }
  const c=e.target.closest('[data-copy]'); if(c){ copyText(c.dataset.copy); return }
  const ce=e.target.closest('[data-copy-el]'); if(ce){ copyText($(ce.dataset.copyEl).textContent); return }
  const an=e.target.closest('[data-anchor]'); if(an){ e.preventDefault(); const t=$(an.getAttribute('href')); t&&t.scrollIntoView({behavior:REDUCED?'auto':'smooth'}); return }
});
$('#scrim').addEventListener('click',closeAll);
document.addEventListener('keydown',e=>{
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){ e.preventDefault(); openSearch() }
  else if(e.key==='Escape') closeAll();
  else if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){ e.preventDefault(); openSearch() }
});

