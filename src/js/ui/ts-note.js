/* ---------- заметка к таймкоду / слайду / реплике ---------- */
function noteDialog(L,src,t,label,ctxText){ openModal(`<h2 class="h3">${$t('tsnote.note')} · ${esc(label)}</h2><p class="xs muted" style="margin:6px 0 12px">${$t('tsnote.saved_in_the')}</p>${ctxText?`<p class="small t2" style="margin-bottom:10px">«${esc(ctxText)}»</p>`:''}<textarea class="textarea" id="tsnIn" style="min-height:110px" placeholder="${$t('tsnote.what_is_worth')}"></textarea><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn ghost" data-act="close">${$t('tsnote.cancel')}</button><button class="btn primary" id="tsnSave">${$t('tsnote.save')}</button></div>`,$t('tsnote.note'));
  const go=()=>{ const v=$('#tsnIn').value.trim(); if(!v){ $('#tsnIn').focus(); return } TsNotes.add(L.id,src,t,label,v); closeAll(); toast($t('tsnote.note_at_0',[label])); window.__l7notes&&window.__l7notes() };
  $('#tsnSave').onclick=go; $('#tsnIn').addEventListener('keydown',e=>{ if(e.key==='Enter'&&(e.metaKey||e.ctrlKey)) go() }) }

/* ---------- выделение фрагмента транскрипта → заметки / поделиться / спросить наставника ---------- */
function bindSelBar(box,L,where){ if(!box) return; box.addEventListener('mouseup',()=>setTimeout(()=>{ const sel=getSelection(); const t=String(sel).trim(); $('.sel-bar')?.remove(); if(t.length<4||!box.contains(sel.anchorNode)) return; let r; try{ r=sel.getRangeAt(0).getBoundingClientRect() }catch(e){ return }
    document.body.insertAdjacentHTML('beforeend',`<div class="sel-bar glass" style="left:${Math.max(10,Math.min(innerWidth-330,r.left))}px;top:${Math.max(10,r.top-50)}px"><button data-sb="note">✎ ${$t('tsnote.to_notes')}</button><button data-sb="share">↗ ${$t('tsnote.share')}</button><button data-sb="ask">? ${$t('tsnote.ask_the_tutor')}</button></div>`);
    const bar=$('.sel-bar'); const w=where(); const close=()=>bar.remove();
    $('[data-sb=note]',bar).onclick=()=>{ Library.add(L.id,w.src,t,w.label); TsNotes.add(L.id,w.src,w.t,w.label,'«'+t+'»'); window.__l7notes&&window.__l7notes(); close() };
    $('[data-sb=share]',bar).onclick=async()=>{ const txt=`«${t}»\n— ${lTitle(L)}, AI Academy`; try{ if(navigator.share){ await navigator.share({text:txt}); close(); return } }catch(e){ /* необязательная возможность браузера — без неё всё работает */ } copyText(txt); close() };
    $('[data-sb=ask]',bar).onclick=()=>{ askTutor($t('tsnote.explain_this_in',[t])); close() };
    setTimeout(()=>document.addEventListener('mousedown',function h(e){ if(!bar.contains(e.target)){ close(); document.removeEventListener('mousedown',h) } }),0) },10)) }

