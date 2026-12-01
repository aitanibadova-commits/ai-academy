/* =========================================================
   v9 · ТУРЫ-ПОДСКАЗКИ: подробные экскурсии по каждому разделу.
   Подсказка всегда целиком в пределах окна: выбирается сторона, где хватает места,
   на телефоне — нижняя/верхняя панель во всю ширину; цель прокручивается в центр.
   ========================================================= */
const Place={ M:12,
  /* куда поставить карточку w×h рядом с прямоугольником r, чтобы она целиком помещалась в окне */
  vw(){ return Math.min(innerWidth,document.documentElement.clientWidth||innerWidth,window.visualViewport?.width||innerWidth) }, vh(){ return Math.min(innerHeight,window.visualViewport?.height||innerHeight) },
  calc(r,w,h,opt={}){ const M=this.M, vw=this.vw(), vh=this.vh(), g=opt.gap??14;
    if(vw<560||opt.sheet){ const lower=r.top+r.height/2>vh*.55; return {mode:'sheet',left:M,top:lower?M+(opt.navH||0):vh-h-M,width:vw-2*M,side:lower?'top':'bottom'} }
    const cx=r.left+r.width/2, cy=r.top+r.height/2, clampX=x=>Math.max(M,Math.min(vw-w-M,x)), clampY=y=>Math.max(M,Math.min(vh-h-M,y));
    const fits={bottom:r.bottom+g+h<=vh-M,top:r.top-g-h>=M,right:r.right+g+w<=vw-M,left:r.left-g-w>=M};
    const order=opt.prefer?[opt.prefer,'bottom','top','right','left']:['bottom','top','right','left'];
    const side=order.find(s=>fits[s]);
    if(side==='bottom') return {left:clampX(cx-w/2),top:r.bottom+g,side,ax:cx};
    if(side==='top') return {left:clampX(cx-w/2),top:r.top-g-h,side,ax:cx};
    if(side==='right') return {left:r.right+g,top:clampY(cy-h/2),side,ay:cy};
    if(side==='left') return {left:r.left-g-w,top:clampY(cy-h/2),side,ay:cy};
    /* цель огромная (больше окна): карточка поверх, у нижнего края */
    return {left:clampX(vw/2-w/2),top:vh-h-M,side:'over'} } };

