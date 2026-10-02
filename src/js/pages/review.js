/* ---------- Review (интервальное повторение ошибок) ---------- */
const BOX_DAYS=[1,3,7,14,30];
const addDays=n=>new Date(Date.now()+n*864e5).toISOString().slice(0,10);
function reviewAdd(key){ Store.set(s=>({review:{...(s.review||{}),[key]:{box:0,due:addDays(1)}}})) }
function reviewDue(){ const r=Store.get().review||{}; return Object.entries(r).filter(([,v])=>v.due<=today()).map(([k])=>k) }
function quizByKey(k){ const [lid,bi]=k.split(':'); const L=LESSONS[lid]; if(!L) return null; const b=lessonBlocks(L)[+bi]; return b&&b.type==='quiz'?{L,b}:null }
Pages.review=()=>{ const due=reviewDue().filter(quizByKey); const total=Object.keys(Store.get().review||{}).length;
  return `<div class="wrap" style="max-width:760px"><h1 class="h1">Повторение</h1><p class="lead" style="margin-top:10px">Вопросы, в которых вы ошиблись, возвращаются через 1, 3, 7, 14 и 30 дней. Так знания закрепляются надолго.</p>
  <div class="row" style="margin:18px 0"><span class="badge iris">Сегодня: ${due.length}</span><span class="badge">Всего в колоде: ${total}</span></div>
  <div id="revHost">${due.length?'':`<div class="empty">На сегодня повторений нет. Ошибки из тестов будут появляться здесь автоматически.</div>`}</div></div>` };
Pages.review.after=()=>{ const due=reviewDue().filter(quizByKey); let i=0; const host=$('#revHost'); if(!due.length) return;
  const draw=()=>{ if(i>=due.length){ host.innerHTML=`<div class="empty" data-float="4"><b>Готово!</b><p style="margin-top:6px">Все повторения на сегодня пройдены.</p><a class="btn primary" style="margin-top:14px" href="#/dashboard">В кабинет</a></div>`; Phys.scan(host); return }
    const k=due[i]; const {L,b}=quizByKey(k);
    host.innerHTML=`<div class="panel pad review-card" style="--dir:1"><div class="row between"><span class="xs muted">${esc(L.title)}</span><span class="xs muted">${i+1} / ${due.length}</span></div><p style="font-weight:600;margin:10px 0">${esc(b.q)}</p>${b.opts.map((o,j)=>`<button class="quiz-opt" data-j="${j}"><span class="k">${'ABCD'[j]}</span>${esc(o)}</button>`).join('')}<p class="small" data-fb style="margin-top:12px"></p><div class="row" style="justify-content:flex-end"><button class="btn primary" id="revNext" hidden>Дальше</button></div></div>`;
    $$('[data-j]',host).forEach(btn=>btn.onclick=()=>{ const j=+btn.dataset.j; const ok=j===b.a; $$('[data-j]',host).forEach(x=>{ x.disabled=true; if(+x.dataset.j===b.a) x.classList.add('right') }); if(!ok) btn.classList.add('wrong');
      $('[data-fb]',host).innerHTML=(ok?'<b style="color:var(--ok)">Верно.</b> ':'<b style="color:var(--warn)">Неверно.</b> ')+esc(b.ex||'');
      const cur=(Store.get().review||{})[k]||{box:0}; const box=ok?Math.min(4,cur.box+1):0;
      Store.set(s=>({review:{...(s.review||{}),[k]:{box,due:addDays(ok?BOX_DAYS[box]:1)}}})); Signals.log(ok?'review_ok':'review_bad'); if(ok) addXP(3,'повторение');
      $('#revNext').hidden=false; $('#revNext').focus() });
    $('#revNext').onclick=()=>{ i++; draw() } };
  draw() };

