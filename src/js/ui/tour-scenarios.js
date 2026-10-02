/* ---------- сценарии туров ---------- */
const TOURS={
  home:()=>{ const u=!!Auth.user; return [
    {sel:['.hero-content h1','.hero-content .l2','.hero-content'],title:$t('tourscena.this_is_ai'),text:$t('tourscena.a_platform_for')},
    {sel:u?['.cont-widget','#heroCta']:['#heroCta'],title:u?$t('tourscena.pick_up_where'):$t('tourscena.where_to_start'),text:u?$t('tourscena.shows_the_lesson'):$t('tourscena.sign_up_takes')},
    {sel:['.loop'],title:$t('tourscena.how_every_course'),text:$t('tourscena.not_a_playlist')},
    {sel:['#tryGrid'],title:$t('tourscena.try_it_right'),text:$t('tourscena.write_a_prompt')},
    {sel:['.cat-index'],title:$t('tourscena.tracks'),text:$t('tourscena.courses_are_grouped'),prefer:'top'},
    {sel:['#popH','.grid.g3 .ccard'],title:$t('tourscena.popular_starting_point'),text:$t('tourscena.most_start_with')},
    {sel:['.search-trigger'],fixed:true,title:$t('tourscena.search_everything'),text:$t('tourscena.courses_lessons_prompt')},
    {sel:['#langBtn'],fixed:true,title:$t('tourscena.learning_language'),text:$t('tourscena.russian_or_english')},
    {sel:u?['.sync-dot','#navAuth']:['#navAuth'],fixed:true,title:u?$t('tourscena.everything_saves_itsel'):$t('tourscena.sign_in_and'),text:u?$t('tourscena.the_dot_shows'):$t('tourscena.your_account_is')},
    {sel:['#aiFab'],fixed:true,title:$t('tourscena.the_ai_tutor'),text:$t('tourscena.the_corner_button'),when:()=>!!Auth.user}] },
  dashboard:()=>[
    {sel:['.page-head'],title:$t('tourscena.your_dashboard'),text:$t('tourscena.the_home_of')},
    {sel:['.hub-hero'],title:$t('tourscena.continue_learning'),text:$t('tourscena.the_ring_is')},
    {sel:['.hub-tile[href="#/plan"]'],title:$t('tourscena.my_plan'),text:$t('tourscena.a_week_by')},
    {sel:['.hub-tile[href="#/program"]'],title:$t('tourscena.my_programme'),text:$t('tourscena.written_by_the')},
    {sel:['.hub-tile[href="#/review"]'],title:$t('tourscena.review'),text:$t('tourscena.questions_you_missed')},
    {sel:['.hub-tile[href="#/progress"]'],title:$t('tourscena.progress_skills'),text:$t('tourscena.skill_map_daily')},
    {sel:['.hub-tile[href="#/account?tab=learning"]'],title:$t('tourscena.exams_labs'),text:$t('tourscena.all_rubric_grades')},
    {sel:['.hub-tile[href="#/mentor"]'],title:$t('tourscena.ai_methodologist'),text:$t('tourscena.a_separate_agent')},
    {sel:['.hub-tile[href="#/account?tab=media"]'],title:$t('tourscena.media_notes'),text:$t('tourscena.everything_you_watched')},
    {sel:['.hub-tile[href="#/account?tab=memory"]'],title:$t('tourscena.what_ai_knows'),text:$t('tourscena.facts_the_tutor')},
    {sel:['#navAuth .avatar','.nav-right .avatar'],fixed:true,title:$t('tourscena.profile_menu'),text:$t('tourscena.account_security_stora')}],
  course:()=>[
    {sel:['.c-hero .h1','.c-mini','.c-hero'],title:$t('tourscena.course_page'),text:$t('tourscena.everything_about_the')},
    {sel:['.lang-sw'],title:$t('tourscena.course_language'),text:$t('tourscena.take_the_course')},
    {sel:['.c-hero .btn.primary','.c-hero .btn'],title:$t('tourscena.start_or_continue'),text:$t('tourscena.the_button_takes')},
    {sel:['.c-hero .panel.pad'],title:$t('tourscena.author_and_your'),text:$t('tourscena.who_teaches_it')},
    {sel:['.kv'],title:$t('tourscena.the_course_in'),text:$t('tourscena.lessons_hours_practice')},
    {sel:['.ctabs'],title:$t('tourscena.course_sections'),text:$t('tourscena.overview_the_full')},
    {sel:['#get','.course-sub .section'],title:$t('tourscena.what_you_get'),text:$t('tourscena.a_practice_proven')}],
  lesson:()=>{ const mob=innerWidth<=1480; return [
    {sel:['.crumbs'],title:$t('tourscena.where_you_are'),text:$t('tourscena.course_module_lesson')},
    {sel:['#l7Path'],title:$t('tourscena.lesson_path'),text:$t('tourscena.the_lesson_is')},
    {sel:['#l7Now'],title:$t('tourscena.now_next_left'),text:$t('tourscena.this_line_answers')},
    {sel:['#saveInd'],title:$t('tourscena.saved'),text:$t('tourscena.everything_saves_on')},
    {sel:['#slowBtn'],title:$t('tourscena.slow_mode'),text:$t('tourscena.unclear_turn_it')},
    {sel:['.lesson-tools [data-act=textSize]'],title:$t('tourscena.text_size_and'),text:$t('tourscena.a_and_a')},
    {sel:['#phaseHost'],title:$t('tourscena.step_content'),text:$t('tourscena.the_current_step'),prefer:'top'},
    {sel:['#phNext'],fixed:true,title:$t('tourscena.the_next_button'),text:$t('tourscena.always_labelled_with')},
    {sel:['#phPrev'],fixed:true,title:$t('tourscena.back_without_losing'),text:$t('tourscena.go_back_to')},
    {sel:mob?['.lesson-mobile-bar [data-t="#pLeft"]']:['#pLeft'],fixed:mob,title:$t('tourscena.course_syllabus'),text:$t('tourscena.all_lessons_and'),prefer:'right'},
    {sel:mob?['.lesson-mobile-bar [data-t="#pRight"]']:['#pRight .tabs .tab[data-tab=tutor]'],fixed:mob,title:$t('tourscena.the_lesson_tutor'),text:$t('tourscena.ask_anything_the'),prefer:'left'},
    {sel:mob?[]:['#pRight .tabs .tab[data-tab=notes]'],title:$t('tourscena.notes'),text:$t('tourscena.personal_lesson_notes'),prefer:'left',when:()=>innerWidth>1480},
    {sel:mob?[]:['#pRight .tabs .tab[data-tab=res]'],title:$t('tourscena.resources'),text:$t('tourscena.lesson_notes_in'),prefer:'left',when:()=>innerWidth>1480},
    {sel:['#kbdBtn'],title:$t('tourscena.keyboard_shortcuts'),text:$t('tourscena.the_full_list')}] },
  account:()=>[
    {sel:['.acc-head'],title:$t('tourscena.your_account'),text:$t('tourscena.name_photo_level')},
    {sel:['[data-go="#/account?tab=memory"]'],title:$t('tourscena.what_ai_knows_2'),text:$t('tourscena.facts_from_the')},
    {sel:['[data-go="#/account?tab=media"]'],title:$t('tourscena.media_notes'),text:$t('tourscena.continue_watching_time')},
    {sel:['[data-go="#/account?tab=storage"]'],title:$t('tourscena.storage'),text:$t('tourscena.how_much_space')},
    {sel:['[data-go="#/account?tab=security"]'],title:$t('tourscena.security'),text:$t('tourscena.password_two_factor')},
    {sel:['[data-go="#/account?tab=data"]'],title:$t('tourscena.data_privacy'),text:$t('tourscena.what_we_store')}] };