const Tour={ cur:null,
  seen(id){ return !!(Store.get().tours||{})[id] }, mark(id){ Store.set(s=>({tours:{...(s.tours||{}),[id]:today()}})) },
  visible(el){ if(!el) return false; const r=el.getBoundingClientRect(); const cs=getComputedStyle(el); return r.width>2&&r.height>2&&cs.visibility!=='hidden'&&cs.display!=='none'&&+cs.opacity!==0 },
  find(sel){ for(const s of [].concat(sel)){ const list=$$(s); const el=list.find(e=>this.visible(e)); if(el) return el } return null },
  async run(id,steps,{force=false}={}){ if(this.cur||(!force&&this.seen(id))) return; if($('#modal.open')||$('#searchModal.open')) return;
    steps=steps.filter(s=>!s.when||s.when()); if(!steps.length) return; this.cur={id,steps,i:0};
    document.body.insertAdjacentHTML('beforeend',`<div id="tour" role="dialog" aria-modal="true" aria-label="${$t('tour.section_tour')}"><div class="tour-shade"></div><div class="tour-hole"></div><div class="tour-card glass" tabindex="-1"><i class="tour-arrow"></i><div class="tour-top"><span class="xs muted" data-t="n"></span><button class="btn sm ghost icon" data-t="x" aria-label="${$t('tour.close_tour')}">✕</button></div><div class="tour-dots" data-t="dots"></div><b class="tour-title" data-t="title"></b><p class="small tour-text" data-t="text"></p><div class="row between tour-btns"><button class="btn sm ghost" data-t="skip">${$t('tour.skip_tour')}</button><span class="row" style="gap:6px"><button class="btn sm" data-t="back">← ${$t('tour.back')}</button><button class="btn sm primary" data-t="next">${$t('tour.next')} →</button></span></div></div></div>`);
    const root=$('#tour'), q=s=>root.querySelector(`[data-t="${s}"]`);
    q('x').onclick=()=>this.end(); q('skip').onclick=()=>this.end(); q('back').onclick=()=>this.go(this.cur.i-1); q('next').onclick=()=>this.go(this.cur.i+1);
    root.querySelector('.tour-shade').onclick=()=>{ const c=root.querySelector('.tour-card'); c.animate&&!REDUCED&&c.animate([{transform:'scale(1)'},{transform:'scale(1.03)'},{transform:'scale(1)'}],{duration:260}) };
    this.onKey=e=>{ if(!this.cur) return; if(e.key==='Escape'){ e.preventDefault(); this.end() } else if(e.key==='ArrowRight'||(e.key==='Enter'&&!(e.target.closest&&e.target.closest('#tour button')))){ e.preventDefault(); e.stopPropagation(); this.go(this.cur.i+1) } else if(e.key==='ArrowLeft'){ e.preventDefault(); e.stopPropagation(); this.go(this.cur.i-1) }
      /* окно тура объявлено модальным (aria-modal) — Tab ходит по его кнопкам по кругу, а не «уходит» в конец страницы */
      else if(e.key==='Tab'){ const root=$('#tour'); if(!root) return; const f=[...root.querySelectorAll('button:not([disabled]),a[href],[tabindex]:not([tabindex="-1"])')].filter(x=>x.offsetParent!==null); if(!f.length) return;
        const i=f.indexOf(document.activeElement); e.preventDefault(); f[e.shiftKey?(i<=0?f.length-1:i-1):(i<0||i===f.length-1?0:i+1)].focus() } };
    this.onMove=()=>{ cancelAnimationFrame(this.raf); this.raf=requestAnimationFrame(()=>this.place(true)) };
    addEventListener('keydown',this.onKey,true); addEventListener('resize',this.onMove); addEventListener('scroll',this.onMove,true);
    Router.onLeave(()=>this.end(true)); this.go(0) },
  async go(i){ const T=this.cur; if(!T) return; if(i<0) return; if(i>=T.steps.length) return this.end(); let st=T.steps[i], el=this.find(st.sel);
    /* пропускаем шаги, чей элемент сейчас не виден (например, только для телефона) */
    while(!el&&st.sel&&i<T.steps.length-1){ i++; st=T.steps[i]; el=this.find(st.sel) } if(!el&&st.sel) return this.end();
    T.i=i; T.el=el; if(st.before) try{ await st.before(el) }catch(e){ ErrorLog.add('tour',e,{warn:true}) }
    if(el&&!st.fixed){ const r=el.getBoundingClientRect(); if(r.top<70||r.bottom>innerHeight-20||r.left<0||r.right>innerWidth){ el.scrollIntoView({block:r.height>innerHeight*.6?'start':'center',inline:'nearest',behavior:'auto'}); await new Promise(r=>setTimeout(r,REDUCED?0:120)) } }
    const root=$('#tour'), q=s=>root.querySelector(`[data-t="${s}"]`);
    q('n').textContent=`${i+1} ${$t('tour.of')} ${T.steps.length}`; q('title').textContent=st.title; q('text').textContent=st.text;
    q('dots').innerHTML=T.steps.map((_,k)=>`<i class="${k<i?'done':k===i?'cur':''}"></i>`).join(''); q('back').disabled=i===0; q('next').textContent=i===T.steps.length-1?$t('tour.got_it'):$t('tour.next')+' →';
    this.place(); setTimeout(()=>q('next').focus({preventScroll:true}),30) },
  place(live){ const T=this.cur; if(!T) return; const root=$('#tour'); if(!root) return; const card=root.querySelector('.tour-card'), hole=root.querySelector('.tour-hole'), arrow=root.querySelector('.tour-arrow'), st=T.steps[T.i];
    /* при прокрутке/ресайзе — без анимации, чтобы подсказка не «плавала» за элементом */
    card.style.transition=hole.style.transition=live?'none':''; if(live) clearTimeout(this.tt), this.tt=setTimeout(()=>{ card.style.transition=hole.style.transition='' },200);
    const vw=Place.vw(), vh=Place.vh(), P=6; let r=T.el?T.el.getBoundingClientRect():{left:vw/2,top:vh/2,width:0,height:0,right:vw/2,bottom:vh/2};
    /* дырка подсветки — только видимая часть элемента */
    const hl=Math.max(4,r.left-P), ht=Math.max(4,r.top-P), hr=Math.min(vw-4,r.right+P), hb=Math.min(vh-4,r.bottom+P);
    const ht0=hole.style.transition; if(T.el){ hole.style.cssText=`left:${hl}px;top:${ht}px;width:${Math.max(0,hr-hl)}px;height:${Math.max(0,hb-ht)}px;opacity:1` } else hole.style.cssText='left:50%;top:50%;width:0;height:0;opacity:0'; hole.style.transition=ht0;
    const cr={left:hl,top:ht,right:hr,bottom:hb,width:hr-hl,height:hb-ht};
    card.style.width=Math.min(380,vw-24)+'px'; card.style.left='-9999px'; card.style.top='0px'; const w=card.offsetWidth, h=card.offsetHeight;
    const p=T.el?Place.calc(cr,w,h,{prefer:st.prefer}):{left:(vw-w)/2,top:(vh-h)/2,side:'over'};
    if(p.mode==='sheet') card.style.width=p.width+'px'; const h2=card.offsetHeight; let top=p.mode==='sheet'&&p.side==='bottom'?vh-h2-Place.M:p.top; top=Math.max(Place.M,Math.min(vh-h2-Place.M,top));
    card.style.left=p.left+'px'; card.style.top=top+'px'; card.dataset.side=p.mode==='sheet'?'sheet':p.side;
    if(p.side==='bottom'||p.side==='top'){ arrow.style.display='block'; arrow.style.left=Math.max(18,Math.min(w-18,p.ax-p.left))+'px'; arrow.style.top=''; } else if(p.side==='left'||p.side==='right'){ arrow.style.display='block'; arrow.style.top=Math.max(18,Math.min(h2-18,p.ay-top))+'px'; arrow.style.left='' } else arrow.style.display='none' },
  end(silent){ const T=this.cur; if(!T) return; this.cur=null; removeEventListener('keydown',this.onKey,true); removeEventListener('resize',this.onMove); removeEventListener('scroll',this.onMove,true); const root=$('#tour'); if(root){ root.classList.add('out'); setTimeout(()=>root.remove(),220) } this.mark(T.id); if(!silent&&T.i<T.steps.length-1) toast($t('tour.you_can_replay')) } };

