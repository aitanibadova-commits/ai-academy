/* ui/components.js — Переиспользуемые элементы интерфейса: тосты, модалки, заголовки страниц, плитки, футер, «Отменить». */
/* =========================================================
   COMPONENTS (reusable, pure string renderers)
   ========================================================= */
const UI={
  badgeLevel:l=>`<span class="badge ${l==='Beginner'?'ok':l==='Intermediate'?'ice':'iris'}"><span class="dot"></span>${LEVEL_RU[l]||l}</span>`,
  bar:p=>`<div class="bar" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div>`,
  logo:(name,lg)=>{const [a,b]=pal(name);return `<span class="logo ${lg?'lg':''}" style="background:linear-gradient(135deg,${a},${b})" aria-hidden="true">${esc(name.replace(/[^A-Za-zА-Яа-я0-9]/g,'').slice(0,2))}</span>`},
  stars:r=>`<span class="stars" aria-label="Рейтинг ${r}">${'★'.repeat(Math.round(r))}${'☆'.repeat(5-Math.round(r))}</span> <span class="xs muted">${r}</span>`,
  lvlDots:n=>`<div class="lvl" aria-label="Уровень ${n} из 4">${[0,1,2,3,4].map(i=>`<i class="${i<=n&&n>0||i===0?'on':''}"></i>`).join('')}</div>`,
  courseCard(c){
    const [a,b]=pal(c.slug); const p=courseProgress(c); const firstL=allLessons(c)[0];
    return `<article class="ccard" data-tilt>
      <a href="#/course/${c.slug}" class="visual" aria-label="${esc(c.title)}" style="display:block">
        <div class="orb" data-layer="1.4" style="background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.85),${a} 30%,${b} 62%,transparent 72%)"></div>
        <div class="orb2" data-layer="-.8" style="background:${b}"></div>
        <div class="glass-slab" data-layer="2.2"><div style="opacity:.7">${esc(CATEGORIES.find(x=>x.id===c.cat).name)}</div><div style="font-size:18px;font-family:var(--f-display);margin-top:6px">${c.lessonCount}<span style="font-size:11px;opacity:.7"> уроков</span></div></div>
      </a>
      <div class="body">
        <div class="row" style="gap:6px">${UI.badgeLevel(c.level)}<span class="badge">${c.hours} ч</span>${Auth.user&&isEnrolled(c.slug)?'<span class="badge ok">Ваш курс</span>':''}</div>
        <h3><a href="#/course/${c.slug}">${esc(cTitle(c,Auth.user&&isEnrolled(c.slug)?courseLang(c.slug):prefLang()))}</a></h3>
        <div class="meta"><span>${c.modules.length} модулей</span><span>${c.practices} практик</span><span>${c.projects} проект</span></div>
        <div class="models"><span class="mini-model lang-tag">RU${COURSE_EN[c.slug]?' · EN':''}</span>${c.models.map(m=>`<span class="mini-model">${esc(m)}</span>`).join('')}</div>
        <div style="margin-top:auto;padding-top:6px">${p?`<div class="row between xs muted" style="margin-bottom:6px"><span>Прогресс</span><span>${p}%</span></div>${UI.bar(p)}`:`<span class="xs muted">★ ${c.rating} · обновлён ${c.updated.toLowerCase()}</span>`}</div>
      </div></article>`;
  },
  sectionHead:(t,sub,action)=>`<div class="row between" style="margin-bottom:var(--s5);align-items:flex-end"><div><h2 class="h2">${t}</h2>${sub?`<p class="muted" style="margin-top:8px;max-width:60ch">${sub}</p>`:''}</div>${action||''}</div>`
};
function toast(msg){ const t=$('#toast'); t.innerHTML=`<span class="dot" style="color:var(--iris)"></span>${esc(msg)}`; t.classList.add('show'); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove('show'),2200) }
function openModal(html,label){ $('#modalBody').innerHTML=html; $('#modal').setAttribute('aria-label',label||'Диалог'); $('#modal').classList.add('open'); $('#scrim').classList.add('open'); setTimeout(()=>{const f=$('#modalBody input,#modalBody textarea,#modalBody button');f&&f.focus()},60) }
function closeAll(){ $('#userMenu')&&($('#userMenu').hidden=true); ['#modal','#searchModal','#drawer'].forEach(s=>$(s).classList.remove('open')); $('#scrim').classList.remove('open'); $$('.sheet-open').forEach(e=>e.classList.remove('sheet-open')) }
async function copyText(t){ try{ await navigator.clipboard.writeText(t); toast('Скопировано') }catch(e){ const ta=document.createElement('textarea'); ta.value=t; document.body.appendChild(ta); ta.select(); try{document.execCommand('copy');toast('Скопировано')}catch(_){toast('Выделите текст и скопируйте вручную')} ta.remove() } }
function autoGrow(t){ t.addEventListener('input',()=>{t.style.height='auto';t.style.height=Math.min(t.scrollHeight,160)+'px'}) }
function aiBadge(){ return `<span class="ai-src"><span class="dot" style="color:${AI.current.id==='mock'?'var(--warn)':'var(--ok)'}"></span>${esc(AI.current.label)}</span>` }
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
/* loadingView / loadErrorView: состояние «загружаем» и «не удалось загрузить» для страниц с догружаемыми данными */
function loadingView(page){ return `<div class="wrap" aria-busy="true"><div class="skeleton" style="height:48px;width:40%"></div><div class="skeleton" style="height:260px;margin-top:20px"></div><p class="small muted" style="margin-top:14px" role="status">${page==='lesson'?tx('Загружаем урок…','Loading the lesson…'):tx('Загружаем…','Loading…')}</p></div>` }
function loadErrorView(err){ return `<div class="wrap"><div class="panel pad" role="alert"><h1 class="h2">${tx('Не удалось загрузить страницу','Could not load the page')}</h1><p class="t2" style="margin-top:8px">${tx('Проверьте подключение к интернету и попробуйте ещё раз.','Check your connection and try again.')}</p><div class="row" style="margin-top:16px"><button class="btn primary" id="loadRetry">${tx('Повторить','Retry')}</button><a class="btn ghost" href="#/">${tx('На главную','Home')}</a></div></div></div>` }
function notFound(){ return `<div class="wrap"><div class="empty" style="margin-top:40px"><h1 class="h2">Страница не найдена</h1><p style="margin-top:8px">Ссылка устарела или содержит ошибку.</p><a class="btn primary" style="margin-top:16px" href="#/">На главную</a></div></div>` }
/* ---------- Регистрация / вход / восстановление ---------- */
const SETUP=['Аккаунт','Цели','План','Первый урок'];
const setupBar=(n)=>`<ol class="setup" aria-label="Этапы">${SETUP.map((t,i)=>`<li class="${i+1<n?'done':i+1===n?'cur':''}"><i>${i+1<n?'✓':i+1}</i>${t}</li>`).join('')}</ol>`;
/* =========================================================
   AI-НАСТАВНИК: модель Claude (уровень default), контекст ученика,
   поиск по материалам курса (RAG), файлы пользователя, история в хранилище,
   Markdown-ответы, остановка генерации. Без доступа к модели — честный режим
   «поиск по материалам», без выдуманных ответов.
   ========================================================= */
