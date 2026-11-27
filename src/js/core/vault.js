/* =========================================================
   VAULT — хранилище пользователя.
   Облако (db, приватный раздел data/users/<id>/…) + локальный кэш.
   Документы: account · state · work_<урок> · chat_<ключ> · file_<id>
   Автосохранение с очередью и повтором при сбое сети.

   ЕДИНЫЙ ИСТОЧНИК ПРАВДЫ (правило для всего кода):
   • Vault — истина для пользовательских данных: прогресс (документ state), заметки и черновики урока (work_*),
     чаты (chat_*), файлы (file_*), аккаунт. Порядок чтения: ожидающая запись → облако → IndexedDB → localStorage.
   • Store — производное состояние в памяти + быстрый кэш в localStorage («aia:state:<uid>:<слайс>», см. core/store.js). Любое изменение
     Store отправляется в Vault (Store.remote → документ state). При входе облачная копия сливается с локальной
     (StorageMgr.mergeState: берётся более новая по _ts).
   • localStorage напрямую — только настройки устройства и сессия: aia:session, тема, язык, флаги «показано»,
     журнал ошибок. Пользовательские данные напрямую в localStorage не пишем.
   • IndexedDB (IDB) — большие локальные данные: медиа урока, журнал событий, офлайн-копии документов Vault.
   ========================================================= */
