/* ---------- Nav auth area ---------- */
function renderNavAuth(){ const u=Auth.user; const box=$('#navAuth'); if(!box) return; const lb=$('#langBtn'); if(lb) lb.textContent=prefLang().toUpperCase();
  const st={saved:['ok','Сохранено в облаке'],saving:['warn','Сохраняем…'],offline:['err','Нет связи — повторим автоматически'],local:['muted','Данные на этом устройстве']}[Vault.status]||['muted',''];
  box.innerHTML=u?`<span class="sync-dot ${st[0]}" title="${st[1]}" aria-label="${st[1]}"></span><button class="avatar" data-act="userMenu" aria-label="Меню профиля" aria-haspopup="true" style="overflow:hidden;padding:0">${u.avatar?`<img src="${esc(u.avatar)}" alt="" width="34" height="34" style="object-fit:cover">`:esc((Store.get().name||u.name||'?')[0].toUpperCase())}</button><a href="${Store.get().plan?'#/plan':'#/onboarding'}" class="btn primary start magnetic" style="height:38px">${Store.get().plan?'Мой план':'Собрать план'}</a>`
    :`<a href="#/login" class="btn ghost" style="height:38px">Войти</a><a href="#/signup" class="btn primary start magnetic" style="height:38px">Регистрация</a>`;
  const n=notifications().length; const dot=$('#notifDot'); if(dot) dot.hidden=!n||Store.get().notifsSeen===today()+':'+n; Phys.scan(box) }

