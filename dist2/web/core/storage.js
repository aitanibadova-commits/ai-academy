/* core/storage.js — Квоты и очистка хранилища браузера, ZIP-экспорт всех данных. */
/* ---------- ZIP (store, без сжатия) для экспорта ---------- */
const Zip={ T:null, crc(u){ if(!this.T){ this.T=new Uint32Array(256); for(let n=0;n<256;n++){ let c=n; for(let k=0;k<8;k++) c=c&1?0xEDB88320^(c>>>1):c>>>1; this.T[n]=c>>>0 } } let c=0xFFFFFFFF; for(let i=0;i<u.length;i++) c=this.T[(c^u[i])&255]^(c>>>8); return (c^0xFFFFFFFF)>>>0 },
  async make(files){ const te=new TextEncoder(); const parts=[], cen=[]; let off=0; const d=new Date(); const dt=((d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1))&0xFFFF, dd=(((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate())&0xFFFF;
    for(const f of files){ const data=f.data instanceof Blob?new Uint8Array(await f.data.arrayBuffer()):typeof f.data==='string'?te.encode(f.data):new Uint8Array(f.data); const name=te.encode(f.name); const crc=this.crc(data);
      const h=new DataView(new ArrayBuffer(30)); h.setUint32(0,0x04034b50,true); h.setUint16(4,20,true); h.setUint16(6,0x0800,true); h.setUint16(8,0,true); h.setUint16(10,dt,true); h.setUint16(12,dd,true); h.setUint32(14,crc,true); h.setUint32(18,data.length,true); h.setUint32(22,data.length,true); h.setUint16(26,name.length,true); h.setUint16(28,0,true);
      parts.push(h.buffer,name,data); const c=new DataView(new ArrayBuffer(46)); c.setUint32(0,0x02014b50,true); c.setUint16(4,20,true); c.setUint16(6,20,true); c.setUint16(8,0x0800,true); c.setUint16(10,0,true); c.setUint16(12,dt,true); c.setUint16(14,dd,true); c.setUint32(16,crc,true); c.setUint32(20,data.length,true); c.setUint32(24,data.length,true); c.setUint16(28,name.length,true); c.setUint32(42,off,true); cen.push(c.buffer,name); off+=30+name.length+data.length }
    const cs=cen.reduce((a,b)=>a+(b.byteLength||b.length),0); const e=new DataView(new ArrayBuffer(22)); e.setUint32(0,0x06054b50,true); e.setUint16(8,files.length,true); e.setUint16(10,files.length,true); e.setUint32(12,cs,true); e.setUint32(16,off,true);
    return new Blob([...parts,...cen,e.buffer],{type:'application/zip'}) } };
async function exportAll(withMedia){ toast('Собираем архив…'); const s=Store.get(); const chats=await Vault.list('chat_'); const files=Files.list(); const media=withMedia?await MediaStore.listLocal():[];
  const data={format:'ai-academy-export',version:2,exported:new Date().toISOString(),account:{name:s.name,email:Auth.user?.email,created:s.createdAt,provider:Auth.user?.provider},state:s,work:Work.cache,chats,files:files.map(({text,...m})=>m),security:Sec.cache||[],events:await IDB.events()};
  const out=[{name:'README.txt',data:`AI Academy — экспорт данных (${today()})\n\ndata.json — всё состояние аккаунта в открытом (расшифрованном) виде\nfiles/ — ваши файлы\nnotes/ — заметки по урокам (Markdown)\n${withMedia?'media/ — загруженные видео и аудио\n':''}\nХраните архив в надёжном месте: в нём нет шифрования.`},{name:'data.json',data:JSON.stringify(data,null,1)}];
  files.forEach(f=>out.push({name:'files/'+f.id+'-'+safeName(f.name),data:f.text||''}));
  Object.entries(Work.cache).forEach(([lid,w])=>{ const L=LESSONS[lid]; if(L&&(w.notes||(w.tsn||[]).length)) out.push({name:`notes/${lid}-${safeName(L.title)}.md`,data:`# ${L.title}\n\n${w.notes||''}\n\n${(w.tsn||[]).map(n=>`- **${n.label}** (${n.src}): ${n.text}`).join('\n')}\n`}) });
  media.forEach(m=>out.push({name:'media/'+safeName(m.k)+'-'+safeName(m.name||''),data:m.blob}));
  const blob=await Zip.make(out); await saveFile(`ai-academy-export-${today()}.zip`,blob,'application/zip'); Sec.log('export',{media:!!withMedia}) }
/* ---------- StorageMgr ---------- */
const StorageMgr={
  cfg(){ return {keepVideos:5,keepAudio:true,autoClean:true,...(Store.get().storageCfg||{})} }, setCfg(p){ Store.set(s=>({storageCfg:{...this.cfg(),...p}})); this.enforce() },
  cat(k){ if(/^media_.+_video$/.test(k)) return 'video'; if(/^media_.+_(audio|voice)$/.test(k)) return 'audio'; if(/^media_/.test(k)) return 'media'; if(k.startsWith('file_')) return 'files'; if(k.startsWith('work_')) return 'work'; if(k.startsWith('chat_')) return 'chats'; return 'other' },
  size(v){ if(v==null) return 0; if(v.blob&&v.blob.size!=null) return v.blob.size; try{ return new Blob([JSON.stringify(v)]).size }catch(e){ return 0 } },
  async breakdown(){ const uid=Vault.__uid()||'guest'; const docs=await IDB.docsAll(uid); const c={video:0,audio:0,media:0,files:0,work:0,chats:0,other:0,events:0,local:0}, n={...c};
    docs.forEach(d=>{ if(d.key==='__dek'||d.val==null) return; const k=this.cat(d.key); c[k]+=this.size(d.val); n[k]++ });
    const ev=await IDB.eventsOf(uid); c.events=this.size(ev); n.events=ev.length;
    try{ for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(k&&k.startsWith('aia:')) c.local+=(k.length+(localStorage.getItem(k)||'').length)*2 } }catch(e){}
    return {c,n,est:await IDB.usage(),ok:IDB.ok,mode:IDB.mode,outbox:(await IDB.outAll(uid)).length} },
  async enforce(){ const cfg=this.cfg(); let vids=(await MediaStore.listLocal()).filter(x=>/_video$/.test(x.k)).sort((a,b)=>(b.at||0)-(a.at||0));
    for(const v of vids.slice(cfg.keepVideos)){ const m=v.k.match(/^media_(.+)_video$/); if(m) await MediaStore.removeLocal(m[1],'video') }
    if(!cfg.keepAudio) for(const a of (await MediaStore.listLocal()).filter(x=>/_(audio|voice)$/.test(x.k))){ const m=a.k.match(/^media_(.+)_(audio|voice)$/); if(m) await MediaStore.removeLocal(m[1],m[2]) }
    if(cfg.autoClean){ const e=await IDB.usage(); if(e&&e.quota&&e.usage/e.quota>.9){ vids=vids.slice(0,cfg.keepVideos); const old=vids[vids.length-1]; const m=old&&old.k.match(/^media_(.+)_video$/); if(m){ await MediaStore.removeLocal(m[1],'video'); toast('Место почти закончилось — удалена самая старая сохранённая видеозапись') } } } },
  async check(){ const e=await IDB.usage(); const pct=e&&e.quota?e.usage/e.quota:0; const was=Store.get().storageWarn||0; if(pct>.8){ if(!was) Signals.log('storage_warning',{pct:Math.round(pct*100)}); Store.set({storageWarn:pct}) } else if(was) Store.set({storageWarn:0}); return pct },
  async clearVideos(){ const vids=(await MediaStore.listLocal()).filter(x=>/_video$/.test(x.k)); for(const v of vids){ const m=v.k.match(/^media_(.+)_video$/); if(m) await MediaStore.removeLocal(m[1],'video') } return vids.length },
  async archiveEvents(){ const uid=Vault.__uid()||'guest'; const ev=await IDB.eventsOf(uid); if(!ev.length) return 0; await saveFile(`ai-academy-events-${today()}.json`,JSON.stringify(ev,null,1),'application/json'); await IDB.clearEvents(uid); return ev.length },
  async retention(){ try{ const uid=Vault.__uid()||'guest'; await IDB.clearEvents(uid,Date.now()-90*864e5); const chats=await Vault.list('chat_'); for(const [k,v] of Object.entries(chats)) if(v&&v.updated&&v.updated<Date.now()-365*864e5) Vault.remove(k) }catch(e){} },
  /* синхронизация: last-write-wins для состояния, объединение для списков и прогресса */
  mergeState(cloud,sid){ let local=null; try{ local=JSON.parse(localStorage.getItem('aia:state:'+sid)||'null') }catch(e){} if(!cloud) return cloud; if(!local||!local.registered||(local._ts||0)<=(cloud._ts||0)) return cloud;
    const newer=(local._ts||0)>(cloud._ts||0)?local:cloud, older=newer===local?cloud:local; const out={...older,...newer};
    const U=(a,b,k)=>{ const m=new Map(); [...(a||[]),...(b||[])].forEach(x=>m.set(k&&x&&x[k]!=null?x[k]:JSON.stringify(x),x)); return [...m.values()] };
    ['memory','library','portfolio','trash'].forEach(k=>{ if(older[k]||newer[k]) out[k]=U(older[k],newer[k],'id') }); ['bookmarks','savedPrompts'].forEach(k=>{ if(older[k]||newer[k]) out[k]=U(older[k],newer[k]) });
    ['done','quiz','qAns','enrolled','phk','exams','activity'].forEach(k=>out[k]={...(older[k]||{}),...(newer[k]||{})});
    out.labs={...(older.labs||{})}; Object.entries(newer.labs||{}).forEach(([l,x])=>{ const o=out.labs[l]; out.labs[l]=!o||!x?(x||o):{best:Math.max(o.best||0,x.best||0),n:Math.max(o.n||0,x.n||0)} }); out.xp=Math.max(older.xp||0,newer.xp||0); return out } };
setInterval(()=>{ if(Auth.user) StorageMgr.check() },10*60e3);
