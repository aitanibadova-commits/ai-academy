/* pages/home.js — Главная. */
/* ---------- LANDING ---------- */
Pages.home=()=>{
  const cur=Store.get().lastLesson?LESSONS[Store.get().lastLesson]:null;
  return `
<section class="hero" aria-label="AI Academy">
  <div class="hero-fallback" aria-hidden="true"></div>
  <div class="hero-canvas" id="heroCanvas" aria-hidden="true"></div>
  <div class="hero-vignette" aria-hidden="true"></div>
  <div class="float-card glass" data-float="7" style="right:9%;top:24%"><span class="muted xs">Prompt Score</span><b>92<span class="xs muted"> / 100</span></b><div class="bar" style="margin-top:8px"><i style="width:92%"></i></div></div>
  <div class="float-card glass" data-float="9" style="right:30%;bottom:18%"><span class="muted xs">Навык разблокирован</span><b style="font-size:15px;margin-top:6px">AI Automation</b></div>
  <div class="float-card glass" data-float="5" style="right:6%;bottom:30%"><span class="muted xs">Сегодня</span><b style="font-size:15px;margin-top:6px">Неделя 1 из 8 · план готов</b></div>
  <div class="wrap hero-content">
    <div class="hero-reveal">
      <span class="badge iris" style="margin-bottom:22px"><span class="dot"></span>Бесплатно навсегда · курсы на русском и английском</span>
      <h1>MASTER AI.<span class="l2">BUILD THE FUTURE.</span></h1>
      <p class="sub">Практическая AI-платформа для работы, бизнеса, творчества и разработки.</p>
      <div class="ctas"><a href="${heroCta()[0]}" class="btn primary lg magnetic" id="heroCta">${heroCta()[1]}</a><a href="#/models" class="btn lg magnetic">Исследовать AI</a></div>
    </div>
  </div>
</section>

<section class="section wrap" aria-labelledby="loopH">
  <div class="row between" style="align-items:flex-end;margin-bottom:var(--s6)"><h2 class="h2" id="loopH" style="max-width:18ch">Каждый курс — это цикл, а не плейлист</h2><p class="muted" style="max-width:38ch">Видео здесь — только начало. Дальше вы делаете сами, получаете разбор и собираете проект в портфолио.</p></div>
  <div class="loop" data-s3d>
    <div><span class="n">1</span><h3>Learn</h3><p class="muted small">Короткие уроки с интерактивом: токены, контекст, сравнение ответов.</p></div>
    <div><span class="n">2</span><h3>Practice</h3><p class="muted small">Тренажёры и симуляторы интерфейсов: вы пишете промпт, а не смотрите, как пишут другие.</p></div>
    <div><span class="n">3</span><h3>Apply</h3><p class="muted small">Задания на ваших задачах с оценкой AI и конкретными улучшениями.</p></div>
    <div><span class="n">4</span><h3>Build</h3><p class="muted small">Проект в конце направления — в ваше портфолио.</p></div>
  </div>
</section>

<section class="section wrap" aria-labelledby="tryH" style="padding-top:0">
  <div class="panel" style="padding:clamp(20px,4vw,44px);display:grid;grid-template-columns:1.2fr 1fr;gap:var(--s6)" id="tryGrid" data-s3d>
    <div>
      <h2 class="h2" id="tryH">Попробуйте прямо сейчас</h2>
      <p class="muted" style="margin:10px 0 18px;max-width:48ch">Задача: создайте промпт для анализа маркетинговой кампании. Оценка обновляется, пока вы пишете.</p>
      <label class="sr-only" for="heroPrompt">Ваш промпт</label>
      <textarea class="textarea" id="heroPrompt" style="min-height:170px" placeholder="Например: Ты — маркетинг-аналитик. Проанализируй кампанию…">Проанализируй нашу рекламную кампанию</textarea>
      <div class="row" style="margin-top:12px"><a href="#/practice" class="btn">Открыть полный тренажёр</a><span class="xs muted">Без регистрации</span></div>
    </div>
    <div id="heroScore"></div>
  </div>
</section>

<section class="section wrap" aria-labelledby="dirH" style="padding-top:0">
  ${UI.sectionHead('<span id="dirH">Направления</span>','AI для конкретной профессии: от офисной рутины до собственных AI-продуктов.',`<a href="#/courses" class="btn">Все курсы</a>`)}
  <div class="cat-index" data-s3d>${CATEGORIES.map(c=>{const n=COURSES.filter(x=>x.cat===c.id).length;return `<a class="cat-row" href="#/courses?cat=${c.id}"><span class="ico" aria-hidden="true">${c.ico}</span><h3>${c.name}</h3><span class="desc muted small">${c.desc}</span><span class="xs muted">${n?n+' курс'+(n>1?'а':''):'скоро'}</span></a>`}).join('')}</div>
</section>

<section class="section wrap" style="padding-top:0" aria-labelledby="popH">
  ${UI.sectionHead('<span id="popH">С чего начинают</span>','',`<a href="#/courses" class="btn ghost">Каталог</a>`)}
  <div class="grid g3" data-s3d>${COURSES.slice(0,3).map(UI.courseCard).join('')}</div>
</section>

<section class="section wrap" style="padding-top:0" aria-labelledby="modH">
  ${UI.sectionHead('<span id="modH">Отдельный курс для каждой модели</span>','Возможности, ограничения, тарифы, симулятор интерфейса и changelog — обновляется вместе с моделью.',`<a href="#/models" class="btn ghost">${MODELS.length} моделей</a>`)}
  <div class="scroll-x"><div class="row" style="flex-wrap:nowrap;gap:10px;padding-bottom:6px">${MODELS.map(m=>`<a href="#/model/${m.slug}" class="tile link row" style="flex:none;gap:10px;padding:10px 14px 10px 10px">${UI.logo(m.name)}<span><b style="font-weight:600;font-size:14px;display:block">${esc(m.name)}</b><span class="xs muted">${esc(m.type)}</span></span></a>`).join('')}</div></div>
</section>
${footer()}`;
};
Pages.home.after=()=>{
  const ta=$('#heroPrompt'); const box=$('#heroScore');
  const r=()=>{ box.innerHTML=scoreView(scorePrompt(ta.value),true) }; ta.addEventListener('input',r); r();
  if(innerWidth<900) $('#tryGrid').style.gridTemplateColumns='1fr';
  Hero3D.mount($('#heroCanvas'));
  const hc=$('#heroCta'); hc.addEventListener('pointerenter',()=>Hero3D.energy(.7)); hc.addEventListener('pointerleave',()=>Hero3D.energy(0)); hc.addEventListener('focus',()=>Hero3D.energy(.7)); hc.addEventListener('blur',()=>Hero3D.energy(0));
  homeContinueWidget() };
