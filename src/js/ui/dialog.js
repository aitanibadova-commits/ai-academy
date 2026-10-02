/* =========================================================
   Dialog — подтверждения и ввод в стиле приложения вместо системных confirm()/prompt().
   Системные окна выбиваются из дизайна, плохо работают на телефоне, блокируют страницу
   и показывают пароль открытым текстом. Здесь — обычное модальное окно (openModal) с фокусом внутри.
   • await Dialog.confirm({title, text, ok, cancel, danger}) → true / false
   • await Dialog.prompt({title, text, label, value, placeholder, type, inputmode, autocomplete, ok, cancel}) → строка / null
   Закрытие крестиком, Esc или кликом мимо окна = «Отмена».
   ========================================================= */
const Dialog=(()=>{
  let pending=null;
  const finish=v=>{ const p=pending; pending=null; if(p) p(v) };
  /* окно закрыли не кнопкой (Esc, клик мимо, переход на другую страницу) — это «Отмена» */
  new MutationObserver(()=>{ if(pending&&!$('#modal').classList.contains('open')) finish(pending.cancelValue) }).observe($('#modal'),{attributes:true,attributeFilter:['class']});
  function open(html,label,cancelValue){ if(pending) finish(pending.cancelValue); return new Promise(res=>{ openModal(html,label); pending=v=>res(v); pending.cancelValue=cancelValue }) }
  const btns=(ok,cancel,danger)=>`<div class="row" style="justify-content:flex-end;gap:10px;margin-top:22px;flex-wrap:wrap"><button type="button" class="btn ghost" data-dlg="cancel">${esc(cancel)}</button><button type="${'submit'}" class="btn ${danger?'danger':'primary'}" data-dlg="ok">${esc(ok)}</button></div>`;
  function confirm({title,text='',ok=tx('Подтвердить','Confirm'),cancel=tx('Отмена','Cancel'),danger=false}){
    const p=open(`<form class="dlg" novalidate><h2 class="h3" id="dlgT">${esc(title)}</h2>${text?`<p class="t2" style="margin-top:10px">${esc(text)}</p>`:''}${btns(ok,cancel,danger)}</form>`,title,false);
    bind(()=>true); if(!danger) setTimeout(()=>$('#modalBody [data-dlg=ok]')?.focus(),70); return p }
  function prompt({title,text='',label='',value='',placeholder='',type='text',inputmode='',autocomplete='off',ok=tx('Сохранить','Save'),cancel=tx('Отмена','Cancel')}){
    const p=open(`<form class="dlg" novalidate><h2 class="h3">${esc(title)}</h2>${text?`<p class="t2" style="margin-top:10px">${esc(text)}</p>`:''}<label class="label" for="dlgIn" style="margin-top:16px">${esc(label||title)}</label><input class="input" id="dlgIn" type="${type}" value="${esc(value)}" placeholder="${esc(placeholder)}" autocomplete="${autocomplete}" ${inputmode?`inputmode="${inputmode}"`:''} enterkeyhint="done" autofocus><p class="field-err" id="dlgErr" role="alert"></p>${btns(ok,cancel,false)}</form>`,title,null);
    bind(()=>{ const v=$('#dlgIn').value; if(!v.trim()){ $('#dlgErr').textContent=tx('Заполните поле','Please fill this in'); $('#dlgIn').setAttribute('aria-invalid','true'); $('#dlgIn').focus(); return undefined } return v }); return p }
  function bind(getValue){ const f=$('#modalBody form.dlg'); if(!f) return;
    f.onsubmit=e=>{ e.preventDefault(); const v=getValue(); if(v===undefined) return; const p=pending; pending=null; closeAll(); p&&p(v) };
    $('[data-dlg=cancel]',f).onclick=()=>{ closeAll() } }
  return { confirm, prompt };
})();
