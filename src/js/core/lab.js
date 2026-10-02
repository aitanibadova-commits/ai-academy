/* ---------- Лабораторная (данные в хранилище урока) ---------- */
function labHtml(b,L){ const lg=lessonLang(L); const w=Work.get(L.id); const best=(Store.get().labs||{})[L.id]?.best; const passed=best>=70; const last=(w.attempts||[]).slice(-1)[0];
  return `<div class="blk lab" data-lab><div class="row between"><span class="badge iris"><span class="dot"></span>${b.capstone?T(lg,'capBadge'):T(lg,'labBadge')}</span><span class="badge ${passed?'ok':''}" data-lab-badge>${best!=null?`${T(lg,'labBest')}: ${best}/100`:T(lg,'labPass')}</span></div>
  <h3 style="font-size:1.2rem;margin:12px 0 6px">${esc(b.title)}</h3><p class="t2">${esc(b.brief)}</p>
  <div class="lab-grid"><div><div class="xs muted" style="margin:14px 0 6px">${T(lg,'labInput')}</div><div class="code"><div class="code-h"><span>${T(lg,'labInput').toLowerCase()}</span><button class="btn sm ghost" data-copy="${esc(b.input)}">${T(lg,'copy')}</button></div><pre>${esc(b.input)}</pre></div>
    <div class="xs muted" style="margin:14px 0 6px">${T(lg,'labDeliver')}</div><p class="small">${esc(b.deliver)}</p></div>
  <div><div class="xs muted" style="margin:14px 0 6px">${T(lg,'labRubric')}</div><div class="rubric">${b.rubric.map(([n,wt,d])=>`<div class="rb"><span><b class="small">${esc(n)}</b><span class="xs muted" style="display:block">${esc(d)}</span></span><span class="badge">${wt}%</span></div>`).join('')}</div></div></div>
  <div class="row" style="margin-top:16px;gap:6px"><button class="btn sm ghost" data-lab-fromsb>${T(lg,'labFromSb')}</button><button class="btn sm ghost" data-lab-file>${T(lg,'labFile')}</button></div>
  <label class="sr-only" for="labIn">Ваше решение</label><textarea class="textarea" id="labIn" style="min-height:${b.capstone?320:220}px;margin-top:8px;font-family:var(--f-code);font-size:13px" placeholder="${T(lg,'labPh')}">${esc(w.draft||'')}</textarea>
  <div class="row between" style="margin-top:10px"><span class="xs muted" id="labCount"></span><div class="row"><button class="btn ghost sm" data-lab-hint>${T(lg,'labHint')}</button><button class="btn primary" data-lab-submit>${last?T(lg,'labResubmit'):T(lg,'labSubmit')}</button></div></div>
  <div data-lab-out style="margin-top:14px">${last?labResultHtml(last,b,{attempts:w.attempts},lg):''}</div></div>` }
function bindLab(root,L,b){ const lg=lessonLang(L); const box=$('[data-lab]',root); if(!box) return; const ta=$('#labIn',box), out=$('[data-lab-out]',box);
  const cnt=()=>{ $('#labCount').textContent=`${ta.value.trim().split(/\s+/).filter(Boolean).length} ${T(lg,'words')}` }; cnt();
  let dt; ta.addEventListener('input',()=>{ cnt(); clearTimeout(dt); dt=setTimeout(()=>Work.set(L.id,{draft:ta.value}),600) });
  const refBind=()=>{ const rb=$('[data-lab-ref]',out); rb&&(rb.onclick=()=>{ const r=$('[data-lab-refbox]',out); r.hidden=!r.hidden; rb.textContent=r.hidden?T(lg,'compare'):T(lg,'hideRef') }) }; refBind();
  $('[data-lab-fromsb]',box).onclick=()=>{ const p=Work.get(L.id).sbDraft||(Work.get(L.id).runs||[]).slice(-1)[0]?.prompt; if(!p){ toast('В тренажёре пока нет промпта'); return } ta.value=(ta.value?ta.value+'\n\n':'')+p; ta.dispatchEvent(new Event('input')) };
  $('[data-lab-file]',box).onclick=()=>{ const fl=Files.list(); openModal(`<h2 class="h3">Вставить из файла</h2>${fl.map(f=>`<button class="sr-item" style="width:100%" data-pick="${f.id}"><span class="sr-ico">📄</span><span class="small">${esc(f.name)}</span></button>`).join('')||'<p class="small muted" style="margin-top:8px">Загрузите файлы в кабинете → «Файлы» или через 📎 в чате наставника.</p>'}`,'Файлы');
    $$('[data-pick]').forEach(x=>x.onclick=()=>{ ta.value=(ta.value?ta.value+'\n\n':'')+Files.cache[x.dataset.pick].text; ta.dispatchEvent(new Event('input')); closeAll() }) };
  $('[data-lab-submit]',box).onclick=async()=>{ const v=ta.value.trim(); if(v.length<(b.capstone?400:120)){ out.innerHTML=`<p class="small" style="color:var(--warn)">${T(lg,'labShort',{m:b.capstone?400:120,n:v.length})}</p>`; ta.focus(); return }
    const btn=$('[data-lab-submit]',box); btn.disabled=true; btn.textContent=T(lg,'labGrading'); out.innerHTML='<div class="skeleton" style="height:160px"></div>';
    const g=await gradeLab(b,v,lg); g.text=v; g.date=today();
    const prev=(Store.get().labs||{})[L.id]||{}; const best=Math.max(prev.best||0,g.score); const firstPass=g.score>=70&&!(prev.best>=70);
    Work.set(L.id,w=>({attempts:[...(w.attempts||[]),g].slice(-10),draft:v})); Store.set(s=>({labs:{...(s.labs||{}),[L.id]:{best,n:(prev.n||0)+1}}}));
    out.innerHTML=labResultHtml(g,b,{attempts:Work.get(L.id).attempts},lg); refBind(); btn.disabled=false; btn.textContent=T(lg,'labResubmit');
    const bd=$('[data-lab-badge]',box); bd.textContent=`${T(lg,'labBest')}: ${best}/100`; bd.className='badge '+(best>=70?'ok':'');
    if(firstPass){ addXP(b.capstone?300:40+Math.round(g.score/5),b.capstone?'итоговый проект':'лабораторная');
      if(b.capstone) Store.set(s=>({portfolio:s.portfolio.some(x=>x.id==='pr8')?s.portfolio:[...s.portfolio,{id:'pr8',title:'AI-система для моей работы',date:today(),summary:v.slice(0,400)}]})) }
    setPhase(L.id,5); Phys.pop(out); Effects.play(g.score>=70?'success':'error',out); Signals.log('lab',{score:g.score}); updPhaseNav() };
  $('[data-lab-hint]',box).onclick=async()=>{ out.insertAdjacentHTML('afterbegin','<div class="panel pad md hint typing" style="margin-bottom:10px"></div>'); const el=$('.hint',out);
    const r=await AI.complete({system:`REVIEW. Ты — наставник. Лабораторная «${b.title}». Задание: ${b.brief} Критерии: ${b.rubric.map(r=>r[0]).join(', ')}. Дай подсказку (до 110 слов, Markdown): на что обратить внимание в текущем черновике и какой критерий закрыт слабее всего. Не решай задание целиком. ${lg==='en'?'Answer in English.':''}`,messages:[{role:'user',content:ta.value||'Я ещё не начал. С чего начать?'}],onText:t=>el.innerHTML=MD(t),tier:'default'}); el.innerHTML=MD(r); el.classList.remove('typing') } }

