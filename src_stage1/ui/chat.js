/* ui/chat.js — Чат наставника: окно, подсказки, файлы, диктовка; плавающая кнопка наставника. */
/* chat helper — used by AI Tutor and Simulator */
async function runChat({log,input,system,history,btn,onDone}){
  const text=input.value.trim(); if(!text) return;
  input.value=''; input.style.height='';
  history.push({role:'user',content:text});
  log.insertAdjacentHTML('beforeend',`<div class="msg user">${esc(text)}</div>`);
  const el=document.createElement('div'); el.className='msg ai typing'; el.textContent=''; log.appendChild(el); log.scrollTop=log.scrollHeight;
  btn&&(btn.disabled=true);
  try{ const out=await AI.complete({system,messages:history,onText:t=>{el.textContent=t;log.scrollTop=log.scrollHeight}}); el.textContent=out; history.push({role:'assistant',content:out}); onDone&&onDone(out) }
  catch(e){ el.textContent='Ответ не получен: '+(e.message||e.code||'ошибка сети')+'. Отправьте сообщение ещё раз.' }
  el.classList.remove('typing'); btn&&(btn.disabled=false);
}
function chatLang(ctx){ return ctx.lessonId&&LESSONS[ctx.lessonId]?lessonLang(LESSONS[ctx.lessonId]):prefLang() }
function chatSuggest(ctx){ if(ctx.role==='mentor') return ['Я отстаю — что делать?','Как не бросить на середине?','Подходит ли мне мой темп?','Какой проект сделать для портфолио?']; const en=chatLang(ctx)==='en'; return ctx.lessonId?(en?['Explain it more simply','Give me an example from real work','Test my understanding — ask me a question','How is this useful in my role?']:['Объясни проще','Приведи пример из работы','Проверь моё понимание — задай вопрос','Чем это полезно в моей роли?']):(en?['How do I start using AI in my profession?','How is Claude different from ChatGPT?','What is RAG in simple terms?','Write me a prompt for a weekly report']:['Как начать работать с AI в моей профессии?','Чем Claude отличается от ChatGPT?','Что такое RAG простыми словами?','Составь мне промпт для отчёта']) }
/* mountChat: чат наставника/методолога — история, файлы, подсказки, диктовка */
function mountChat(host,ctx){ mountChatCore(host,ctx); addDictation(host,ctx) }
/* addDictation: кнопка 🎙 — диктовка вопроса через Web Speech API (если браузер поддерживает) */
function addDictation(host,ctx){ const SR=window.SpeechRecognition||window.webkitSpeechRecognition; if(!SR) return; const comp=host.querySelector('.composer'); const inp=host.querySelector('[data-c="in"]'); if(!comp||!inp) return;
  const en=chatLang(ctx)==='en'; const b=document.createElement('button'); b.className='btn sm ghost icon mic'; b.type='button'; b.title=en?'Dictate a question':'Задать вопрос голосом'; b.setAttribute('aria-label',b.title); b.textContent='🎙'; comp.insertBefore(b,comp.lastElementChild);
  let rec=null; b.onclick=()=>{ if(rec){ rec.stop(); return } try{ rec=new SR(); rec.lang=en?'en-US':'ru-RU'; rec.interimResults=true; const base=inp.value?inp.value+' ':''; b.classList.add('on');
    rec.onresult=e=>{ inp.value=base+[...e.results].map(r=>r[0].transcript).join(''); inp.dispatchEvent(new Event('input')) }; rec.onend=()=>{ rec=null; b.classList.remove('on'); inp.focus() }; rec.onerror=()=>{ toast(en?'Microphone is unavailable':'Микрофон недоступен'); }; rec.start() }catch(e){ rec=null; b.classList.remove('on'); toast(en?'Voice input is not supported here':'Голосовой ввод здесь не поддерживается') } } }
