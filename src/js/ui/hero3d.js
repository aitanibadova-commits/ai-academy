/* =========================================================
   HERO 3D — lazy Three.js, paused off-screen, reduced-motion aware
   Абстрактная интеллектуальная система: ядро с френелевым свечением,
   стеклянные оболочки, нейросеть узлов на орбитах, поле частиц.
   ========================================================= */
const Hero3D=(()=>{
  let state=null, loading=null; const E={t:0,v:0,p:0};
  const load=()=>loading||(loading=new Promise((res,rej)=>{ if(window.THREE) return res(); /* three.js r128 лежит на своём сайте (js/vendor) — внешние скрипты не нужны и запрещены CSP. Однофайловая версия открывается
     с диска, рядом файла нет: тогда — тот же r128 с CDN (там CSP не действует) */
    const add=(src,next)=>{ const s=document.createElement('script'); s.src=src; s.async=true; s.onload=res; s.onerror=()=>{ s.remove(); next() }; document.head.appendChild(s) };
    add('js/vendor/three.r128.min.js',()=>location.protocol==='file:'?add('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',rej):rej()) }));
  const webgl=()=>{ try{ const c=document.createElement('canvas'); return !!(c.getContext('webgl')||c.getContext('experimental-webgl')) }catch(e){ return false } };
  function build(el,opts={}){ const compact=!!opts.compact;
    const T=THREE; const W=el.clientWidth, H=el.clientHeight;
    const renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.75)); renderer.setSize(W,H); el.appendChild(renderer.domElement);
    const scene=new T.Scene(); const cam=new T.PerspectiveCamera(38,W/H,.1,100); cam.position.set(0,0,9);
    const group=new T.Group(); scene.add(group);
    const fres=(c1,c2,power,alpha)=>new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.FrontSide,
      uniforms:{c1:{value:new T.Color(c1)},c2:{value:new T.Color(c2)},p:{value:power},a:{value:alpha},t:{value:0}},
      vertexShader:`varying vec3 vN;varying vec3 vV;varying vec3 vP;uniform float t;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);vP=position;gl_Position=projectionMatrix*mv;}`,
      fragmentShader:`varying vec3 vN;varying vec3 vV;varying vec3 vP;uniform vec3 c1;uniform vec3 c2;uniform float p;uniform float a;uniform float t;void main(){float f=pow(1.-max(dot(vN,vV),0.),p);float band=.5+.5*sin(vP.y*3.+t*.6);vec3 col=mix(c1,c2,band);gl_FragColor=vec4(col*f,f*a);}`});
    // core
    const core=new T.Mesh(new T.IcosahedronGeometry(1.35,compact?4:6),new T.ShaderMaterial({transparent:true,uniforms:{t:{value:0},lp:{value:new T.Vector3(.3,.5,1)},en:{value:0}},
      vertexShader:`varying vec3 vN;varying vec3 vV;varying vec3 vP;uniform float t;void main(){vec3 p=position;float d=sin(p.x*3.+t)*sin(p.y*3.+t*.8)*sin(p.z*3.+t*1.1)*.035;p+=normal*d;vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(p,1.);vV=normalize(-mv.xyz);vP=p;gl_Position=projectionMatrix*mv;}`,
      fragmentShader:`varying vec3 vN;varying vec3 vV;varying vec3 vP;uniform float t;uniform vec3 lp;uniform float en;void main(){float f=max(dot(vN,vV),0.);float l=pow(max(dot(vN,normalize(lp)),0.),18.);vec3 ice=vec3(.61,.84,1.);vec3 iris=vec3(.72,.64,1.);vec3 deep=vec3(.06,.05,.16);vec3 col=mix(deep,mix(iris,ice,.5+.5*sin(vP.y*2.+t*.5)),pow(1.-f,1.6));col+=vec3(1.)*pow(f,14.)*.6+vec3(.95,.97,1.)*l*.45;col*=1.+en*.35;gl_FragColor=vec4(col,1.);}`}));
    group.add(core);
    const glow=new T.Mesh(new T.SphereGeometry(1.75,64,64),fres('#9CD6FF','#B7A4FF',2.2,.9)); group.add(glow);
    // glass layers
    const shells=[2.3,2.9].map((r,i)=>{ const m=new T.Mesh(new T.SphereGeometry(r,64,64),fres(i?'#B7A4FF':'#9CD6FF','#F2EEFF',3.4,.35)); group.add(m); return m });
    // neural network: nodes on shell + connections
    const N=90, nodes=[], pos=new Float32Array(N*3);
    for(let i=0;i<N;i++){ const phi=Math.acos(1-2*(i+.5)/N), th=Math.PI*(1+Math.sqrt(5))*i; const r=2.3+(i%3)*.3; const v=new T.Vector3(r*Math.cos(th)*Math.sin(phi),r*Math.sin(th)*Math.sin(phi),r*Math.cos(phi)); nodes.push(v); pos.set([v.x,v.y,v.z],i*3) }
    const ng=new T.BufferGeometry(); ng.setAttribute('position',new T.BufferAttribute(pos,3));
    const dotTex=(()=>{ const c=document.createElement('canvas'); c.width=c.height=64; const x=c.getContext('2d'); const g=x.createRadialGradient(32,32,0,32,32,32); g.addColorStop(0,'rgba(255,255,255,1)'); g.addColorStop(.3,'rgba(200,210,255,.8)'); g.addColorStop(1,'rgba(0,0,0,0)'); x.fillStyle=g; x.fillRect(0,0,64,64); return new T.CanvasTexture(c) })();
    const net=new T.Group(); group.add(net);
    net.add(new T.Points(ng,new T.PointsMaterial({size:.14,map:dotTex,transparent:true,depthWrite:false,blending:T.AdditiveBlending,color:'#DDE6FF'})));
    const lp=[]; for(let i=0;i<N;i++) for(let j=i+1;j<N;j++) if(nodes[i].distanceTo(nodes[j])<1.05) lp.push(nodes[i].x,nodes[i].y,nodes[i].z,nodes[j].x,nodes[j].y,nodes[j].z);
    const lg=new T.BufferGeometry(); lg.setAttribute('position',new T.Float32BufferAttribute(lp,3));
    net.add(new T.LineSegments(lg,new T.LineBasicMaterial({color:'#9CD6FF',transparent:true,opacity:.16,blending:T.AdditiveBlending,depthWrite:false})));
    // orbit rings
    const rings=[3.4,3.9].map((r,i)=>{ const m=new T.Mesh(new T.TorusGeometry(r,.006,6,200),new T.MeshBasicMaterial({color:i?'#B7A4FF':'#9CD6FF',transparent:true,opacity:.35})); m.rotation.x=Math.PI/2+(i?.5:-.35); m.rotation.y=i?.3:-.2; group.add(m); return m });
    // particles (volumetric dust)
    const P=compact?380:900, pp=new Float32Array(P*3); for(let i=0;i<P;i++){ const r=4+Math.random()*9, a=Math.random()*Math.PI*2, b=Math.acos(2*Math.random()-1); pp.set([r*Math.sin(b)*Math.cos(a),r*Math.sin(b)*Math.sin(a)*.6,r*Math.cos(b)-2],i*3) }
    const pg=new T.BufferGeometry(); pg.setAttribute('position',new T.BufferAttribute(pp,3));
    const dust=new T.Points(pg,new T.PointsMaterial({size:.05,map:dotTex,transparent:true,opacity:.7,depthWrite:false,blending:T.AdditiveBlending,color:'#AFC2FF'})); scene.add(dust);
    const baseY=()=>compact?.1:el.clientWidth>980?0:1.9; let baseS=1; const place=()=>{ const w=el.clientWidth,h=el.clientHeight; group.position.x=compact?0:w>1200?3.1:w>980?2.7:0; group.position.y=baseY(); baseS=compact?Math.min(.62,.62*h/520+.08):w>980?.84:.62; group.scale.setScalar(baseS) }; place();
    let mx=0,my=0,tx=0,ty=0,scrollY=0,visible=true,running=true,raf;
    const onMove=e=>{ tx=e.clientX/innerWidth-.5; ty=e.clientY/innerHeight-.5 };
    const onScroll=()=>{ scrollY=window.scrollY };
    const onResize=()=>{ const w=el.clientWidth,h=el.clientHeight; renderer.setSize(w,h); cam.aspect=w/h; cam.updateProjectionMatrix(); place() };
    addEventListener('pointermove',onMove,{passive:true}); addEventListener('scroll',onScroll,{passive:true}); addEventListener('resize',onResize);
    const io=new IntersectionObserver(([en])=>{visible=en.isIntersecting; if(visible&&running) loop()}); io.observe(el);
    const onVis=()=>{ running=!document.hidden; if(running&&visible) loop() }; document.addEventListener('visibilitychange',onVis);
    const clock=new T.Clock();
    function loop(){ cancelAnimationFrame(raf); raf=requestAnimationFrame(tick) }
    let rot=0, last=0, spinV=0, tiltD=0, tiltV=0, drag=null;
    const host=compact?el.parentElement:el.closest('.hero');
    const pd=e=>{ if(e.target.closest('a,button,input,textarea,select,label,.float-card')) return; drag={x:e.clientX,y:e.clientY,t:performance.now()}; host.classList.add('grabbing') };
    const pm=e=>{ if(!drag) return; const now=performance.now(), dx=e.clientX-drag.x, dy=e.clientY-drag.y, dtm=Math.max(8,now-drag.t); spinV=spinV*.4+dx/dtm*.6*1.6; tiltV+=dy*.0008; drag={x:e.clientX,y:e.clientY,t:now}; if(!running||!visible) return; loop() };
    const pu=()=>{ drag=null; host&&host.classList.remove('grabbing') };
    if(host){ host.addEventListener('pointerdown',pd); addEventListener('pointermove',pm,{passive:true}); addEventListener('pointerup',pu); host.classList.add('grab') }
    function tick(){ if(!visible||!running) return; const t=clock.getElapsedTime(); const dt=Math.min(.05,t-last); last=t;
      mx+=(tx-mx)*.04; my+=(ty-my)*.04;
      E.v+=(E.t-E.v)*.045; E.p*=.93; spinV*=Math.pow(.2,dt); if(!compact) spinV+=(typeof Phys!=='undefined'?Phys.scrollV:0)*.002; rot+=dt*(.08+E.v*.45+E.p*1.2)+spinV*dt; tiltV+=(-tiltD*14-tiltV*4)*dt; tiltD+=tiltV*dt*8;
      core.material.uniforms.lp.value.set(mx*3,-my*3,1.2); core.material.uniforms.en.value=E.v+E.p;
      glow.material.uniforms.a.value=.9+E.v*.7+E.p; rings.forEach((r,k)=>r.material.opacity=.3+E.v*.35+E.p*.4);
      group.scale.setScalar(baseS*(1+E.v*.06+E.p*.09));
      core.material.uniforms.t.value=t; glow.material.uniforms.t.value=t; shells.forEach(s=>s.material.uniforms.t.value=t);
      group.rotation.y=rot+mx*.6; group.rotation.x=my*.35+tiltD;
      net.rotation.y=t*.05; net.rotation.z=Math.sin(t*.2)*.1; shells[1].rotation.y=-t*.04;
      rings[0].rotation.z=t*.12+rot*.6; rings[1].rotation.z=-t*.09-rot*.4;
      dust.rotation.y=t*.01+mx*.15;
      const s=compact?0:Math.min(scrollY/innerHeight,1); cam.position.z=9+s*3; cam.position.y=s*1.2; group.position.y=baseY()+s*.8;
      cam.position.x=mx*.8; cam.lookAt(group.position.x*.4,0,0);
      renderer.render(scene,cam); raf=requestAnimationFrame(tick) }
    if(REDUCED){ renderer.render(scene,cam) } else loop();
    el.style.opacity=0; el.style.transition='opacity 1.2s'; requestAnimationFrame(()=>{ el.style.opacity=1; const fb=el.parentElement.querySelector('.hero-fallback,.stage-fallback'); fb&&(fb.style.transition='opacity 1.2s',fb.style.opacity=0) });
    return {destroy(){ cancelAnimationFrame(raf); io.disconnect(); if(host){ host.removeEventListener('pointerdown',pd); removeEventListener('pointermove',pm); removeEventListener('pointerup',pu); host.classList.remove('grab','grabbing') } removeEventListener('pointermove',onMove); removeEventListener('scroll',onScroll); removeEventListener('resize',onResize); document.removeEventListener('visibilitychange',onVis);
      scene.traverse(o=>{ o.geometry&&o.geometry.dispose(); o.material&&o.material.dispose() }); renderer.dispose(); renderer.domElement.remove() }};
  }
  return {
    energy(v){ E.t=Math.max(0,Math.min(1,v)) }, pulse(){ E.p=1 },
    /* экономный режим: режим экономии трафика, медленная сеть, мало памяти или ядер — 3D (~150 КБ Three.js и постоянная отрисовка)
       не грузим, остаётся статичный фон, как на телефоне */
    mount(el,opts){ E.t=0; E.v=0; const nc=navigator.connection; const lite=!!(nc&&(nc.saveData||/(^|-)2g$/.test(nc.effectiveType||'')))||(navigator.deviceMemory&&navigator.deviceMemory<=2)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=2);
      if(!el||IS_M||lite||!webgl()) return; const go=()=>load().then(()=>{ if(document.body.contains(el)&&!state) state=build(el,opts) }).catch(e=>{ ErrorLog.add('hero3d',e instanceof Error?e:$t('hero3.three_js_ne'),{warn:true}) });
      ('requestIdleCallback' in window)?requestIdleCallback(go,{timeout:600}):setTimeout(go,200) },
    unmount(){ if(state){ state.destroy(); state=null } }
  };
})();

