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

