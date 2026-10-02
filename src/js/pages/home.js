/* =========================================================
   PAGES
   ========================================================= */
const Pages={};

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

};

function heroCta(){ if(!Auth.user) return ['#/signup','Начать обучение — регистрация']; if(!Store.get().plan) return ['#/onboarding','Собрать мой план']; const n=nextPlanItem(); return [n?itemHref(n):'#/plan','Продолжить обучение'] }
function scoreView(r,compact){
  return `<div class="row" style="gap:22px;align-items:center;${compact?'':'margin-bottom:16px'}">
    <div class="score-wrap"><div class="score-dial" style="--p:${r.total}"></div><div class="val"><div><b>${r.total}</b><span class="xs muted">Prompt Score</span></div></div></div>
    <div style="flex:1;min-width:200px">${Object.entries(r.c).map(([k,v])=>`<div class="crit"><span class="muted">${CRIT_RU[k]}</span>${UI.bar(v)}<span class="xs" style="text-align:right">${v}</span></div>`).join('')}</div>
  </div>
  ${r.tips.length?`<div style="margin-top:14px">${r.tips.slice(0,compact?2:6).map(([h,t])=>`<div class="callout small" style="margin-top:8px"><b style="color:var(--text)">${h}.</b> ${t}</div>`).join('')}</div>`:`<p class="small" style="margin-top:14px;color:var(--ok)">Сильный промпт: все шесть критериев закрыты.</p>`}`;
}

function footer(){ return `<footer><div class="wrap grid g4"><div><div class="brand"><span class="brand-mark"></span>AI Academy</div><p class="muted small" style="margin-top:12px;max-width:30ch">Образовательная система для работы с AI: учитесь, практикуйтесь, стройте.</p></div>
  <div class="small stack"><b>Обучение</b><a class="muted" href="#/courses">Курсы</a><a class="muted" href="#/practice">Тренажёры</a><a class="muted" href="#/simulator">AI Simulator</a><a class="muted" href="#/projects">Проекты</a></div>
  <div class="small stack"><b>Ресурсы</b><a class="muted" href="#/models">AI Models</a><a class="muted" href="#/tools">AI Tools</a><a class="muted" href="#/prompts">Prompt Library</a><a class="muted" href="#/community">Community</a></div>
  <div class="small stack"><b>Аккаунт</b><a class="muted" href="#/dashboard">My AI Journey</a><a class="muted" href="#/admin">Admin CMS</a><button class="muted" data-act="theme" style="text-align:left">Сменить тему</button></div></div></footer>` }

