/* =========================================================
   ОНБОРДИНГ: 3 коротких шага — «Кто вы», «Что умеете», «Что хотите» (≈ 5 вопросов, 1–2 минуты).
   • «Пропустить, начать с базового плана» — в самом начале и на каждом шаге (Actions.onbSkipAll:
     базовый план + то, что человек уже успел ответить, — черновик Store.onbDraft).
   • Остальные вопросы анкеты (ONB2) задаются позже, по ходу обучения — см. core/followup.js.
   • Режим «#/onboarding?ask=when,days» — один экран с нужными вопросами (например, из предложений методолога):
     ответы сохраняются в план, а если они влияют на план — план пересобирается (с отменой).
   Итог (кнопка «Собрать мою программу»): план (buildPlan) → программа методолога (generateProgram) →
   память «что AI знает обо мне» → #/plan?fresh=1 (или адрес из ?next=).
   ========================================================= */
Pages.onboarding=(q)=>{ const ask=q&&q.get&&q.get('ask');
  return `<div class="wrap">${!ask&&(Store.get().setup||0)<4?setupBar(2):''}<div class="onb">
  <div class="onb-main"><div class="row between" style="margin-bottom:10px;gap:10px;flex-wrap:wrap"><span class="xs muted" id="onbCount"></span>${ask?'':'<button class="btn sm" type="button" data-act="onbSkipAll">Пропустить, начать с базового плана →</button>'}</div>
    ${ask?'':`<div class="onb-stages" id="onbStages">${ONB_STEPS.map((s,i)=>`<span data-st="${i}">${i+1}. ${s.title}</span>`).join('')}</div>`}
    <div class="bar" style="margin:10px 0 26px"><i id="onbBar" style="width:0%"></i></div><div id="onbStep" aria-live="polite"></div></div>
  <aside class="onb-side" aria-label="Ваш профиль"><div class="auth-stage" style="min-height:320px"><div class="stage-fallback"></div><div class="stage3d" id="stage3d"></div></div>
    <div class="panel pad" style="margin-top:14px" data-float="4"><b class="small">Что AI уже знает о вас</b><div id="onbSummary" class="chips" style="margin-top:10px"><span class="xs muted">Ответы появятся здесь</span></div></div></aside></div></div>` };

