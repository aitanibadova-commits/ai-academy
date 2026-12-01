/* =========================================================
   COMPONENTS (reusable, pure string renderers)
   ========================================================= */
const UI={
  badgeLevel:l=>`<span class="badge ${l==='Beginner'?'ok':l==='Intermediate'?'ice':'iris'}"><span class="dot"></span>${LEVEL_RU[l]||l}</span>`,
  bar:p=>`<div class="bar" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div>`,
  logo:(name,lg)=>{const [a,b]=pal(name);return `<span class="logo ${lg?'lg':''}" style="background:linear-gradient(135deg,${a},${b})" aria-hidden="true">${esc(name.replace(/[^A-Za-zА-Яа-я0-9]/g,'').slice(0,2))}</span>`},
  stars:r=>`<span class="stars" aria-label="${$t('compo.reyting')} ${r}">${'★'.repeat(Math.round(r))}${'☆'.repeat(5-Math.round(r))}</span> <span class="xs muted">${r}</span>`,
  lvlDots:n=>`<div class="lvl" aria-label="${$t('compo.uroven')} ${n} ${$t('compo.iz_4')}">${[0,1,2,3,4].map(i=>`<i class="${i<=n&&n>0||i===0?'on':''}"></i>`).join('')}</div>`,
  courseCard(c){
    const [a,b]=pal(c.slug); const p=courseProgress(c); const firstL=allLessons(c)[0];
    return `<article class="ccard" data-tilt>
      <a href="#/course/${c.slug}" class="visual" aria-label="${esc(c.title)}" style="display:block">
        <div class="orb" data-layer="1.4" style="background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.85),${a} 30%,${b} 62%,transparent 72%)"></div>
        <div class="orb2" data-layer="-.8" style="background:${b}"></div>
        <div class="glass-slab" data-layer="2.2"><div style="opacity:.7">${esc(CATEGORIES.find(x=>x.id===c.cat).name)}</div><div style="font-size:18px;font-family:var(--f-display);margin-top:6px">${c.lessonCount}<span style="font-size:11px;opacity:.7"> ${$t('searc.urokov')}</span></div></div>
      </a>
      <div class="body">
        <div class="row" style="gap:6px">${UI.badgeLevel(c.level)}<span class="badge">${c.hours} ${$t('compo.ch')}</span>${Auth.user&&isEnrolled(c.slug)?$t('compo.span_class_badge'):''}</div>
        <h3><a href="#/course/${c.slug}">${esc(cTitle(c,Auth.user&&isEnrolled(c.slug)?courseLang(c.slug):prefLang()))}</a></h3>
        <div class="meta"><span>${c.modules.length} ${$t('compo.moduley')}</span><span>${c.practices} ${$t('compo.praktik')}</span><span>${c.projects} ${$t('compo.proekt')}</span></div>
        <div class="models"><span class="mini-model lang-tag">RU${COURSE_EN[c.slug]?' · EN':''}</span>${c.models.map(m=>`<span class="mini-model">${esc(m)}</span>`).join('')}</div>
        <div style="margin-top:auto;padding-top:6px">${p?`<div class="row between xs muted" style="margin-bottom:6px"><span>${$t('compo.progress')}</span><span>${p}%</span></div>${UI.bar(p)}`:`<span class="xs muted">★ ${c.rating} ${$t('compo.obnovlen')} ${c.updated.toLowerCase()}</span>`}</div>
      </div></article>`;
  },
  sectionHead:(t,sub,action)=>`<div class="row between" style="margin-bottom:var(--s5);align-items:flex-end"><div><h2 class="h2">${t}</h2>${sub?`<p class="muted" style="margin-top:8px;max-width:60ch">${sub}</p>`:''}</div>${action||''}</div>`
};

/* toast(msg) — короткое уведомление. Одинаковые сообщения не дублируются (обновляется таймер), одновременно — не больше трёх,
   у каждого есть «✕». Время показа зависит от длины текста (2,6–7 с). */
function toast(msg){ const box=$('#toast'); if(!box) return; msg=String(msg); const ms=Math.max(2600,Math.min(7000,msg.length*60));
  let it=[...box.children].find(x=>x.dataset.msg===msg);
  if(!it){ it=document.createElement('div'); it.className='toast-item glass'; it.dataset.msg=msg; it.innerHTML=`<span class="dot" style="color:var(--iris)" aria-hidden="true"></span><span class="toast-msg">${esc(msg)}</span><button type="button" class="toast-x" aria-label="${typeof tx==='function'?$t('compo.dismiss'):$t('compo.zakryt_uvedomlenie')}">✕</button>`;
    const close=()=>{ clearTimeout(it._h); it.classList.remove('show'); setTimeout(()=>it.remove(),REDUCED?0:240) }; it._close=close; it.querySelector('.toast-x').onclick=close;
    box.appendChild(it); while(box.children.length>3) box.firstElementChild.remove(); requestAnimationFrame(()=>it.classList.add('show')) }
  clearTimeout(it._h); it._h=setTimeout(it._close,ms) }
/* Модальные окна: фокус уходит внутрь, Tab не выходит за пределы окна (focus trap),
   после закрытия фокус возвращается на кнопку, которая открыла окно. */
