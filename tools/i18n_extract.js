// Этап 10: строки интерфейса из кода → словари data/i18n/*.js, в коде остаётся t('ключ').
// Что переносится (по синтаксическому дереву, а не регулярками по всему файлу):
//   • tx('по-русски','in English') с обычными строками → t('ключ') (оба языка в словаре);
//   • строки с кириллицей в выражениях → t('ключ') (только русский: поведение то же — английского варианта не было);
//   • русский текст внутри шаблонных строк (HTML) → ${t('ключ')}.
// Не трогаем: ключи объектов (это данные, а не текст), регулярные выражения, комментарии, файлы data/.
// node tools/i18n_extract.js [--write]
const acorn=require('acorn'), walk=require('acorn-walk'), fs=require('fs'), path=require('path');
const ROOT=path.join(__dirname,'..'), JS=path.join(ROOT,'src','js');
const man=JSON.parse(fs.readFileSync(path.join(ROOT,'src','manifest.json'),'utf8'));
const groupOf={}; man.scripts.forEach(f=>groupOf[f]='core'); Object.entries(man.groups).forEach(([g,v])=>v.files.forEach(f=>groupOf[f]=g));
const files=Object.keys(groupOf).filter(f=>!f.startsWith('data/')&&!/^core\/(errors|i18n-base)\.js$/.test(f));
const CY=/[А-Яа-яЁё]/;
const TR={а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'e',ж:'zh',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'c',ч:'ch',ш:'sh',щ:'sch',ъ:'',ы:'y',ь:'',э:'e',ю:'yu',я:'ya'};
const slug=s=>s.toLowerCase().replace(/[а-яё]/g,c=>TR[c]??'').replace(/[^a-z0-9]+/g,'_').replace(/^_+|_+$/g,'').split('_').filter(Boolean).slice(0,3).join('_').slice(0,22)||'text';
const alias=m=>m.split('_').map(p=>p.slice(0,5)).join('').slice(0,10); /* короткое имя модуля в ключе: account_security → accousecur */
const dict={}; // area → {key:[ru,en]}
const keyByText={}; // area|mod|ru|en → key
/* уже вынесенные строки: подгружаем существующие словари, чтобы повторный запуск только дополнял их */
for(const fn of (fs.existsSync(path.join(JS,'data','i18n'))?fs.readdirSync(path.join(JS,'data','i18n')):[])){ const area=fn.replace(/\.js$/,''); const src=fs.readFileSync(path.join(JS,'data','i18n',fn),'utf8');
  const got={}; new Function('I18N',src)({add:d=>Object.assign(got,d)}); dict[area]=got; for(const [k,v] of Object.entries(got)) keyByText[area+'|'+v[0]+'|'+(v[1]??'')]=k }
function keyFor(area,mod,ru,en){ const id=area+'|'+ru+'|'+(en??''); /* одинаковый текст в одной области — один ключ */ if(keyByText[id]) return keyByText[id];
  dict[area]=dict[area]||{}; let base=alias(mod)+'.'+slug(en&&!CY.test(en)?en:ru), k=base, n=2; while(dict[area][k]) k=base+'_'+(n++);
  dict[area][k]=en==null?[ru]:[ru,en]; keyByText[id]=k; return k }