const Vault=(()=>{
  let db=null, uid=null, status='local', t=null, backoff=0, lastSync=0, inFlight=null; const subs=new Set(), pending=new Map(), chains={}, locked=new Set(), plain=new Set();
  /* Синхронизация (свой хостинг и облако Claude):
     • изменения копятся в очереди pending (ключ → последнее значение; 50 правок одного документа = одна запись) и уходят
       через 600 мс тишины ОДНИМ запросом-пачкой (db.batch, до 40 документов и ~3 МБ в запросе; там, где пачек нет, — по одному);
     • очередь дублируется в IndexedDB (outbox): закрыли вкладку или пропала сеть — отправится при следующем запуске / по событию online;
     • повтор при сбое — с растущей паузой 1,5 → 3 → … 30 с; при уходе со страницы — немедленная отправка;
     • не отправляется то, что не изменилось (сравнение с последней синхронизированной версией, до шифрования);
     • конфликты: состояние (state) и материалы уроков (work_*) пишутся с версией (ETag). Если документ успели изменить с другого
       устройства, сервер отвечает conflict и присылает свою версию — она объединяется с нашей (mergers) и запись повторяется;
     • одинаковые одновременные чтения одного документа — один запрос; списки по разным префиксам, запрошенные почти
       одновременно, — один запрос с несколькими префиксами, по страницам (не вся папка разом). */
  const stats={batches:0,docsSent:0,singleWrites:0,skipped:0,conflicts:0,merged:0,lists:0,gets:0};
  const etags=new Map(), synced=new Map(), plainOf=new Map(), inflightGet=new Map();
  /* отпечаток для сравнения «изменилось ли»: у состояния не учитываем _ts (время правки меняется и без изменений по существу) */
  /* подпись для «не отправлять то же самое»: у состояния не учитываются отметка времени и счётчики поведения (sig — визиты,
   часы занятий; меняются при каждом открытии). Изменение только в них не создаёт запрос — они уедут со следующей настоящей правкой */
const sig=(k,v)=>k==='state'&&v&&typeof v==='object'?JSON.stringify({...v,_ts:0,sig:0}):JSON.stringify(v);
  const MERGE=k=>k==='state'||k.startsWith('work_'); const mergers={};
  /* v8: заметки, черновики, чаты и файлы шифруются AES-GCM до записи (локально и в облако — сервер видит только шифротекст) */
  const sens=k=>/^(work_|chat_|file_)/.test(k); const SS=()=>typeof SecureStore!=='undefined'?SecureStore:null;
  const open=async(k,d)=>{ if(d&&d.__enc){ const S=SS(); if(!S||!S.ready){ locked.add(k); return null } try{ const v=await S.dec(d); locked.delete(k); return v }catch(e){ locked.add(k); return null } } if(d!=null&&sens(k)) plain.add(k); return d };
  const setStatus=s=>{ status=s; subs.forEach(f=>{ try{f(s)}catch(e){ ErrorLog.add('vault',e,{warn:true}) } }) };
  const lk=k=>`aia:v:${uid||'guest'}:${k}`;
  const big=k=>/^(work_|chat_|file_)/.test(k);
  const localPut=(k,v,etag)=>{ if(typeof IDB!=='undefined') IDB.put(uid||'guest',k,v,etag); if(big(k)&&typeof IDB!=='undefined'&&IDB.ok){ try{ localStorage.removeItem(lk(k)) }catch(e){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ } return } try{ v===null?localStorage.removeItem(lk(k)):localStorage.setItem(lk(k),JSON.stringify(v)) }catch(e){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ } };
  const localGet=k=>{ try{ return JSON.parse(localStorage.getItem(lk(k))||'null') }catch(e){ return null } };
  const path=k=>`data/users/${uid}/${k}`;
  const sizeOf=v=>{ try{ return JSON.stringify(v).length }catch(e){ return 0 } };
  const MAX_OPS=40, MAX_BYTES=3e6;
  const chunk=items=>{ const out=[]; let cur=[], b=0; for(const it of items){ const n=sizeOf(it[1]); if(cur.length&&(cur.length>=MAX_OPS||b+n>MAX_BYTES)){ out.push(cur); cur=[]; b=0 } cur.push(it); b+=n } if(cur.length) out.push(cur); return out };
  /* конфликт версии: объединяем серверную версию с нашей и ставим в очередь снова (с новой версией) */
  async function resolve(k,mine,cur){ stats.conflicts++; if(cur&&cur.etag) etags.set(k,cur.etag); else etags.delete(k);
    const theirs=cur&&cur.exists?await open(k,cur.data):null; const ours=plainOf.has(k)?plainOf.get(k):await open(k,mine);
    if(theirs==null||ours==null||!mergers[k.startsWith('work_')?'work_':k]){ if(!pending.has(k)) pending.set(k,mine); return }
    const merged=mergers[k.startsWith('work_')?'work_':k](ours,theirs,k); stats.merged++; synced.delete(k);
    if(pending.has(k)) return;   /* за время запроса появилась ещё более новая правка — она уйдёт со свежей версией */
    if(k==='state'&&typeof Store!=='undefined'&&Store.remote){ Store.set(merged); return }   /* Store.set → Store.remote → Vault.put */
    if(k.startsWith('work_')&&typeof Work!=='undefined') Work.cache[k.slice(5)]=merged;
    Vault.put(k,merged) }
  const after=(k,etag,v)=>{ if(etag) etags.set(k,etag); if(typeof IDB!=='undefined'){ IDB.outDel(uid,k); if(etag&&v!=null&&!pending.has(k)) IDB.put(uid,k,v,etag) } };
  const flush=async()=>{ t=null; if(!db||!pending.size) return; if(inFlight) return inFlight;
    inFlight=(async()=>{ setStatus('saving'); const items=[...pending]; pending.clear(); const retry=[];
      const one=async(k,v)=>{ const ifMatch=MERGE(k)?etags.get(k):null; stats.singleWrites++;
        try{ if(v===null){ await db.doc(path(k)).delete(); etags.delete(k) } else { const r=await db.doc(path(k)).set(v,ifMatch?{ifMatch}:MERGE(k)?{ifNew:true}:undefined); after(k,r&&r.etag,v); synced.set(k,sig(k,plainOf.has(k)?plainOf.get(k):v)) } if(v===null&&typeof IDB!=='undefined') IDB.outDel(uid,k) }
        catch(e){ if(e&&e.code==='conflict') await resolve(k,v,e.current); else retry.push([k,v]) } };
      if(typeof db.batch==='function'){
        for(const part of chunk(items)){ stats.batches++; stats.docsSent+=part.length;
          try{ const res=await db.batch(part.map(([k,v])=>({path:path(k),...(v===null?{del:true}:{data:v}),...(v!==null&&MERGE(k)?(etags.get(k)?{ifMatch:etags.get(k)}:{ifNew:true}):{})})));
            for(let i=0;i<part.length;i++){ const [k,v]=part[i], r=res[i]||{};
              if(r.ok){ if(v===null){ etags.delete(k); if(typeof IDB!=='undefined') IDB.outDel(uid,k) } else { after(k,r.etag,v); synced.set(k,sig(k,plainOf.has(k)?plainOf.get(k):v)) } }
              else if(r.error==='conflict') await resolve(k,v,{exists:!!r.exists,data:r.data,etag:r.etag||null});
              else retry.push([k,v]) } }
          catch(e){ part.forEach(x=>retry.push(x)) } } }
      else for(const [k,v] of items) await one(k,v);
      retry.forEach(([k,v])=>{ if(!pending.has(k)) pending.set(k,v) });
      if(retry.length){ backoff=Math.min(30000,(backoff||1500)*2); setStatus('offline'); clearTimeout(t); t=setTimeout(flush,backoff) }
      else if(pending.size){ backoff=0; clearTimeout(t); t=setTimeout(flush,300) }
      else { backoff=0; lastSync=Date.now(); setStatus('saved') } })();
    try{ await inFlight }finally{ inFlight=null } };
  addEventListener('online',()=>{ if(pending.size){ clearTimeout(t); backoff=0; flush() } });
  /* ушли со страницы или свернули вкладку — отправляем сразу (не дожидаясь 600 мс) */
  document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='hidden'&&pending.size&&db){ clearTimeout(t); flush() } });
  /* списки: несколько почти одновременных запросов с разными префиксами → один запрос (по страницам до 500) */
  let lq=null;
  function remoteList(prefix,limit){ if(!lq){ lq={prefixes:new Set(),wait:[],limit:0}; const my=lq; setTimeout(()=>run(my),30) } lq.prefixes.add(prefix); lq.limit=Math.max(lq.limit,limit||0);
    return new Promise((res,rej)=>lq.wait.push({prefix,res,rej}));
    async function run(my){ lq=null; const pf=[...my.prefixes]; stats.lists++; const cap=my.limit||20000;
      try{ const all=[]; let after=null, guard=0; do{ const qs=await db.collection(`data/users/${uid}`).get({prefix:pf,limit:500,after}); qs.docs.forEach(d=>{ all.push(d); if(d.etag){ etags.set(d.id,d.etag); if(typeof IDB!=='undefined'&&!pending.has(d.id)) IDB.put(uid,d.id,d.data(),d.etag) } }); after=qs.next||null }while(after&&all.length<cap&&++guard<100);
        my.wait.forEach(w=>{ const out={}; all.forEach(d=>{ if(d.id.startsWith(w.prefix)) out[d.id]=JSON.parse(JSON.stringify(d.data())) }); w.res(out) }) }
      catch(e){ my.wait.forEach(w=>w.rej(e)) } } }
  return {
    get status(){ return status }, get cloud(){ return !!db }, onStatus(f){ subs.add(f) }, stats, mergers,
    __uid(){ return uid }, get lastSync(){ return lastSync }, get pendingCount(){ return pending.size }, get locked(){ return locked }, get plainKeys(){ return plain },
    use(o={}){ db=o.db||null; uid=o.uid||null; pending.clear(); locked.clear(); plain.clear(); etags.clear(); synced.clear(); plainOf.clear(); inflightGet.clear(); clearTimeout(t); setStatus(db?'saved':'local'); this.ready=Promise.resolve(); if(db&&typeof IDB!=='undefined') this.ready=IDB.outAll(uid).then(items=>{ items.forEach(x=>{ if(!pending.has(x.key)) pending.set(x.key,x.val) }); if(items.length){ setStatus('saving'); clearTimeout(t); t=setTimeout(flush,300) } }) },
    put(k,v,o={}){ const val=v===null?null:JSON.parse(JSON.stringify(v)); if(val!==null&&locked.has(k)) return; /* не перезаписываем то, что не смогли расшифровать */
      /* без изменений относительно последней синхронизированной версии — не пишем и не отправляем */
      if(val!==null&&db&&!pending.has(k)&&synced.get(k)===sig(k,val)){ stats.skipped++; return }
      if(val!==null) plainOf.set(k,val); else plainOf.delete(k);
      const S=SS(); if(val!==null&&sens(k)&&S&&S.ready){ chains[k]=(chains[k]||Promise.resolve()).then(()=>S.enc(val)).then(ev=>{ plain.delete(k); this.__raw(k,ev) }).catch(()=>{}); return }
      if(val===null) locked.delete(k); this.__raw(k,val) },
    __raw(k,val){ localPut(k,val); if(db){ pending.set(k,val); if(typeof IDB!=='undefined') IDB.outPut(uid,k,val); if(status!=='offline') setStatus('saving'); clearTimeout(t); t=setTimeout(flush,backoff||600) } },
    del(k){ this.put(k,null) },
    remove(k){ this.put(k,null); try{ localStorage.removeItem(lk(k)) }catch(e){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ } },
    async flush(){ await Promise.all(Object.values(chains)); clearTimeout(t); if(inFlight) await inFlight; await flush() },
    /* каскадное удаление всех данных пользователя: облако, IndexedDB, localStorage */
    async removeAll(){ if(db){ try{ const all=await this.listRaw(''); const keys=Object.keys(all);
          if(typeof db.batch==='function'){ for(let i=0;i<keys.length;i+=MAX_OPS){ try{ await db.batch(keys.slice(i,i+MAX_OPS).map(k=>({path:path(k),del:true}))) }catch(e){ ErrorLog.add('vault',e,{warn:true}) } } }
          else for(const k of keys){ try{ await db.doc(path(k)).delete() }catch(e){ ErrorLog.add('vault',e,{warn:true}) } } }catch(e){ ErrorLog.add('vault',e,{warn:true}) } }
      const pre=lk(''); try{ const ks=[]; for(let i=0;i<localStorage.length;i++){ const key=localStorage.key(i); if(key&&key.startsWith(pre)) ks.push(key) } ks.forEach(x=>localStorage.removeItem(x)) }catch(e){ ErrorLog.add('vault',e,{warn:true}) }
      if(typeof IDB!=='undefined') await IDB.clearUid(uid||'guest'); pending.clear() },
    local:localGet,
    async get(k){ const d=await open(k,await this.getRaw(k)); if(d!=null&&db&&!pending.has(k)) synced.set(k,sig(k,d)); return d },
    async getRaw(k){ if(pending.has(k)) return pending.get(k);
      if(db){ if(inflightGet.has(k)) return JSON.parse(JSON.stringify(await inflightGet.get(k)??null));
        const p=(async()=>{ stats.gets++; try{ const s=await db.doc(path(k)).get(); if(s.etag) etags.set(k,s.etag); if(s.exists){ const d=s.data(); localPut(k,d,s.etag); return d } return undefined }catch(e){ ErrorLog.add('vault',e,{warn:true}); return undefined } })();
        inflightGet.set(k,p); let d; try{ d=await p }finally{ inflightGet.delete(k) } if(d!==undefined) return JSON.parse(JSON.stringify(d)) }
      const l=localGet(k); if(l!=null) return l; return typeof IDB!=='undefined'?await IDB.get(uid||'guest',k):null },
    async list(prefix,o){ const raw=await this.listRaw(prefix,o); const out={}; for(const [k,v] of Object.entries(raw)){ const d=await open(k,v); if(d!=null){ out[k]=d; if(db&&!pending.has(k)) synced.set(k,sig(k,d)) } } return out },
    /* o.limit — не загружать больше стольких документов (остальные — следующими страницами через page) */
    async listRaw(prefix,o={}){ const out={}; if(db){ try{ Object.assign(out,await remoteList(prefix,o.limit)); pending.forEach((v,k)=>{ if(k.startsWith(prefix)){ if(v===null) delete out[k]; else out[k]=v } }); return out }catch(e){ ErrorLog.add('vault',e,{warn:true}) } }
      const pre=lk(prefix), base=lk(''); try{ for(let i=0;i<localStorage.length;i++){ const key=localStorage.key(i); if(key&&key.startsWith(pre)) out[key.slice(base.length)]=JSON.parse(localStorage.getItem(key)) } }catch(e){ ErrorLog.add('vault',e,{warn:true}) } if(typeof IDB!=='undefined'){ const x=await IDB.list(uid||'guest',prefix,{limit:o.limit}); Object.keys(x).forEach(k=>{ if(!(k in out)&&x[k]!=null) out[k]=x[k] }) } return out },
    /* постраничное чтение локальной копии (для больших коллекций в интерфейсе): {items:{key:val}, next} */
    async page(prefix,{limit=50,after=null}={}){ if(typeof IDB==='undefined') return {items:{},next:null}; const raw=await IDB.list(uid||'guest',prefix,{limit:limit+1,after}); const keys=Object.keys(raw).sort(); const items={};
      for(const k of keys.slice(0,limit)){ const d=await open(k,raw[k]); if(d!=null) items[k]=d } return {items,next:keys.length>limit?keys[limit-1]:null} },
    async flushNow(){ await Promise.all(Object.values(chains)); clearTimeout(t); if(inFlight) await inFlight; await flush() }
  };
})();
/* объединение при конфликте версий (данные изменены на двух устройствах): прогресс — объединением, материалы урока — по полям */
Vault.mergers.state=(mine,theirs)=>typeof StorageMgr!=='undefined'?StorageMgr.mergePair(mine,theirs):((mine._ts||0)>=(theirs._ts||0)?mine:theirs);
Vault.mergers.work_=(mine,theirs)=>{ const a=(theirs.updated||0)>(mine.updated||0)?mine:theirs, b=a===mine?theirs:mine; return {...a,...b,updated:Math.max(mine.updated||0,theirs.updated||0)} };
/* рабочие материалы по урокам: черновики, попытки, запуски тренажёра, заметки, рефлексия */
const Work={ cache:{},
  async loadAll(){ this.cache={}; const all=await Vault.list('work_'); Object.entries(all).forEach(([k,v])=>this.cache[k.slice(5)]=v) },
  get(lid){ return this.cache[lid]||{} },
  set(lid,patch){ this.cache[lid]={...this.get(lid),...(typeof patch==='function'?patch(this.get(lid)):patch),updated:Date.now()}; Vault.put('work_'+lid,this.cache[lid]) } };
const Files={ cache:{},
  async loadAll(){ this.cache={}; const all=await Vault.list('file_'); Object.entries(all).forEach(([k,v])=>this.cache[k.slice(5)]=v) },
  list(){ return Object.entries(this.cache).map(([id,f])=>({id,...f})).sort((a,b)=>b.created-a.created) },
  async add(file){ if(file.size>150000) throw new Error($t('vault.fayl_bolshe_150')); const total=Object.values(this.cache).reduce((a,f)=>a+(f.size||0),0); if(total+file.size>20*1048576) throw new Error($t('vault.hranilische_faylov_zap')); const text=await file.text(); const id=Date.now().toString(36)+Math.random().toString(36).slice(2,5);
    this.cache[id]={name:file.name,type:file.type||'text/plain',size:file.size,text,created:Date.now()}; Vault.put('file_'+id,this.cache[id]); return id },
  remove(id){ delete this.cache[id]; Vault.del('file_'+id) } };

