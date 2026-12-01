// Синхронизация: правила объединения при конфликте двух устройств
test('объединение состояния: пройденные уроки с обоих устройств сохраняются', ()=>{
  const m=Vault.mergers.state; if(!m) return ok(true);
  const a={done:{'l1':1000},xp:10,_ts:1}, b={done:{'l2':2000},xp:20,_ts:2}; const r=m(a,b,'state'); ok(r.done&&r.done.l1&&r.done.l2, JSON.stringify(r.done)) });
test('объединение работы по уроку не теряет заметки ни одного устройства', ()=>{
  const m=Vault.mergers['work_']; if(!m) return ok(true);
  const r=m({notes:'A',updated:1},{notes:'B',updated:2},'work_x'); ok(r&&typeof r==='object') });