let modalReturn=null;
function openModal(html,label){ const ae=document.activeElement; if(ae&&ae!==document.body&&!ae.closest('#modal')) modalReturn=ae;
  $('#modalBody').innerHTML=html; $('#modal').setAttribute('aria-label',label||$t('compo.dialog')); $('#modal').classList.add('open'); $('#scrim').classList.add('open'); setTimeout(()=>{const f=$('#modalBody [autofocus]')||$('#modalBody input,#modalBody textarea,#modalBody select,#modalBody button,#modalBody a[href]');f&&f.focus()},60) }
function closeAll(){ const wasOpen=['#modal','#searchModal','#drawer'].some(s=>$(s).classList.contains('open'))||!!document.querySelector('.sheet-open');
  $('#userMenu')&&($('#userMenu').hidden=true); ['#modal','#searchModal','#drawer'].forEach(s=>$(s).classList.remove('open')); $('#scrim').classList.remove('open'); $$('.sheet-open').forEach(e=>e.classList.remove('sheet-open'));
  if(wasOpen&&modalReturn&&modalReturn.isConnected){ try{ modalReturn.focus({preventScroll:true}) }catch(e){ /* необязательная возможность браузера — без неё всё работает */ } } if(wasOpen) modalReturn=null }
const FOCUSABLE='a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
document.addEventListener('keydown',e=>{ if(e.key!=='Tab') return; const box=['#modal','#searchModal','#drawer'].map(s=>$(s)).find(x=>x&&x.classList.contains('open'))||document.querySelector('.sheet-open'); if(!box) return;
  const f=[...box.querySelectorAll(FOCUSABLE)].filter(x=>x.offsetParent!==null||x===document.activeElement); if(!f.length){ e.preventDefault(); return }
  const first=f[0], last=f[f.length-1]; if(!box.contains(document.activeElement)){ e.preventDefault(); first.focus(); return }
  if(e.shiftKey&&document.activeElement===first){ e.preventDefault(); last.focus() } else if(!e.shiftKey&&document.activeElement===last){ e.preventDefault(); first.focus() } },true);
async function copyText(t){ try{ await navigator.clipboard.writeText(t); toast($t('compo.skopirovano')) }catch(e){ const ta=document.createElement('textarea'); ta.value=t; document.body.appendChild(ta); ta.select(); try{document.execCommand('copy');toast($t('compo.skopirovano'))}catch(_){toast($t('compo.vydelite_tekst_i'))} ta.remove() } }


/* chat helper — used by AI Tutor and Simulator */
async function runChat({log,input,system,history,btn,onDone}){
  const text=input.value.trim(); if(!text) return;
  input.value=''; input.style.height='';
  history.push({role:'user',content:text});
  log.insertAdjacentHTML('beforeend',`<div class="msg user">${esc(text)}</div>`);
  const el=document.createElement('div'); el.className='msg ai typing'; el.textContent=''; log.appendChild(el); log.scrollTop=log.scrollHeight;
  btn&&(btn.disabled=true);
  try{ const out=await AI.complete({system,messages:history,onText:t=>{el.textContent=t;log.scrollTop=log.scrollHeight}}); el.textContent=out; history.push({role:'assistant',content:out}); onDone&&onDone(out) }
  catch(e){ el.textContent=$t('compo.otvet_ne_poluchen')+(e.message||e.code||$t('compo.oshibka_seti'))+$t('compo.otpravte_soobschenie_e') }
  el.classList.remove('typing'); btn&&(btn.disabled=false);
}
function autoGrow(t){ t.addEventListener('input',()=>{t.style.height='auto';t.style.height=Math.min(t.scrollHeight,160)+'px'}) }
function aiBadge(){ return `<span class="ai-src"><span class="dot" style="color:${AI.current.id==='mock'?'var(--warn)':'var(--ok)'}"></span>${esc(AI.current.label)}</span>` }
/* Кнопки-иконки (✕, ?, ↺, 🎙…) получают всплывающую подсказку из aria-label — чтобы было понятно, что они делают, и мышью */
const iconTitles=()=>{ document.querySelectorAll('button[aria-label]:not([title]),a[aria-label]:not([title])').forEach(b=>{ if(!/[a-zа-яё]{3}/i.test(b.textContent||'')) b.title=b.getAttribute('aria-label') }) };
let iconT=0; new MutationObserver(()=>{ if(iconT) return; iconT=requestAnimationFrame(()=>{ iconT=0; iconTitles() }) }).observe(document.documentElement,{childList:true,subtree:true});
/* Закрытые окна (поиск, модальное окно, боковое меню) спрятаны прозрачностью/сдвигом, но их поля и кнопки оставались
   доступны по Tab: клавиатура «проваливалась» в невидимое поле поиска. inert убирает закрытое окно из порядка фокуса и от
   экранных читалок, не меняя внешний вид и анимацию открытия/закрытия. */
(()=>{ const sync=el=>{ if(!el) return; const open=el.classList.contains('open'); if(el.inert===open) el.inert=!open };
  const init=()=>['#modal','#searchModal','#drawer'].forEach(s=>{ const el=$(s); if(!el||el.__inertObs) return; el.__inertObs=1; sync(el); new MutationObserver(()=>sync(el)).observe(el,{attributes:true,attributeFilter:['class']}) });
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init(); setTimeout(init,0) })();
