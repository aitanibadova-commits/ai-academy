/* =========================================================
   ВИДЕОУРОК НА СТРАНИЦЕ — анимированные слайды с озвучкой (Web Speech API)
   и субтитрами. Работает в любой среде без внешних плееров.
   ========================================================= */
const splitSent=t=>(String(t).match(/[^.!?…]+[.!?…]+["»)]?|[^.!?…]+$/g)||[t]).map(s=>s.trim()).filter(Boolean);
function buildSlides(L){ const B=lessonBlocks(L); const c=findCourse(L.course); const S=[]; const lg=lessonLang(L);
  const lead=B.find(b=>b.type==='lead'); S.push({k:'title',h:lTitle(L),sub:cTitle(c),say:lead?lead.text:(B.find(b=>b.type==='text')?.paras[0]||lTitle(L))});
  B.forEach(b=>{ if(b.type==='section') S.push({k:'point',h:b.h,bul:splitSent(b.p).slice(0,3),say:b.p});
    if(b.type==='text') b.paras.forEach(p=>S.push({k:'point',h:b.heading||L.title,bul:splitSent(p).slice(0,3),say:p}));
    if(b.type==='case') S.push({k:'case',h:b.title,bul:[[T(lg,'before'),b.before],[T(lg,'did'),b.after],[T(lg,'result'),b.result]],say:T(lg,'caseSay',{t:b.title,b:b.before,a:b.after,r:b.result})});
    if(b.type==='mistakes') S.push({k:'list',h:T(lg,'mistakes'),bul:b.items,say:T(lg,'mistakes')+'. '+b.items.map(x=>x.replace(/\.?$/,'.')).join(' ')}) });
  S.push({k:'end',h:T(lg,'endH'),bul:T(lg,'endB'),say:T(lg,'endSay')});
  return S }
const Voice={ v:null, lg:'ru', ready:false, pick(lg){ lg=lg||this.lg; this.lg=lg; if(!('speechSynthesis' in window)) return null; const vs=speechSynthesis.getVoices(); const re=new RegExp('^'+lg,'i'); const pref=lg==='en'?/google us|samantha|aria|jenny|guy|natural|daniel/i:/google|milena|irina|svetlana|dmitry|pavel|yandex|natural/i; this.v=vs.find(v=>re.test(v.lang)&&pref.test(v.name))||vs.find(v=>re.test(v.lang))||null; this.ready=true; return this.v } };
if('speechSynthesis' in window){ Voice.pick(); speechSynthesis.onvoiceschanged=()=>Voice.pick() }

/* YouTube: открытие в новой вкладке с запасным вариантом, если браузер блокирует окно */
document.addEventListener('click',e=>{ const a=e.target.closest('a.vid[data-yt],a[data-ext]'); if(!a||EMBED_VIDEOS&&a.dataset.yt) return; e.preventDefault(); let w=null; try{ w=window.open(a.href,'_blank') }catch(x){ /* необязательная возможность браузера — без неё всё работает */ }
  if(w){ try{ w.opener=null }catch(x){ ErrorLog.add('slides',x,{warn:true}) } return }
  openModal(`<h2 class="h3">Открыть видео на YouTube</h2><p class="small t2" style="margin:8px 0 14px">Браузер заблокировал новое окно. Скопируйте ссылку или разрешите всплывающие окна для этого сайта.</p><input class="input" readonly value="${esc(a.href)}" onclick="this.select()"><div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn" data-copy="${esc(a.href)}">Скопировать ссылку</button><button class="btn primary" data-act="close">Готово</button></div>`,'Ссылка на видео') },true);

