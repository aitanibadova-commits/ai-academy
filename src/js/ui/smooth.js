/* =========================================================
   SMOOTH — плавность для каждой кнопки и каждого объекта
   • нажатие: любая кнопка, чип, карточка, вариант ответа пружинит (сжатие → лёгкий перелёт → покой);
   • появление: карточки, панели и блоки страницы выплывают по очереди при открытии страницы и при прокрутке;
   • на ноутбуке ещё и наведение: кнопки и карточки мягко приподнимаются, кнопки «притягиваются» к курсору (ui/physics.js);
   • на телефоне — только дешёвые анимации (без покадровых расчётов), чтобы прокрутка оставалась плавной.
   Пружины — через отдельные CSS-свойства scale/translate: они складываются с transform, который уже есть у элементов.
   Учитывает «уменьшить движение» в системе и выключатель физики в настройках.
   ========================================================= */
const Smooth=(()=>{
  const ok=typeof CSS!=='undefined'&&CSS.supports&&CSS.supports('scale','1')&&!!document.documentElement.animate;
  const off=()=>!ok||REDUCED||Store.get().noPhysics;
  const PRESS='button,.btn,.chip,a.card,.ccard,.tile,.quiz-opt,[role=button],[role=tab],.tabbar a,.nav-links a,.a-nav a,.cat-row,summary,label.btn,.lang-btn,.search-trigger,.sl-dot';
  const REVEAL=':is(.panel,.card,.ccard,.tile,.cat-row,.stat,.blk,.phase-card,.callout,.faq details,.kpi,.course-card,.lesson-row,.pcard,.qa,.ach,.mod)';
  const SKIP='.deck,.modal,.drawer,#nav,.tabbar,.toast,[data-s3d],.hero-reveal,#tour,.umenu';
  /* ---------- пружинное нажатие ---------- */
  document.addEventListener('pointerdown',e=>{ if(off()||e.button>0) return; const el=e.target.closest(PRESS); if(!el||el.disabled||el.closest('.deck .mo-scene')) return;
    const r=el.getBoundingClientRect(); const big=r.width*r.height>60000; const s=big?.985:r.width<60?.9:.95;   /* крупные карточки сжимаются едва заметно */
    el.__sp&&el.__sp.cancel(); el.__sp=el.animate([{scale:'1'},{scale:String(s)}],{duration:110,easing:'cubic-bezier(.3,0,.3,1)',fill:'forwards'});
    const up=()=>{ removeEventListener('pointerup',up,true); removeEventListener('pointercancel',up,true);
      const k=el.__sp; el.__sp=null; el.animate([{scale:String(s)},{scale:String(2-s*.97)},{scale:'.997'},{scale:'1'}],{duration:big?560:480,easing:'cubic-bezier(.2,.8,.2,1)'}); k&&k.cancel() };
    addEventListener('pointerup',up,true); addEventListener('pointercancel',up,true) },{passive:true,capture:true});
  /* клавиатура: Enter/Пробел на кнопке — тот же мягкий отклик */
  document.addEventListener('keydown',e=>{ if(off()||(e.key!=='Enter'&&e.key!==' ')) return; const el=e.target.closest&&e.target.closest(PRESS); if(!el) return;
    el.animate([{scale:'1'},{scale:'.96'},{scale:'1.02'},{scale:'1'}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'}) });
  /* ---------- появление при открытии страницы и при прокрутке ---------- */
  let io=null;
  const show=el=>{ el.classList.add('sm-on'); setTimeout(()=>{ el.classList.remove('sm-rv','sm-on'); el.style.transitionDelay='' },1200) };
  function reveal(root){ if(off()||!root||!('IntersectionObserver' in window)) return;
    io=io||new IntersectionObserver(es=>es.forEach(en=>{ if(en.isIntersecting){ io.unobserve(en.target); show(en.target) } }),{rootMargin:'0px 0px -6% 0px',threshold:.01});
    const list=$$(REVEAL,root).filter(el=>!el.closest(SKIP)&&!el.parentElement.closest(REVEAL+'.sm-rv')).slice(0,IS_M?60:140);
    const vh=innerHeight; let n=0;
    /* сначала все замеры, потом все изменения классов: чередование «замер → смена класса» заставляло браузер
       пересчитывать стили и раскладку страницы на каждой карточке (на странице промптов — ~130 мс блокировки) */
    const rects=list.map(el=>el.getBoundingClientRect());
    list.forEach((el,i)=>{ const r=rects[i]; if(!r.width&&!r.height) return; el.classList.add('sm-rv');
      if(r.top<vh){ el.style.transitionDelay=Math.min(n++*(IS_M?35:45),IS_M?280:420)+'ms'; requestAnimationFrame(()=>requestAnimationFrame(()=>show(el))) }
      else io.observe(el) });
    /* страховка: что бы ни случилось с наблюдателем, через 2,5 с всё видно */
    setTimeout(()=>{ const vh=innerHeight*1.5; list.filter(el=>el.classList.contains('sm-rv')&&!el.classList.contains('sm-on')&&el.getBoundingClientRect().top<vh).forEach(show) },2500) }
  return {reveal,get on(){ return !off() }};
})();