const MD=(()=>{ const inl=s=>s.replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,!?:;]|$)/g,'$1<i>$2</i>').replace(/(^|[\s(])_([^_\n]+)_(?=[\s).,!?:;]|$)/g,'$1<i>$2</i>').replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
  return text=>{ const codes=[]; let s=esc(text).replace(/```(\w*)\n?([\s\S]*?)(```|$)/g,(m,l,c)=>{ codes.push(`<pre class="md-code"><code>${c.replace(/\n$/,'')}</code></pre>`); return `\u0000${codes.length-1}\u0000` });
    const lines=s.split('\n'); let out='', list=null, table=null;
    const close=()=>{ if(list){ out+=`</${list}>`; list=null } if(table){ out+='</tbody></table></div>'; table=null } };
    for(let i=0;i<lines.length;i++){ const ln=lines[i];
      if(/^\u0000\d+\u0000$/.test(ln.trim())){ close(); out+=ln.trim(); continue }
      let m;
      if(/^\s*\|.*\|\s*$/.test(ln)){ const cells=ln.trim().replace(/^\||\|$/g,'').split('|').map(c=>inl(c.trim())); if(/^[\s|:-]+$/.test(ln)) continue;
        if(!table){ close(); table=true; out+=`<div class="md-tbl"><table><thead><tr>${cells.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>`; continue } out+=`<tr>${cells.map(c=>`<td>${c}</td>`).join('')}</tr>`; continue }
      if((m=ln.match(/^(#{1,4})\s+(.*)/))){ close(); out+=`<h4 class="md-h">${inl(m[2])}</h4>`; continue }
      if((m=ln.match(/^\s*[-*•]\s+(.*)/))){ if(list!=='ul'){ close(); list='ul'; out+='<ul>' } out+=`<li>${inl(m[1])}</li>`; continue }
      if((m=ln.match(/^\s*\d+[.)]\s+(.*)/))){ if(list!=='ol'){ close(); list='ol'; out+='<ol>' } out+=`<li>${inl(m[1])}</li>`; continue }
      if(!ln.trim()){ close(); continue }
      close(); out+=`<p>${inl(ln)}</p>` }
    close(); return out.replace(/\u0000(\d+)\u0000/g,(m,i)=>codes[+i]) } })();