/* homeContinueWidget: плашка «Продолжить с того места» для вошедшего пользователя */
function homeContinueWidget(){ const s=Store.get(); const L=Auth.user&&s.lastLesson&&LESSONS[s.lastLesson]; if(!L||sessionStorageGet('contHide')) return; const rb=resumeBits(L);
  document.body.insertAdjacentHTML('beforeend',`<div class="cont-widget glass" id="contW" role="complementary" aria-label="${tx('Продолжить обучение','Continue learning')}"><div style="min-width:0"><span class="xs muted">${tx('Продолжить с того места','Pick up where you left off')}</span><b class="small">${esc(lTitle(L))}</b>${rb?`<span class="xs t2">${esc(rb)}</span>`:''}</div><a class="btn sm primary" href="#/lesson/${L.id}">▶ ${tx('Продолжить','Continue')}</a><button class="btn sm ghost icon" id="contX" aria-label="${tx('Скрыть','Hide')}">✕</button></div>`);
  $('#contX').onclick=()=>{ sessionStorageSet('contHide',1); $('#contW').remove() }; Router.onLeave(()=>$('#contW')?.remove()) }
function heroCta(){ if(!Auth.user) return ['#/signup','Начать обучение — регистрация']; if(!Store.get().plan) return ['#/onboarding','Собрать мой план']; const n=nextPlanItem(); return [n?itemHref(n):'#/plan','Продолжить обучение'] }