const cook=raw=>{ try{ return eval('`'+raw.replace(/`/g,'\\`')+'`') }catch(e){ return null } };
const stats={tx:0,lit:0,tpl:0,skippedTx:0,leftTpl:0};
for(const f of files){
  const file=path.join(JS,f); const src=fs.readFileSync(file,'utf8'); const area=groupOf[f]; const mod=path.basename(f,'.js').replace(/[^a-z0-9]+/gi,'_');
  let ast; try{ ast=acorn.parse(src,{ecmaVersion:'latest',sourceType:'script',allowReturnOutsideFunction:true}) }catch(e){ console.error('PARSE',f,e.message); process.exit(1) }
  const reps=[]; const done=new Set();
  walk.fullAncestor(ast,(node,state,anc)=>{
    if(done.has(node)) return;
    const parent=anc[anc.length-2];
    if(node.type==='CallExpression'&&node.callee.type==='Identifier'&&node.callee.name==='tx'&&node.arguments.length===2){
      const [a,b]=node.arguments;
      if(a.type==='Literal'&&typeof a.value==='string'&&b.type==='Literal'&&typeof b.value==='string'){ reps.push([node.start,node.end,`$t('${keyFor(area,mod,a.value,b.value)}')`]); done.add(a); done.add(b); stats.tx++ }
      else if(a.type==='TemplateLiteral'&&b.type==='TemplateLiteral'){
        /* tx(`Глава на ${t}`,`Chapter at ${t}`) → $t('ключ',[t]) со словарём «Глава на {0}» / «Chapter at {0}»; подстановки берутся по тексту выражения */
        const exA=a.expressions.map(e=>src.slice(e.start,e.end)), exB=b.expressions.map(e=>src.slice(e.start,e.end)); const uniq=[...new Set([...exA,...exB])];
        const pat=(tl,ex)=>tl.quasis.map((q,i)=>(cook(q.value.raw)??q.value.cooked)+(i<ex.length?'{'+uniq.indexOf(ex[i])+'}':'')).join('');
        if(exB.every(x=>uniq.includes(x))){ reps.push([node.start,node.end,`$t('${keyFor(area,mod,pat(a,exA),pat(b,exB))}',[${uniq.join(',')}])`]); stats.txTpl=(stats.txTpl||0)+1; done.add(a); done.add(b); a.quasis.forEach(q=>done.add(q)); b.quasis.forEach(q=>done.add(q)) }
        else stats.skippedTx++ }
      else stats.skippedTx++;
      return }
    if(node.type==='Literal'&&typeof node.value==='string'&&!node.regex&&CY.test(node.value)){
      if(anc.some(x=>done.has(x))) return;
      if(parent&&(parent.type==='Property'||parent.type==='MethodDefinition')&&parent.key===node&&!parent.computed) return; // ключ объекта — это данные
      if(parent&&parent.type==='CallExpression'&&parent.callee.type==='Identifier'&&['tx','$t'].includes(parent.callee.name)) return;
      reps.push([node.start,node.end,`$t('${keyFor(area,mod,node.value,null)}')`]); stats.lit++; return }
    if(node.type==='TemplateElement'&&CY.test(node.value.raw)){ if(done.has(node)) return;
      if(parent&&parent.type==='TaggedTemplateExpression') return;
      const tl=anc[anc.length-2]; if(anc.some(x=>x.type==='CallExpression'&&x.callee.type==='Identifier'&&x.callee.name==='tx'&&x.arguments.includes(tl))){ stats.leftTpl++; return }
      const raw=node.value.raw; let out='', last=0; const re=/[^<>"'`=${}]*[А-Яа-яЁё][^<>"'`=${}]*/g; let m, changed=false;
      while((m=re.exec(raw))){ let s=m.index, e=s+m[0].length; while(s<e&&/\s/.test(raw[s])) s++; while(e>s&&/\s/.test(raw[e-1])) e--;
        const run=raw.slice(s,e); if(!CY.test(run)) continue; const ck=cook(run); if(ck==null||/\\$/.test(run)){ stats.leftTpl++; continue }
        out+=raw.slice(last,s)+'${$t(\''+keyFor(area,mod,ck,null)+'\')}'; last=e; changed=true; stats.tpl++ }
      if(changed){ out+=raw.slice(last); reps.push([node.start,node.end,out]) } }
  });
  if(!reps.length) continue;
  reps.sort((a,b)=>b[0]-a[0]); let out=src; for(const [a,b,r] of reps) out=out.slice(0,a)+r+out.slice(b);
  try{ acorn.parse(out,{ecmaVersion:'latest',sourceType:'script',allowReturnOutsideFunction:true}) }catch(e){ console.error('BROKE',f,e.message); process.exit(1) }
  if(process.argv.includes('--write')) fs.writeFileSync(file,out);
}
const AREA_TITLE={core:'ядро и страницы, которые грузятся сразу'};
if(process.argv.includes('--write')){ fs.mkdirSync(path.join(JS,'data','i18n'),{recursive:true});
  for(const [area,d] of Object.entries(dict)){ const body=Object.entries(d).map(([k,v])=>' '+JSON.stringify(k)+':'+JSON.stringify(v)).join(',\n');
    fs.writeFileSync(path.join(JS,'data','i18n',area+'.js'),`/* Тексты интерфейса — ${AREA_TITLE[area]||'группа «'+area+'»'}.\n   Ключ → [русский, английский]. Нет английского — показывается русский (как и раньше).\n   Используются в коде через $t('ключ'); язык — тот же, что у tx(): язык урока/курса (CUR_LANG). */\nI18N.add({\n${body}\n});\n`) } }
console.log(JSON.stringify(stats), Object.fromEntries(Object.entries(dict).map(([a,d])=>[a,Object.keys(d).length])));
