/* =========================================================
   VIDEO — YouTube: встраивание на собственном хостинге, карточка-ссылка в среде Claude
   (политика безопасности опубликованной страницы не разрешает сторонние iframe)
   ========================================================= */
const EMBED_VIDEOS=location.protocol.startsWith('http')&&!window.claude;
const ytUrl=(id,start)=>`https://www.youtube.com/watch?v=${id}${start?'&t='+start+'s':''}`;
const ytSearch=q=>`https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
function videoBlock(list,q,lg='ru'){ const [a,b]=pal(q||'v');
  return `<div class="blk"><div class="row between" style="margin-bottom:10px"><b class="small">${T(lg,'videos')}</b><a class="xs muted" href="${ytSearch(q)}" target="_blank" rel="noopener" data-ext>${T(lg,'moreYt')}</a></div>
  ${list.length?`<div class="vids">${list.map(([id,t,au,dur,st],i)=>{ const [c1,c2]=pal(id); return `<a class="vid ${i===0?'main':''}" href="${ytUrl(id,st)}" target="_blank" rel="noopener" data-yt="${id}" data-start="${st||''}" data-tilt>
    <span class="vid-poster" style="background:radial-gradient(circle at 70% 30%,${c1}55,transparent 55%),radial-gradient(circle at 20% 80%,${c2}44,transparent 50%),var(--bg-3)"><span class="vid-play" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span><span class="vid-dur">${esc(dur)}</span></span>
    <span class="vid-meta"><b>${esc(t)}</b><span class="xs muted">${esc(au)} · ${T(lg,'ytMeta')}${st?' · '+(lg==='en'?'from ':'с ')+Math.floor(st/60)+':'+String(st%60).padStart(2,'0'):''}</span></span></a>` }).join('')}</div>`
  :`<a class="vid" href="${ytSearch(q)}" target="_blank" rel="noopener" data-ext><span class="vid-poster" style="background:radial-gradient(circle at 70% 30%,${a}55,transparent 55%),var(--bg-3)"><span class="vid-play" aria-hidden="true">⌕</span></span><span class="vid-meta"><b>${T(lg,'ytSearch')}</b><span class="xs muted">YouTube: «${esc(q)}»</span></span></a>`}</div>` }
function bindVideos(root){ if(!EMBED_VIDEOS) return; $$('.vid[data-yt]',root).forEach(v=>v.addEventListener('click',e=>{ e.preventDefault(); const f=document.createElement('iframe');
  f.src=`https://www.youtube-nocookie.com/embed/${v.dataset.yt}?autoplay=1${v.dataset.start?'&start='+v.dataset.start:''}`; f.allow='autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen=true; f.title='YouTube';
  f.className='vid-frame'; const box=document.createElement('div'); box.className='vid-embed'; box.append(f); box.insertAdjacentHTML('beforeend',`<a class="xs muted" href="${v.getAttribute('href')}" target="_blank" rel="noopener">${tx('Видео не воспроизводится? Открыть на YouTube ↗','Video not playing? Open on YouTube ↗')}</a>`); v.replaceWith(box) },{once:true})) }

