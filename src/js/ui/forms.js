/* =========================================================
   Формы: подсказки для мобильной клавиатуры и связи для экранных читалок — для всех полей приложения сразу.
   • enterkeyhint — что написано на кнопке Enter на телефоне: «Далее» между полями формы, «Готово»/«Войти» на последнем,
     «Поиск» в поисковых полях, «Отправить» в чатах; в многострочных полях Enter — новая строка.
   • email: клавиатура с @, без автозаглавной и автозамены; пароли: без автозаглавной и проверки орфографии.
   • aria-describedby: поле связано со своим текстом ошибки (#e-<name>) и подсказкой — читалка зачитает их вместе с полем.
   Работает для полей, которые появляются в любой момент (наблюдение за DOM, не чаще кадра).
   ========================================================= */
const FormA11y=(()=>{
  const TEXTY='input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=file]):not([type=hidden]):not([type=color]),textarea';
  function enhance(el){ if(el.__fa) return; el.__fa=1; const t=(el.getAttribute('type')||'').toLowerCase(), id=(el.id||'')+' '+(el.name||'');
    if(!el.hasAttribute('enterkeyhint')){ let h;
      if(t==='search'||/search/i.test(id)||el.matches('[data-qsearch]')) h='search';
      else if(el.closest('.composer')||el.matches('[data-c=in]')) h='send';
      else if(el.tagName==='TEXTAREA') h='enter';
      else { const f=el.form; if(f){ const all=[...f.querySelectorAll(TEXTY)].filter(x=>x.tagName!=='TEXTAREA'); h=all[all.length-1]===el?'go':'next' } else h='done' }
      el.setAttribute('enterkeyhint',h) }
    if(t==='email'){ el.inputMode||el.setAttribute('inputmode','email'); el.setAttribute('autocapitalize','off'); el.setAttribute('spellcheck','false') }
    if(t==='password'){ el.setAttribute('autocapitalize','off'); el.setAttribute('spellcheck','false') }
    const ids=(el.getAttribute('aria-describedby')||'').split(/\s+/).filter(Boolean);
    const key=el.name||(el.id||'').replace(/^f(?=[A-Z])/,'').toLowerCase(); const err=key&&document.getElementById('e-'+key);
    if(err&&!ids.includes(err.id)) ids.push(err.id);
    const hint=el.parentElement&&el.parentElement.querySelector(':scope > .hint, :scope > .field-hint'); if(hint){ if(!hint.id) hint.id='h-'+Math.random().toString(36).slice(2,8); if(!ids.includes(hint.id)) ids.push(hint.id) }
    if(ids.length) el.setAttribute('aria-describedby',ids.join(' ')) }
  const run=()=>document.querySelectorAll(TEXTY).forEach(enhance);
  let raf=0; new MutationObserver(()=>{ if(raf) return; raf=requestAnimationFrame(()=>{ raf=0; run() }) }).observe(document.documentElement,{childList:true,subtree:true}); run();
  return {run};
})();
