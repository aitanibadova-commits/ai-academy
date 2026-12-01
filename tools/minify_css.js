/* Сжатие CSS, который встраивается в страницы (styles.css → <style> в index.html / m.html / однофайловой версии).
   esbuild без понижения синтаксиса: убирает пробелы и комментарии, укорачивает цвета и числа (≈ −14 % после gzip).
   node tools/minify_css.js <вход.css> <выход.css>; нет esbuild — копирует как есть (код 3). */
const fs=require('fs'); const [,,src,dst]=process.argv; const css=fs.readFileSync(src,'utf8'); let esb;
try{ esb=require('esbuild') }catch(e){ fs.writeFileSync(dst,css); process.exit(3) }
const out=esb.transformSync(css,{loader:'css',minify:true,legalComments:'none',charset:'utf8',target:'esnext'}).code;
fs.writeFileSync(dst,out); console.log(`css: ${Math.round(css.length/1024)} → ${Math.round(out.length/1024)} КБ`);
