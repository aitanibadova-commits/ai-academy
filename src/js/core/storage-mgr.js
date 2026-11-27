/* ---------- StorageMgr ---------- */
const StorageMgr={
  cfg(){ return {keepVideos:5,keepAudio:true,autoClean:true,...(Store.get().storageCfg||{})} }, setCfg(p){ Store.set(s=>({storageCfg:{...this.cfg(),...p}})); this.enforce() },
  cat(k){ if(/^media_.+_video$/.test(k)) return 'video'; if(/^media_.+_(audio|voice)$/.test(k)) return 'audio'; if(/^media_/.test(k)) return 'media'; if(k.startsWith('file_')) return 'files'; if(k.startsWith('work_')) return 'work'; if(k.startsWith('chat_')) return 'chats'; return 'other' },
  size(v){ if(v==null) return 0; if(v.blob&&v.blob.size!=null) return v.blob.size; try{ return new Blob([JSON.stringify(v)]).size }catch(e){ return 0 } },
  async breakdown(){ const uid=Vault.__uid()||'guest'; const docs=await IDB.docsAll(uid); const c={video:0,audio:0,media:0,files:0,work:0,chats:0,other:0,events:0,local:0}, n={...c};
    docs.forEach(d=>{ if(d.key==='__dek'||d.val==null) return; const k=this.cat(d.key); c[k]+=this.size(d.val); n[k]++ });
    const ev=await IDB.eventsOf(uid); c.events=this.size(ev); n.events=ev.length;
    try{ for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(k&&k.startsWith('aia:')) c.local+=(k.length+(localStorage.getItem(k)||'').length)*2 } }catch(e){ ErrorLog.add('storage-mgr',e,{warn:true}) }
    return {c,n,est:await IDB.usage(),ok:IDB.ok,mode:IDB.mode,outbox:(await IDB.outAll(uid)).length} },
  async enforce(){ const cfg=this.cfg(); let vids=(await MediaStore.listLocal()).filter(x=>/_video$/.test(x.k)).sort((a,b)=>(b.at||0)-(a.at||0));
    for(const v of vids.slice(cfg.keepVideos)){ const m=v.k.match(/^media_(.+)_video$/); if(m) await MediaStore.removeLocal(m[1],'video') }
    if(!cfg.keepAudio) for(const a of (await MediaStore.listLocal()).filter(x=>/_(audio|voice)$/.test(x.k))){ const m=a.k.match(/^media_(.+)_(audio|voice)$/); if(m) await MediaStore.removeLocal(m[1],m[2]) }
    if(cfg.autoClean){ const e=await IDB.usage(); if(e&&e.quota&&e.usage/e.quota>.9){ vids=vids.slice(0,cfg.keepVideos); const old=vids[vids.length-1]; const m=old&&old.k.match(/^media_(.+)_video$/); if(m){ await MediaStore.removeLocal(m[1],'video'); toast($t('storamgr.mesto_pochti_zakonchil')) } } } },
  async check(){ const e=await IDB.usage(); const pct=e&&e.quota?e.usage/e.quota:0; const was=Store.get().storageWarn||0; if(pct>.8){ if(!was) Signals.log('storage_warning',{pct:Math.round(pct*100)}); Store.set({storageWarn:pct}) } else if(was) Store.set({storageWarn:0}); return pct },
  async clearVideos(){ const vids=(await MediaStore.listLocal()).filter(x=>/_video$/.test(x.k)); for(const v of vids){ const m=v.k.match(/^media_(.+)_video$/); if(m) await MediaStore.removeLocal(m[1],'video') } return vids.length },
  async archiveEvents(){ const uid=Vault.__uid()||'guest'; const ev=await IDB.eventsOf(uid); if(!ev.length) return 0; await saveFile(`ai-academy-events-${today()}.json`,JSON.stringify(ev,null,1),'application/json'); await IDB.clearEvents(uid); return ev.length },
  async retention(){ try{ const uid=Vault.__uid()||'guest'; const rk='aia:ret:'+uid; try{ if(Date.now()-(+localStorage.getItem(rk)||0)<864e5) return; localStorage.setItem(rk,String(Date.now())) }catch(e){ /* без отметки — проверим и в этот раз */ } await IDB.clearEvents(uid,Date.now()-90*864e5); const chats=await Vault.list('chat_'); for(const [k,v] of Object.entries(chats)) if(v&&v.updated&&v.updated<Date.now()-365*864e5) Vault.remove(k) }catch(e){ ErrorLog.add('storage-mgr',e,{warn:true}) } },
  /* синхронизация: last-write-wins для состояния, объединение для списков и прогресса */
  mergeState(cloud,sid){ const local=Store.peek(sid); /* локальная копия (слайсы или старый формат) */ if(!cloud) return cloud; if(!local||!local.registered||(local._ts||0)<=(cloud._ts||0)) return cloud; return this.mergePair(local,cloud) },
  /* объединение двух версий состояния (вход на устройстве с более новой копией; конфликт версий при синхронизации):
     поля — от более новой версии, а прогресс не теряется: пройденные уроки, тесты, закладки, портфолио объединяются, опыт — максимум */
  mergePair(a,b){ if(!a) return b; if(!b) return a; const newer=(a._ts||0)>=(b._ts||0)?a:b, older=newer===a?b:a; const out={...older,...newer};
    const U=(x,y,k)=>{ const m=new Map(); [...(x||[]),...(y||[])].forEach(v=>m.set(k&&v&&v[k]!=null?v[k]:JSON.stringify(v),v)); return [...m.values()] };
    ['memory','library','portfolio','trash'].forEach(k=>{ if(older[k]||newer[k]) out[k]=U(older[k],newer[k],'id') }); ['bookmarks','savedPrompts'].forEach(k=>{ if(older[k]||newer[k]) out[k]=U(older[k],newer[k]) });
    ['done','quiz','qAns','enrolled','phk','exams','activity'].forEach(k=>out[k]={...(older[k]||{}),...(newer[k]||{})});
    out.labs={...(older.labs||{})}; Object.entries(newer.labs||{}).forEach(([l,x])=>{ const o=out.labs[l]; out.labs[l]=!o||!x?(x||o):{best:Math.max(o.best||0,x.best||0),n:Math.max(o.n||0,x.n||0)} }); out.xp=Math.max(older.xp||0,newer.xp||0); out._ts=Math.max(a._ts||0,b._ts||0); return out } };
setInterval(()=>{ if(Auth.user&&document.visibilityState==='visible') StorageMgr.check() },10*60e3);

