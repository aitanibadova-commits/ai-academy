/* ---------- файлы: скачивание (capability downloads → обычная ссылка) ---------- */
async function saveFile(name,data,type='text/markdown'){ try{ const dl=window.claude?.use?await window.claude.use('downloads'):null; if(dl){ await dl.save({filename:name,data}); return true } }catch(e){ if(e&&e.code==='declined') return false }
  try{ const a=document.createElement('a'); a.href=URL.createObjectURL(data instanceof Blob?data:new Blob([data],{type:type+';charset=utf-8'})); a.download=name; document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove() },2000); return true }catch(e){ if(typeof data==='string') copyText(data); return false } }
const fileSlug=t=>String(t).toLowerCase().replace(/[^a-zа-яё0-9]+/gi,'-').replace(/^-|-$/g,'').slice(0,50)||'lesson';

