/* ---------- Deck: раскадровка видеоурока (12–20 слайдов, одна мысль на слайд, визуалы) ---------- */
function vizSay(v){ const lab=$t('deck.weak'), good=$t('deck.strong');
  if(v.kind==='split') return `${v.title||''}. ${lab}: ${v.bad}. ${good}: ${v.good}. ${v.note||''}`;
  if(v.kind==='table') return `${v.title||''}. ${v.rows.map(r=>r.join(' — ')).join('. ')}.`;
  if(v.kind==='chart') return `${v.title||''}. ${v.labels.map((l,i)=>`${l}: ${v.values[i]}${v.unit||''}`).join(', ')}. ${v.note||''}`;
  if(v.kind==='flow') return `${v.title||''}: ${v.steps.join(' → ')}.`;
  if(v.kind==='quote') return `«${v.text}» — ${v.by||''}`;
  if(v.kind==='code') return `${v.title||''}. ${$t('deck.example_on_the')}`; return v.title||'' }
function vizHtml(v){ if(!v) return '';
  if(v.kind==='split') return `<div class="viz-split"><div class="bad"><span>${$t('deck.weak')}</span><p>${esc(v.bad).replace(/\n/g,'<br>')}</p></div><div class="good"><span>${$t('deck.strong')}</span><p>${esc(v.good).replace(/\n/g,'<br>')}</p></div></div>${v.note?`<p class="viz-note">${esc(v.note)}</p>`:''}`;
  if(v.kind==='table') return `<div class="viz-table"><table><thead><tr>${v.head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${v.rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  if(v.kind==='chart'){ const mx=Math.max(...v.values,1), n=v.values.length, W=560, H=220, bw=Math.min(90,(W-40)/n*.62);
    return `<svg class="viz-chart" viewBox="0 0 ${W} ${H+44}" role="img" aria-label="${esc(v.title||'')}"><line x1="20" y1="${H}" x2="${W-10}" y2="${H}" stroke="currentColor" stroke-opacity=".25"/>${v.values.map((x,i)=>{ const cx=20+(W-40)/n*(i+.5), h=Math.max(4,(x/mx)*(H-30)); return `<rect x="${cx-bw/2}" y="${H-h}" width="${bw}" height="${h}" rx="6" fill="url(#vg)"/><text x="${cx}" y="${H-h-8}" text-anchor="middle" fill="currentColor" font-size="15" font-weight="600">${x}${esc(v.unit||'')}</text><text x="${cx}" y="${H+20}" text-anchor="middle" fill="currentColor" fill-opacity=".75" font-size="13">${esc(String(v.labels[i]).slice(0,22))}</text>` }).join('')}<defs><linearGradient id="vg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9CD6FF"/><stop offset="1" stop-color="#B7A4FF"/></linearGradient></defs></svg>${v.note?`<p class="viz-note">${esc(v.note)}</p>`:''}<p class="viz-note">${esc($t('deck.demo_data'))}</p>` }
  if(v.kind==='flow') return `<ol class="viz-flow">${v.steps.map((s,i)=>`<li><b>${i+1}</b><span>${esc(s)}</span></li>`).join('')}</ol>`;
  if(v.kind==='quote') return `<blockquote class="viz-quote"><p>«${esc(v.text)}»</p><cite>— ${esc(v.by||'')}</cite></blockquote>`;
  if(v.kind==='code') return `<pre class="viz-code">${esc(v.text)}</pre>`; return '' }
const Deck={ cache:{},
  build(L){ const key=L.id+':'+lessonLang(L)+':'+CUR_LANG; if(this.cache[key]) return this.cache[key]; /* у обычного урока — сценарий (SCRIPTS), устроенный так же, как pro-контент: тот же сборщик даёт подробный видеоурок */
    const SC=!isPro(L)?scriptOf(L):null;
    const P=isPro(L)?proData(L):SC?{lead:SC.lead,s:SC.s,cs:SC.cs,err:SC.err||[]}:null, X=isPro(L)?proX(L):SC?{hook:SC.hook,learn:SC.learn||[],sx:SC.sx||[],viz:(SC.viz||[]).slice(),err2:[],why:[SC.why||SC.lead]}:null, lg=lessonLang(L), c=findCourse(L.course); let S=[];
    if(!P){ S=buildSlides(L).map(s=>({kind:s.k==='title'?'title':s.k==='end'?'cta':s.k==='case'?'case':'point',chapter:s.k==='title'?$t('deck.intro'):s.k==='end'?$t('deck.summary'):s.h,title:s.h,body:s.k==='title'?s.sub:'',bullets:s.bul,say:s.say})); return this.cache[key]=S }
    const intro=$t('deck.intro'), sum=$t('deck.summary');
    S.push({kind:'title',chapter:intro,title:lTitle(L),body:cTitle(c),say:P.lead});
    if(X){ S.push({kind:'hook',chapter:intro,title:$t('deck.the_situation'),body:X.hook,say:X.hook}); S.push({kind:'list',chapter:intro,title:$t('deck.after_this_lesson'),bullets:X.learn,say:X.learn.join('. ')}) }
    const secs=[...P.s,...(X?X.sx:[])], viz=X?X.viz.slice():[];
    secs.forEach(([h,p],i)=>{ const sn=splitSent(p); S.push({kind:'point',chapter:h,title:h,body:sn[0],bullets:sn.slice(1,3),say:p}); if(viz.length&&i%2===1){ const v=viz.shift(); S.push({kind:'viz',chapter:h,title:v.title||h,visual:v,say:vizSay(v)}) } });
    viz.forEach(v=>S.push({kind:'viz',chapter:sum,title:v.title||'',visual:v,say:vizSay(v)}));
    if(P.cs) S.push({kind:'case',chapter:$t('deck.case'),title:P.cs.title,bullets:[[T(lg,'before'),P.cs.before],[T(lg,'did'),P.cs.after],[T(lg,'result'),P.cs.result]],say:T(lg,'caseSay',{t:P.cs.title,b:P.cs.before,a:P.cs.after,r:P.cs.result})});
    const errs=[...P.err,...(X?X.err2:[])]; S.push({kind:'list',chapter:$t('deck.mistakes'),title:T(lg,'mistakes'),bullets:errs.slice(0,4),say:T(lg,'mistakes')+'. '+errs.slice(0,4).map(x=>x.replace(/\.?$/,'.')).join(' ')});
    if(X) S.push({kind:'quote',chapter:sum,title:$t('deck.why_it_works'),body:splitSent(X.why[0])[0],say:X.why[0]});
    S.push({kind:'list',chapter:sum,title:T(lg,'sumH'),bullets:secs.slice(0,4).map(([h,p])=>`${h}: ${splitSent(p)[0]}`),say:secs.slice(0,4).map(([h,p])=>splitSent(p)[0]).join(' ')});
    S.push({kind:'cta',chapter:sum,title:T(lg,'endH'),bullets:T(lg,'endB'),say:T(lg,'endSay')});
    return this.cache[key]=S },
  card(s,i,n){ const num=`<span class="sl-n">${String(i+1).padStart(2,'0')} / ${String(n).padStart(2,'0')} · ${esc(s.chapter||'')}</span>`;
    const bul=s.bullets?`<ul class="sl-bul">${s.bullets.map((b,k)=>Array.isArray(b)?`<li data-b="${k}" class="on"><b>${esc(b[0])}</b><span>${esc(b[1])}</span></li>`:`<li data-b="${k}" class="on">${esc(b)}</li>`).join('')}</ul>`:'';
    if(s.kind==='title') return `<div class="sl-card sl-title">${num}<span class="sl-sub">${esc(s.body)}</span><h3 class="sl-h big">${esc(s.title)}</h3></div>`;
    if(s.kind==='hook') return `<div class="sl-card sl-hook">${num}<h3 class="sl-h">${esc(s.title)}</h3><p class="sl-body big">${esc(s.body)}</p></div>`;
    if(s.kind==='point') return `<div class="sl-card sl-point">${num}<h3 class="sl-h">${esc(s.title)}</h3><p class="sl-body big">${esc(s.body)}</p></div>`;
    if(s.kind==='viz') return `<div class="sl-card sl-viz">${num}<h3 class="sl-h">${esc(s.title)}</h3>${vizHtml(s.visual)}</div>`;
    if(s.kind==='quote') return `<div class="sl-card sl-quote">${num}<h3 class="sl-h">${esc(s.title)}</h3><blockquote class="viz-quote"><p>${esc(s.body)}</p></blockquote></div>`;
    if(s.kind==='case') return `<div class="sl-card sl-case">${num}<h3 class="sl-h">${esc(s.title)}</h3>${bul}</div>`;
    return `<div class="sl-card sl-${s.kind}">${num}<h3 class="sl-h">${esc(s.title)}</h3>${bul}</div>` } };
/* сценарий урока догрузился — раскадровки пересобираются */
Content.on(()=>{ Deck.cache={} });
