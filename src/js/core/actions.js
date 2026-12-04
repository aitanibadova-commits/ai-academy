/* =========================================================
   GLOBAL ACTIONS (event delegation)
   ========================================================= */
const Actions={
  search:()=>openSearch(),
  install:()=>Pwa.install(),
  listen:el=>Listen.start(el.dataset.slug),
  offline:el=>{ const slug=el.dataset.slug; if(Pwa.saved()[slug]) return Dialog.confirm({title:$t('pwa.remove'),text:$t('pwa.saved')+' · '+(Pwa.saved()[slug].mb||0)+' MB',ok:$t('pwa.remove'),danger:true}).then(y=>y&&Pwa.removeCourse(slug).then(()=>{ toast($t('pwa.removed')); el.textContent=$t('pwa.save') }));
    el.disabled=true; const t0=el.textContent; Pwa.saveCourse(slug,(d,n)=>{ el.textContent=`${$t('pwa.saving')} · ${Math.round(d/n*100)}%` })
      .then(r=>{ toast(`${$t('pwa.saved')} · ${r.mb} MB`); el.textContent='✓ '+$t('pwa.saved'); el.disabled=false })
      .catch(e=>{ ErrorLog.add('pwa-save',e); toast($t('pwa.fail')); el.textContent=t0; el.disabled=false }) },
  close:()=>closeAll(),
  selectAll:(el)=>{ try{ el.select() }catch(e){ /* не поле ввода */ } },
  /* «Как это работает?» — подсказки по текущей странице (туры грузятся лениво) */
  howTo:()=>Lazy.need('tours').then(()=>pageTour(true)),
  drawer:()=>{ const ae=document.activeElement; if(ae&&ae!==document.body) modalReturn=ae; $('#drawerNav').innerHTML=(Auth.user?`<a href="#/plan">${$t('navauth.moy_plan')}</a><a href="#/mentor">${$t('chat.ai_metodolog')}</a>`:`<a href="#/signup">${$t('navauth.registraciya')}</a><a href="#/login">${$t('navauth.voyti')}</a>`)+$$('.nav-links a').map(a=>`<a href="${a.getAttribute('href')}">${a.textContent}</a>`).join('')+`<a href="#/simulator">AI Simulator</a><button data-act="device" class="dev-switch" style="text-align:left;padding:9px 12px">${$t(IS_M?'dev.to_d':'dev.to_m')}</button>`+(Pwa.installed?'':`<button data-act="install" style="text-align:left;padding:9px 12px">${$t('pwa.install')}</button>`)+(Auth.user?`<button data-act="logout" style="color:var(--err);text-align:left;padding:9px 12px">${$t('actio.vyyti')}</button>`:''); $('#drawer').classList.add('open'); $('#scrim').classList.add('open') },
  notifs:()=>{ const list=notifications(); Store.set({notifsSeen:today()+':'+list.length}); $('#notifDot').hidden=true; openModal(`<h2 class="h3" style="margin-bottom:12px">${$t('actio.uvedomleniya')}</h2>${list.length?list.map(([i,t,sub,h])=>`<a class="sr-item" href="${h}"><span class="sr-ico">${i}</span><span><b class="small" style="font-weight:600">${esc(t)}</b><span class="xs muted" style="display:block">${esc(sub)}</span></span></a>`).join(''):`<p class="small muted">${Auth.user?$t('actio.novyh_uvedomleniy_net'):$t('actio.voydite_chtoby_polucha')}</p>`}`,$t('actio.uvedomleniya')) },
  /* переключение версии сайта: телефон ↔ компьютер (выбор запоминается) */
  device:()=>{ const to=IS_M?'d':'m'; try{ localStorage.setItem('aia:dev',to) }catch(e){} if(window.__SPLIT) location.href=(to==='m'?'m.html':'index.html')+location.hash; else location.reload() },
  theme:()=>{ const t=Store.get().theme==='light'?'dark':'light'; Store.set({theme:t}); document.documentElement.dataset.theme=t },
  toggleFilters:()=>$('#filters').classList.toggle('open'),
  /* боковые панели урока на телефоне — нижний лист с кнопкой «✕»; фокус внутри, после закрытия возвращается */
  sheet:(el)=>{ const ae=document.activeElement; if(ae&&ae!==document.body) modalReturn=ae; const sh=$(el.dataset.t); sh.classList.add('sheet-open'); $('#scrim').classList.add('open'); setTimeout(()=>sh.querySelector('.sheet-x')?.focus(),60) },
  sheetClose:()=>closeAll(),
  bookmark:(el)=>{ const id=el.dataset.id; Store.set(s=>({bookmarks:s.bookmarks.includes(id)?s.bookmarks.filter(x=>x!==id):[...s.bookmarks,id]})); const on=Store.get().bookmarks.includes(id); el.setAttribute('aria-pressed',on); el.textContent=on?$t('actio.v_zakladkah'):$t('actio.v_zakladki') },
  complete:(el)=>{ const id=el.dataset.id; const L=LESSONS[id]; const was=!!Store.get().done[id]; const nx=el.dataset.next; if(!was){ if(window.__lessonT0) Signals.log('lesson_time',{ms:Math.min(Date.now()-window.__lessonT0,4*36e5),est:L.mins}); Effects.play('finish'); Transit.wave=true }
    if(!was){ Store.set(s=>({done:{...s.done,[id]:today()}})); reviewSeed(id); addXP(XP_RULES.lesson,$t('actio.urok_zavershen'));
      const c=findCourse(L.course), d=Store.get().done;
      if(allLessons(c).every(l=>d[l.id])) return courseDone(c);
      if(c.modules[L.module].lessons.every(l=>d[l.id])) return moduleDone(c,L.module,nx) }
    Router.go(nx?'#/lesson/'+nx:'#/course/'+L.course) },
  lang:()=>{ const n=prefLang()==='en'?'ru':'en'; Store.set({lang:n}); $('#langBtn').textContent=n.toUpperCase(); toast(n==='en'?'Learning language: English':$t('actio.yazyk_obucheniya_russk')); Router.render.keepScroll=true; Router.render() },
  setCourseLang:(el)=>{ const sl=el.dataset.c, lg=el.dataset.l; Store.set(s=>({courseLang:{...(s.courseLang||{}),[sl]:lg}})); toast(lg==='en'?'Course language: English':$t('actio.yazyk_kursa_russkiy')); Router.render.keepScroll=true; Router.render() },
  courseLang:(el)=>{ const sl=el.dataset.c; const lg=courseLang(sl)==='en'?'ru':'en'; Store.set(s=>({courseLang:{...(s.courseLang||{}),[sl]:lg}})); Router.render.keepScroll=true; Router.render() },
  mood:(el)=>{ Store.set(s=>({moods:[...(s.moods||[]),{v:+el.dataset.v,date:today()}].slice(-30)})); Signals.log('mood',{v:+el.dataset.v}); toast(+el.dataset.v<=2?$t('actio.spasibo_chto_chestno'):$t('actio.otlichno_zapisal')); Router.render.keepScroll=true; Router.render() },
  adapt:(el)=>{ applyAdapt(el.dataset.a,el.dataset.t||$t('actio.izmenenie_programmy'),el.dataset.w||$t('mentoactio.po_sovetu_metodologa')); if(!/^open:|^review$/.test(el.dataset.a)){ Router.render.keepScroll=true; Router.render() } },
  memAdd:async()=>{ const t=await Dialog.prompt({title:$t('actio.dobavit_v_pamyat'),text:$t('actio.metodolog_i_nastavnik'),label:$t('actio.chto_ai_stoit'),placeholder:$t('actio.naprimer_vedu_otchety'),ok:$t('actio.dobavit')}); if(t&&t.trim()){ Store.set(s=>({memory:[...(s.memory||[]),{id:'u_'+Date.now().toString(36),text:t.trim(),src:$t('actio.vy'),date:today()}]})); Router.render.keepScroll=true; Router.render() } },
  memDel:(el)=>{ Store.set(s=>({memory:(s.memory||[]).filter(m=>m.id!==el.dataset.id)})); Router.render.keepScroll=true; Router.render() },
  memLearn:(el)=>{ Store.set(s=>({memory:[...(s.memory||[]),{id:'l_'+Date.now().toString(36),text:el.dataset.t,src:$t('actio.obuchenie'),date:today()}]})); Router.render.keepScroll=true; Router.render() },
  enroll:(el)=>{ enroll(el.dataset.c); toast($t('actio.kurs_dobavlen_v')); const c=findCourse(el.dataset.c); Router.go('#/lesson/'+allLessons(c)[0].id) },
  rebalance:()=>{ const p=Store.get().plan; const np=buildPlan(p.answers,p.pace); np.created=today(); savePlan(np); toast($t('actio.plan_perestroen_s')); Router.render.keepScroll=true; Router.render() },
  fileView:(el)=>{ const f=Files.cache[el.dataset.id]; openModal(`<h2 class="h3">${esc(f.name)}</h2><pre class="md-code" style="max-height:50vh;overflow:auto;margin-top:12px"><code>${esc(f.text.slice(0,20000))}</code></pre>`,$t('actio.fayl')) },
  fileDel:async(el)=>{ if(!await Dialog.confirm({title:$t('actio.udalit_fayl_iz'),text:$t('actio.fayl_propadet_na'),ok:$t('actio.udalit'),danger:true})) return; Files.remove(el.dataset.id); Router.render.keepScroll=true; Router.render() },
  saveName:()=>{ const v=$('#accName').value.trim(); if(!v){ toast($t('actio.imya_ne_mozhet')); return } Store.set({name:v}); renderNavAuth(); toast($t('actio.imya_sohraneno')) },
  exportData:async()=>{ const data=JSON.stringify({exported:new Date().toISOString(),state:Store.get(),work:Work.cache,files:Files.cache,chats:await Vault.list('chat_'),events:await IDB.events()},null,2); try{ const dl=window.claude?.use?await window.claude.use('downloads'):null; if(dl){ await dl.save({filename:'ai-academy-data.json',data}); return } }catch(e){ ErrorLog.add('actions',e,{warn:true}) }
    if(!window.claude||window.claude.__hosted){ const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([data],{type:'application/json'})); a.download='ai-academy-data.json'; a.click(); return } copyText(data) },
  resetProgress:async()=>{ if(await Dialog.confirm({title:$t('actio.sbrosit_progress'),text:$t('actio.budut_udaleny_proydenn'),ok:$t('actio.sbrosit_progress_2'),danger:true})) Store.reset() },
  showCert:(el)=>{ courseDone(courseBy(el.dataset.c)) },
  userMenu:()=>{ const m=$('#userMenu'); if(!m.hidden){ m.hidden=true; return } const u=Auth.user; m.innerHTML=`<div style="padding:10px 12px 8px"><b class="small" style="display:block">${esc(Store.get().name||u.name)}</b><span class="xs muted">${esc(u.email||'')}</span></div><div class="hr" style="margin:4px 0"></div><a href="#/dashboard">My AI Journey</a><a href="#/account">${$t('route.lichnyy_kabinet')}</a><a href="#/my-courses">${$t('journ.moi_kursy')}</a><a href="#/mentor">${$t('chat.ai_metodolog')}</a><a href="#/account?tab=memory">${$t('journ.chto_ai_znaet')}</a><a href="#/account?tab=files">${$t('journ.moi_fayly')}</a><a href="#/plan">${$t('navauth.moy_plan')}</a><a href="#/dashboard">My AI Journey</a><a href="#/review">${$t('revie.povtorenie')}${reviewDue().length?' · '+reviewDue().length:''}</a><button data-act="theme">${$t('home.smenit_temu')}</button><button data-act="device">${$t(IS_M?'dev.to_d':'dev.to_m')}</button>${Pwa.installed?'':`<button data-act="install">${$t('pwa.install')}</button>`}<div class="hr" style="margin:4px 0"></div><button data-act="logout" style="color:var(--err)">${$t('actio.vyyti')}</button>`; m.hidden=false },
  logout:async()=>{ await Auth.logout(); $('#userMenu').hidden=true; renderNavAuth(); document.documentElement.dataset.theme='dark'; toast($t('actio.vy_vyshli_iz')); Router.go('#/') },
  pwToggle:(el)=>{ const i=el.previousElementSibling; const show=i.type==='password'; i.type=show?'text':'password'; el.textContent=show?$t('actio.skryt'):$t('actio.pokazat'); el.setAttribute('aria-label',show?$t('actio.skryt_parol'):$t('actio.pokazat_parol')) },
  pace:(el)=>{ const p=Store.get().plan; savePlan(buildPlan(p.answers,el.dataset.pace)); Router.render.keepScroll=true; Router.render(); toast($t('actio.plan_pereschitan')) },
  onbSkipAll:()=>{ /* базовый план + ответы, которые человек уже успел выбрать в онбординге (черновик) */ Store.set({setup:Math.max(3,Store.get().setup||0)}); if(typeof templateProgram==='function'){ setTimeout(()=>{ const p=Store.get().plan; if(p&&!Store.get().program) Store.set({program:templateProgram(p.answers,p),memory:mergeMemory(Store.get().memory||[],memoryFromAnswers(p.answers))}) },0) } savePlan(buildPlan({...{goals:[$t('actio.prosto_razobratsya_cht'),$t('actio.ekonomit_vremya_na')],exp:$t('actio.proboval_paru_raz'),time:$t('progr.30_minut_v'),days:[$t('autom.pn'),$t('autom.sr'),$t('autom.pt')],format:[$t('actio.korotkie_uroki')]},...Object.fromEntries(Object.entries(Store.get().onbDraft||{}).filter(([k,v])=>Array.isArray(v)?v.length:v))})); Store.set({onbDraft:null}); Router.go(new URLSearchParams(location.hash.split('?')[1]||'').get('next')||'#/plan?fresh=1') },
  textSize:(el)=>{ const v=Math.max(.9,Math.min(1.25,(Store.get().textSize||1)+(+el.dataset.d)*.07)); Store.set({textSize:v}); $('.content').style.setProperty('--rs',v) },
  focus:(el)=>{ const pl=$('.player'); if(!pl) return; const on=pl.classList.toggle('focus'); el&&el.setAttribute('aria-pressed',on); if(on) Signals.log('focus'); toast(on?$t('actio.rezhim_fokusa_f'):$t('actio.rezhim_fokusa_vyklyuch')) },
  dl:(el)=>toast(`${$t('actio.fayl_2')}${el.dataset.name}${$t('actio.budet_dostupen_posle')}`),
  savePrompt:(el)=>{ const id=el.dataset.id; const had=Store.get().savedPrompts.includes(id); Store.set(s=>({savedPrompts:had?s.savedPrompts.filter(x=>x!==id):[...s.savedPrompts,id]})); el.setAttribute('aria-pressed',!had); el.textContent=had?'☆ '+$t('ui.save'):'★ '+$t('ui.saved'); if(!had){toast($t('actio.prompt_sohranen'));checkAchievements()} },
  customize:(el)=>Lazy.need('pages').then(()=>customizePrompt(el.dataset.id)),
  tool:(el)=>Lazy.need('pages').then(()=>showTool(el.dataset.slug)),
  projStep:(el)=>{ const id=el.dataset.id; const p=PROJECTS.find(x=>x.id===id); const cur=Store.get().projectsProgress[id]||{step:0,notes:{}}; const v=$('#projIn').value.trim(); if(!v){toast($t('actio.opishite_rezultat_etap'));return}
    const notes={...cur.notes,[cur.step]:v};
    if(cur.step>=p.steps.length-1){ Store.set(s=>({portfolio:[...s.portfolio,{id,title:p.title,date:today(),summary:v}],projectsProgress:{...s.projectsProgress,[id]:{step:cur.step,notes}}})); addXP(p.xp,$t('cours.proekt_v_portfolio')) }
    else { Store.set(s=>({projectsProgress:{...s.projectsProgress,[id]:{step:cur.step+1,notes}}})); toast($t('actio.etap_sohranen')) }
    Router.render() },
  shareProject:(el)=>{ const p=PROJECTS.find(x=>x.id===el.dataset.id); Store.set(s=>({posts:[{id:'u'+Date.now(),author:s.name,kind:$t('cours.proekt_2'),title:p.title,body:(s.portfolio.find(x=>x.id===p.id)||{}).summary||p.desc,likes:0,replies:0,when:$t('actio.tolko_chto')},...s.posts]})); Router.go('#/community') },
  post:()=>{ const t=$('#postTitle').value.trim(); if(!t){toast($t('actio.dobavte_zagolovok'));return} Store.set(s=>({posts:[{id:'u'+Date.now(),author:s.name,kind:$('#postKind').value,title:t,body:$('#postBody').value,likes:0,replies:0,when:$t('actio.tolko_chto')},...s.posts]})); toast($t('actio.opublikovano')); Router.render() },
  like:(el)=>{ const n=parseInt(el.textContent.replace(/\D/g,''))||0; el.textContent='♥ '+(n+1); el.style.color='var(--iris)'; el.disabled=true; const id=el.closest('.post')?.dataset.pid; if(id) Store.set(s=>({liked:{...(s.liked||{}),[id]:1}})) },
  newCourse:()=>{ openModal(`<h2 class="h3">${$t('actio.novyy_kurs')}</h2><label class="label" style="margin-top:14px" for="ncT">${$t('actio.nazvanie')}</label><input class="input" id="ncT" placeholder="${$t('actio.naprimer_ai_dlya')}"><label class="label" style="margin-top:10px" for="ncC">${$t('actio.kategoriya')}</label><select class="select" id="ncC">${CATEGORIES.map(c=>`<option value="${c.id}">${c.name}</option>`).join('')}</select><label class="label" style="margin-top:10px" for="ncL">${$t('compo.uroven')}</label><select class="select" id="ncL">${LEVELS.map(l=>`<option value="${l}">${LEVEL_RU[l]}</option>`).join('')}</select><label class="label" style="margin-top:10px" for="ncM">${$t('actio.moduli_po_odnomu')}</label><textarea class="textarea" id="ncM">${$t('actio.vvedenie_zachem_ai')}</textarea><div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn ghost" data-act="close">${$t('guard.otmena')}</button><button class="btn primary" data-act="saveCourse">${$t('actio.sozdat_kurs')}</button></div>`,$t('actio.novyy_kurs')) },
  saveCourse:()=>{ const t=$('#ncT').value.trim(); if(!t){toast($t('actio.vvedite_nazvanie'));return} const slug='course-'+Date.now().toString(36);
    const modules=$('#ncM').value.split('\n').filter(x=>x.trim()).map((line,mi)=>{ let [mt,ls]=line.split('|'); if(!ls||!ls.trim()) ls=$t('actio.novyy_urok'); return {title:mt.trim(),lessons:ls.split(';').filter(x=>x.trim()).map((lt,li)=>({id:`${slug}-${mi+1}-${li+1}`,title:lt.trim()}))} });
    Store.set(s=>({customCourses:[...s.customCourses,{slug,title:t,created:Date.now(),cat:$('#ncC').value,level:$('#ncL').value,hours:modules.length*2,desc:$t('actio.kurs_sozdan_v'),instructor:s.name,modules}]})); toast($t('actio.kurs_sozdan')); Router.go('#/admin/lesson?c='+slug) },
  blkAdd:(el)=>editBlocks(bl=>bl.push(defaultBlock(el.dataset.t))),
  blkDel:(el)=>editBlocks(bl=>bl.splice(+el.dataset.i,1)),
  blkUp:(el)=>editBlocks(bl=>{const i=+el.dataset.i; if(i>0) [bl[i-1],bl[i]]=[bl[i],bl[i-1]]}),
  resetAll:async()=>{ if(await Dialog.confirm({title:$t('actio.sbrosit_vse'),text:$t('actio.budut_udaleny_progress'),ok:$t('actio.sbrosit'),danger:true})) Store.reset() }
};
function defaultBlock(t){ return ({text:{type:'text',heading:$t('actio.novyy_razdel'),paras:[$t('actio.tekst_bloka_otredaktir')]},video:{type:'video',title:$t('cours.video'),mins:5,chapters:[$t('actio.vvedenie')]},image:{type:'image',caption:$t('actio.illyustraciya')},interactive:{type:'interactive',widget:'compare'},quiz:{type:'quiz',q:$t('actio.novyy_vopros'),opts:[$t('actio.variant_a'),$t('actio.variant_b')],a:0},code:{type:'code',lang:'js',code:'console.log("hello")'},prompt:{type:'prompt',title:$t('actio.prompt'),text:$t('actio.ty_rol_zadacha')},simulator:{type:'simulator'},'ai-task':{type:'ai-task',text:$t('actio.primenite_ideyu_uroka')},assignment:{type:'assignment',text:$t('actio.opishite_kak_vy')},download:{type:'download',files:[[$t('actio.materialy_pdf'),$t('actio.100_kb')]]},checklist:{type:'checklist',title:$t('actio.chek_list'),items:[$t('actio.punkt_1'),$t('actio.punkt_2')]}})[t] }
function editBlocks(fn){ const lid=$('#blockList').dataset.lid; const bl=JSON.parse(JSON.stringify(lessonBlocks(LESSONS[lid]))); fn(bl); Store.set(s=>({customLessons:{...s.customLessons,[lid]:bl}})); Router.render.keepScroll=true; Router.render(); toast($t('actio.urok_sohranen')) }

document.addEventListener('click',e=>{
  const a=e.target.closest('[data-act]'); if(a){ e.preventDefault(); const f=Object.prototype.hasOwnProperty.call(Actions,a.dataset.act)&&Actions[a.dataset.act]; typeof f==='function'&&f(a); return }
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

