/* v7: undo для завершения урока (Actions объявлены в роутере выше) */
const _complete7=Actions.complete;
Actions.complete=el=>{ const id=el.dataset.id; const was=!!Store.get().done[id]; const s=Store.get(); const snap={done:{...s.done},xp:s.xp,activity:{...s.activity},achievements:[...(s.achievements||[])]}; _complete7(el);
  if(!was) setTimeout(()=>undoToast(tx('Урок отмечен пройденным','Lesson marked complete'),()=>{ Store.set(snap); closeAll(); Router.go('#/lesson/'+id+'?p=summary') }),500) };
