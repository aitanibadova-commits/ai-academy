/* pages/onboarding.js — Онбординг (опрос) и сборка программы. */
Pages.onboarding=()=>`<div class="wrap">${(Store.get().setup||0)<4?setupBar(2):''}<div class="onb">
  <div class="onb-main"><div class="row between" style="margin-bottom:10px"><span class="xs muted" id="onbCount"></span><button class="btn sm ghost" data-act="onbSkipAll">Пропустить опрос</button></div>
    <div class="onb-stages" id="onbStages">${ONB_STAGES.map((s,i)=>`<span data-st="${i}">${s}</span>`).join('')}</div>
    <div class="bar" style="margin:10px 0 26px"><i id="onbBar" style="width:0%"></i></div><div id="onbStep" aria-live="polite"></div></div>
  <aside class="onb-side" aria-label="Ваш профиль"><div class="auth-stage" style="min-height:320px"><div class="stage-fallback"></div><div class="stage3d" id="stage3d"></div></div>
    <div class="panel pad" style="margin-top:14px" data-float="4"><b class="small">Что AI уже знает о вас</b><div id="onbSummary" class="chips" style="margin-top:10px"><span class="xs muted">Ответы появятся здесь</span></div></div></aside></div></div>`;
Pages.onboarding.after=(q)=>{ Hero3D.mount($('#stage3d'),{compact:true}); let busy=false; const nextUrl=q&&q.get?q.get('next'):null;
  const A=JSON.parse(JSON.stringify(Store.get().plan?.answers||{goals:[],tools:[],days:['Пн','Ср','Пт'],format:['Короткие уроки','Практика в тренажёрах']}));
  let i=0, filter='';
  const vis=()=>onbVisible(A); const count=()=>Object.values(A).filter(v=>Array.isArray(v)?v.length:v).length;
  const summary=()=>{ const tags=[...(A.goals||[]).slice(0,4),A.role,A.industry,A.exp,A.time].filter(Boolean); $('#onbSummary').innerHTML=tags.length?tags.map(t=>`<span class="badge iris">${esc(t)}</span>`).join(''):'<span class="xs muted">Ответы появятся здесь</span>'; Hero3D.energy(Math.min(1,count()/24)) };
  const draw=(dir=1)=>{ const V=vis(); i=Math.max(0,Math.min(i,V.length-1)); const Q=V[i]; $('#onbCount').textContent=`Вопрос ${i+1} из ${V.length} · этап «${ONB_STAGES[Q.st]}»`; $('#onbBar').style.width=(i/V.length*100)+'%';
    $$('#onbStages span').forEach(s=>{ const k=+s.dataset.st; s.className=k<Q.st?'done':k===Q.st?'cur':'' });
    const val=A[Q.id]; const sel=o=>Q.type==='multi'?(val||[]).includes(o):val===o; let body='';
    if(Q.type==='text') body=`<textarea class="textarea" id="onbText" style="min-height:110px" placeholder="${esc(Q.ph||'')}">${esc(val||'')}</textarea>`;
    else if(Q.type==='scale') body=`<div class="scale">${Q.labels.map((l,k)=>`<button class="ob-opt" data-o="${k+1}" aria-pressed="${val==k+1}"><b>${k+1}</b><span>${esc(l)}</span></button>`).join('')}</div>`;
    else { const opts=Q.options.filter(o=>!filter||o[0].toLowerCase().includes(filter.toLowerCase())); body=`${Q.search?`<input class="input" id="onbSearch" placeholder="Найти вариант" value="${esc(filter)}" style="max-width:320px;margin-bottom:14px" aria-label="Фильтр вариантов">`:''}<div class="opts ${Q.compact?'compact':''}" role="group" aria-label="${esc(Q.title)}">${opts.map(o=>`<button class="ob-opt" data-o="${esc(o[0])}" aria-pressed="${sel(o[0])}">${o[1]?`<span class="opt-ico" aria-hidden="true">${o[1]}</span>`:''}<span>${esc(o[0])}</span><span class="opt-check" aria-hidden="true">✓</span></button>`).join('')||'<p class="muted small">Ничего не нашлось — очистите поиск.</p>'}</div>` }
    const host=$('#onbStep'); host.innerHTML=`<div class="onb-card" style="--dir:${dir}"><h1 class="h2">${esc(Q.title)}</h1><p class="muted" style="margin:8px 0 20px">${esc(Q.hint||'')}${Q.type==='multi'?' <span class="xs">· можно несколько</span>':''}</p>${body}
      <div class="row between" style="margin-top:26px"><button class="btn ghost" id="onbBack" ${i?'':'disabled'}>Назад</button><div class="row">${Q.optional?'<button class="btn ghost" id="onbSkip">Пропустить</button>':''}<button class="btn primary" id="onbNext">${i===V.length-1?'Собрать мою программу':'Далее'}</button></div></div><p class="field-err" id="onbErr" style="text-align:right"></p></div>`;
    $$('.ob-opt',host).forEach(b=>b.addEventListener('click',()=>{ const o=b.dataset.o;
      if(Q.type==='multi'){ A[Q.id]=A[Q.id]||[]; const k=A[Q.id].indexOf(o); k<0?A[Q.id].push(o):A[Q.id].splice(k,1); draw(0) }
      else { A[Q.id]=Q.type==='scale'?+o:o; draw(0); setTimeout(()=>{ if(vis()[i]===Q) next() },REDUCED?0:240) }
      summary(); Effects.play('tick',b) }));
    const s=$('#onbSearch'); s&&s.addEventListener('input',()=>{ filter=s.value; const pos=s.selectionStart; draw(0); const n=$('#onbSearch'); n.focus(); n.setSelectionRange(pos,pos) });
    const tx=$('#onbText'); tx&&(tx.oninput=()=>{ A[Q.id]=tx.value; summary() }, setTimeout(()=>tx.focus(),50));
    $('#onbBack').onclick=()=>{ i--; filter=''; draw(-1) }; $('#onbNext').onclick=next; const sk=$('#onbSkip'); sk&&(sk.onclick=()=>{ i++; filter=''; draw(1) }) };
  function next(){ const V=vis(); const Q=V[i]; const v=A[Q.id]; if(!Q.optional&&(!v||(Array.isArray(v)&&!v.length))){ $('#onbErr').textContent='Выберите вариант, чтобы продолжить.'; Effects.play('error',$('#onbNext')); return }
    if(i<V.length-1){ i++; filter=''; draw(1) } else finish() }
  async function finish(){ if(busy) return; busy=true; $('#onbBar').style.width='100%'; const steps=['Анализируем ваши цели и работу','Подбираем курсы и порядок','AI-методолог пишет вашу программу','Распределяем по неделям'];
    $('#onbStep').innerHTML=`<div class="onb-card"><h1 class="h2">Собираем вашу программу</h1><ul class="build-list" style="list-style:none;padding:0;margin:24px 0 0">${steps.map((s,k)=>`<li data-k="${k}"><span class="status"></span>${s}</li>`).join('')}</ul></div>`;
    Hero3D.energy(1); const mark=k=>{ const li=$(`[data-k="${k}"]`); if(li){ li.classList.add('done'); $('.status',li).classList.add('done'); $('.status',li).textContent='✓' } };
    await sleep(350); mark(0); const lang=A.lang==='English'?'en':'ru'; Store.set({lang}); const plan=buildPlan(A); await sleep(300); mark(1);
    const prog=await generateProgram(A,plan); mark(2); savePlan(plan); Store.set({program:prog,memory:mergeMemory(Store.get().memory||[],memoryFromAnswers(A)),setup:Math.max(3,Store.get().setup||0)}); await sleep(300); mark(3);
    Signals.log('onboarding',{n:count()}); Effects.play('finish'); Hero3D.pulse(); setTimeout(()=>Router.go(nextUrl||'#/plan?fresh=1'),REDUCED?0:450) }
  summary(); draw(0) };
