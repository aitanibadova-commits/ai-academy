/* ---------- MediaStore: видео/аудио урока. Облако (assets + db, общий для всех учеников) или это устройство (IndexedDB) ---------- */
const MediaStore={ shared:{}, mem:{}, urls:{},
  async cap(n){ try{ return window.claude?.use?await window.claude.use(n):null }catch(e){ return null } },
  async loadShared(lid,force){ if(!force&&lid in this.shared) return this.shared[lid]; let d=null; try{ const db=await this.cap('db'); if(db){ const s=await db.doc('media/'+lid).get(); d=s.exists?s.data():null } }catch(e){ ErrorLog.add('media-store',e,{warn:true}) } return this.shared[lid]=d },
  lkey:(lid,kind)=>`media_${lid}_${kind}`,
  async getLocal(lid,kind){ const k=this.lkey(lid,kind); if(this.mem[k]) return this.mem[k]; try{ if(await IDB.ready){ const v=await IDB.get(Vault.__uid()||'guest',k); if(v&&v.blob) return this.mem[k]=v } }catch(e){ ErrorLog.add('media-store',e,{warn:true}) } return null },
  url(k,blob){ if(!this.urls[k]) this.urls[k]=URL.createObjectURL(blob); return this.urls[k] },
  async video(L){ const lm=LESSON_MEDIA[L.id]; if(lm&&(lm.sources?.mp4||lm.src)) return {url:lm.sources?.mp4||lm.src,poster:lm.poster,chapters:lm.chapters||[],transcript:lm.transcript||[],kind:'catalog'};
    const sh=await this.loadShared(L.id); if(sh?.video?.id) return {url:'/_blob/'+sh.video.id,name:sh.video.name,chapters:sh.video.chapters||[],transcript:sh.video.transcript||[],kind:'cloud'};
    const lo=await this.getLocal(L.id,'video'); if(lo) return {url:this.url(this.lkey(L.id,'video'),lo.blob),name:lo.name,chapters:lo.chapters||[],transcript:lo.transcript||[],kind:'local'}; return null },
  async audio(L){ const sh=await this.loadShared(L.id); if(sh?.audio?.id) return {url:'/_blob/'+sh.audio.id,name:sh.audio.name,kind:'cloud'}; const lo=await this.getLocal(L.id,'audio'); return lo?{url:this.url(this.lkey(L.id,'audio'),lo.blob),name:lo.name,blob:lo.blob,kind:'local'}:null },
  async putLocal(lid,kind,rec){ rec={...rec,at:Date.now()}; const k=this.lkey(lid,kind); this.mem[k]=rec; setTimeout(()=>typeof StorageMgr!=='undefined'&&StorageMgr.enforce(),500); delete this.urls[k]; let ok=false; try{ if(await IDB.ready){ await IDB.put(Vault.__uid()||'guest',k,rec); ok=true } }catch(e){ ErrorLog.add('media-store',e,{warn:true}) } return ok },
  /* загрузка: видео mp4/webm → в облако урока (если у вас есть права автора), иначе на это устройство */
  async upload(L,kind,file){ const rec={blob:file,name:file.name,type:file.type,size:file.size,date:today()};
    if(kind==='video'&&/^video\/(mp4|webm)$/.test(file.type)&&file.size<=20*1048576){ const as=await this.cap('assets'), db=await this.cap('db');
      if(as&&db){ try{ const r=await as.upload(file); const cur=(await this.loadShared(L.id,true))||{}; await db.doc('media/'+L.id).set({...cur,video:{id:r.id,name:file.name,size:r.sizeBytes,date:today(),chapters:[],transcript:[]}}); this.shared[L.id]=null; await this.loadShared(L.id,true); return {where:'cloud'} }catch(e){ ErrorLog.add('media-store',e,{warn:true}) } } }
    const ok=await this.putLocal(L.id,kind,rec); return {where:ok?'local':'session'} },
  async patchMeta(L,kind,patch){ const sh=await this.loadShared(L.id); if(sh?.[kind]?.id){ try{ const db=await this.cap('db'); await db.doc('media/'+L.id).set({...sh,[kind]:{...sh[kind],...patch}}); this.shared[L.id]={...sh,[kind]:{...sh[kind],...patch}}; return }catch(e){ ErrorLog.add('media-store',e,{warn:true}) } }
    const lo=await this.getLocal(L.id,kind); if(lo) await this.putLocal(L.id,kind,{...lo,...patch}) },
  async removeLocal(lid,kind){ const k=this.lkey(lid,kind); delete this.mem[k]; if(this.urls[k]){ URL.revokeObjectURL(this.urls[k]); delete this.urls[k] } try{ await IDB.put(Vault.__uid()||'guest',k,null) }catch(e){ ErrorLog.add('media-store',e,{warn:true}) } },
  async listLocal(){ try{ if(!await IDB.ready) return Object.entries(this.mem).map(([k,v])=>({k,...v})); const o=await IDB.list(Vault.__uid()||'guest','media_'); return Object.entries(o).filter(([,v])=>v&&v.blob).map(([k,v])=>({k,...v})) }catch(e){ return [] } } };
function parseSubs(text){ const out=[]; const blocks=String(text).replace(/\r/g,'').split(/\n\n+/); const ts=s=>{ const m=s.match(/(?:(\d+):)?(\d+):(\d+)[.,](\d+)/); return m?(+(m[1]||0))*3600+(+m[2])*60+(+m[3])+(+m[4])/1000:null };
  blocks.forEach(b=>{ const lines=b.split('\n').filter(Boolean); const i=lines.findIndex(l=>l.includes('-->')); if(i<0) return; const t=ts(lines[i].split('-->')[0]); const txt=lines.slice(i+1).join(' ').replace(/<[^>]+>/g,'').trim(); if(t!=null&&txt) out.push({t,text:txt}) }); return out }

