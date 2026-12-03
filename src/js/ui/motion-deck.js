/* =========================================================
   MotionDeck — видеоурок в стиле «моушн-графика на сетке».
   Каждый слайд раскадровки (Deck.build) становится сценой: чёрный фон с белой сеткой, фиолетовое свечение,
   крупный жирный текст, который появляется по словам, тонкие рамки, «терминал», бумажная карточка «ФОРМА»,
   дуга с бегущей точкой, контурные графики. Сцены собираются из данных урока автоматически — для всех уроков сразу.
   • MotionDeck.scene(slide, i, n) — HTML сцены (заменяет Deck.card).
   • MotionDeck.chrome() — фон и HUD плеера (сетка, свечение, таймкод, звуковая волна, уголки).
   • MotionDeck.caption(text) — субтитр из слов; MotionDeck.mark(el, charIndex) — подсветка произносимого слова.
   Анимации — только CSS; при «уменьшить движение» всё показывается сразу, без анимации.
   ========================================================= */
const MotionDeck=(()=>{
  /* служебные слова не выделяем — выделяем самое длинное «смысловое» слово, как ключевое в ролике */
  const STOP=/^(и|в|во|на|с|со|к|ко|о|об|от|до|по|за|из|у|не|ни|что|как|это|а|но|для|при|или|же|ли|бы|так|все|всё|the|a|an|of|to|in|on|and|or|for|with|is|are|it|this|that)$/i;
  const clean=w=>w.replace(/[^\p{L}\p{N}-]/gu,'');
  function words(t,o={}){ const ws=String(t||'').split(/\s+/).filter(Boolean); let ki=-1;
    if(o.key!==false&&ws.length>2){ let best=0; ws.forEach((w,k)=>{ const c=clean(w); if(c.length>best&&c.length>4&&!STOP.test(c)){ best=c.length; ki=k } }) }
    const lastV=o.last?Math.max(1,Math.ceil(ws.length/3)):0;
    return ws.map((w,k)=>`<span class="mw${k===ki?' mk':''}${lastV&&k>=ws.length-lastV&&ws.length>1?' mv':''}" style="--i:${(o.base||0)+k}">${esc(w)}</span>`).join(' ') }
  const pad=x=>String(x).padStart(2,'0');
  const kick=(s,i,n)=>`<div class="mo-kick mono"><b>${pad(i+1)}</b><span>/${pad(n)}</span><em>${esc(s.chapter||'')}</em></div>`;
  /* контурные фигуры, как в ролике: квадрат, круг, треугольник — медленно вращаются */
  const SHAPES=['<rect x="22" y="22" width="76" height="76"/>','<circle cx="60" cy="60" r="40"/>','<path d="M60 18 L102 96 H18 Z"/>'];
  const shape=k=>`<svg class="mo-shape" viewBox="0 0 120 120" aria-hidden="true">${SHAPES[k%3]}</svg>`;
  const lines=b=>(b||[]).map(x=>Array.isArray(x)?x:[null,x]);

  function viz(v,s,i){
    if(v.kind==='split') return `<div class="mo-split"><div class="mo-box bad"><span class="mo-tag mono">✕ ${$t('deck.weak')}</span><p>${esc(v.bad).replace(/\n/g,'<br>')}</p></div>
      <div class="mo-link" aria-hidden="true"><i></i><b></b></div>
      <div class="mo-box good"><span class="mo-tag mono">✓ ${$t('deck.strong')}</span><p>${esc(v.good).replace(/\n/g,'<br>')}</p></div></div>${v.note?`<p class="mo-note mono">› ${esc(v.note)}</p>`:''}`;
    if(v.kind==='table') return `<div class="mo-paper"><div class="mo-paper-h"><b>${esc(v.title||s.title||'')}</b><span class="mono">${$t('motio.form')} ${i+1}<br>${v.rows.length} × ${v.head.length}</span></div>
      <table class="mo-table"><thead><tr>${v.head.map(h=>`<th class="mono">${esc(h)}</th>`).join('')}</tr></thead><tbody>${v.rows.map((r,k)=>`<tr style="--i:${k}">${r.map((c,j)=>`<td${j===0?' class="b"':''}>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    if(v.kind==='chart'){ const mx=Math.max(...v.values,1), n=v.values.length;
      return `<div class="mo-chart">${v.values.map((x,k)=>`<div class="mo-bar" style="--i:${k};--h:${Math.max(4,Math.round(x/mx*100))}%"><b class="mono">${esc(String(x))}${esc(v.unit||'')}</b><i></i><span>${esc(String(v.labels[k]).slice(0,40))}</span></div>`).join('')}</div>${v.note?`<p class="mo-note mono">› ${esc(v.note)}</p>`:''}<p class="mo-note mono">› ${esc($t('deck.demo_data'))}</p>` }
    if(v.kind==='flow') return `<div class="mo-flow" style="--n:${v.steps.length}"><div class="mo-rail" aria-hidden="true"><b></b></div>${v.steps.map((st,k)=>`<div class="mo-step" style="--i:${k}"><span class="mono">${pad(k+1)}</span><p>${esc(st)}</p></div>`).join('')}</div>`;
    if(v.kind==='quote') return `<blockquote class="mo-quote"><p>«${words(v.text,{key:false})}»</p><cite class="mono">— ${esc(v.by||'')}</cite></blockquote>`;
    if(v.kind==='code') return `<div class="mo-term"><div class="mo-term-bar mono"><i></i><i></i><i></i><span>prompt.txt</span></div><pre class="mo-code">${esc(v.text)}</pre></div>`;
    return '' }

  function scene(s,i,n){ const k=kick(s,i,n), bul=lines(s.bullets);
    /* длинное название или длинное слово — кегль меньше, чтобы заголовок не вылезал за кадр */
    const fit=t=>{ const ws=String(t||'').split(/\s+/); const lw=Math.max(0,...ws.map(w=>w.length)); return lw>16||String(t).length>56?' xl':lw>11||String(t).length>34?' long':'' };
    if(s.kind==='title') return `<div class="mo-scene mo-title">${k}<p class="mo-eye mono">${esc(s.body||'')}</p><h3 class="mo-mega${fit(s.title)}">${words(s.title,{key:false,last:true})}</h3><div class="mo-rule" aria-hidden="true"><i></i></div><p class="mo-sub mono">${$t('motio.video_lesson')} · AI Academy</p></div>`;
    if(s.kind==='hook') return `<div class="mo-scene mo-hook">${k}<h3 class="mo-h">${words(s.title)}</h3><div class="mo-term"><div class="mo-term-bar mono"><i></i><i></i><i></i><span>${$t('motio.situation')}.txt</span></div><p class="mo-type">${words(s.body,{key:false})}<span class="mo-caret" aria-hidden="true"></span></p></div></div>`;
    if(s.kind==='point') return `<div class="mo-scene mo-point">${k}<div class="mo-cols"><div class="mo-main"><h3 class="mo-h">${words(s.title)}</h3>
      ${s.body?`<div class="mo-frame"><span class="mo-tag mono">// ${$t('motio.key_idea')}</span><p>${words(s.body,{key:false,base:3})}</p></div>`:''}
      ${bul.length?`<ul class="mo-list mono">${bul.map(([,b],j)=>`<li style="--i:${j}">› ${esc(b)}</li>`).join('')}</ul>`:''}</div><div class="mo-deco" aria-hidden="true">${shape(i)}</div></div></div>`;
    /* у таблицы заголовок — в шапке карточки «ФОРМА», отдельный не дублируем */
    if(s.kind==='viz') return `<div class="mo-scene mo-viz mo-v-${s.visual.kind}">${k}${s.visual.kind==='table'?'':`<h3 class="mo-h sm">${words(s.title)}</h3>`}${viz(s.visual,s,i)}</div>`;
    if(s.kind==='quote') return `<div class="mo-scene mo-quotesc">${k}<p class="mo-eye mono">${esc(s.title)}</p><blockquote class="mo-quote"><p>${words(s.body)}</p></blockquote></div>`;
    if(s.kind==='case'){ const [a,m,r]=[bul[0]||[],bul[1]||[],bul[2]||[]];
      return `<div class="mo-scene mo-case">${k}<h3 class="mo-h sm">${words(s.title)}</h3><div class="mo-arcwrap">
        <svg class="mo-arc" viewBox="0 0 1000 220" preserveAspectRatio="none" aria-hidden="true"><path d="M150 205 Q500 -70 850 205"/><circle r="9"><animateMotion dur="2.6s" begin="0.4s" fill="freeze" path="M150 205 Q500 -70 850 205"/></circle></svg>
        <div class="mo-box a"><span class="mo-tag mono">${esc(a[0]||'')}</span><p>${esc(a[1]||'')}</p></div>
        <div class="mo-box m"><span class="mo-tag mono">${esc(m[0]||'')}</span><p>${esc(m[1]||'')}</p></div>
        <div class="mo-box b"><span class="mo-tag mono">${esc(r[0]||'')}</span><p>${esc(r[1]||'')}</p></div></div></div>` }
    if(s.kind==='cta') return `<div class="mo-scene mo-cta">${k}<div class="mo-cols"><div class="mo-main"><h3 class="mo-mega sm${fit(s.title)}">${words(s.title,{key:false,last:true})}</h3>
      ${bul.length?`<ul class="mo-list mono">${bul.map(([,b],j)=>`<li style="--i:${j+2}">› ${esc(b)}</li>`).join('')}</ul>`:''}</div>
      <div class="mo-film" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div></div></div>`;
    /* list и всё прочее — бумажная карточка «ФОРМА» */
    return `<div class="mo-scene mo-listsc">${k}<div class="mo-paper"><div class="mo-paper-h"><b>${esc(s.title||'')}</b><span class="mono">${$t('motio.form')} ${i+1}<br>${bul.length} ${$t('motio.items')}</span></div>
      <ol class="mo-items">${bul.map(([h,b],j)=>`<li style="--i:${j}"><span class="mono">${pad(j+1)}</span><p>${h?`<b>${esc(h)}</b> `:''}${esc(b)}</p></li>`).join('')}</ol></div></div>` }

  const chrome=()=>`<div class="mo-bg" aria-hidden="true"><i class="mo-glow"></i><i class="mo-glow two"></i></div>
    <div class="mo-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    <div class="mo-hud mono" aria-hidden="true"><span class="mo-dot"></span><b data-d="tc">00:00.00</b><small>${$t('motio.until_the_end')}</small></div>
    <div class="mo-wave" aria-hidden="true">${'<i></i>'.repeat(14)}</div>`;

  /* субтитр: слова с позициями символов — для подсветки по событиям голоса (onboundary) или по расчёту времени */
  /* только для показа: «null..», «?.» → одна точка (сам текст озвучки и его хэш не меняются) */
  function tidy(t){ return String(t||'').replace(/(^|[^.])\.\.(?!\.)/g,'$1.').replace(/([!?…:])\./g,'$1') }
  function caption(text){ let pos=0; return tidy(text).split(/(\s+)/).map(w=>{ const at=pos; pos+=w.length; return /^\s+$/.test(w)||!w?w:`<span class="cw" data-c="${at}">${esc(w)}</span>` }).join('') }
  function mark(el,ci){ if(!el) return; let cur=null; el.querySelectorAll('.cw').forEach(w=>{ const c=+w.dataset.c; if(c<=ci) cur=w; w.classList.toggle('past',c<ci) }); el.querySelectorAll('.cw.on').forEach(w=>w!==cur&&w.classList.remove('on')); if(cur){ cur.classList.add('on'); cur.classList.remove('past') } }
  /* положение свечения меняется от сцены к сцене — фон «живёт», как в ролике */
  const glow=i=>{ const r=x=>((Math.sin(i*12.9898+x)*43758.5453)%1+1)%1; return {x:Math.round(15+r(1)*70),y:Math.round(15+r(2)*60)} };
  return { scene, chrome, caption, mark, glow, words };
})();
Deck.card=(s,i,n)=>MotionDeck.scene(s,i,n);

/* NeuroVoice — нейроголос сайта (свой хостинг, /api/tts). Есть, только если владелец сайта подключил его в настройках
   сервера (ELEVENLABS_API_KEY) и ученик вошёл. Готовые фразы хранятся в памяти страницы (до 120), повтор — без запроса.
   Ошибка или исчерпанный лимит — честное сообщение и переход на голос браузера. */
const NeuroVoice={ cache:new Map(), off:false,
  avail(){ return !this.off&&typeof Hosted!=='undefined'&&!!Hosted&&!!Hosted.ttsOn&&typeof Auth!=='undefined'&&!!Auth.user },
  chosen(lg){ if(!this.avail()) return false; const want=(Store.get().vVoice||{})[lg]; return want==null||want==='__neuro' },
  get(text,lg){ const k=lg+'|'+text; if(this.cache.has(k)) return this.cache.get(k);
    if(this.cache.size>=120){ const [k0,p0]=this.cache.entries().next().value; this.cache.delete(k0); p0.then(u=>setTimeout(()=>URL.revokeObjectURL(u),60000)).catch(()=>{}) }
    const p=Hosted.tts(text,lg).then(b=>URL.createObjectURL(b)); this.cache.set(k,p); p.catch(()=>this.cache.delete(k)); return p },
  failed(e){ if(e&&(e.code==='quota'||e.code==='not_configured')){ this.off=true; if(e.msg) toast(e.msg) } else ErrorLog.add('neuro-voice',e,{warn:true}) } };
