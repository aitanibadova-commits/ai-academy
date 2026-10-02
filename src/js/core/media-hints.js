/* ---------- контекстные подсказки в медиа: не чаще раза в 3 минуты, один раз на тему, не мигают ---------- */
const MediaHint={ show(key,text,anchor){ const s=Store.get(); if(!anchor||(s.hintsSeen||{})[key]||Date.now()-(s.hintAt||0)<180000||$('.hint-bub')) return;
    Store.set({hintAt:Date.now(),hintsSeen:{...(s.hintsSeen||{}),[key]:1}}); const r=anchor.getBoundingClientRect(); if(!r.width) return;
    document.body.insertAdjacentHTML('beforeend',`<div class="hint-bub glass" role="status" style="left:${Math.max(12,Math.min(innerWidth-300,r.left))}px;top:${Math.min(innerHeight-120,r.bottom+10)}px"><span class="small">${esc(text)}</span><button class="btn sm ghost icon" aria-label="${tx('Закрыть','Close')}">✕</button></div>`);
    const b=$('.hint-bub'); const close=()=>{ b.classList.add('out'); setTimeout(()=>b.remove(),250) }; $('button',b).onclick=close; setTimeout(()=>$('.hint-bub')&&close(),12000); Router.onLeave(()=>b.remove()) } };

/* единая точка управления активным медиа (горячие клавиши) */
const MediaCtl={ active:null, set(c){ this.active=c }, clear(c){ if(!c||this.active===c) this.active=null } };