Pages.onboarding.after=(q)=>{ Hero3D.mount($('#stage3d'),{compact:true}); let busy=false; const nextUrl=q&&q.get?q.get('next'):null;
  const askIds=(q&&q.get&&q.get('ask')||'').split(',').filter(id=>ONB2.some(x=>x.id===id));
  const s0=Store.get(); const A=JSON.parse(JSON.stringify(s0.plan?.answers||{goals:[],tools:[],days:['Пн','Ср','Пт'],format:['Короткие уроки','Практика в тренажёрах'],...(s0.onbDraft||{})}));
  let i=0;
  const count=()=>Object.values(A).filter(v=>Array.isArray(v)?v.length:v).length;
  const summary=()=>{ const tags=[...(A.goals||[]).slice(0,4),A.role,A.industry,A.exp,A.time].filter(Boolean); $('#onbSummary').innerHTML=tags.length?tags.map(t=>`<span class="badge iris">${esc(t)}</span>`).join(''):'<span class="xs muted">Ответы появятся здесь</span>'; Hero3D.energy(Math.min(1,count()/12)) };
  const stepQs=k=>ONB_STEPS[k].ids.map(id=>ONB2.find(x=>x.id===id)).filter(Q=>Q&&(!Q.when||Q.when(A)));
  const host=$('#onbStep');
  /* черновик ответов: если человек нажмёт «Пропустить», базовый план учтёт уже выбранное */
  qBind(host,A,()=>{ summary(); if(!askIds.length) Store.set({onbDraft:{...A}}) });
  const draw=(dir=1)=>{
    if(askIds.length){ const qs=askIds.map(id=>ONB2.find(x=>x.id===id)).filter(Boolean);
      $('#onbCount').textContent='Уточнение для методолога'; $('#onbBar').style.width='100%';
      host.innerHTML=`<div class="onb-card" style="--dir:${dir}">${qs.map(Q=>qHtml(Q,A)).join('')}<div class="row between" style="margin-top:26px;gap:10px;flex-wrap:wrap"><a class="btn ghost" href="#/plan">Отмена</a><button class="btn primary" type="button" id="onbNext">Сохранить</button></div></div>`;
      $('#onbNext').onclick=()=>{ if(qMissing(host,qs,A)) return; saveAsk(qs) }; return }
    const S=ONB_STEPS[i], qs=stepQs(i);
    $('#onbCount').textContent=`Шаг ${i+1} из ${ONB_STEPS.length}${i?'':' · всего ≈ 2 минуты'}`; $('#onbBar').style.width=(i/ONB_STEPS.length*100)+'%';
    $$('#onbStages span').forEach(s=>{ const k=+s.dataset.st; s.className=k<i?'done':k===i?'cur':'' });
    host.innerHTML=`<div class="onb-card" style="--dir:${dir}"><div class="kick">${i+1}. ${esc(S.title)}</div><p class="muted" style="margin:6px 0 22px">${esc(S.lead)}</p>${qs.map(Q=>qHtml(Q,A)).join('')}
      <div class="row between" style="margin-top:26px;gap:10px;flex-wrap:wrap"><button class="btn ghost" type="button" id="onbBack" ${i?'':'disabled'}>Назад</button><button class="btn primary" type="button" id="onbNext">${i===ONB_STEPS.length-1?'Собрать мою программу':'Далее'}</button></div>
      <p class="xs muted" style="margin-top:14px;text-align:right">Остальное спросим по ходу обучения — по паре вопросов, когда это пригодится.</p></div>`;
    $('#onbBack').onclick=()=>{ i--; draw(-1) }; $('#onbNext').onclick=next;
    const first=host.querySelector('.ob-opt,textarea,input'); first&&setTimeout(()=>first.focus({preventScroll:true}),60) };
  function next(){ const qs=stepQs(i); if(qMissing(host,qs,A)){ Effects.play('error',$('#onbNext')); return } if(i<ONB_STEPS.length-1){ i++; draw(1); window.scrollTo({top:0,behavior:REDUCED?'auto':'smooth'}) } else finish() }
  function saveAsk(qs){ const s=Store.get(); if(!s.plan){ Router.go('#/onboarding'); return } const affects=qs.some(Q=>PLAN_KEYS.includes(Q.id));
    Store.set({memory:mergeMemory(s.memory||[],memoryFromAnswers(A))});
    if(affects) savePlan({...buildPlan(A,s.plan.pace),created:s.plan.created}); else Store.set({plan:{...s.plan,answers:{...A}}});
    toast(affects?'Сохранено — план обновлён':'Сохранено'); Router.go(nextUrl||'#/plan') }
  async function finish(){ if(busy) return; busy=true; $('#onbBar').style.width='100%'; const steps=['Анализируем ваши цели и работу','Подбираем курсы и порядок','AI-методолог пишет вашу программу','Распределяем по неделям'];
    host.innerHTML=`<div class="onb-card"><h1 class="h2">Собираем вашу программу</h1><ul class="build-list" style="list-style:none;padding:0;margin:24px 0 0" role="status">${steps.map((s,k)=>`<li data-k="${k}"><span class="status"></span>${s}</li>`).join('')}</ul></div>`;
    Hero3D.energy(1); const mark=k=>{ const li=$(`[data-k="${k}"]`); if(li){ li.classList.add('done'); $('.status',li).classList.add('done'); $('.status',li).textContent='✓' } };
    await sleep(350); mark(0); const lang=A.lang==='English'?'en':'ru'; Store.set({lang}); const plan=buildPlan(A); await sleep(300); mark(1);
    const prog=await generateProgram(A,plan); mark(2); savePlan(plan); Store.set({program:prog,memory:mergeMemory(Store.get().memory||[],memoryFromAnswers(A)),setup:Math.max(3,Store.get().setup||0),onbDraft:null}); await sleep(300); mark(3);
    Signals.log('onboarding',{n:count()}); Effects.play('finish'); Hero3D.pulse(); setTimeout(()=>Router.go(nextUrl||'#/plan?fresh=1'),REDUCED?0:450) }
  summary(); draw(0) };
const sleep=ms=>new Promise(r=>setTimeout(r,REDUCED?0:ms));
