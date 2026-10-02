/* ---------- AI SIMULATOR ---------- */
const SIM_MODES={chat:{name:'Chat-ассистент',models:['Claude','ChatGPT','Gemini']},image:{name:'Генерация изображений',models:['Midjourney','Flux']},code:{name:'AI coding',models:['Claude Code','Cursor']}};
Pages.simulator=(q)=>{
  const mode=q.get('mode')||'chat'; const M=SIM_MODES[mode]||SIM_MODES.chat;
  const mission=mode==='image'?['Напишите промпт с объектом и стилем','Выберите соотношение сторон','Сгенерируйте варианты','Добавьте свет и материал и перегенерируйте']:mode==='code'?['Опишите задачу для кода','Прикрепите файл с кодом','Получите решение','Уточните требования (тесты, ограничения)']:['Выберите модель','Прикрепите файл','Напишите промпт','Получите ответ','Улучшите промпт до Score 75+'];
  return `<div class="wrap">
    <div class="row between" style="margin-bottom:var(--s5);align-items:flex-end"><div><h1 class="h1">AI Simulator</h1><p class="lead" style="margin-top:10px">Учитесь через действие: выполните миссию в интерфейсе, похожем на настоящий. Подсказки появляются по ходу.</p><button type="button" class="btn sm ghost" data-act="howTo" style="margin-top:12px">Как это работает?</button></div>
    <div class="chips" role="tablist" aria-label="Тип симулятора">${Object.entries(SIM_MODES).map(([k,v])=>`<button class="chip" data-go="#/simulator?mode=${k}" aria-pressed="${k===mode}">${v.name}</button>`).join('')}</div></div>
    <div class="sim">
      <div class="sim-app">
        <div class="sim-top"><select class="select" id="simModel" style="width:auto;height:34px;padding:0 10px" aria-label="Модель"><option value="">Выберите модель</option>${M.models.map(m=>`<option>${m}</option>`).join('')}</select>
          ${mode==='image'?`<select class="select" id="simAR" style="width:auto;height:34px;padding:0 10px" aria-label="Соотношение сторон"><option value="">Соотношение</option><option>1:1</option><option>16:9</option><option>4:5</option></select>`:''}
          <span style="margin-left:auto">${aiBadge()}</span></div>
        <div class="sim-body">
          ${mode==='image'?`<div id="genOut" style="flex:1"><div class="empty" style="height:100%;display:grid;place-items:center">Опишите изображение ниже — появятся 4 варианта.</div></div>`:`<div class="chat-log" id="simLog"><div class="msg ai">Здравствуйте! Чем помочь?</div></div>`}
          <div id="simFile" class="xs muted" style="margin:8px 0"></div>
          <div class="composer">
            ${mode!=='image'?`<label class="btn sm ghost icon" style="cursor:pointer" aria-label="Прикрепить файл"><input type="file" id="simFileIn" hidden accept=".txt,.md,.csv,.json,.js,.ts,.py,.pdf">＋</label>`:''}
            <textarea id="simIn" rows="2" placeholder="${mode==='image'?'Например: стеклянная сфера на мраморе, мягкий свет':'Напишите промпт'}" aria-label="Промпт">${esc(q.get('p')||'')}</textarea>
            <button class="btn sm primary" id="simSend">${mode==='image'?'Сгенерировать':'Отправить'}</button>
          </div>
          <div id="simLive" class="xs muted" style="margin-top:8px"></div>
        </div>
      </div>
      <aside class="stack">
        <div class="panel pad"><b>Миссия</b><p class="xs muted" style="margin:4px 0 8px">${esc(M.name)} · +50 XP</p><ol class="mission" style="list-style:none;padding:0;margin:0">${mission.map((m,i)=>`<li data-m="${i}"><span class="status"></span>${m}</li>`).join('')}</ol></div>
        <div class="panel pad" id="simTip"><b>Подсказка</b><p class="small t2" style="margin-top:6px">Начните с выбора модели в верхней панели.</p></div>
      </aside>
    </div></div>`;
};
Pages.simulator.after=(q)=>{
  const mode=q.get('mode')||'chat'; const done=new Set(); const total=$$('.mission li').length;
  const tick=i=>{ if(done.has(i))return; done.add(i); const li=$(`[data-m="${i}"]`); li.classList.add('done'); $('.status',li).classList.add('done'); $('.status',li).textContent='✓'; if(done.size===total){ addXP(50,'миссия симулятора'); $('#simTip').innerHTML='<b>Миссия выполнена</b><p class="small t2" style="margin-top:6px">Отлично. Попробуйте другой тип симулятора или практику с оценкой AI.</p><a class="btn sm" style="margin-top:10px" href="#/practice">К практике</a>' } };
  const tip=t=>{ if(done.size<total) $('#simTip').innerHTML=`<b>Подсказка</b><p class="small t2" style="margin-top:6px">${t}</p>` };
  const inp=$('#simIn'); autoGrow(inp); let fileText='', attempts=0;
  $('#simModel').addEventListener('change',e=>{ if(e.target.value){ if(mode==='chat') tick(0); tip(mode==='image'?'Опишите объект, стиль и настроение.':'Прикрепите файл — например, CSV с результатами кампании или любой текст.') } });
  $('#simAR')&&$('#simAR').addEventListener('change',()=>{ tick(1) });
  const fi=$('#simFileIn'); fi&&fi.addEventListener('change',async()=>{ const f=fi.files[0]; if(!f) return; $('#simFile').textContent=`📎 ${f.name} · ${Math.round(f.size/1024)||1} КБ`; try{ if(f.size<200000&&!/pdf$/i.test(f.name)) fileText=(await f.text()).slice(0,6000) }catch(e){ ErrorLog.add('simulator',e,{warn:true}) } tick(mode==='code'?1:1); tip('Теперь напишите промпт: задача, контекст, формат ответа.') });
  inp.addEventListener('input',()=>{ const r=scorePrompt(inp.value); $('#simLive').textContent=inp.value.trim()?`Prompt Score ${r.total}${r.tips[0]?' · '+r.tips[0][0]+': '+r.tips[0][1]:''}`:'' });
  if(mode==='image'){
    $('#simSend').addEventListener('click',()=>{ const t=inp.value.trim(); if(!t){tip('Сначала опишите изображение.');return} tick(0); attempts++;
      const rich=/(свет|light|материал|стекл|мрамор|металл|ракурс)/i.test(t); const ar=($('#simAR').value||'1:1').split(':').map(Number);
      $('#genOut').innerHTML=`<div class="gen-grid">${[0,1,2,3].map(i=>genArt(t+i,rich,ar)).join('')}</div><p class="small t2" style="margin-top:12px">${rich?'Детали света и материала сделали серию консистентной.':'Варианты разрозненные: добавьте освещение и материал.'}</p>`;
      tick(2); if(attempts>1&&rich) tick(3); else tip('Добавьте в промпт освещение и материал (например, «мягкий студийный свет, матовое стекло») и сгенерируйте снова.') });
  } else {
    const hist=[]; const log=$('#simLog');
    const send=()=>{ const v=inp.value; if(!v.trim()) return; const r=scorePrompt(v); tick(mode==='code'?0:2); attempts++;
      const sys=(mode==='code'?'Ты — AI-ассистент для программирования в учебном симуляторе. Отвечай кодом и кратким объяснением на русском.':'Ты — AI-ассистент в учебном симуляторе платформы AI Academy. Отвечай по-русски, до 150 слов.')+(fileText?`\n\nПрикреплённый файл:\n${fileText}`:'');
      const model=$('#simModel').value; if(!model) tip('Выберите модель в верхней панели — в реальных сервисах от этого зависят качество и цена ответа.');
      runChat({log,input:inp,system:sys,history:hist,btn:$('#simSend'),onDone:()=>{ tick(mode==='code'?2:3); if(r.total>=75&&attempts>1) tick(mode==='code'?3:4); else tip(`Ваш Score ${r.total}. ${r.tips[0]?r.tips[0][1]:''} Отредактируйте промпт и отправьте снова.`) }}) };
    $('#simSend').addEventListener('click',send); inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send()}});
  }
};
function genArt(seed,rich,ar){ const h=hash(seed); const [a,b]=pal(seed); const n=rich?3:5; const r=ar[0]/ar[1];
  return `<div class="g" style="aspect-ratio:${r}"><svg viewBox="0 0 100 ${100/r}" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Сгенерированный вариант"><defs><radialGradient id="g${h}" cx="${30+h%40}%" cy="${25+h%30}%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".35" stop-color="${a}"/><stop offset="1" stop-color="${b}" stop-opacity="0"/></radialGradient></defs><rect width="100" height="${100/r}" fill="${rich?'#0d0f18':'#15121f'}"/>${Array.from({length:n},(_,i)=>`<circle cx="${(h>>(i*3))%80+10}" cy="${(h>>(i*4))%(100/r*.7)+10}" r="${rich?30-i*6:12+(h>>i)%18}" fill="url(#g${h})" opacity="${rich?1-i*.25:.7}"/>`).join('')}${rich?`<ellipse cx="50" cy="${100/r-8}" rx="40" ry="4" fill="#000" opacity=".5"/>`:''}</svg></div>` }

