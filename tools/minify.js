/* Сжатие кода для сайта (dist/web и hosted/site): убираются комментарии и пробелы, локальные имена укорачиваются.
   Глобальные имена (Vault, Store, Router…) не трогаются — файлы подключаются обычными <script> и видят друг друга.
   Запуск: node tools/minify.js <папка js> — сжимает все .js в папке на месте. Нет esbuild — выходит с кодом 3 (сборка идёт без сжатия). */
const fs=require('fs'), path=require('path'); let esb; try{ esb=require('esbuild') }catch(e){ process.exit(3) }
const dir=process.argv[2]; let a=0, b=0, n=0;
(function walk(d){ for(const f of fs.readdirSync(d)){ const p=path.join(d,f); if(fs.statSync(p).isDirectory()) walk(p); else if(f.endsWith('.js')){
  const src=fs.readFileSync(p,'utf8'); const out=esb.transformSync(src,{minify:true,legalComments:'none',charset:'utf8',target:'es2020'}).code; fs.writeFileSync(p,out); a+=src.length; b+=out.length; n++ } } })(dir);
console.log(`minify: ${n} файлов, ${Math.round(a/1024)} → ${Math.round(b/1024)} КБ`);
