/* ---------- Keeper: автосохранение на каждое действие (debounce 300 мс) ---------- */
const Keeper={ t:{}, save(lid,patch){ const cur=Work.get(lid); Work.cache[lid]={...cur,...(typeof patch==='function'?patch(cur):patch)}; clearTimeout(this.t[lid]); this.t[lid]=setTimeout(()=>this.flush(lid),300); SaveInd.set('saving') },
  flush(lid){ clearTimeout(this.t[lid]); delete this.t[lid]; Work.set(lid,{}); SaveInd.set() },
  flushAll(){ Object.keys(this.t).forEach(l=>this.flush(l)) },
  pos(lid,patch){ this.save(lid,w=>({pos:{...(w.pos||{}),...patch,at:Date.now()}})) } };
addEventListener('pagehide',()=>Keeper.flushAll()); document.addEventListener('visibilitychange',()=>{ if(document.hidden) Keeper.flushAll() });
const SaveInd={ set(st){ const el=$('#saveInd'); if(!el) return; const v=st||Vault.status; const m={saving:['warn',tx('Сохраняем…','Saving…')],offline:['err',tx('Нет сети — сохранено на устройстве','Offline — saved on this device')],saved:['ok',tx('Сохранено','Saved')],local:['ok',tx('Сохранено на устройстве','Saved on this device')]}[v]||['ok',tx('Сохранено','Saved')];
  el.className='save-ind '+m[0]; el.innerHTML=`<i></i>${m[1]}` } };
Vault.onStatus(()=>SaveInd.set());

