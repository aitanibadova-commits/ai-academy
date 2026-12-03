/* Service worker AI Academy (создаётся сборкой из src/pwa/sw.js — правьте там).
   Стратегия:
   • код и контент с отпечатком в адресе (js/…?h=<хэш содержимого>) — сначала кэш: такой адрес никогда не меняет содержимое,
     поэтому повторный визит не загружает код вовсе (раньше каждый файл каждый раз запрашивался по сети). Кэш aia-imm
     переживает обновления сайта: неизменившиеся файлы не скачиваются заново; держим не больше 800 записей (старые вытесняются);
   • страница (index.html, m.html) и прочее без отпечатка — сначала сеть, без неё — кэш: после публикации все сразу получают
     новую страницу, а она ссылается на новые адреса изменившихся файлов (старые и новые части не смешиваются);
   • звук (mp3) плеер запрашивает кусками (Range) — из кэша такой запрос собирается вручную (ответ 206);
   • /api/* не трогаем никогда. Курсы, скачанные кнопкой «Скачать для офлайна», лежат в кэше aia-offline. */
const VER='e9abddef74', RUN='aia-run-'+VER, OFF='aia-offline', IMM='aia-imm', IMM_MAX=800;
const SHELL=['./','index.html','m.html','manifest.webmanifest','icon-192.png','icon-512.png'], SHELL_JS=["js/data.js?h=b5fc609", "js/app.js?h=529a6b6"];
self.addEventListener('install',e=>{ e.waitUntil(Promise.all([caches.open(RUN).then(c=>c.addAll(SHELL)),caches.open(IMM).then(c=>Promise.all(SHELL_JS.map(u=>c.match(u).then(r=>r||c.add(u)))))]).then(()=>self.skipWaiting())) });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('aia-run-')&&k!==RUN).map(k=>caches.delete(k)))).then(()=>self.clients.claim())) });
const immutable=u=>u.searchParams.has('h')&&(u.pathname.includes('/js/')||u.pathname.includes('/fonts/'));
async function trim(c){ const ks=await c.keys(); if(ks.length>IMM_MAX) await Promise.all(ks.slice(0,ks.length-IMM_MAX).map(k=>c.delete(k))) }
async function cacheFirst(req){ const c=await caches.open(IMM); const hit=await c.match(req.url); if(hit) return hit;
  const off=await (await caches.open(OFF)).match(req.url); if(off) return off;
  const r=await fetch(req); if(r.ok&&r.status===200){ await c.put(req.url,r.clone()); trim(c) } return r }
/* без сети: точное совпадение, затем — любая сохранённая версия файла (например, курс скачан для офлайна до обновления сайта) */
async function fromCache(req){ const url=req.url.split('#')[0]; for(const ig of [false,true]) for(const n of [RUN,OFF,IMM]){ const c=await caches.open(n); const r=await c.match(url,{ignoreSearch:ig}); if(r) return r } return null }
async function ranged(req,res){ const m=/bytes=(\d*)-(\d*)/.exec(req.headers.get('range')||''); if(!m) return res;
  const buf=await res.arrayBuffer(), n=buf.byteLength, a=m[1]?+m[1]:0, b=m[2]?Math.min(+m[2],n-1):n-1;
  return new Response(buf.slice(a,b+1),{status:206,headers:{'Content-Type':res.headers.get('Content-Type')||'audio/mpeg','Content-Range':`bytes ${a}-${b}/${n}`,'Content-Length':String(b-a+1),'Accept-Ranges':'bytes'}}) }
/* звук может лежать на отдельном CDN (sw.js?m=<origin>) — его тоже берём из кэша без сети */
const MEDIA_ORIGIN=new URL(location.href).searchParams.get('m')||'';
self.addEventListener('fetch',e=>{ const req=e.request; if(req.method!=='GET') return; const u=new URL(req.url); if((u.origin!==location.origin&&u.origin!==MEDIA_ORIGIN)||u.pathname.startsWith('/api/')) return;
  if(immutable(u)&&!u.searchParams.has('r')){ e.respondWith(cacheFirst(req).catch(async()=>(await fromCache(req))||new Response('',{status:504,statusText:'offline'}))); return }
  const isRange=req.headers.has('range');
  e.respondWith(fetch(req).then(r=>{ if(r.ok&&r.status===200&&!isRange&&!u.pathname.endsWith('.mp3')){ const cp=r.clone(); caches.open(RUN).then(c=>c.put(req.url.split('#')[0],cp)) } return r })
    .catch(async()=>{ const c=await fromCache(req); if(c) return isRange?ranged(req,c):c;
      if(req.mode==='navigate'){ const s=await fromCache(new Request(new URL(u.pathname.endsWith('m.html')?'m.html':'index.html',location.href))); if(s) return s }
      return new Response('',{status:504,statusText:'offline'}) })) });
