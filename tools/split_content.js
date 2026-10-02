// Этап 2: старые 4 источника контента (PRO, PRO_EN, PRO_X/PRO_X_EN, NARR/NARR_EN) → один файл на урок с обоими языками.
// node tools/split_content.js  (запускать из корня проекта; читает src/js/data/content/*.js, пишет src/js/data/lessons/**)
const fs=require('fs'), path=require('path'), vm=require('vm');
const R=path.join(__dirname,'..','src','js');
const old=['pro.ru.1','pro.ru.2','pro.ru.3','pro.en.1','pro.en.2','pro.en.3','pro-x','narr'].map(f=>path.join(R,'data/content',f+'.js'));
const C=require('./content_eval.js')(old);
const ctx={window:{},console}; vm.createContext(ctx); vm.runInContext(fs.readFileSync(path.join(R,'data/catalog.js'),'utf8')+';this.__L=LESSONS;',ctx);
const byTitle={}; Object.values(ctx.__L).forEach(l=>{ if(l.course==='ai-foundations') byTitle[l.title]=l });

const IDENT=/^[A-Za-z_$][\w$]*$/;
const key=k=>IDENT.test(k)?k:JSON.stringify(k);
// Читаемая запись: верхние уровни — по строке на поле, глубже — компактно (как в исходниках).
function lit(v,depth,ind){
  if(v===null||typeof v!=='object') return JSON.stringify(v);
  const pad=' '.repeat(ind+1);
  if(Array.isArray(v)){
    if(depth<=0||v.every(x=>x===null||typeof x!=='object')) return '['+v.map(x=>lit(x,0,0)).join(',')+']';
    return '[\n'+v.map(x=>pad+lit(x,depth-1,ind+1)).join(',\n')+'\n'+' '.repeat(ind)+']';
  }
  const ks=Object.keys(v);
  if(depth<=0) return '{'+ks.map(k=>key(k)+':'+lit(v[k],0,0)).join(',')+'}';
  return '{\n'+ks.map(k=>pad+key(k)+': '+lit(v[k],depth-1,ind+1)).join(',\n')+'\n'+' '.repeat(ind)+'}';
}
const out=path.join(R,'data/lessons/ai-foundations'); fs.mkdirSync(out,{recursive:true});
const index=[];
for(const title of Object.keys(C.PRO)){
  const L=byTitle[title]; if(!L) throw new Error('no lesson for '+title);
  const short=L.id.replace('ai-foundations-','');
  const enTitle=(C.PRO_EN[title]&&C.PRO_EN[title].title)||'';
  const body={ru:C.PRO[title],en:C.PRO_EN[title],x:C.PRO_X[title],x_en:C.PRO_X_EN[title],narr:C.NARR[title],narr_en:C.NARR_EN[title]};
  const src=`/* Урок ${L.id} · «${title}»${enTitle?' / «'+enTitle+'»':''}
   Весь контент урока на двух языках в одном месте:
     ru / en          — основа: lead, разделы s, кейс cs, ошибки err, шаблон tpl, лабораторная lab, тест q, видео…
     x / x_en         — расширенный контент: углублённые разделы, микро-проверки, подкаст, медленный режим, визуалы слайдов
     narr / narr_en   — сценарии озвучки слайдов (*ударение*, // пауза, ~медленно~)
   Файл подгружается лениво (Content.ensure), когда урок открывают или когда нужен поиск/наставник по всем урокам. */
Content.lesson(${JSON.stringify(title)}, ${lit(body,3,0)});
`;
  const file=`data/lessons/ai-foundations/${short}.js`;
  fs.writeFileSync(path.join(R,file),src); index.push([title,L.id,file]);
}
fs.writeFileSync(path.join(__dirname,'lesson_files.json'),JSON.stringify(index,null,1));
console.log('lessons',index.length);