/* туры внутри тренажёров: показываются при первом заходе, повторить — «?» в меню профиля или кнопка «Как это работает» */
TOURS.simulator=()=>[
  {sel:['#simModel'],title:$t('tourscena.1_pick_a'),text:$t('tourscena.the_simulator_mirrors')},
  {sel:['#simIn','.composer'],title:$t('tourscena.2_type_your'),text:$t('tourscena.this_is_the')},
  {sel:['#simSend'],title:$t('tourscena.3_run_it'),text:$t('tourscena.this_sends_the')},
  {sel:['.mission','#simTip'],title:$t('tourscena.what_the_result'),text:$t('tourscena.on_the_right')}];
TOURS.practice=()=>document.querySelector('#trainIn')?[
  {sel:['.callout'],title:$t('tourscena.the_task'),text:$t('tourscena.this_is_the_2')},
  {sel:['#trainIn'],title:$t('tourscena.write_your_prompt'),text:$t('tourscena.write_the_prompt')},
  {sel:['#trainEval'],title:$t('tourscena.get_a_score'),text:$t('tourscena.this_runs_the')},
  {sel:['#trainScore','#trainEval'],title:$t('tourscena.what_the_result'),text:$t('tourscena.scores_0_100')}]:[];
const TOUR_PAGES={home:'home',dashboard:'dashboard',course:'course',lesson:'lesson2',account:'account',simulator:'simulator',practice:'practice'};
function pageTour(force){ const page=document.body.dataset.page; const id=TOUR_PAGES[page]; if(!id||!TOURS[page==='lesson'?'lesson':page]) { if(force) toast($t('tourscena.no_tips_for')); return } Tour.run(id,TOURS[page==='lesson'?'lesson':page](),{force}) }
/* старт тура при первом заходе на страницу */
/* страница кабинета грузится лениво (группа account) — подключаем тур, когда её код загрузился */
const tourOnFirstVisit=pg=>{ const a=Pages[pg].after; Pages[pg].after=(...x)=>{ a&&a(...x); if(pg!=='home'&&pg!=='practice'&&!Auth.user) return; if(pg==='practice'&&x[1]) return; setTimeout(()=>{ if(document.body.dataset.page===pg) pageTour(false) },pg==='home'?1600:900) } };
['home','dashboard','course'].forEach(tourOnFirstVisit); ['account','simulator','practice'].forEach(g=>Lazy.after(g,()=>tourOnFirstVisit(g)));
/* первый заход на сайт: роутер отрисовал страницу раньше, чем подключились туры */
(Auth.ready||Promise.resolve()).then(()=>setTimeout(()=>{ if(Tour.cur) return; if(!Tour.cur) $('#tour')?.remove(); const pg=document.body.dataset.page; if(pg==='lesson') startTour(); else if(pg==='home'||Auth.user) pageTour(false) },1600));
function startTour(force){ setTimeout(()=>{ if(document.body.dataset.page==='lesson') Tour.run('lesson2',TOURS.lesson(),{force:!!force}) },force?0:700) };
/* «Подсказки по странице» — в меню профиля и в окне горячих клавиш */
const _um9=Actions.userMenu; Actions.userMenu=el=>{ _um9(el); const m=$('#userMenu'); if(m&&!m.hidden&&!m.querySelector('[data-tour]')){ const t=m.querySelector('[data-act=theme]'); t&&t.insertAdjacentHTML('beforebegin',`<button data-tour="1">${$t('tourscena.page_tips')}</button>`); const b=m.querySelector('[data-tour]'); b&&(b.onclick=()=>{ m.hidden=true; pageTour(true) }) } };
const _hk9=showHotkeys; showHotkeys=function(){ _hk9(); $('#modalBody').insertAdjacentHTML('beforeend',`<div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn sm" id="tourAgain">◎ ${$t('tourscena.show_page_tips')}</button></div>`); $('#tourAgain').onclick=()=>{ closeAll(); setTimeout(()=>pageTour(true),150) } };
/* контекстные подсказки в медиа тоже не вылезают за окно */
MediaHint.show=function(key,text,anchor){ const s=Store.get(); if(!anchor||(s.hintsSeen||{})[key]||Date.now()-(s.hintAt||0)<180000||$('.hint-bub')||Tour.cur) return; const r=anchor.getBoundingClientRect(); if(!r.width||r.bottom<0||r.top>innerHeight) return;
  Store.set({hintAt:Date.now(),hintsSeen:{...(s.hintsSeen||{}),[key]:1}});
  document.body.insertAdjacentHTML('beforeend',`<div class="hint-bub glass" role="status" style="left:-9999px;top:0"><span class="small">${esc(text)}</span><button class="btn sm ghost icon" aria-label="${$t('tourscena.close')}">✕</button></div>`);
  const b=$('.hint-bub'); const pos=()=>{ const rr=anchor.getBoundingClientRect(); const p=Place.calc(rr,b.offsetWidth,b.offsetHeight,{gap:10}); b.style.left=p.left+'px'; b.style.top=Math.max(12,Math.min(innerHeight-b.offsetHeight-12,p.top))+'px'; if(p.mode==='sheet') b.style.width=p.width+'px' }; pos();
  const close=()=>{ removeEventListener('resize',pos); b.classList.add('out'); setTimeout(()=>b.remove(),250) }; addEventListener('resize',pos); $('button',b).onclick=close; setTimeout(()=>$('.hint-bub')&&close(),12000); Router.onLeave(()=>{ removeEventListener('resize',pos); b.remove() }) };

