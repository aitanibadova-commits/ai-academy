/* =========================================================
   VAULT — хранилище пользователя.
   Облако (db, приватный раздел data/users/<id>/…) + локальный кэш.
   Документы: account · state · work_<урок> · chat_<ключ> · file_<id>
   Автосохранение с очередью и повтором при сбое сети.

   ЕДИНЫЙ ИСТОЧНИК ПРАВДЫ (правило для всего кода):
   • Vault — истина для пользовательских данных: прогресс (документ state), заметки и черновики урока (work_*),
     чаты (chat_*), файлы (file_*), аккаунт. Порядок чтения: ожидающая запись → облако → IndexedDB → localStorage.
   • Store — производное состояние в памяти + быстрый кэш в localStorage («aia:state:<uid>»). Любое изменение
     Store отправляется в Vault (Store.remote → документ state). При входе облачная копия сливается с локальной
     (StorageMgr.mergeState: берётся более новая по _ts).
   • localStorage напрямую — только настройки устройства и сессия: aia:session, тема, язык, флаги «показано»,
     журнал ошибок. Пользовательские данные напрямую в localStorage не пишем.
   • IndexedDB (IDB) — большие локальные данные: медиа урока, журнал событий, офлайн-копии документов Vault.
   ========================================================= */
const Vault=(()=>{
  let db=null, uid=null, status='local', t=null, backoff=0, lastSync=0; const subs=new Set(), pending=new Map(), chains={}, locked=new Set(), plain=new Set();
  /* v8: заметки, черновики, чаты и файлы шифруются AES-GCM до записи (локально и в облако — сервер видит только шифротекст) */
  const sens=k=>/^(work_|chat_|file_)/.test(k); const SS=()=>typeof SecureStore!=='undefined'?SecureStore:null;
  const open=async(k,d)=>{ if(d&&d.__enc){ const S=SS(); if(!S||!S.ready){ locked.add(k); return null } try{ const v=await S.dec(d); locked.delete(k); return v }catch(e){ locked.add(k); return null } } if(d!=null&&sens(k)) plain.add(k); return d };
  const setStatus=s=>{ status=s; subs.forEach(f=>{ try{f(s)}catch(e){ ErrorLog.add('vault',e,{warn:true}) } }) };
  const lk=k=>`aia:v:${uid||'guest'}:${k}`;
  const big=k=>/^(work_|chat_|file_)/.test(k);
  const localPut=(k,v)=>{ if(typeof IDB!=='undefined') IDB.put(uid||'guest',k,v); if(big(k)&&typeof IDB!=='undefined'&&IDB.ok){ try{ localStorage.removeItem(lk(k)) }catch(e){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ } return } try{ v===null?localStorage.removeItem(lk(k)):localStorage.setItem(lk(k),JSON.stringify(v)) }catch(e){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ } };
  const localGet=k=>{ try{ return JSON.parse(localStorage.getItem(lk(k))||'null') }catch(e){ return null } };
  const path=k=>`data/users/${uid}/${k}`;
  const flush=async()=>{ t=null; if(!db||!pending.size) return; setStatus('saving'); const items=[...pending]; pending.clear();
    for(const [k,v] of items){ try{ v===null?await db.doc(path(k)).delete():await db.doc(path(k)).set(v); if(typeof IDB!=='undefined') IDB.outDel(uid,k) }catch(e){ if(!pending.has(k)) pending.set(k,v) } }
    if(pending.size){ backoff=Math.min(30000,(backoff||1500)*2); setStatus('offline'); t=setTimeout(flush,backoff) } else { backoff=0; lastSync=Date.now(); setStatus('saved') } };
  addEventListener('online',()=>{ if(pending.size){ clearTimeout(t); flush() } });
  return {
    get status(){ return status }, get cloud(){ return !!db }, onStatus(f){ subs.add(f) },
    __uid(){ return uid }, get lastSync(){ return lastSync }, get pendingCount(){ return pending.size }, get locked(){ return locked }, get plainKeys(){ return plain },
    use(o={}){ db=o.db||null; uid=o.uid||null; pending.clear(); locked.clear(); plain.clear(); clearTimeout(t); setStatus(db?'saved':'local'); this.ready=Promise.resolve(); if(db&&typeof IDB!=='undefined') this.ready=IDB.outAll(uid).then(items=>{ items.forEach(x=>{ if(!pending.has(x.key)) pending.set(x.key,x.val) }); if(items.length){ setStatus('saving'); clearTimeout(t); t=setTimeout(flush,300) } }) },
    put(k,v){ const val=v===null?null:JSON.parse(JSON.stringify(v)); if(val!==null&&locked.has(k)) return; /* не перезаписываем то, что не смогли расшифровать */
      const S=SS(); if(val!==null&&sens(k)&&S&&S.ready){ chains[k]=(chains[k]||Promise.resolve()).then(()=>S.enc(val)).then(ev=>{ plain.delete(k); this.__raw(k,ev) }).catch(()=>{}); return }
      if(val===null) locked.delete(k); this.__raw(k,val) },
    __raw(k,val){ localPut(k,val); if(db){ pending.set(k,val); if(typeof IDB!=='undefined') IDB.outPut(uid,k,val); if(status!=='offline') setStatus('saving'); clearTimeout(t); t=setTimeout(flush,backoff||600) } },
    del(k){ this.put(k,null) },
    remove(k){ this.put(k,null); try{ localStorage.removeItem(lk(k)) }catch(e){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ } },
    async flush(){ await Promise.all(Object.values(chains)); clearTimeout(t); await flush() },
    /* каскадное удаление всех данных пользователя: облако, IndexedDB, localStorage */
    async removeAll(){ if(db){ try{ const qs=await db.collection(`data/users/${uid}`).get(); for(const d of qs.docs){ try{ await db.doc(path(d.id)).delete() }catch(e){ ErrorLog.add('vault',e,{warn:true}) } } }catch(e){ ErrorLog.add('vault',e,{warn:true}) } }
      const pre=lk(''); try{ const ks=[]; for(let i=0;i<localStorage.length;i++){ const key=localStorage.key(i); if(key&&key.startsWith(pre)) ks.push(key) } ks.forEach(x=>localStorage.removeItem(x)) }catch(e){ ErrorLog.add('vault',e,{warn:true}) }
      if(typeof IDB!=='undefined') await IDB.clearUid(uid||'guest'); pending.clear() },
    local:localGet,
    async get(k){ return open(k,await this.getRaw(k)) },
    async getRaw(k){ if(pending.has(k)) return pending.get(k); if(db){ try{ const s=await db.doc(path(k)).get(); if(s.exists){ const d=s.data(); localPut(k,d); return JSON.parse(JSON.stringify(d)) } }catch(e){ ErrorLog.add('vault',e,{warn:true}) } } const l=localGet(k); if(l!=null) return l; return typeof IDB!=='undefined'?await IDB.get(uid||'guest',k):null },
    async list(prefix){ const raw=await this.listRaw(prefix); const out={}; for(const [k,v] of Object.entries(raw)){ const d=await open(k,v); if(d!=null) out[k]=d } return out },
    async listRaw(prefix){ const out={}; if(db){ try{ const qs=await db.collection(`data/users/${uid}`).get(); qs.docs.forEach(d=>{ if(d.id.startsWith(prefix)) out[d.id]=JSON.parse(JSON.stringify(d.data())) }); pending.forEach((v,k)=>{ if(k.startsWith(prefix)){ if(v===null) delete out[k]; else out[k]=v } }); return out }catch(e){ ErrorLog.add('vault',e,{warn:true}) } }
      const pre=lk(prefix), base=lk(''); try{ for(let i=0;i<localStorage.length;i++){ const key=localStorage.key(i); if(key&&key.startsWith(pre)) out[key.slice(base.length)]=JSON.parse(localStorage.getItem(key)) } }catch(e){ ErrorLog.add('vault',e,{warn:true}) } if(typeof IDB!=='undefined'){ const x=await IDB.list(uid||'guest',prefix); Object.keys(x).forEach(k=>{ if(!(k in out)&&x[k]!=null) out[k]=x[k] }) } return out },
    async flushNow(){ await Promise.all(Object.values(chains)); clearTimeout(t); await flush() }
  };
})();
/* рабочие материалы по урокам: черновики, попытки, запуски тренажёра, заметки, рефлексия */
const Work={ cache:{},
  async loadAll(){ this.cache={}; const all=await Vault.list('work_'); Object.entries(all).forEach(([k,v])=>this.cache[k.slice(5)]=v) },
  get(lid){ return this.cache[lid]||{} },
  set(lid,patch){ this.cache[lid]={...this.get(lid),...(typeof patch==='function'?patch(this.get(lid)):patch),updated:Date.now()}; Vault.put('work_'+lid,this.cache[lid]) } };
const Files={ cache:{},
  async loadAll(){ this.cache={}; const all=await Vault.list('file_'); Object.entries(all).forEach(([k,v])=>this.cache[k.slice(5)]=v) },
  list(){ return Object.entries(this.cache).map(([id,f])=>({id,...f})).sort((a,b)=>b.created-a.created) },
  async add(file){ if(file.size>150000) throw new Error('Файл больше 150 КБ'); const total=Object.values(this.cache).reduce((a,f)=>a+(f.size||0),0); if(total+file.size>20*1048576) throw new Error('Хранилище файлов заполнено (20 МБ). Удалите ненужные файлы в кабинете.'); const text=await file.text(); const id=Date.now().toString(36)+Math.random().toString(36).slice(2,5);
    this.cache[id]={name:file.name,type:file.type||'text/plain',size:file.size,text,created:Date.now()}; Vault.put('file_'+id,this.cache[id]); return id },
  remove(id){ delete this.cache[id]; Vault.del('file_'+id) } };