/* ---------- Запись на курс ---------- */
function enrollCta(c,next,p){ if(!Auth.user) return `<a href="#/signup?next=${encodeURIComponent('#/course/'+c.slug+'?enroll=1')}" class="btn primary lg magnetic">Зарегистрироваться и получить курс</a>`;
  if(!isEnrolled(c.slug)) return `<button class="btn primary lg magnetic" data-act="enroll" data-c="${c.slug}">Получить курс бесплатно</button>`;
  return `<a href="#/lesson/${next.id}" class="btn primary lg magnetic">${p?'Продолжить обучение':'Начать первый урок'}</a>` }
/* =========================================================
   v6 — отдельные страницы вместо плотных экранов
   ========================================================= */
const pageHead=(kick,title,lead,right)=>`<header class="page-head"><div style="max-width:780px">${kick?`<div class="kick">${kick}</div>`:''}<h1 class="h1">${title}</h1>${lead?`<p class="lead">${lead}</p>`:''}</div>${right?`<div class="row" style="gap:10px">${right}</div>`:''}</header>`;
const backTo=(href,label)=>`<a href="${href}">← ${label}</a>`;
const hubTile=(href,ic,title,desc,big,bigSub,a,b)=>`<a class="hub-tile" href="${href}" data-tilt style="--a:${a};--b:${b}"><span class="ic" aria-hidden="true">${ic}</span><h3>${title}</h3><p>${desc}</p><div class="big"><span><b>${big}</b>${bigSub?` <span>${bigSub}</span>`:''}</span><span class="go">Открыть →</span></div></a>`;
const SaveInd={ set(st){ const el=$('#saveInd'); if(!el) return; const v=st||Vault.status; const m={saving:['warn',tx('Сохраняем…','Saving…')],offline:['err',tx('Нет сети — сохранено на устройстве','Offline — saved on this device')],saved:['ok',tx('Сохранено','Saved')],local:['ok',tx('Сохранено на устройстве','Saved on this device')]}[v]||['ok',tx('Сохранено','Saved')];
  el.className='save-ind '+m[0]; el.innerHTML=`<i></i>${m[1]}` } };
Vault.onStatus(()=>SaveInd.set());
/* ---------- Undo: тост с отменой для важных действий ---------- */
function undoToast(msg,undo,ms=7000){ $('#undoToast')?.remove(); document.body.insertAdjacentHTML('beforeend',`<div id="undoToast" class="undo-toast glass" role="status"><span class="small">${esc(msg)}</span><button class="btn sm" id="undoBtn">${tx('Отменить','Undo')}</button><button class="btn sm ghost icon" id="undoX" aria-label="${tx('Закрыть','Close')}">✕</button><i class="undo-timer" style="animation-duration:${ms}ms"></i></div>`);
  const el=$('#undoToast'); const close=()=>{ el.classList.add('out'); setTimeout(()=>el.remove(),260) }; const h=setTimeout(close,ms);
  $('#undoBtn').onclick=()=>{ clearTimeout(h); close(); try{ undo() }catch(e){} toast(tx('Отменено','Undone')) }; $('#undoX').onclick=()=>{ clearTimeout(h); close() } }
