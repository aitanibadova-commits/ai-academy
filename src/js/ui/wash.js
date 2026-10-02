/* ---------- цветная волна между страницами ---------- */
const Wash=(()=>{ let el=null; return { play(){ if(REDUCED) return; if(!el){ el=document.createElement('div'); el.id='wash'; el.setAttribute('aria-hidden','true'); document.body.appendChild(el) }
  const [x,y]=Transit.point||[innerWidth/2,innerHeight*.4]; el.style.setProperty('--wx',x+'px'); el.style.setProperty('--wy',y+'px');
  el.getAnimations().forEach(a=>a.cancel()); el.animate([{opacity:0},{opacity:.3,offset:.35},{opacity:0}],{duration:1100,easing:'ease-in-out'}) } } })();
