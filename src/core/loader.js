/* core/loader.js — Загрузка модулей по требованию (контент уроков, данные разделов, код страниц).
   Модуль — обычный скрипт: после загрузки его объявления видны всему приложению.
   В сборке «один файл» модули лежат в странице как <script type="text/plain" data-module="путь">
   и запускаются без сети; в сборке «несколько файлов» скачиваются с сервера. Каждый модуль — один раз. */
const Loader={
  jobs:{}, done:new Set(),
  /* load(path) → Promise: модуль подключён. При ошибке сети задача забывается — можно повторить. */
  load(path){ if(this.jobs[path]) return this.jobs[path];
    return this.jobs[path]=new Promise((res,rej)=>{
      const ok=()=>{ this.done.add(path); res() };
      const s=document.createElement('script'); const inl=document.querySelector(`script[type="text/plain"][data-module="${path}"]`);
      if(inl){ s.textContent=inl.textContent; inl.remove(); document.body.appendChild(s); ok(); return }
      s.src=path; s.onload=ok; s.onerror=()=>{ delete this.jobs[path]; s.remove(); rej(new Error(tx('Не удалось загрузить','Could not load')+' '+path)) };
      document.body.appendChild(s) }) },
  /* all(paths) → Promise, или null, если всё уже загружено (тогда страницу можно рисовать сразу) */
  all(paths){ const p=paths.filter(x=>!this.done.has(x)); return p.length?Promise.all(p.map(x=>this.load(x))):null }
};
