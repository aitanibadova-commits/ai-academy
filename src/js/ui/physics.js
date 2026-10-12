/* =========================================================
   PHYSICS — пружинная физика (масса–пружина–демпфер) для «плавучего» 4D-интерфейса
   tilt: карточки наклоняются за курсором с инерцией и лёгким перелётом
   float: элементы дрейфуют и отталкиваются от курсора
   depth + jelly: секции выплывают из глубины и пружинят от скорости скролла
   magnetic: кнопки притягиваются к курсору
   ========================================================= */
const Phys=(()=>{
  class Spr{ constructor(k=170,c=15,x=0){ this.k=k; this.c=c; this.x=x; this.v=0; this.t=x } step(dt){ const a=-this.k*(this.x-this.t)-this.c*this.v; this.v+=a*dt; this.x+=this.v*dt } get rest(){ return Math.abs(this.x-this.t)<.0008&&Math.abs(this.v)<.002 } snap(){ this.x=this.t; this.v=0 } }
  const on=()=>!REDUCED&&!IS_M&&!Store.get().noPhysics; const fine=matchMedia('(hover: hover)').matches;
  let bodies=new Set(), raf=0, last=0, scrollV=0, lastY=scrollY, lastT=performance.now(), mouse={x:-1e4,y:-1e4};
  const loop=ts=>{ const dt=Math.min(.034,Math.max(.001,(ts-last)/1000)); last=ts; let alive=false;
    bodies.forEach(b=>{ if(!b.el.isConnected){ bodies.delete(b); return } if(b.update(dt,ts/1000)) alive=true });
    scrollV*=.9; raf=alive?requestAnimationFrame(loop):0 };
  const kick=()=>{ if(!raf&&on()){ last=performance.now(); raf=requestAnimationFrame(loop) } };
  addEventListener('pointermove',e=>{ mouse.x=e.clientX; mouse.y=e.clientY; if(floats.size) kick() },{passive:true});
  addEventListener('scroll',()=>{ const now=performance.now(); const v=(scrollY-lastY)/Math.max(8,now-lastT)*16; scrollV=scrollV*.6+v*.4; lastY=scrollY; lastT=now; kick() },{passive:true});
  const floats=new Set();
  function tilt(el){ const b={el,rx:new Spr(160,13),ry:new Spr(160,13),lz:new Spr(200,17),layers:$$('[data-layer]',el).map(l=>[l,+l.dataset.layer]),
    update(){ this.rx.step(1/60); this.ry.step(1/60); this.lz.step(1/60);
      el.style.transform=`perspective(1000px) rotateX(${(this.rx.x*8).toFixed(3)}deg) rotateY(${(this.ry.x*9).toFixed(3)}deg) translate3d(0,${(-this.lz.x*6).toFixed(2)}px,${(this.lz.x*18).toFixed(1)}px)`;
      this.layers.forEach(([l,d])=>l.style.transform=`translate3d(${(this.ry.x*d*16).toFixed(2)}px,${(-this.rx.x*d*12).toFixed(2)}px,0)`);
      const r=this.rx.rest&&this.ry.rest&&this.lz.rest; if(r&&!this.lz.t){ el.style.transform=''; this.layers.forEach(([l])=>l.style.transform='') } return !r }};
    el.addEventListener('pointermove',e=>{ if(!on()) return; const r=el.getBoundingClientRect(); b.ry.t=(e.clientX-r.left)/r.width-.5; b.rx.t=-((e.clientY-r.top)/r.height-.5); b.lz.t=1; bodies.add(b); kick() });
    el.addEventListener('pointerleave',()=>{ b.rx.t=0; b.ry.t=0; b.lz.t=0; bodies.add(b); kick() });
    el.addEventListener('pointerdown',()=>{ b.lz.v-=6; bodies.add(b); kick() }) }
  function float(el){ const amp=+el.dataset.float||6; const ph=Math.random()*6.28; const b={el,idle:true,ox:new Spr(90,9),oy:new Spr(90,9),
    update(dt,t){ const r=el.getBoundingClientRect(); const cx=r.left+r.width/2, cy=r.top+r.height/2; const dx=cx-mouse.x, dy=cy-mouse.y; const d=Math.hypot(dx,dy); const R=Math.max(160,r.width*.9);
      if(d<R&&d>0){ const f=(1-d/R)*amp*3.2; this.ox.t=dx/d*f; this.oy.t=dy/d*f } else { this.ox.t=0; this.oy.t=0 }
      this.ox.step(dt); this.oy.step(dt);
      const bx=Math.sin(t*.7+ph)*amp*.45, by=Math.sin(t*.9+ph*1.3)*amp, rz=Math.sin(t*.5+ph)*.6;
      el.style.transform=`translate3d(${(bx+this.ox.x).toFixed(2)}px,${(by+this.oy.x).toFixed(2)}px,0) rotate(${rz.toFixed(2)}deg)`; return true }};
    const io=new IntersectionObserver(([en])=>{ if(en.isIntersecting){ bodies.add(b); floats.add(b); kick() } else { bodies.delete(b); floats.delete(b) } }); io.observe(el) }
  function depth(el){ el.style.transformOrigin='50% 0'; const b={el,v:new Spr(70,13,0),j:new Spr(120,11,0),
    update(dt){ const r=el.getBoundingClientRect(); const vh=innerHeight; this.v.t=Math.max(0,Math.min(1,(vh-r.top)/(vh*.3))); this.j.t=Math.max(-28,Math.min(28,-scrollV*1.1)); this.v.step(dt); this.j.step(dt);
      const v=this.v.x; el.style.transform=`perspective(1400px) translate3d(0,${((1-v)*40+this.j.x).toFixed(1)}px,${((1-v)*-90).toFixed(1)}px) rotateX(${((1-v)*7+this.j.x*.08).toFixed(2)}deg)`; el.style.opacity=Math.min(1,.35+.65*v).toFixed(3);
      return !(this.v.rest&&this.j.rest&&Math.abs(scrollV)<.05) }};
    const r=el.getBoundingClientRect(); if(r.top<innerHeight){ b.v.x=.35 } bodies.add(b) }
  function magnetic(el){ if(el._mag) return; el._mag=1; const b={el,x:new Spr(220,14),y:new Spr(220,14),update(dt){ this.x.step(dt); this.y.step(dt); el.style.transform=`translate3d(${this.x.x.toFixed(2)}px,${this.y.x.toFixed(2)}px,0)`; const r=this.x.rest&&this.y.rest; if(r&&!this.x.t) el.style.transform=''; return !r }};
    el.addEventListener('pointermove',e=>{ if(!on()) return; const r=el.getBoundingClientRect(); b.x.t=(e.clientX-r.left-r.width/2)*.22; b.y.t=(e.clientY-r.top-r.height/2)*.32; bodies.add(b); kick() });
    el.addEventListener('pointerleave',()=>{ b.x.t=0; b.y.t=0; bodies.add(b); kick() }) }
  return {
    scan(root=document){ if(!on()){ $$('[data-s3d]',root).forEach(e=>{ e.style.opacity=1; e.style.transform='' }); return }
      if(fine){ $$('[data-tilt]',root).forEach(el=>{ if(!el._ph){ el._ph=1; tilt(el) } }); $$('.magnetic',root).forEach(magnetic) }
      $$('[data-float]',root).forEach(el=>{ if(!el._ph){ el._ph=1; float(el) } });
      $$('[data-s3d]',root).forEach(el=>{ if(!el._ph){ el._ph=1; depth(el) } }); kick() },
    pop(el){ if(REDUCED||Store.get().noPhysics||!el||!el.animate) return; el.animate([{transform:'scale(.96)'},{transform:'scale(1.015)'},{transform:'scale(.998)'},{transform:'scale(1)'}],{duration:620,easing:'cubic-bezier(.2,.8,.2,1)'}) },
    get scrollV(){ return scrollV }
  };
})();

