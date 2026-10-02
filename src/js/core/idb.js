/* =========================================================
   INDEXEDDB (Dexie): офлайн-слой хранилища — большие данные, журнал событий,
   очередь неотправленных изменений. Облако остаётся основным.
   ========================================================= */
const IDB=(()=>{ let db=null, mode=null; const U=()=>Vault.__uid()||'guest';
  /* нативный IndexedDB — запасной вариант, если Dexie не загрузилась */
  const nat=()=>new Promise(res=>{ try{ const r=indexedDB.open('ai-academy-native',1); r.onupgradeneeded=()=>{ const d=r.result; const docs=d.createObjectStore('docs',{keyPath:['uid','key']}); docs.createIndex('uid','uid'); const ev=d.createObjectStore('events',{keyPath:'id',autoIncrement:true}); ev.createIndex('uid','uid'); const ob=d.createObjectStore('outbox',{keyPath:['uid','key']}); ob.createIndex('uid','uid') };
      r.onsuccess=()=>{ db=r.result; mode='native'; res(true) }; r.onerror=()=>res(false) }catch(e){ res(false) } });
  const tx=(store,m,fn)=>new Promise((res,rej)=>{ try{ const t=db.transaction(store,m); const st=t.objectStore(store); const out=fn(st); t.oncomplete=()=>res(out&&'result' in out?out.result:undefined); t.onerror=()=>rej(t.error) }catch(e){ rej(e) } });
  const ready=new Promise(res=>{ try{ const s=document.createElement('script'); s.src='https://cdn.jsdelivr.net/npm/dexie@4.0.8/dist/dexie.min.js'; s.async=true;
    const fallback=()=>nat().then(res);
    s.onload=()=>{ try{ db=new Dexie('ai-academy'); db.version(1).stores({docs:'&[uid+key],uid,updated',events:'++id,uid,type,t',outbox:'&[uid+key],uid,t'}); db.open().then(()=>{ mode='dexie'; res(true) }).catch(()=>{ db=null; fallback() }) }catch(e){ fallback() } };
    s.onerror=fallback; setTimeout(()=>{ if(!mode) { s.onload=null; fallback() } },6000); document.head.appendChild(s) }catch(e){ nat().then(res) } });
  const all=(store,uid)=>mode==='dexie'?db[store].where('uid').equals(uid).toArray():tx(store,'readonly',st=>st.index('uid').getAll(uid));
  return { ready, get ok(){ return !!db }, get mode(){ return mode },
    async put(uid,key,val){ if(!await ready) return; try{ if(mode==='dexie') val===null?await db.docs.delete([uid,key]):await db.docs.put({uid,key,val,updated:Date.now()}); else await tx('docs','readwrite',st=>val===null?st.delete([uid,key]):st.put({uid,key,val,updated:Date.now()})) }catch(e){ ErrorLog.add('idb',e,{warn:true}) } },
    async get(uid,key){ if(!await ready) return null; try{ const r=mode==='dexie'?await db.docs.get([uid,key]):await tx('docs','readonly',st=>st.get([uid,key])); return r?.val??null }catch(e){ return null } },
    async list(uid,prefix){ if(!await ready) return {}; try{ const rows=await all('docs',uid); const o={}; rows.forEach(r=>{ if(r.key.startsWith(prefix)) o[r.key]=r.val }); return o }catch(e){ return {} } },
    async outPut(uid,key,val){ if(!await ready) return; try{ mode==='dexie'?await db.outbox.put({uid,key,val,t:Date.now()}):await tx('outbox','readwrite',st=>st.put({uid,key,val,t:Date.now()})) }catch(e){ ErrorLog.add('idb',e,{warn:true}) } },
    async outDel(uid,key){ if(!await ready) return; try{ mode==='dexie'?await db.outbox.delete([uid,key]):await tx('outbox','readwrite',st=>st.delete([uid,key])) }catch(e){ ErrorLog.add('idb',e,{warn:true}) } },
    async outAll(uid){ if(!await ready) return []; try{ return await all('outbox',uid) }catch(e){ return [] } },
    async event(type,data){ if(!await ready) return; const row={uid:U(),type,t:Date.now(),data:JSON.parse(JSON.stringify(data||{}))}; try{ if(mode==='dexie'){ await db.events.add(row); const n=await db.events.count(); if(n>5000){ const old=await db.events.orderBy('id').limit(n-5000).primaryKeys(); await db.events.bulkDelete(old) } } else await tx('events','readwrite',st=>st.add(row)) }catch(e){ ErrorLog.add('idb',e,{warn:true}) } },
    async events(){ if(!await ready) return []; try{ return await all('events',U()) }catch(e){ return [] } },
    async usage(){ try{ return await navigator.storage.estimate() }catch(e){ return null } },
    /* v8: управление хранилищем */
    async docsAll(uid){ if(!await ready) return []; try{ return await all('docs',uid) }catch(e){ return [] } },
    async eventsOf(uid){ if(!await ready) return []; try{ return await all('events',uid) }catch(e){ return [] } },
    async clearEvents(uid,before){ if(!await ready) return 0; try{ const rows=(await all('events',uid)).filter(r=>!before||r.t<before); for(const r of rows){ mode==='dexie'?await db.events.delete(r.id):await tx('events','readwrite',st=>st.delete(r.id)) } return rows.length }catch(e){ return 0 } },
    async clearUid(uid){ if(!await ready) return; try{ for(const r of await all('docs',uid)){ mode==='dexie'?await db.docs.delete([uid,r.key]):await tx('docs','readwrite',st=>st.delete([uid,r.key])) } for(const r of await all('outbox',uid)){ mode==='dexie'?await db.outbox.delete([uid,r.key]):await tx('outbox','readwrite',st=>st.delete([uid,r.key])) } await this.clearEvents(uid) }catch(e){ ErrorLog.add('idb',e,{warn:true}) } } } })();
