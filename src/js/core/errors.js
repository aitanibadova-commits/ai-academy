/* =========================================================
   ErrorLog — единый журнал ошибок и «предохранитель» отрисовки страниц.
   Зачем: раньше ошибка в одном модуле молча ломала половину приложения
   (белый экран или кнопка, которая «ничего не делает»).
   Как работает:
   • ErrorLog.add(where, err, {warn}) — пишет ошибку (warn: некритичный сбой — облако, хранилище, медиа) в журнал (последние 60 записей) и в console.error
     с контекстом «где случилось». Журнал переживает перезагрузку (localStorage «aia:errors»),
     его видно в «Кабинет → Настройки → Диагностика».
   • Необработанные ошибки и отклонённые промисы ловятся глобально — пользователь видит короткое
     уведомление «Действие не выполнено», а не тишину (не чаще раза в 8 секунд).
   • ErrorLog.crash(where, err) — экран «Что-то сломалось» в #main с кнопками
     «Перезагрузить» и «На главную». Вызывается роутером, если страница не отрисовалась.
   Инвариант: сам журнал никогда не бросает исключений (всё обёрнуто в try/catch).
   Тексты экрана ошибки намеренно записаны здесь, а не в словарях i18n: экран должен работать, даже если словари не загрузились.
   В журнал не попадают пароли и тексты пользователя — только сообщение и стек ошибки.
   ========================================================= */
const ErrorLog=(()=>{
  const KEY='aia:errors', MAX=60; let list=[], lastToast=0; const subs=new Set();
  try{ list=JSON.parse(localStorage.getItem(KEY)||'[]') }catch(e){ list=[] }
  const persist=()=>{ try{ localStorage.setItem(KEY,JSON.stringify(list.slice(-MAX))) }catch(e){ /* хранилище недоступно (приватный режим) — журнал живёт только в памяти */ } };
  const msgOf=err=>err==null?'unknown':typeof err==='string'?err:(err.message||String(err));
  const tr=(ru,en)=>typeof tx==='function'?tx(ru,en):ru;
  // шум, который не является ошибкой приложения
  const NOISE=/ResizeObserver loop|^Script error\.?$|AbortError|The play\(\) request was interrupted|NotAllowedError: play\(\)/;
  function add(where,err,opts={}){
    try{
      const message=msgOf(err); if(NOISE.test(message)) return null;
      const rec={t:Date.now(),where:String(where||'app'),message:message.slice(0,500),stack:String(err&&err.stack||'').split('\n').slice(0,6).join('\n').slice(0,1200),page:document.body&&document.body.dataset.page||'',route:(location.hash||'').split('?')[0].slice(0,80)};
      if(opts.warn) rec.level='warn'; /* уровень — до сохранения, иначе после перезагрузки предупреждение выглядит как ошибка */
      const prev=list[list.length-1];
      if(prev&&prev.message===rec.message&&prev.where===rec.where&&rec.t-prev.t<2000){ prev.n=(prev.n||1)+1; prev.t=rec.t } else list.push(rec);
      if(list.length>MAX) list=list.slice(-MAX); persist();
      if(opts.warn){ console.warn('[AI Academy]',rec.where+':',err) } else console.error('[AI Academy]',rec.where+':',err);
      subs.forEach(f=>{ try{ f(rec) }catch(e){ /* сам журнал ошибок никогда не должен ломать приложение */ } });
      if(opts.notify&&Date.now()-lastToast>8000&&typeof toast==='function'){ lastToast=Date.now(); try{ toast(tr('Действие не выполнено из-за ошибки — она записана в «Диагностику».','That action failed — the error was saved to “Diagnostics”.')) }catch(e){ /* сам журнал ошибок никогда не должен ломать приложение */ } }
      return rec;
    }catch(e){ return null }
  }
  function crash(where,err){
    add(where,err);
    try{
      const main=document.getElementById('main'); if(!main) return;
      main.innerHTML=`<div class="wrap" style="padding:72px 0;max-width:640px"><div class="card" role="alert" style="padding:32px">
        <div class="kick">${tr('Ошибка','Error')}</div><h1 class="h2" style="margin:8px 0 10px">${tr('Что-то сломалось','Something broke')}</h1>
        <p class="muted">${tr('Мы записали ошибку. Ваши данные сохранены — попробуйте перезагрузить страницу или вернуться на главную.','We’ve logged the error. Your data is safe — try reloading the page or going back home.')}</p>
        <div class="row" style="gap:10px;margin-top:20px;flex-wrap:wrap"><button class="btn primary" type="button" id="crashReload">${tr('Перезагрузить','Reload')}</button><a class="btn ghost" href="#/" id="crashHome">${tr('На главную','Go home')}</a></div>
        <details style="margin-top:18px"><summary class="small muted">${tr('Технические подробности','Technical details')}</summary><pre class="small" style="white-space:pre-wrap;margin-top:8px">${String(msgOf(err)).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))}</pre></details>
      </div></div>`;
      const r=document.getElementById('crashReload'); r&&(r.onclick=()=>location.reload());
      const h=document.getElementById('crashHome'); h&&(h.onclick=e=>{ if(location.hash==='#/'||location.hash===''){ e.preventDefault(); try{ Router.render() }catch(x){ location.reload() } } });
      main.focus&&main.focus({preventScroll:true});
    }catch(e){ /* сам журнал ошибок никогда не должен ломать приложение */ }
  }
  addEventListener('error',e=>{ if(e&&e.error!==undefined||e.message) add('window',e.error||e.message,{notify:true}) });
  addEventListener('unhandledrejection',e=>{ add('promise',e.reason,{notify:true}) });
  // если после загрузки #main пуст, а ошибки были — показываем экран ошибки вместо белой страницы
  addEventListener('load',()=>setTimeout(()=>{ try{ const m=document.getElementById('main'); if(m&&!m.children.length&&list.some(r=>r.t>performance.timeOrigin)) crash('boot',list[list.length-1].message) }catch(e){ /* сам журнал ошибок никогда не должен ломать приложение */ } },2500));
  return { add, crash, list:()=>list.slice(), clear(){ list=[]; persist(); subs.forEach(f=>{ try{ f(null) }catch(e){ /* сам журнал ошибок никогда не должен ломать приложение */ } }) }, on(f){ subs.add(f); return ()=>subs.delete(f) } };
})();
