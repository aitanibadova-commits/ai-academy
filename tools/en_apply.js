#!/usr/bin/env node
/* Раскладывает подготовленный перевод урока по файлам и проверяет его.
   Вход — файл(ы) вида tools/… <id>.js с тремя вызовами:
     S({...английский сценарий, включая q — вопросы...});   → src/js/data/scripts-en/<курс>/<м>-<н>.js
     X({...английское продолжение: s, walk, faq...});        → src/js/data/ext-en/<курс>/<м>-<н>.js
     Q([...русские вопросы...]);                              → поле q в src/js/data/scripts/<курс>/<м>-<н>.js
   Любой из вызовов можно опустить (у уроков AI Pro, например, есть только X).
   Запуск: node tools/en_apply.js <файл> [<файл> …]                                                     */
const fs=require('fs'), path=require('path'), vm=require('vm');
const ROOT=path.join(__dirname,'..'), D=path.join(ROOT,'src','js','data');
const errs=[];
const len=(id,f,s,a,b)=>{ if(typeof s!=='string') return errs.push(`${id}: ${f} — не строка`); const n=s.length; if(n<a||n>b) errs.push(`${id}: ${f} — ${n} знаков (нужно ${a}–${b})`); if(/"/.test(s)) errs.push(`${id}: ${f} — прямая кавычка "`) };
function checkQ(id,Q,lg){ if(!Array.isArray(Q)||Q.length<3||Q.length>5) return errs.push(`${id}: q(${lg}) — нужно 3–5 вопросов`);
  Q.forEach((x,k)=>{ const [q,o,a,ex]=x; len(id,`q${k}(${lg}).вопрос`,q,15,220); if(!Array.isArray(o)||o.length!==4) errs.push(`${id}: q${k}(${lg}) — нужно 4 варианта`); else o.forEach((v,j)=>len(id,`q${k}(${lg}).вариант${j}`,v,2,160));
    if(!(a>=0&&a<=3)) errs.push(`${id}: q${k}(${lg}) — номер верного ответа 0–3`); len(id,`q${k}(${lg}).пояснение`,ex,30,360) });
  const pos=Q.map(x=>x[2]); if(Q.length>=4&&new Set(pos).size<2) errs.push(`${id}: q(${lg}) — верный ответ всегда под одним номером`) }
function checkS(id,S){ len(id,'lead',S.lead,120,600); len(id,'hook',S.hook,100,600); len(id,'why',S.why,90,560);
  if(!Array.isArray(S.learn)||S.learn.length!==3) errs.push(`${id}: learn — ровно 3`); else S.learn.forEach((x,k)=>len(id,'learn'+k,x,25,170));
  if(!Array.isArray(S.s)||S.s.length<5||S.s.length>9) errs.push(`${id}: s — 5–9 разделов`); else S.s.forEach(([h,p],k)=>{ len(id,`s${k}.h`,h,3,60); len(id,`s${k}.p`,p,180,820) });
  if(!Array.isArray(S.err)||S.err.length!==4) errs.push(`${id}: err — ровно 4`); else S.err.forEach((x,k)=>len(id,'err'+k,x,20,190));
  if(S.cs){ ['title','before','after','result'].forEach(f=>len(id,'cs.'+f,S.cs[f],5,360)) }
  (S.viz||[]).forEach((v,k)=>{ if(!v.kind) errs.push(`${id}: viz${k} — нет kind`) });
  checkQ(id,S.q,'en') }
function checkX(id,X){ if(!Array.isArray(X.s)||X.s.length<4||X.s.length>7) errs.push(`${id}: ext.s — 4–7 разделов`); else X.s.forEach(([h,p],k)=>{ len(id,`ext.s${k}.h`,h,3,70); len(id,`ext.s${k}.p`,p,200,820) });
  if(X.walk){ len(id,'walk.title',X.walk.title,8,90); len(id,'walk.task',X.walk.task,80,480); (X.walk.steps||[]).forEach(([h,p],k)=>{ len(id,`walk${k}.h`,h,3,70); len(id,`walk${k}.p`,p,150,620) }) }
  (X.faq||[]).forEach(([q,a],k)=>{ len(id,`faq${k}.q`,q,10,140); len(id,`faq${k}.a`,a,150,620) }) }
const fmt=o=>JSON.stringify(o,null,1);
for(const f of process.argv.slice(2)){
  const id=path.basename(f).replace(/\.js$/,''); const m=/^([a-z-]+)-(\d+)-(\d+)$/.exec(id); if(!m){ errs.push(`${f}: имя файла должно быть id урока`); continue }
  const [,course,mo,n]=m; let S=null,X=null,Q=null;
  try{ vm.runInNewContext(fs.readFileSync(f,'utf8'),{S:o=>{S=o},X:o=>{X=o},Q:o=>{Q=o}},{filename:f}) }catch(e){ errs.push(`${id}: ошибка разбора — ${e.message}`); continue }
  /* верный вариант ставим на разные позиции (по кругу, сдвиг зависит от id) — одинаково в русских и английских вопросах */
  const h=[...id].reduce((a,c)=>a+c.charCodeAt(0),0)%4;
  const spread=Q0=>Array.isArray(Q0)?Q0.map((x,k)=>{ if(!Array.isArray(x)||!Array.isArray(x[1])||x[1].length!==4) return x; const [q,o,a,ex]=x; const t=(k+h)%4; const rest=o.filter((_,j)=>j!==a); rest.splice(t,0,o[a]); return [q,rest,t,ex] }):Q0;
  if(S&&S.q) S.q=spread(S.q); if(Q) Q=spread(Q);
  const before=errs.length; if(S) checkS(id,S); if(X) checkX(id,X); if(Q) checkQ(id,Q,'ru');
  if(errs.length>before) continue;
  const w=(dir,body)=>{ const p=path.join(D,dir,course,`${mo}-${n}.js`); fs.mkdirSync(path.dirname(p),{recursive:true}); fs.writeFileSync(p,body) };
  if(S) w('scripts-en',`/* English lesson script and theory: ${id} (translation of data/scripts/${course}/${mo}-${n}.js; q — check questions). */\nContent.script(${JSON.stringify(id)}, ${fmt(S)}, "en");\n`);
  if(X) w('ext-en',`/* English lesson continuation (+5 min): ${id} (translation of data/ext/${course}/${mo}-${n}.js). */\nContent.ext(${JSON.stringify(id)}, ${fmt(X)}, "en");\n`);
  if(Q){ const p=path.join(D,'scripts',course,`${mo}-${n}.js`); let src=fs.readFileSync(p,'utf8');
    src=src.replace(/,\n q: \[[\s\S]*?\n \]\n\}\);\s*$/,'\n});\n');                       // повторный запуск заменяет вопросы
    const body=' q: [\n'+Q.map(x=>'  '+JSON.stringify(x)).join(',\n')+'\n ]';
    if(!/\n\}\);\s*$/.test(src)){ errs.push(`${id}: не нашёл конец сценария в ${p}`); continue }
    src=src.replace(/\n\}\);\s*$/,',\n'+body+'\n});\n'); fs.writeFileSync(p,src) }
  console.log('ok',id,[S&&'script-en',X&&'ext-en',Q&&'q-ru'].filter(Boolean).join(' '));
}
if(errs.length){ console.log('ОШИБКИ:\n'+errs.join('\n')); process.exit(1) }
