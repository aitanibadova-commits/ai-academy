/* ---------- заметки к таймкодам и библиотека фрагментов ---------- */
const TsNotes={ list(lid){ return (Work.get(lid).tsn||[]).slice().sort((a,b)=>(a.src>b.src?1:a.src<b.src?-1:a.t-b.t)) },
  add(lid,src,t,label,text){ const n={id:uid7(),src,t,label,text,date:today()}; Keeper.save(lid,w=>({tsn:[...(w.tsn||[]),n]})); Signals.log('note_at_timestamp',{src}); return n },
  del(lid,id){ const n=(Work.get(lid).tsn||[]).find(x=>x.id===id); if(!n) return; Keeper.save(lid,w=>({tsn:(w.tsn||[]).filter(x=>x.id!==id)})); Trash.add('tsn',lid,n);
    undoToast(tx('Заметка удалена','Note deleted'),()=>{ Trash.restore((Store.get().trash||[]).find(t=>t.item.id===id)?.id); window.__l7notes&&window.__l7notes(); if(document.body.dataset.page==='account'){ Router.render.keepScroll=true; Router.render() } }) } };
const Library={ add(lid,src,text,at){ Store.set(s=>({library:[{id:uid7(),lid,src,text,at,date:today()},...(s.library||[])].slice(0,300)})); toast(tx('Сохранено в библиотеку','Saved to your library')) },
  del(id){ const it=(Store.get().library||[]).find(x=>x.id===id); if(!it) return; Store.set(s=>({library:(s.library||[]).filter(x=>x.id!==id)})); Trash.add('frag',it.lid,it); undoToast(tx('Фрагмент удалён','Clip removed'),()=>{ Trash.restore((Store.get().trash||[]).find(t=>t.item.id===id)?.id); Router.render.keepScroll=true; Router.render() }) } };
function askTutor(text){ const tab=$('.player:not(.simple) .tab[data-tab=tutor]'); if(!tab){ const f=$('#aiFab'); f&&f.click(); setTimeout(()=>{ const i=$('#aiHost [data-c=in]'); if(i){ i.value=text; i.focus() } },120); return }
  tab.click(); if(innerWidth<=1480) Actions.sheet({dataset:{t:'#pRight'}}); setTimeout(()=>{ const i=$('#tutorHost [data-c=in]'); if(i){ i.value=text; i.dispatchEvent(new Event('input')); i.focus() } },80) }

