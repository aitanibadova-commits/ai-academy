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
  /* свой хостинг с письмами: почта ещё не подтверждена — короткая плашка в кабинете (можно закрыть до следующего входа) */
  verify(page){ if(typeof Auth==='undefined'||!Auth.user||!Auth.hosted||!Auth.mailOn||!Auth.mailOn()||Auth.verified()||window.__vbClosed||!['dashboard','account','plan','home'].includes(page)) return;
    const m=$('#main'); if(!m||m.querySelector('.verify-banner')) return; const em=Auth.platform&&Auth.platform.me&&Auth.platform.me.email||'';
    m.insertAdjacentHTML('afterbegin',`<div class="wrap"><div class="sys-banner verify-banner panel" role="status"><span class="sb-ico" aria-hidden="true">✉</span><div class="sb-text"><b>${$t('mail.banner')} ${esc(em)}</b></div><div class="row sb-btns"><button type="button" class="btn sm" data-vb="send">${$t('mail.resend')}</button><button type="button" class="btn sm ghost icon" data-vb="x" aria-label="✕">✕</button></div></div></div>`);
    const b=m.querySelector('.verify-banner'); b.querySelector('[data-vb=x]').onclick=()=>{ window.__vbClosed=1; b.parentElement.remove() };
    b.querySelector('[data-vb=send]').onclick=async e=>{ e.target.disabled=true; try{ await Auth.resendVerify(); toast($t('mail.resent')) }catch(x){ toast(x.code==='too_many'?$t('mail.too_many'):$t('host.server_error')); e.target.disabled=false } } },
  mount(page){ this.verify(page); if(!this.local()||this.ok()||page==='lesson') return; const m=$('#main'); if(!m||m.querySelector('.sys-banner')) return;
    m.insertAdjacentHTML('afterbegin',`<div class="wrap"><div class="sys-banner panel" role="status"><span class="sb-ico" aria-hidden="true">⌂</span><div class="sb-text"><b>${$t('sysbanne.you_are_in')}</b><span class="small t2">${$t('sysbanne.cloud_sync_and')}</span></div><div class="row sb-btns"><button type="button" class="btn sm ghost" data-sb="more">${$t('sysbanne.what_does_this')}</button><button type="button" class="btn sm" data-sb="ok">${$t('sysbanne.got_it')}</button></div></div></div>`);
    const box=m.querySelector('.sys-banner');
    box.querySelector('[data-sb=ok]').onclick=()=>{ try{ localStorage.setItem('aia:localBannerOk','1') }catch(e){ window.__localBannerOk=1 } box.parentElement.remove() };
    box.querySelector('[data-sb=more]').onclick=()=>openModal(`<h2 class="h3">${$t('sysbanne.local_mode')}</h2>
      <p class="t2" style="margin-top:10px">${$t('sysbanne.the_page_is')}</p>
      <b class="small" style="display:block;margin-top:16px">${$t('sysbanne.unavailable')}</b><ul class="l7-list" style="margin-top:6px">
        <li>${$t('sysbanne.cloud_sync_across')}</li>
        <li>${$t('sysbanne.real_model_answers')}</li>
        <li>${$t('sysbanne.cloud_storage_for')}</li></ul>
      <b class="small" style="display:block;margin-top:14px">${$t('sysbanne.works')}</b><ul class="l7-list" style="margin-top:6px"><li>${$t('sysbanne.all_lessons_tests')}</li><li>${$t('sysbanne.exporting_all_your')}</li></ul>
      <p class="small t2" style="margin-top:14px">${$t('sysbanne.tip_clearing_browser')}</p>
      <div class="row" style="justify-content:flex-end;margin-top:18px"><button type="button" class="btn primary" onclick="closeAll()">${$t('sysbanne.got_it')}</button></div>`,$t('sysbanne.local_mode')) }
};
