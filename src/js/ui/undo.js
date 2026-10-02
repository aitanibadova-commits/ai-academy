/* ---------- Undo: тост с отменой для важных действий ---------- */
function undoToast(msg,undo,ms=7000){ $('#undoToast')?.remove(); document.body.insertAdjacentHTML('beforeend',`<div id="undoToast" class="undo-toast glass" role="status"><span class="small">${esc(msg)}</span><button class="btn sm" id="undoBtn">${tx('Отменить','Undo')}</button><button class="btn sm ghost icon" id="undoX" aria-label="${tx('Закрыть','Close')}">✕</button><i class="undo-timer" style="animation-duration:${ms}ms"></i></div>`);
  const el=$('#undoToast'); const close=()=>{ el.classList.add('out'); setTimeout(()=>el.remove(),260) }; const h=setTimeout(close,ms);
  $('#undoBtn').onclick=()=>{ clearTimeout(h); close(); try{ undo() }catch(e){ ErrorLog.add('undo',e,{warn:true}) } toast(tx('Отменено','Undone')) }; $('#undoX').onclick=()=>{ clearTimeout(h); close() } }
const Trash={ add(kind,lid,item){ Store.set(s=>({trash:[{id:uid7(),kind,lid,item,at:Date.now()},...(s.trash||[])].slice(0,30)})) },
  restore(id){ const t=(Store.get().trash||[]).find(x=>x.id===id); if(!t) return; if(t.kind==='tsn') Keeper.save(t.lid,w=>({tsn:[...(w.tsn||[]),t.item].sort((a,b)=>a.t-b.t)})); if(t.kind==='frag') Store.set(s=>({library:[t.item,...(s.library||[])]})); Store.set(s=>({trash:(s.trash||[]).filter(x=>x.id!==id)})) } };

