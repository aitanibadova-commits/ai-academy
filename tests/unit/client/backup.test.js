// Резервная копия: архив экспорта → проверка целостности и версии → объединение с текущими данными → откат
const mk=async(over={},extra=[])=>{ const data={format:'ai-academy-export',version:2,exported:'2026-11-30T10:00:00Z',state:{done:{'ai-foundations-1-1':1000},xp:120,name:'Из архива',_ts:1},work:{'ai-foundations-1-1':{notes:'заметка из архива',updated:5}},files:[{id:'f1abc',name:'план.txt',type:'text/plain',size:5,created:1}],chats:{},...over};
  const blob=await Zip.make([{name:'data.json',data:JSON.stringify(data)},{name:'files/f1abc-план.txt',data:'текст'},...extra]); return new File([blob],'a.zip') };
test('архив разбирается: данные и тексты файлов на месте', async()=>{ const {data,texts}=await Backup.parse(await mk()); eq(data.version,2); eq(texts.f1abc,'текст'); deepEq(Backup.summary(data),{lessons:1,work:1,files:1,chats:0,exported:'2026-11-30'}) });
test('повреждённый архив (изменён один байт) отклоняется целиком', async()=>{ const f=await mk(); const u=new Uint8Array(await f.arrayBuffer()); const i=new TextDecoder().decode(u).indexOf('заметка'); u[i+3]^=1;
  let err=''; try{ await Backup.parse(new File([u],'b.zip')) }catch(e){ err=e.message } eq(err,'crc') });
test('архив из более новой версии не применяется', async()=>{ let err=''; try{ await Backup.parse(await mk({version:99})) }catch(e){ err=e.message } eq(err,'newer') });
test('чужой файл (не экспорт) отклоняется', async()=>{ let err=''; try{ await Backup.parse(new File(['{"x":1}'],'x.json')) }catch(e){ err=e.message } eq(err,'not_backup'); err=''; try{ await Backup.parse(new File(['мусор'],'x.zip')) }catch(e){ err=e.message } ok(err) });
test('восстановление ОБЪЕДИНЯЕТ: текущий прогресс не теряется, архивный добавляется', async()=>{
  Store.set({done:{'prompt-engineering-1-1':2000},xp:50}); Work.cache['vibe-coding-1-1']={notes:'текущая заметка',updated:9};
  const r=await Backup.apply(await Backup.parse(await mk())); const s=Store.get();
  ok(s.done['prompt-engineering-1-1']&&s.done['ai-foundations-1-1'], JSON.stringify(s.done)); eq(Work.get('vibe-coding-1-1').notes,'текущая заметка'); eq(Work.get('ai-foundations-1-1').notes,'заметка из архива');
  ok(Files.cache.f1abc&&Files.cache.f1abc.text==='текст'); eq(r.files,1) });
test('подделанные типы в архиве не попадают в состояние (xp как HTML)', async()=>{ await Backup.apply(await Backup.parse(await mk({state:{xp:'1<img src=x onerror=alert(1)>',_ts:1}}))); eq(typeof Store.get().xp,'number') });
test('опасные ключи в архиве игнорируются (работа и файлы с неверными id)', async()=>{ const r=await Backup.apply(await Backup.parse(await mk({work:{'../x':{notes:1},'<img>':{notes:2}},files:[{id:'../../x',name:'a'}]}))); eq(r.work,0); eq(r.files,0) });
test('откат восстановления возвращает состояние до него', async()=>{ Store.set({xp:777}); await Backup.apply(await Backup.parse(await mk({state:{xp:5,done:{'z-1':1},_ts:1}}))); ok(await Backup.undo()); eq(Store.get().xp,777) });
