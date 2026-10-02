/* ---------- Тренажёр: промпт запускается на настоящей модели ---------- */
function sandboxHtml(L){ const lab=lessonBlocks(L).find(b=>b.type==='lab'); const w=Work.get(L.id); const live=AI.current.id!=='mock'; const lg=lessonLang(L);
  const input=lab&&!/Ваш рабочий контекст|Your work context/.test(lab.input)?lab.input:'';
  return `<div class="blk sandbox"><p class="t2">${T(lg,'sbIntro')}</p>
  ${input?`<div class="xs muted" style="margin:14px 0 6px">${T(lg,'sbInput')}</div><div class="code"><pre>${esc(input)}</pre></div>`:`<div class="callout small" style="margin-top:12px">${T(lg,'sbOwn')}</div>`}
  <label class="label" for="sbIn" style="margin-top:14px">${T(lg,'sbPrompt')}</label><textarea class="textarea" id="sbIn" style="min-height:170px;font-family:var(--f-code);font-size:13px" placeholder="${T(lg,'sbPh')}">${esc(w.sbDraft||'')}</textarea>
  <div class="xs muted" id="sbScore" style="margin-top:6px"></div>
  <div class="row" style="margin-top:10px"><button class="btn primary" id="sbRun" ${live?'':'disabled'}>${T(lg,'sbRun')}</button><button class="btn ghost" id="sbCoach">${T(lg,'sbCoach')}</button>${live?'':`<span class="xs muted">${T(lg,'sbNeedAI')}</span>`}</div>
  <div id="sbOut" style="margin-top:14px"></div>
  ${lab?`<div class="panel pad" style="margin-top:14px"><b class="small">${T(lg,'sbSelf')}</b><div style="margin-top:6px">${lab.rubric.map(([n,w,d],k)=>`<label class="check"><input type="checkbox" data-self="${k}" ${(Work.get(L.id).self||[])[k]?'checked':''}> <span><b class="small">${esc(n)}</b> <span class="xs muted">— ${esc(d)}</span></span></label>`).join('')}</div></div>`:''}
  <div id="sbRuns" style="margin-top:14px"></div></div>` }
function bindSandbox(root,L){ const lg=lessonLang(L); const lab=lessonBlocks(L).find(b=>b.type==='lab'); const input=lab&&!/Ваш рабочий контекст|Your work context/.test(lab.input)?lab.input:''; const ta=$('#sbIn',root), out=$('#sbOut',root);
  const sc=()=>{ const r=scorePrompt(ta.value); $('#sbScore').textContent=ta.value.trim()?`Prompt Score ${r.total}${r.tips[0]?' · '+r.tips[0][0]+': '+r.tips[0][1]:''}`:'' }; let t; ta.oninput=()=>{ sc(); clearTimeout(t); t=setTimeout(()=>Work.set(L.id,{sbDraft:ta.value}),500) }; sc(); autoGrow(ta);
  const runs=()=>{ const r=Work.get(L.id).runs||[]; $('#sbRuns').innerHTML=r.length?`<b class="small">${T(lg,'sbVersions')} (${r.length})</b>${r.slice().reverse().map((x,k)=>`<button class="tile link" style="display:block;width:100%;text-align:left;margin-top:6px" data-run="${r.length-1-k}"><span class="row between"><span class="small">${T(lg,'sbVersion')} ${r.length-k}</span><span class="badge">Score ${x.score}</span></span><span class="xs muted" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(x.prompt.slice(0,140))}</span></button>`).join('')}`:'';
    $$('[data-run]').forEach(b=>b.onclick=()=>{ const x=(Work.get(L.id).runs||[])[+b.dataset.run]; ta.value=x.prompt; sc(); out.innerHTML=`<div class="panel pad md sb-res">${MD(x.output)}</div>` }) }; runs();
  $$('[data-self]',root).forEach(c=>c.onchange=()=>Work.set(L.id,w=>{ const s=[...(w.self||[])]; s[+c.dataset.self]=c.checked; return {self:s} }));
  $('#sbRun').onclick=async()=>{ const p=ta.value.trim(); if(p.length<20){ toast('Напишите промпт хотя бы из пары предложений'); return } const b=$('#sbRun'); b.disabled=true; b.textContent=T(lg,'sbRunning');
    out.innerHTML='<div class="panel pad md sb-res typing"></div>'; const el=$('.sb-res',out);
    const full=input&&!p.includes(input.slice(0,40))?`${p}\n\n<входные_данные>\n${input}\n</входные_данные>`:p;
    try{ const r=await AI.complete({system:'',messages:[{role:'user',content:full}],onText:x=>el.innerHTML=MD(x),tier:'default'}); el.innerHTML=MD(r); el.classList.remove('typing');
      Work.set(L.id,w=>({runs:[...(w.runs||[]),{prompt:p,output:r.slice(0,4000),score:scorePrompt(p).total,date:today()}].slice(-8)})); setPhase(L.id,4); runs(); addXP(5,'запуск в тренажёре'); Signals.log('run') }
    catch(e){ el.textContent='Не удалось получить ответ модели. Попробуйте ещё раз.' } b.disabled=false; b.textContent=T(lg,'sbRunAgain') };
  $('#sbCoach').onclick=async()=>{ const p=ta.value.trim(); if(!p){ toast('Сначала напишите промпт'); return } const last=(Work.get(L.id).runs||[]).slice(-1)[0];
    out.insertAdjacentHTML('afterbegin','<div class="panel pad md coach typing" style="margin-bottom:10px"></div>'); const el=$('.coach',out);
    const r=await AI.complete({system:`REVIEW. Ты — наставник по промпт-инжинирингу. Оцени промпт ученика${lab?` для задачи «${lab.title}» по критериям: ${lab.rubric.map(x=>x[0]).join(', ')}`:''}. ${last&&last.prompt===p?'Учти ответ модели на этот промпт.':''} Дай: 1) что уже хорошо; 2) 2–3 конкретных улучшения с примерами формулировок; 3) что проверить в ответе модели. До 150 слов, Markdown. ${lg==='en'?'Answer in English.':'Отвечай по-русски.'}`,messages:[{role:'user',content:`Промпт:\n${p}${last&&last.prompt===p?`\n\nОтвет модели:\n${last.output.slice(0,2500)}`:''}`}],onText:x=>el.innerHTML=MD(x),tier:'default'});
    el.innerHTML=MD(r); el.classList.remove('typing') } }

