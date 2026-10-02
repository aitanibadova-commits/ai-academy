/* =========================================================
   SysBanner — честно показываем, что недоступно, вместо «молча не работает».
   Локальный режим: страница открыта не внутри Claude (нет window.claude). Тогда:
     • нет облачной синхронизации — данные хранятся только в этом браузере;
     • наставник, тренажёр и симулятор отвечают в офлайн-режиме по материалам уроков, а не настоящей моделью;
     • видео и аудио уроков сохраняются только на этом устройстве.
   Баннер показывается вверху страниц (кроме урока), пока его не закроют; «Понятно» запоминается в этом браузере.
   ========================================================= */
const SysBanner={
  local:()=>!(window.claude&&window.claude.use),
  ok(){ try{ return localStorage.getItem('aia:localBannerOk')==='1' }catch(e){ return !!window.__localBannerOk } },
  mount(page){ if(!this.local()||this.ok()||page==='lesson') return; const m=$('#main'); if(!m||m.querySelector('.sys-banner')) return;
    m.insertAdjacentHTML('afterbegin',`<div class="wrap"><div class="sys-banner panel" role="status"><span class="sb-ico" aria-hidden="true">⌂</span><div class="sb-text"><b>${tx('Вы в локальном режиме','You are in local mode')}</b><span class="small t2">${tx('Облачная синхронизация и ответы настоящей модели AI недоступны. Данные хранятся только в этом браузере.','Cloud sync and real AI model answers are unavailable. Your data is stored only in this browser.')}</span></div><div class="row sb-btns"><button type="button" class="btn sm ghost" data-sb="more">${tx('Что это значит?','What does this mean?')}</button><button type="button" class="btn sm" data-sb="ok">${tx('Понятно','Got it')}</button></div></div></div>`);
    const box=m.querySelector('.sys-banner');
    box.querySelector('[data-sb=ok]').onclick=()=>{ try{ localStorage.setItem('aia:localBannerOk','1') }catch(e){ window.__localBannerOk=1 } box.parentElement.remove() };
    box.querySelector('[data-sb=more]').onclick=()=>openModal(`<h2 class="h3">${tx('Локальный режим','Local mode')}</h2>
      <p class="t2" style="margin-top:10px">${tx('Страница открыта не внутри Claude, поэтому часть возможностей недоступна. Всё остальное работает как обычно.','The page is not open inside Claude, so some features are unavailable. Everything else works as usual.')}</p>
      <b class="small" style="display:block;margin-top:16px">${tx('Недоступно','Unavailable')}</b><ul class="l7-list" style="margin-top:6px">
        <li>${tx('Облачная синхронизация между устройствами — прогресс, заметки и чаты хранятся только в этом браузере.','Cloud sync across devices — progress, notes and chats are stored only in this browser.')}</li>
        <li>${tx('Ответы настоящей модели: наставник, тренажёр и симулятор работают в офлайн-режиме по материалам уроков.','Real model answers: the tutor, trainer and simulator work offline from lesson materials.')}</li>
        <li>${tx('Облачное хранилище видео и аудио уроков — записи сохраняются только на этом устройстве.','Cloud storage for lesson video and audio — recordings are kept on this device only.')}</li></ul>
      <b class="small" style="display:block;margin-top:14px">${tx('Работает','Works')}</b><ul class="l7-list" style="margin-top:6px"><li>${tx('Все уроки, тесты, прогресс, план и заметки (заметки и чаты шифруются).','All lessons, tests, progress, plan and notes (notes and chats are encrypted).')}</li><li>${tx('Экспорт всех данных архивом.','Exporting all your data as an archive.')}</li></ul>
      <p class="small t2" style="margin-top:14px">${tx('Совет: если очистить данные браузера, прогресс пропадёт. Время от времени скачивайте архив: Кабинет → «Данные и приватность».','Tip: clearing browser data deletes your progress. Download an archive now and then: Account → “Data & privacy”.')}</p>
      <div class="row" style="justify-content:flex-end;margin-top:18px"><button type="button" class="btn primary" onclick="closeAll()">${tx('Понятно','Got it')}</button></div>`,tx('Локальный режим','Local mode')) }
};
