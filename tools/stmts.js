// Утилита: список верхнеуровневых инструкций файла (что определяют) или удаление инструкций по именам.
// node stmts.js list <file>            → строки "start end kind name"
// node stmts.js drop <file> name1,name2 → удаляет инструкции, определяющие эти имена (function / const / Pages.x= )
const acorn=require('acorn'), fs=require('fs');
const [,,cmd,file,names]=process.argv; const src=fs.readFileSync(file,'utf8');
const ast=acorn.parse(src,{ecmaVersion:'latest',sourceType:'script',allowReturnOutsideFunction:true});
const nm=e=>{ if(!e) return ''; if(e.type==='Identifier') return e.name; if(e.type==='MemberExpression') return nm(e.object)+'.'+(e.computed?'['+(e.property.value??'?')+']':e.property.name); return '?' };
const info=st=>{ if(st.type==='FunctionDeclaration'||st.type==='ClassDeclaration') return [st.type[0]==='F'?'fn':'class',[st.id.name]];
  if(st.type==='VariableDeclaration') return ['var',st.declarations.map(d=>d.id.name||'?')];
  if(st.type==='ExpressionStatement'){ const ex=st.expression.type==='SequenceExpression'?st.expression.expressions:[st.expression]; const ns=ex.filter(e=>e.type==='AssignmentExpression').map(e=>nm(e.left)); return ['assign',ns] }
  return [st.type,[]] };
if(cmd==='list'){ for(const st of ast.body){ const [k,ns]=info(st); const l1=src.slice(0,st.start).split('\n').length, l2=src.slice(0,st.end).split('\n').length; console.log(l1,l2,st.end-st.start,k,ns.join(',')) } }
if(cmd==='drop'){ const want=new Set(names.split(',')); let out=src, cut=[];
  for(const st of ast.body){ const [k,ns]=info(st); if(ns.length&&ns.every(n=>want.has(n))){ cut.push([st.start,st.end]); ns.forEach(n=>want.delete(n)) } }
  if(want.size){ console.error('NOT FOUND',[...want]); process.exit(1) }
  cut.sort((a,b)=>b[0]-a[0]).forEach(([a,b])=>{ out=out.slice(0,a)+out.slice(b) });
  out=out.replace(/\n{3,}/g,'\n\n'); fs.writeFileSync(file,out); console.log('dropped',cut.length) }
