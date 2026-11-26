/* Service worker AI Academy (создаётся сборкой из src/pwa/sw.js — правьте там).
   Стратегия: сначала сеть, при её отсутствии — кэш. Так после обновления сайта все сразу получают новую версию,
   а без интернета открываются уже посещённые страницы и курсы, скачанные кнопкой «Скачать для офлайна» (кэш aia-offline).
   Звук (mp3) плеер запрашивает кусками (Range) — из кэша такой запрос собирается вручную (ответ 206). */
const VER='__VERSION__', RUN='aia-run-'+VER, OFF='aia-offline';
const SHELL=['./','index.html','m.html','js/data.js','js/app.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(RUN).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())) });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('aia-run-')&&k!==RUN).map(k=>caches.delete(k)))).then(()=>self.clients.claim())) });
async function fromCache(req){ const url=req.url.split('#')[0]; for(const n of [RUN,OFF]){ const c=await caches.open(n); const r=await c.match(url,{ignoreSearch:true}); if(r) return r } return null }
async function ranged(req,res){ const m=/bytes=(\d*)-(\d*)/.exec(req.headers.get('range')||''); if(!m) return res;
  const buf=await res.arrayBuffer(), n=buf.byteLength, a=m[1]?+m[1]:0, b=m[2]?Math.min(+m[2],n-1):n-1;
  return new Response(buf.slice(a,b+1),{status:206,headers:{'Content-Type':res.headers.get('Content-Type')||'audio/mpeg','Content-Range':`bytes ${a}-${b}/${n}`,'Content-Length':String(b-a+1),'Accept-Ranges':'bytes'}}) }
self.addEventListener('fetch',e=>{ const req=e.request; if(req.method!=='GET') return; const u=new URL(req.url); if(u.origin!==location.origin||u.pathname.startsWith('/api/')) return;
  const isRange=req.headers.has('range');
  e.respondWith(fetch(req).then(r=>{ if(r.ok&&r.status===200&&!isRange&&!u.pathname.endsWith('.mp3')){ const cp=r.clone(); caches.open(RUN).then(c=>c.put(req.url.split('#')[0],cp)) } return r })
    .catch(async()=>{ const c=await fromCache(req); if(c) return isRange?ranged(req,c):c;
      if(req.mode==='navigate'){ const s=await fromCache(new Request(new URL(u.pathname.endsWith('m.html')?'m.html':'index.html',location.href))); if(s) return s }
      return new Response('',{status:504,statusText:'offline'}) })) });