function mountChatCore(host,ctx){ const en=chatLang(ctx)==='en';
  host.innerHTML=`<div class="chat-head row between"><span class="row" style="gap:8px"><b class="small">${ctx.role==='mentor'?'AI-методолог':en?'AI tutor':'AI-наставник'}</b>${aiBadge()}</span><span class="row" style="gap:2px"><button class="btn sm ghost" data-c="attach" title="${en?'Attach a file':'Прикрепить файл из хранилища'}">📎</button><button class="btn sm ghost" data-c="new" title="${en?'New chat':'Новый диалог'}">${en?'New':'Новый'}</button></span></div>
    <div class="chat-log" data-c="log" aria-live="polite"></div><div class="chat-files row" data-c="files"></div><div class="chips" data-c="sugg" style="margin:8px 0"></div>
    <div class="composer"><textarea rows="1" data-c="in" placeholder="${en?'Ask anything…':'Спросите что угодно…'}" aria-label="${en?'Question for the tutor':'Вопрос наставнику'}"></textarea><button class="btn sm primary" data-c="send">${en?'Send':'Отправить'}</button></div>
    <input type="file" hidden data-c="file" accept=".txt,.md,.csv,.json,.html,.xml,.js,.ts,.py,.sql">`;
  const q=s=>host.querySelector(`[data-c="${s}"]`); const log=q('log'), inp=q('in'), send=q('send'); autoGrow(inp); let busy=null, attached=[];
  const bubble=(m)=>`<div class="msg ${m.role==='user'?'user':'ai md'}">${m.role==='user'?esc(m.content):(ctx.role==='mentor'?actionize(MD(m.content)):MD(m.content))}</div>`;
  const drawFiles=()=>{ q('files').innerHTML=attached.map((f,i)=>`<span class="badge">📄 ${esc(f.name)} <button data-rm="${i}" aria-label="Убрать">✕</button></span>`).join(''); $$('[data-rm]',q('files')).forEach(b=>b.onclick=()=>{ attached.splice(+b.dataset.rm,1); drawFiles() }) };
  const drawSugg=()=>{ q('sugg').innerHTML=chatSuggest(ctx).map(s=>`<button class="chip" data-s="${esc(s)}">${esc(s)}</button>`).join(''); $$('[data-s]',q('sugg')).forEach(b=>b.onclick=()=>{ inp.value=b.dataset.s; go() }) };
  Chats.load(ctx.key).then(c=>{ log.innerHTML=c.messages.length?c.messages.map(bubble).join(''):`<div class="msg ai md">${MD(ctx.greet||(en?`Hi, ${Store.get().name||''}! I answer any question — about AI, your work tasks and the course materials. You can attach a file 📎.`:`Привет, ${Store.get().name||''}! Я отвечаю на любые вопросы — об AI, о ваших задачах и о материалах курса. Можно прикрепить файл 📎.`))}</div>`; log.scrollTop=log.scrollHeight });
  drawSugg();
  async function go(){ if(busy){ busy.abort(); return } const text=inp.value.trim(); if(!text) return; inp.value=''; inp.style.height='';
    const c=await Chats.load(ctx.key); c.messages.push({role:'user',content:text+(attached.length?`\n📎 ${attached.map(f=>f.name).join(', ')}`:'')}); log.insertAdjacentHTML('beforeend',bubble(c.messages[c.messages.length-1]));
    const el=document.createElement('div'); el.className='msg ai md typing'; log.appendChild(el); log.scrollTop=log.scrollHeight; busy=new AbortController(); send.textContent=en?'Stop':'Стоп';
    let pend=null; const paint=t=>{ pend=t; requestAnimationFrame(()=>{ if(pend!=null){ el.innerHTML=ctx.role==='mentor'?actionize(MD(pend)):MD(pend); pend=null; log.scrollTop=log.scrollHeight } }) };
    try{ const out=await Tutor.ask({history:c.messages.map(m=>({role:m.role,content:m.content})),ctx,onText:paint,signal:busy.signal,files:attached}); pend=null; el.innerHTML=ctx.role==='mentor'?actionize(MD(out)):MD(out); c.messages.push({role:'assistant',content:out}); Chats.save(ctx.key) }
    catch(e){ el.innerHTML=MD(e&&e.code==='cancelled'?'_Остановлено._':`Не удалось получить ответ (${esc(e?.code||e?.message||'ошибка')}). Попробуйте ещё раз.`) }
    el.classList.remove('typing'); busy=null; send.textContent=en?'Send':'Отправить'; attached=[]; drawFiles(); log.scrollTop=log.scrollHeight }
  send.onclick=go; inp.addEventListener('keydown',e=>{ if(e.key==='Enter'&&!e.shiftKey){ e.preventDefault(); go() } });
  q('new').onclick=()=>{ Chats.cache[ctx.key]={messages:[]}; Chats.save(ctx.key); log.innerHTML=`<div class="msg ai md">${MD('Новый диалог. О чём поговорим?')}</div>` };
  q('attach').onclick=()=>{ const fl=Files.list(); openModal(`<h2 class="h3">Прикрепить файл</h2><p class="small muted" style="margin:6px 0 14px">Текстовые файлы до 150 КБ сохраняются в вашем хранилище и доступны в любом чате.</p>${fl.map(f=>`<button class="sr-item" style="width:100%" data-pick="${f.id}"><span class="sr-ico">📄</span><span style="text-align:left"><span class="small" style="display:block">${esc(f.name)}</span><span class="xs muted">${Math.ceil(f.size/1024)} КБ</span></span></button>`).join('')||'<p class="small muted">В хранилище пока нет файлов.</p>'}<div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn primary" id="upNew">Загрузить новый</button></div>`,'Файлы');
    $$('[data-pick]').forEach(b=>b.onclick=()=>{ const f=Files.cache[b.dataset.pick]; attached.push({name:f.name,text:f.text}); drawFiles(); closeAll() });
    $('#upNew').onclick=()=>q('file').click() };
  q('file').onchange=async()=>{ const f=q('file').files[0]; if(!f) return; try{ const id=await Files.add(f); attached.push({name:f.name,text:Files.cache[id].text}); drawFiles(); closeAll(); toast('Файл сохранён в хранилище') }catch(e){ toast(e.message) } q('file').value='' };
}
/* глобальный ассистент */
function initAssistant(){ if($('#aiFab')) return; document.body.insertAdjacentHTML('beforeend',`<button id="aiFab" class="ai-fab" aria-label="Открыть AI-наставника"><span class="brand-mark" style="width:30px;height:30px"></span></button><aside id="aiPanel" class="ai-panel glass" aria-label="AI-наставник" hidden><div class="row between" style="margin-bottom:6px"><span class="xs muted" id="aiCtx">Общий диалог</span><button class="btn sm ghost icon" id="aiClose" aria-label="Закрыть">✕</button></div><div id="aiHost" class="ai-host"></div></aside>`);
  $('#aiFab').onclick=()=>{ if(!Auth.user){ Router.go('#/signup'); toast('Наставник доступен после регистрации'); return } const p=$('#aiPanel'); p.hidden=!p.hidden; if(!p.hidden){ const lid=location.hash.match(/#\/lesson\/([\w-]+)/)?.[1]; const key=lid?'l_'+lid:'general'; if(p.dataset.key!==key){ p.dataset.key=key; $('#aiCtx').textContent=lid?`Урок: ${LESSONS[lid]?.title}`:'Общий диалог'; mountChat($('#aiHost'),{key,lessonId:lid}) } setTimeout(()=>$('#aiHost textarea').focus(),50); Phys.pop(p) } };
  $('#aiClose').onclick=()=>$('#aiPanel').hidden=true }
function askTutor(text){ const tab=$('.tab[data-tab=tutor]'); if(!tab){ const f=$('#aiFab'); f&&f.click(); setTimeout(()=>{ const i=$('#aiHost [data-c=in]'); if(i){ i.value=text; i.focus() } },120); return }
  tab.click(); if(innerWidth<=1480) Actions.sheet({dataset:{t:'#pRight'}}); setTimeout(()=>{ const i=$('#tutorHost [data-c=in]'); if(i){ i.value=text; i.dispatchEvent(new Event('input')); i.focus() } },80) }
