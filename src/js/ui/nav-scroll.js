/* ---------- navbar compaction on scroll ---------- */
let navTick=false; addEventListener('scroll',()=>{ if(navTick) return; navTick=true; requestAnimationFrame(()=>{ $('#nav').classList.toggle('compact',scrollY>40); navTick=false }) },{passive:true});

