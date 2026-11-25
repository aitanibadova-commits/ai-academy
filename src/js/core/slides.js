/* =========================================================
   ВИДЕОУРОК НА СТРАНИЦЕ — анимированные слайды с озвучкой (Web Speech API)
   и субтитрами. Работает в любой среде без внешних плееров.
   ========================================================= */
// конец фразы — знак препинания и пробел (или конец текста); точка внутри кода («df.info()», «pd.to_datetime») фразу не рвёт
const splitSent=t=>{ const s=String(t), out=[], re=/[.!?…]+["»)]?(?=\s|$)/g; let st=0, m;
  while((m=re.exec(s))){ out.push(s.slice(st,m.index+m[0].length)); st=m.index+m[0].length }
  if(st<s.length) out.push(s.slice(st)); const r=out.map(x=>x.trim()).filter(Boolean); return r.length?r:[s] };
function buildSlides(L){ const B=lessonBlocks(L); const c=findCourse(L.course); const S=[]; const lg=lessonLang(L);
  const lead=B.find(b=>b.type==='lead'); S.push({k:'title',h:lTitle(L),sub:cTitle(c),say:lead?lead.text:(B.find(b=>b.type==='text')?.paras[0]||lTitle(L))});
  B.forEach(b=>{ if(b.type==='section') S.push({k:'point',h:b.h,bul:splitSent(b.p).slice(0,3),say:b.p});
    if(b.type==='text') b.paras.forEach(p=>S.push({k:'point',h:b.heading||L.title,bul:splitSent(p).slice(0,3),say:p}));
    if(b.type==='case') S.push({k:'case',h:b.title,bul:[[T(lg,'before'),b.before],[T(lg,'did'),b.after],[T(lg,'result'),b.result]],say:T(lg,'caseSay',{t:b.title,b:b.before,a:b.after,r:b.result})});
    if(b.type==='mistakes') S.push({k:'list',h:T(lg,'mistakes'),bul:b.items,say:T(lg,'mistakes')+'. '+b.items.map(x=>x.replace(/\.?$/,'.')).join(' ')}) });
  S.push({k:'end',h:T(lg,'endH'),bul:T(lg,'endB'),say:T(lg,'endSay')});
  return S }
/* Голос озвучки: из голосов браузера выбираем самый естественный — нейроголоса (Natural/Online в Edge),
   затем Google, затем известные хорошие системные. Выбор ученика (Store.vVoice[язык]) важнее авто-выбора. */
const Voice={ v:null, lg:'ru', ready:false,
  rank(v){ const n=v.name; return (/natural|neural|online/i.test(n)?40:0)+(/google/i.test(n)?20:0)+(/svetlana|dariya|dmitry|milena|yandex|aria|jenny|guy|andrew|ava|emma|samantha/i.test(n)?10:0)+(v.localService===false?2:0) },
  list(lg){ if(!('speechSynthesis' in window)) return []; const re=new RegExp('^'+(lg||this.lg),'i'); return speechSynthesis.getVoices().filter(v=>re.test(v.lang)).sort((a,b)=>this.rank(b)-this.rank(a)) },
  pick(lg){ lg=lg||this.lg; this.lg=lg; if(!('speechSynthesis' in window)) return null; const vs=this.list(lg); const want=((typeof Store!=='undefined'&&Store.get().vVoice)||{})[lg]; this.v=vs.find(v=>v.name===want)||vs[0]||null; this.ready=true; return this.v } };
if('speechSynthesis' in window){ Voice.pick(); speechSynthesis.onvoiceschanged=()=>Voice.pick() }

/* YouTube: открытие в новой вкладке с запасным вариантом, если браузер блокирует окно */
document.addEventListener('click',e=>{ const a=e.target.closest('a.vid[data-yt],a[data-ext]'); if(!a||EMBED_VIDEOS&&a.dataset.yt) return; e.preventDefault(); let w=null; try{ w=window.open(a.href,'_blank') }catch(x){ /* необязательная возможность браузера — без неё всё работает */ }
  if(w){ try{ w.opener=null }catch(x){ ErrorLog.add('slides',x,{warn:true}) } return }
  openModal(`<h2 class="h3">${$t('slide.otkryt_video_na')}</h2><p class="small t2" style="margin:8px 0 14px">${$t('slide.brauzer_zablokiroval_n')}</p><input class="input" readonly value="${esc(a.href)}" onclick="this.select()"><div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn" data-copy="${esc(a.href)}">${$t('slide.skopirovat_ssylku')}</button><button class="btn primary" data-act="close">${$t('slide.gotovo')}</button></div>`,$t('slide.ssylka_na_video')) },true);

