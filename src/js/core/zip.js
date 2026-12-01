/* ---------- ZIP (store, без сжатия) для экспорта ---------- */
const Zip={ T:null, crc(u){ if(!this.T){ this.T=new Uint32Array(256); for(let n=0;n<256;n++){ let c=n; for(let k=0;k<8;k++) c=c&1?0xEDB88320^(c>>>1):c>>>1; this.T[n]=c>>>0 } } let c=0xFFFFFFFF; for(let i=0;i<u.length;i++) c=this.T[(c^u[i])&255]^(c>>>8); return (c^0xFFFFFFFF)>>>0 },
  /* контрольные суммы больших архивов (экспорт с видео и звуком — десятки МБ) считаются в фоновом потоке (Web Worker),
     чтобы интерфейс не замирал; маленькие (до 1 МБ) и там, где поток недоступен, — здесь же */
  W:"self.onmessage=function(e){var T=new Uint32Array(256);for(var n=0;n<256;n++){var c=n;for(var k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;T[n]=c>>>0}var out=e.data.map(function(u){var c=0xFFFFFFFF;for(var i=0;i<u.length;i++)c=T[(c^u[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0});self.postMessage({crcs:out,bufs:e.data},e.data.map(function(u){return u.buffer}))}",
  crcAll(arrs){ const total=arrs.reduce((a,u)=>a+u.length,0); if(total<1048576||typeof Worker==='undefined') return Promise.resolve({crcs:arrs.map(u=>this.crc(u)),bufs:arrs});
    return new Promise(res=>{ let w, url; const local=()=>{ try{ w&&w.terminate() }catch(e){ /* поток уже остановлен */ } res({crcs:arrs.map(u=>this.crc(u)),bufs:arrs}) };
      try{ url=URL.createObjectURL(new Blob([this.W],{type:'text/javascript'})); w=new Worker(url) }catch(e){ return local() }
      w.onmessage=e=>{ URL.revokeObjectURL(url); w.terminate(); res(e.data) }; w.onerror=()=>{ URL.revokeObjectURL(url); local() };
      const copies=arrs.map(u=>u.slice()); w.postMessage(copies,copies.map(u=>u.buffer)) }) },
  async make(files){ const te=new TextEncoder(); const parts=[], cen=[]; let off=0; const d=new Date(); const dt=((d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1))&0xFFFF, dd=(((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate())&0xFFFF;
    const datas=[]; for(const f of files) datas.push(f.data instanceof Blob?new Uint8Array(await f.data.arrayBuffer()):typeof f.data==='string'?te.encode(f.data):new Uint8Array(f.data));
    const {crcs}=await this.crcAll(datas);
    for(let fi=0;fi<files.length;fi++){ const f=files[fi], data=datas[fi]; const name=te.encode(f.name); const crc=crcs[fi];
      const h=new DataView(new ArrayBuffer(30)); h.setUint32(0,0x04034b50,true); h.setUint16(4,20,true); h.setUint16(6,0x0800,true); h.setUint16(8,0,true); h.setUint16(10,dt,true); h.setUint16(12,dd,true); h.setUint32(14,crc,true); h.setUint32(18,data.length,true); h.setUint32(22,data.length,true); h.setUint16(26,name.length,true); h.setUint16(28,0,true);
      parts.push(h.buffer,name,data); const c=new DataView(new ArrayBuffer(46)); c.setUint32(0,0x02014b50,true); c.setUint16(4,20,true); c.setUint16(6,20,true); c.setUint16(8,0x0800,true); c.setUint16(10,0,true); c.setUint16(12,dt,true); c.setUint16(14,dd,true); c.setUint32(16,crc,true); c.setUint32(20,data.length,true); c.setUint32(24,data.length,true); c.setUint16(28,name.length,true); c.setUint32(42,off,true); cen.push(c.buffer,name); off+=30+name.length+data.length }
    const cs=cen.reduce((a,b)=>a+(b.byteLength||b.length),0); const e=new DataView(new ArrayBuffer(22)); e.setUint32(0,0x06054b50,true); e.setUint16(8,files.length,true); e.setUint16(10,files.length,true); e.setUint32(12,cs,true); e.setUint32(16,off,true);
    return new Blob([...parts,...cen,e.buffer],{type:'application/zip'}) } };
const safeName=t=>String(t).replace(/[\\/:*?"<>|]+/g,'-').slice(0,80)||'file';
async function exportAll(withMedia){ toast($t('zip.sobiraem_arhiv')); const s=Store.get(); const chats=await Vault.list('chat_'); const files=Files.list(); const media=withMedia?await MediaStore.listLocal():[];
  const data={format:'ai-academy-export',version:2,exported:new Date().toISOString(),account:{name:s.name,email:Auth.user?.email,created:s.createdAt,provider:Auth.user?.provider},state:s,work:Work.cache,chats,files:files.map(({text,...m})=>m),security:Sec.cache||[],events:await IDB.events()};
  const out=[{name:'README.txt',data:`${$t('zip.ai_academy_eksport')}${today()}${$t('zip.data_json_vse')}${withMedia?$t('zip.media_zagruzhennye_vid'):''}${$t('zip.hranite_arhiv_v')}`},{name:'data.json',data:JSON.stringify(data,null,1)}];
  files.forEach(f=>out.push({name:'files/'+f.id+'-'+safeName(f.name),data:f.text||''}));
  Object.entries(Work.cache).forEach(([lid,w])=>{ const L=LESSONS[lid]; if(L&&(w.notes||(w.tsn||[]).length)) out.push({name:`notes/${lid}-${safeName(L.title)}.md`,data:`# ${L.title}\n\n${w.notes||''}\n\n${(w.tsn||[]).map(n=>`- **${n.label}** (${n.src}): ${n.text}`).join('\n')}\n`}) });
  media.forEach(m=>out.push({name:'media/'+safeName(m.k)+'-'+safeName(m.name||''),data:m.blob}));
  const blob=await Zip.make(out); await saveFile(`ai-academy-export-${today()}.zip`,blob,'application/zip'); Sec.log('export',{media:!!withMedia}) }


/* ---------- ВОССТАНОВЛЕНИЕ из архива экспорта (раньше архив можно было только скачать) ----------
   Принимает .zip, который делает exportAll (или его data.json). Порядок:
   1) целостность: у каждого файла архива сверяется CRC-32 — повреждённый архив отклоняется целиком;
   2) версия: format «ai-academy-export», version 1–2; архив из более новой версии приложения не применяется (честно сообщаем);
   3) ученик видит, что будет восстановлено, и подтверждает;
   4) данные ОБЪЕДИНЯЮТСЯ с текущими теми же правилами, что и при синхронизации двух устройств (StorageMgr.mergePair,
      Vault.mergers.work_): ничего текущего не удаляется, пройденные уроки, заметки и файлы с обеих сторон сохраняются;
   5) перед применением текущее состояние кладётся в IndexedDB (__restore_backup) — откат: Backup.undo().
   Типы полей проверяет Store (fit) — подделанный архив не может подсунуть HTML вместо чисел. */
const Backup={ MAX:300*1048576, FORMAT:'ai-academy-export', VERSIONS:[1,2],
  /* разбор ZIP без сжатия (такие делает Zip.make): центральный каталог → записи → проверка CRC */
  readZip(u8){ const dv=new DataView(u8.buffer,u8.byteOffset,u8.byteLength); let e=-1; for(let i=u8.length-22;i>=Math.max(0,u8.length-65557);i--) if(dv.getUint32(i,true)===0x06054b50){ e=i; break }
    if(e<0) throw new Error('not_zip'); const n=dv.getUint16(e+10,true); let p=dv.getUint32(e+16,true); const td=new TextDecoder(); const out={};
    for(let k=0;k<n;k++){ if(dv.getUint32(p,true)!==0x02014b50) throw new Error('broken'); const method=dv.getUint16(p+10,true), crc=dv.getUint32(p+16,true), size=dv.getUint32(p+20,true),
        nl=dv.getUint16(p+28,true), xl=dv.getUint16(p+30,true), cl=dv.getUint16(p+32,true), off=dv.getUint32(p+42,true); const name=td.decode(u8.subarray(p+46,p+46+nl)); p+=46+nl+xl+cl;
      if(dv.getUint32(off,true)!==0x04034b50) throw new Error('broken'); const start=off+30+dv.getUint16(off+26,true)+dv.getUint16(off+28,true); const data=u8.subarray(start,start+size);
      if(method!==0) continue;                                   /* сжатые записи наш экспорт не делает — пропускаем */
      if(Zip.crc(data)!==crc) throw new Error('crc'); out[name]=data }
    return out },
  async parse(file){ if(!file||file.size>this.MAX) throw new Error('too_big'); const u8=new Uint8Array(await file.arrayBuffer()); let data, entries={};
    if(u8[0]===0x50&&u8[1]===0x4b){ entries=this.readZip(u8); if(!entries['data.json']) throw new Error('no_data'); data=JSON.parse(new TextDecoder().decode(entries['data.json'])) }
    else data=JSON.parse(new TextDecoder().decode(u8));
    if(!data||data.format!==this.FORMAT) throw new Error('not_backup'); if(!this.VERSIONS.includes(data.version)) throw new Error(data.version>Math.max(...this.VERSIONS)?'newer':'old');
    if(!data.state||typeof data.state!=='object'||Array.isArray(data.state)) throw new Error('not_backup');
    /* тексты файлов лежат в архиве отдельно: files/<id>-<имя> */
    const texts={}; Object.keys(entries).forEach(n=>{ const m=n.match(/^files\/([A-Za-z0-9]+)-/); if(m) texts[m[1]]=new TextDecoder().decode(entries[n]) });
    return {data,texts} },
  summary(d){ const s=d.state||{}; return {lessons:Object.keys(s.done||{}).length, work:Object.keys(d.work||{}).length, files:(d.files||[]).length, chats:Object.keys(d.chats||{}).length, exported:String(d.exported||'').slice(0,10)} },
  async apply({data,texts}){ const before={state:Store.get(),work:{...Work.cache}};
    try{ await IDB.put((Vault.__uid&&Vault.__uid())||'local','__restore_backup',JSON.stringify(before)) }catch(e){ ErrorLog.add('backup',e,{warn:true}) }
    const cur=Store.get(), merged=StorageMgr.mergePair({...cur},{...data.state,_ts:Math.min(data.state._ts||0,(cur._ts||Date.now())-1)});
    Store.set({...merged,_ts:Date.now()});
    const W=data.work&&typeof data.work==='object'?data.work:{}; let wn=0;
    for(const [lid,w] of Object.entries(W)){ if(!/^[\w-]+$/.test(lid)||!w||typeof w!=='object') continue; const m=Work.cache[lid]?Vault.mergers.work_(Work.cache[lid],w):w; Work.cache[lid]=m; Vault.put('work_'+lid,m); wn++ }
    let fn=0; for(const f of (Array.isArray(data.files)?data.files:[])){ if(!f||!/^[A-Za-z0-9]+$/.test(f.id||'')||Files.cache[f.id]) continue; const text=texts[f.id]; if(typeof text!=='string'||text.length>150000) continue;
      Files.cache[f.id]={name:String(f.name||'file.txt').slice(0,200),type:String(f.type||'text/plain').slice(0,80),size:text.length,text,created:+f.created||Date.now()}; Vault.put('file_'+f.id,Files.cache[f.id]); fn++ }
    let cn=0; for(const [k,v] of Object.entries(data.chats&&typeof data.chats==='object'?data.chats:{})){ if(!/^chat_[\w-]+$/.test(k)) continue; const have=await Vault.get(k).catch(()=>null); if(!have){ Vault.put(k,v); cn++ } }
    try{ Sec.log('import',{lessons:Object.keys((data.state||{}).done||{}).length,work:wn,files:fn,chats:cn}) }catch(e){ /* журнал безопасности необязателен */ }
    return {work:wn,files:fn,chats:cn} },
  async undo(){ const raw=await IDB.get((Vault.__uid&&Vault.__uid())||'local','__restore_backup'); if(!raw) return false; const b=JSON.parse(raw);
    Store.set({...b.state,_ts:Date.now()}); Object.entries(b.work||{}).forEach(([lid,w])=>{ Work.cache[lid]=w; Vault.put('work_'+lid,w) }); return true },
  /* кнопка «Восстановить из архива» */
  async pick(){ const inp=document.createElement('input'); inp.type='file'; inp.accept='.zip,.json,application/zip,application/json';
    inp.onchange=async()=>{ const f=inp.files&&inp.files[0]; if(!f) return; let parsed;
      try{ parsed=await this.parse(f) }catch(e){ ErrorLog.add('backup',e,{warn:true}); toast({crc:$t('backup.err_crc'),broken:$t('backup.err_crc'),newer:$t('backup.err_newer'),too_big:$t('backup.err_big')}[e.message]||$t('backup.err_format')); return }
      const s=this.summary(parsed.data);
      if(!await Dialog.confirm({title:$t('backup.confirm_title'),text:$t('backup.confirm_text').replace('{date}',s.exported||'—').replace('{lessons}',s.lessons).replace('{work}',s.work).replace('{files}',s.files).replace('{chats}',s.chats),ok:$t('backup.confirm_ok')})) return;
      try{ const r=await this.apply(parsed); toast($t('backup.done').replace('{work}',r.work).replace('{files}',r.files)); Router.render.keepScroll=true; Router.render() }catch(e){ ErrorLog.add('backup',e); toast($t('backup.err_apply')) } };
    inp.click() } };
