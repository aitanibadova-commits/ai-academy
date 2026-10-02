// Загружает старые файлы контента в изолированном контексте и отдаёт 6 карт (PRO, PRO_EN, PRO_X, PRO_X_EN, NARR, NARR_EN).
const vm=require('vm'), fs=require('fs');
module.exports=(files)=>{ const ctx={}; vm.createContext(ctx);
  const code=files.map(f=>fs.readFileSync(f,'utf8')).join('\n;\n')+'\n;({PRO,PRO_EN,PRO_X,PRO_X_EN,NARR,NARR_EN})';
  return vm.runInContext(code,ctx) };
if(require.main===module){ const m=module.exports(process.argv.slice(2)); for(const [k,v] of Object.entries(m)) console.log(k,Object.keys(v).length, JSON.stringify(v).length) }
