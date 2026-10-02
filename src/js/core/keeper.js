/* ---------- Keeper: автосохранение на каждое действие (debounce 300 мс) ---------- */
const Keeper={ t:{}, save(lid,patch){ const cur=Work.get(lid); Work.cache[lid]={...cur,...(typeof patch==='function'?patch(cur):patch)}; clearTimeout(this.t[lid]); this.t[lid]=setTimeout(()=>this.flush(lid),300); SaveInd.set('saving') },
  flush(lid){ clearTimeout(this.t[lid]); delete this.t[lid]; Work.set(lid,{}); SaveInd.set() },
  flushAll(){ Object.keys(this.t).forEach(l=>this.flush(l)) },
  pos(lid,patch){ this.save(lid,w=>({pos:{...(w.pos||{}),...patch,at:Date.now()}})) } };
addEventListener('pagehide',()=>Keeper.flushAll()); document.addEventListener('visibilitychange',()=>{ if(document.hidden) Keeper.flushAll() });
const SaveInd={ set(st){ const el=$('#saveInd'); if(!el) return; const v=st||Vault.status; const m={saving:['warn',$t('keepe.saving')],offline:['err',$t('keepe.offline_saved_on')],saved:['ok',$t('keepe.saved')],local:['ok',$t('keepe.saved_on_this')]}[v]||['ok',$t('keepe.saved')];
  el.className='save-ind '+m[0]; el.innerHTML=`<i></i>${m[1]}` } };
Vault.onStatus(()=>SaveInd.set());

