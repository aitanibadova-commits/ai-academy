/* =========================================================
   INDEXEDDB — офлайн-слой хранилища: документы Vault (большие данные), журнал событий,
   очередь неотправленных изменений (outbox). Нативный IndexedDB, без сторонних библиотек и без загрузки с CDN
   (раньше здесь подгружалась Dexie с cdn.jsdelivr.net: лишний запрос на каждом визите и 6 секунд ожидания без сети).
   Совместимость: база «ai-academy» версии 10 — ровно та схема, которую создавала Dexie (version(1) = 10 в IndexedDB),
   поэтому данные, сохранённые прежней версией, читаются без переноса. Данные из запасной базы «ai-academy-native»
   один раз копируются сюда (флаг aia:idbmig).
   Производительность:
   • запись — пачкой: изменения за ~25 мс уходят одной транзакцией (несколько put подряд = одна запись на диск);
     чтение видит ещё не записанное (сначала очередь, потом база);
   • выборка по префиксу — диапазоном ключей [uid, prefix…] прямо в индексе, без чтения всех документов; есть limit/after;
   • журнал событий обрезается до 5000 записей раз в 200 добавлений, а не подсчётом на каждом событии.
   ========================================================= */
const IDB=(()=>{ let db=null, mode=null; const U=()=>Vault.__uid()||'guest'; const NAME='ai-academy', VER=10, MAX_EV=5000;
  const req2p=r=>new Promise((res,rej)=>{ r.onsuccess=()=>res(r.result); r.onerror=()=>rej(r.error) });
  const openDb=(name,ver,upgrade)=>new Promise(res=>{ try{ const r=ver?indexedDB.open(name,ver):indexedDB.open(name); r.onupgradeneeded=()=>upgrade&&upgrade(r.result,r.transaction); r.onsuccess=()=>res(r.result); r.onerror=()=>res(null); r.onblocked=()=>res(null) }catch(e){ res(null) } });
  const schema=d=>{ const has=n=>d.objectStoreNames.contains(n);
    if(!has('docs')){ const s=d.createObjectStore('docs',{keyPath:['uid','key']}); s.createIndex('uid','uid'); s.createIndex('updated','updated') }
    if(!has('events')){ const s=d.createObjectStore('events',{keyPath:'id',autoIncrement:true}); s.createIndex('uid','uid'); s.createIndex('type','type'); s.createIndex('t','t') }
    if(!has('outbox')){ const s=d.createObjectStore('outbox',{keyPath:['uid','key']}); s.createIndex('uid','uid'); s.createIndex('t','t') } };
  /* перенос из запасной базы прежних версий (была только в браузерах, где не загрузилась Dexie) */
  async function migrateOld(){ try{ if(localStorage.getItem('aia:idbmig')) return }catch(e){ return }
    try{ const list=indexedDB.databases?await indexedDB.databases():null; if(list&&!list.some(x=>x.name==='ai-academy-native')){ localStorage.setItem('aia:idbmig','1'); return }
      const old=await openDb('ai-academy-native',0,null); if(!old){ localStorage.setItem('aia:idbmig','1'); return }
      const names=['docs','outbox','events'].filter(n=>old.objectStoreNames.contains(n));
      for(const n of names){ const rows=await req2p(old.transaction(n,'readonly').objectStore(n).getAll()); if(!rows.length) continue;
        await new Promise((res,rej)=>{ const t=db.transaction(n,'readwrite'); const st=t.objectStore(n); rows.forEach(r=>{ if(n==='events'){ const {id,...x}=r; st.add(x) } else st.put(r) }); t.oncomplete=res; t.onerror=()=>rej(t.error) }) }
      old.close(); localStorage.setItem('aia:idbmig','1') }catch(e){ ErrorLog.add('idb',e,{warn:true}) } }
  const ready=(async()=>{ if(typeof indexedDB==='undefined') return false; db=await openDb(NAME,VER,schema); if(!db) return false; mode='native';
    db.onversionchange=()=>{ try{ db.close() }catch(e){ /* база уже закрыта */ } db=null; mode=null }; await migrateOld(); return true })();

  /* ---------- очередь записи: одна транзакция на пачку ---------- */
  const q=new Map(); let qt=0, qp=null, qres=null;   /* ключ store|uid|key → {store, row | del:[uid,key]} */
  const qk=(store,uid,key)=>store+'\u0001'+uid+'\u0001'+key;
  function enqueue(store,uid,key,row){ q.set(qk(store,uid,key),{store,uid,key,row}); if(!qp) qp=new Promise(r=>qres=r); if(!qt) qt=setTimeout(drain,25); return qp }
  async function drain(){ qt=0; const items=[...q.values()]; q.clear(); const done=qres; qp=null; qres=null; if(!items.length||!db){ done&&done(); return }
    const stores=[...new Set(items.map(x=>x.store))];
    try{ await new Promise((res,rej)=>{ const t=db.transaction(stores,'readwrite'); items.forEach(x=>{ const st=t.objectStore(x.store); x.row===null?st.delete([x.uid,x.key]):st.put(x.row) }); t.oncomplete=res; t.onerror=()=>rej(t.error); t.onabort=()=>rej(t.error) }) }
    catch(e){ ErrorLog.add('idb',e,{warn:true}) } done&&done() }
  addEventListener('pagehide',()=>{ if(qt){ clearTimeout(qt); drain() } });
  const queued=(store,uid,key)=>{ const x=q.get(qk(store,uid,key)); return x?{hit:true,row:x.row}:{hit:false} };

  const ro=(store,fn)=>{ const t=db.transaction(store,'readonly'); return req2p(fn(t.objectStore(store))) };
  const range=(uid,prefix='')=>IDBKeyRange.bound([uid,prefix],[uid,prefix+'￿']);
  const byUid=(store,uid)=>ro(store,st=>st.index('uid').getAll(uid));
  let evAdds=0;

  return { ready, get ok(){ return !!db }, get mode(){ return mode }, flush:()=>{ if(qt){ clearTimeout(qt); return drain() } return qp||Promise.resolve() },
    /* etag — версия документа на сервере, если val совпадает с серверной копией (после чтения или успешной записи);
       локальная правка без etag его сбрасывает. По ним запуск приложения запрашивает только изменившееся (Hosted.boot) */
    async put(uid,key,val,etag){ if(!await ready) return; return enqueue('docs',uid,key,val===null?null:{uid,key,val,updated:Date.now(),...(etag?{etag}:{})}) },
    async etags(uid,prefixes){ if(!await ready||!db) return {}; try{ await this.flush(); const out={};
        for(const p of prefixes){ const rows=await ro('docs',st=>st.getAll(range(uid,p))); rows.forEach(r=>{ if(r.etag&&r.val!=null) out[r.key]=r.etag }) } return out }catch(e){ return {} } },
    async get(uid,key){ const x=queued('docs',uid,key); if(x.hit) return x.row?x.row.val:null; if(!await ready||!db) return null; try{ const r=await ro('docs',st=>st.get([uid,key])); return r?.val??null }catch(e){ return null } },
    /* документы по префиксу ключа: {key: val}; o.limit — не больше стольких, o.after — продолжить после этого ключа (страницы) */
    async list(uid,prefix,o={}){ if(!await ready||!db) return {}; try{
        const lo=o.after?[uid,o.after+'\u0000']:[uid,prefix]; const r=IDBKeyRange.bound(lo,[uid,prefix+'￿']);
        const rows=await ro('docs',st=>st.getAll(r,o.limit||undefined)); const out={}; rows.forEach(x=>{ out[x.key]=x.val });
        q.forEach(x=>{ if(x.store==='docs'&&x.uid===uid&&x.key.startsWith(prefix)){ if(x.row===null) delete out[x.key]; else out[x.key]=x.row.val } }); return out }catch(e){ return {} } },
    async count(uid,prefix=''){ if(!await ready||!db) return 0; try{ return await ro('docs',st=>st.count(range(uid,prefix))) }catch(e){ return 0 } },
    async outPut(uid,key,val){ if(!await ready) return; return enqueue('outbox',uid,key,{uid,key,val,t:Date.now()}) },
    async outDel(uid,key){ if(!await ready) return; return enqueue('outbox',uid,key,null) },
    async outAll(uid){ if(!await ready||!db) return []; try{ const rows=await byUid('outbox',uid); const m=new Map(rows.map(r=>[r.key,r]));
        q.forEach(x=>{ if(x.store==='outbox'&&x.uid===uid){ if(x.row===null) m.delete(x.key); else m.set(x.key,x.row) } }); return [...m.values()] }catch(e){ return [] } },
    async event(type,data){ if(!await ready||!db) return; const row={uid:U(),type,t:Date.now(),data:JSON.parse(JSON.stringify(data||{}))};
      try{ await new Promise((res,rej)=>{ const t=db.transaction('events','readwrite'); t.objectStore('events').add(row); t.oncomplete=res; t.onerror=()=>rej(t.error) });
        if(++evAdds%200===0){ const n=await ro('events',st=>st.count()); if(n>MAX_EV){ const t=db.transaction('events','readwrite'); const st=t.objectStore('events'); let left=n-MAX_EV;
          st.openCursor().onsuccess=e=>{ const c=e.target.result; if(c&&left>0){ c.delete(); left--; c.continue() } } } } }catch(e){ ErrorLog.add('idb',e,{warn:true}) } },
    async events(){ if(!await ready||!db) return []; try{ return await byUid('events',U()) }catch(e){ return [] } },
    async usage(){ try{ return await navigator.storage.estimate() }catch(e){ return null } },
    async docsAll(uid){ if(!await ready||!db) return []; try{ await this.flush(); return await ro('docs',st=>st.getAll(range(uid))) }catch(e){ return [] } },
    async eventsOf(uid){ if(!await ready||!db) return []; try{ return await byUid('events',uid) }catch(e){ return [] } },
    /* удаление событий пользователя (до момента before) — одной транзакцией по индексу uid */
    async clearEvents(uid,before){ if(!await ready||!db) return 0; try{ let n=0; await new Promise((res,rej)=>{ const t=db.transaction('events','readwrite');
        t.objectStore('events').index('uid').openCursor(IDBKeyRange.only(uid)).onsuccess=e=>{ const c=e.target.result; if(!c) return; if(!before||c.value.t<before){ c.delete(); n++ } c.continue() };
        t.oncomplete=res; t.onerror=()=>rej(t.error) }); return n }catch(e){ return 0 } },
    async clearUid(uid){ if(!await ready||!db) return; try{ await this.flush(); await new Promise((res,rej)=>{ const t=db.transaction(['docs','outbox'],'readwrite'); t.objectStore('docs').delete(range(uid)); t.objectStore('outbox').delete(range(uid)); t.oncomplete=res; t.onerror=()=>rej(t.error) }); await this.clearEvents(uid) }catch(e){ ErrorLog.add('idb',e,{warn:true}) } } } })();
