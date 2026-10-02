/* ---------- Search UI ---------- */
function openSearch(){ const ae=document.activeElement; if(ae&&ae!==document.body) modalReturn=ae; $('#searchModal').classList.add('open'); $('#scrim').classList.add('open'); const i=$('#searchInput'); i.value=''; drawSearch(''); setTimeout(()=>i.focus(),50);
  /* поиск по «моментам уроков» читает контент всех уроков — догружаем и обновляем результаты */
  if(!Content.allLoaded()||typeof theorySteps!=='function') Promise.all([Lazy.need('lesson'),Content.ensureAll()]).then(()=>{ if($('#searchModal').classList.contains('open')&&i.value) drawSearch(i.value) },e=>ErrorLog.add('search-content',e)) }
function drawSearch(q){
  const r=searchAll(q); const box=$('#searchResults');
  if(!r){ box.innerHTML=`<div class="sr-group"><h4>${$t('searc.populyarnye_zaprosy')}</h4>${[$t('searc.kak_sdelat_prezentaciy'),$t('searc.prompt_dlya_analiza'),'Claude Code',$t('searc.ai_agenty')].map(t=>`<div class="sr-item" data-q="${t}"><span class="sr-ico">⌕</span><span class="small">${t}</span></div>`).join('')}</div>`; return }
  const groups=Object.entries(r).filter(([,v])=>v.length);
  box.innerHTML=groups.length?groups.map(([k,v])=>`<div class="sr-group"><h4>${k}</h4>${v.map(x=>`<a class="sr-item" href="${x.go}" role="option"><span class="sr-ico">${x.ico}</span><span style="min-width:0"><span class="small" style="display:block">${esc(x.t)}</span><span class="xs muted" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(x.s)}</span></span></a>`).join('')}</div>`).join(''):`<div class="empty" style="margin:16px;border:0">${$t('searc.nichego_ne_naydeno')}</div>`;
}
$('#searchInput').addEventListener('input',e=>drawSearch(e.target.value));
$('#searchInput').addEventListener('keydown',e=>{ const items=$$('#searchResults .sr-item'); if(!items.length) return; let i=items.findIndex(x=>x.classList.contains('active'));
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){ e.preventDefault(); items[i]&&items[i].classList.remove('active'); i=e.key==='ArrowDown'?Math.min(items.length-1,i+1):Math.max(0,i-1); items[i].classList.add('active'); items[i].scrollIntoView({block:'nearest'}) }
  if(e.key==='Enter'){ const it=items[Math.max(0,i)]; if(it.dataset.q){ $('#searchInput').value=it.dataset.q; drawSearch(it.dataset.q) } else { closeAll(); location.hash=it.getAttribute('href') } } });
$('#searchResults').addEventListener('click',e=>{ const it=e.target.closest('[data-q]'); if(it){ $('#searchInput').value=it.dataset.q; drawSearch(it.dataset.q) } });

