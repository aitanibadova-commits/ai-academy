/* ==== data/i18n/auth.js ==== */
/* Тексты интерфейса — группа «auth».
   Ключ → [русский, английский]. Нет английского — показывается русский (как и раньше).
   Используются в коде через $t('ключ'); язык — тот же, что у tx(): язык урока/курса (CUR_LANG). */
I18N.add({
 "auth.registraciya_celi_lich":["Регистрация → цели → личный план → курс"],
 "auth.ves_progress_zametki":["Весь прогресс, заметки, файлы и история с наставником сохраняются в вашем аккаунте автоматически."],
 "auth.ne_menee_8":["Не менее 8 символов"],
 "auth.bukvy":["Буквы"],
 "auth.cifry":["Цифры"],
 "auth.zaglavnaya_i_strochnay":["Заглавная и строчная буква"],
 "auth.ne_ugadyvaetsya_ne":["Не угадывается: не меньше 40 бит энтропии"],
 "auth.p_class_xs":["<p class=\"xs muted\" style=\"margin-top:12px\">🔒 Данные хранятся в вашем приватном облачном разделе и доступны на любом устройстве после входа. Пароль хранится только в виде защищённого хэша.</p>"],
 "auth.p_class_xs_2":["<p class=\"xs muted\" style=\"margin-top:12px\">Эта копия открыта вне среды Claude: аккаунт и данные хранятся в этом браузере.</p>"],
 "auth.u_vas_uzhe":["У вас уже есть аккаунт"],
 "auth.na_etom_vhode":["На этом входе зарегистрирован аккаунт"],
 "auth.voyti":["Войти"],
 "auth.zabyli_parol":["Забыли пароль?"],
 "auth.sozdat_akkaunt":["Создать аккаунт"],
 "auth.uzhe_zaregistrirovany":["Уже зарегистрированы?"],
 "auth.imya_i_familiya":["Имя и фамилия"],
 "auth.parol":["Пароль"],
 "auth.pokazat_parol":["Показать пароль"],
 "auth.pokazat":["Показать"],
 "auth.povtorite_parol":["Повторите пароль"],
 "auth.zapomnit_menya_na":["Запомнить меня на этом устройстве"],
 "auth.prinimayu_usloviya_isp":["Принимаю условия использования и политику конфиденциальности"],
 "auth.vhod":["Вход"],
 "auth.net_akkaunta":["Нет аккаунта?"],
 "auth.zaregistrirovatsya":["Зарегистрироваться"],
 "auth.zapomnit_menya":["Запомнить меня"],
 "auth.vash_progress_nayden":["Ваш прогресс найден, но для аккаунта ещё не задан пароль."],
 "auth.zadat_parol":["Задать пароль"],
 "auth.vosstanovlenie_parolya":["Восстановление пароля"],
 "auth.ko_vhodu":["Ко входу"],
 "auth.dlya_etogo_vhoda":["Для этого входа аккаунт ещё не создан."],
 "auth.v_etoy_kopii":["В этой копии аккаунты хранятся в браузере, а отправка писем не подключена, поэтому пароль восстановить нельзя."],
 "auth.lichnost_podtverzhdena":["Личность подтверждена вашим входом в Claude — письмо не нужно"],
 "auth.novyy_parol":["Новый пароль"],
 "auth.sohranit_i_voyti":["Сохранить и войти"],
 "auth.zadayte_parol":["Задайте пароль"],
 "auth.vash_akkaunt":["Ваш аккаунт"],
 "auth.label_class_label":["<label class=\"label\" for=\"rEmail\">Email для входа</label><input class=\"input\" id=\"rEmail\" type=\"email\" autocomplete=\"email\" required><p class=\"field-err\" id=\"e-remail\"></p>"],
 "auth.label_class_label_2":["<label class=\"label\" for=\"rKey\">Ключ восстановления (для зашифрованных заметок, чатов и файлов)</label><input class=\"input\" id=\"rKey\" autocomplete=\"off\" placeholder=\"XXXX-XXXX-XXXX-XXXX-XXXX-XXXX\"><p class=\"xs muted\" style=\"margin:4px 0 0\">Без ключа доступ к аккаунту вернётся, но ранее зашифрованные данные открыть будет нельзя.</p>"],
 "auth.dobro_pozhalovat":["Добро пожаловать,"],
 "auth.vvedite_email":["Введите email."],
 "auth.parol_slishkom_prostoy":["Пароль слишком простой или угадываемый: минимум 8 символов, буквы и цифры, без «qwerty», «12345» и повторов."],
 "auth.paroli_ne_sovpadayut":["Пароли не совпадают."],
 "auth.parol_sohranen":["Пароль сохранён"],
 "auth.ne_udalos_sohranit":["Не удалось сохранить пароль."],
 "auth.vvedite_imya_tak":["Введите имя — так к вам будет обращаться наставник."],
 "auth.vvedite_email_v":["Введите email в формате name@example.com."],
 "auth.proverit_parol_po":["Проверить пароль по базе утечек не удалось — сервис недоступен. Регистрация продолжена."],
 "auth.etot_parol_vstrechalsy":["Этот пароль встречался в утечках данных ("],
 "auth.raz_pridumayte_drugoy":["раз). Придумайте другой."],
 "auth.nuzhno_prinyat_usloviy":["Нужно принять условия, чтобы продолжить."],
 "auth.vvedite_parol":["Введите пароль."],
 "auth.sozdaem_akkaunt":["Создаём аккаунт…"],
 "auth.vhodim":["Входим…"],
 "auth.kod_dvuhfaktornoy_zasc":["Код двухфакторной защиты"],
 "auth.6_cifr_iz":["6 цифр из приложения или резервный код"],
 "auth.ne_poluchilos_poprobuy":["Не получилось. Попробуйте ещё раз."]
});
/* ==== pages/auth.js ==== */
/* ---------- Регистрация / вход / восстановление ---------- */
function authShell(inner,stage){ return `<div class="wrap">${stage?setupBar(stage):''}<div class="auth">
  <div class="auth-form panel">${inner}</div>
  <div class="auth-stage" aria-hidden="true"><div class="stage-fallback"></div><div class="stage3d" id="stage3d"></div>
    <div class="stage-copy" data-float="5"><p class="display" style="font-size:clamp(1.3rem,2.2vw,1.8rem);line-height:1.2">${$t('auth.registraciya_celi_lich')}</p><p class="small t2" style="margin-top:10px;max-width:36ch">${$t('auth.ves_progress_zametki')}</p></div></div>
</div></div>` }
const pwRules=`<ul class="pw-rules" aria-live="polite"><li data-r="len">${$t('auth.ne_menee_8')}</li><li data-r="let">${$t('auth.bukvy')}</li><li data-r="num">${$t('auth.cifry')}</li><li data-r="mix">${$t('auth.zaglavnaya_i_strochnay')}</li><li data-r="ent">${$t('auth.ne_ugadyvaetsya_ne')}</li></ul>`;
const storeNote=()=>Auth.hosted?$t('host.store_note'):Auth.platform?$t('auth.p_class_xs'):$t('auth.p_class_xs_2');
Pages.signup=(q)=>{ if(!Auth.isReady) return authShell('<div class="skeleton" style="height:320px"></div>',1);
  const nx=q.get('next')?'?next='+encodeURIComponent(q.get('next')):'';
  if(Auth.platform&&Auth.platform.account) return authShell(`<h1 class="h2">${$t('auth.u_vas_uzhe')}</h1><p class="t2" style="margin:10px 0 18px">${$t('auth.na_etom_vhode')} <b>${esc(Auth.platform.account.email)}</b>.</p><a class="btn primary lg" style="width:100%" href="#/login${nx}">${$t('auth.voyti')}</a><p class="small muted" style="margin-top:14px"><a href="#/reset" style="color:var(--ice)">${$t('auth.zabyli_parol')}</a></p>`,1);
  return authShell(`<h1 class="h2">${$t('auth.sozdat_akkaunt')}</h1><p class="muted small" style="margin:8px 0 20px">${$t('auth.uzhe_zaregistrirovany')} <a href="#/login${nx}" style="color:var(--ice)">${$t('auth.voyti')}</a></p>
  <form id="authForm" novalidate>
    <label class="label" for="fName">${$t('auth.imya_i_familiya')}</label><input class="input" id="fName" name="name" autocomplete="name" required><p class="field-err" id="e-name"></p>
    <label class="label" for="fEmail">Email</label><input class="input" id="fEmail" name="email" type="email" autocomplete="email" required><p class="field-err" id="e-email"></p>
    <label class="label" for="fPw">${$t('auth.parol')}</label><div class="pw"><input class="input" id="fPw" name="password" type="password" autocomplete="new-password" required><button type="button" class="btn sm ghost" data-act="pwToggle" aria-label="${$t('auth.pokazat_parol')}">${$t('auth.pokazat')}</button></div>
    <div class="pw-meter" aria-hidden="true"><i></i><i></i><i></i><i></i></div>${pwRules}<p class="field-err" id="e-password"></p>
    <label class="label" for="fPw2">${$t('auth.povtorite_parol')}</label><input class="input" id="fPw2" name="password2" type="password" autocomplete="new-password" required><p class="field-err" id="e-password2"></p>
    <label class="check"><input type="checkbox" id="fRemember" checked> <span class="small t2">${$t('auth.zapomnit_menya_na')}</span></label>
    <label class="check"><input type="checkbox" id="fTerms"> <span class="small t2">${$t('auth.prinimayu_usloviya_isp')}</span></label><p class="field-err" id="e-terms"></p>
    <button class="btn primary lg" style="width:100%;margin-top:10px" type="submit" id="authBtn">${$t('auth.sozdat_akkaunt')}</button>
  </form>${storeNote()}`,1) };
Pages.login=(q)=>{ if(!Auth.isReady) return authShell('<div class="skeleton" style="height:240px"></div>');
  const nx=q.get('next')?'?next='+encodeURIComponent(q.get('next')):''; const legacy=Auth.platform&&!Auth.platform.account&&Auth.platform.legacy;
  return authShell(`<h1 class="h2">${$t('auth.vhod')}</h1><p class="muted small" style="margin:8px 0 20px">${$t('auth.net_akkaunta')} <a href="#/signup${nx}" style="color:var(--ice)">${$t('auth.zaregistrirovatsya')}</a></p>
  ${legacy?`<div class="callout small" style="margin-bottom:14px">${$t('auth.vash_progress_nayden')} <a href="#/reset" style="color:var(--ice)">${$t('auth.zadat_parol')}</a></div>`:''}
  <form id="authForm" novalidate>
    <label class="label" for="fEmail">Email</label><input class="input" id="fEmail" name="email" type="email" autocomplete="email" value="${esc(Auth.platform?.account?.email||'')}" required><p class="field-err" id="e-email"></p>
    <div class="row between"><label class="label" for="fPw" style="margin:12px 0 6px">${$t('auth.parol')}</label><a href="#/reset" class="xs" style="color:var(--ice)">${$t('auth.zabyli_parol')}</a></div>
    <div class="pw"><input class="input" id="fPw" name="password" type="password" autocomplete="current-password" required><button type="button" class="btn sm ghost" data-act="pwToggle" aria-label="${$t('auth.pokazat_parol')}">${$t('auth.pokazat')}</button></div><p class="field-err" id="e-password"></p>
    <label class="check"><input type="checkbox" id="fRemember" checked> <span class="small t2">${$t('auth.zapomnit_menya')}</span></label>
    <button class="btn primary lg" style="width:100%;margin-top:10px" type="submit" id="authBtn">${$t('auth.voyti')}</button>
  </form>${storeNote()}`) };
Pages.reset=(q)=>{ if(!Auth.isReady) return authShell('<div class="skeleton" style="height:240px"></div>');
  const t=q&&q.get&&q.get('t'), mode=q&&q.get&&q.get('mode');
  const pwFields=`<label class="label" for="fPw">${$t('auth.novyy_parol')}</label><div class="pw"><input class="input" id="fPw" type="password" autocomplete="new-password" required><button type="button" class="btn sm ghost" data-act="pwToggle" aria-label="${$t('auth.pokazat_parol')}">${$t('auth.pokazat')}</button></div>
    <div class="pw-meter" aria-hidden="true"><i></i><i></i><i></i><i></i></div>${pwRules}
    <label class="label" for="fPw2">${$t('auth.povtorite_parol')}</label><input class="input" id="fPw2" type="password" autocomplete="new-password" required><p class="field-err" id="e-reset"></p>`;
  /* свой хостинг + письма: новый пароль по ссылке из письма */
  if(Auth.hosted&&t) return authShell(`<h1 class="h2">${$t('mail.new_pw_title')}</h1><p class="small t2" style="margin:8px 0 14px">${$t('mail.enc_warn')}</p>
  <form id="linkForm" novalidate><label class="label" for="rKey">${$t('mail.key_optional')}</label><input class="input" id="rKey" autocomplete="off" spellcheck="false" autocapitalize="characters" placeholder="XXXX-XXXX-XXXX-XXXX-XXXX-XXXX">
    ${pwFields}<button class="btn primary lg" style="width:100%;margin-top:10px" type="submit">${$t('auth.sohranit_i_voyti')}</button></form>
  <div class="row" style="margin-top:12px"><a class="btn ghost sm" href="#/login">${$t('auth.ko_vhodu')}</a></div>`);
  /* свой хостинг + письма: «Забыли пароль?» — ссылка на почту */
  if(Auth.hosted&&Auth.mailOn()&&mode!=='key') return authShell(`<h1 class="h2">${$t('auth.vosstanovlenie_parolya')}</h1><p class="small t2" style="margin:8px 0 18px">${$t('mail.forgot_intro')}</p>
  <form id="forgotForm" novalidate><label class="label" for="rEmail">Email</label><input class="input" id="rEmail" type="email" autocomplete="email" inputmode="email" required><p class="field-err" id="e-remail"></p>
    <button class="btn primary lg" style="width:100%;margin-top:10px" type="submit" id="forgotBtn">${$t('mail.send_link')}</button><p class="small" id="forgotOk" role="status" style="margin-top:12px"></p></form>
  <div class="row" style="margin-top:12px;gap:8px;flex-wrap:wrap"><a class="btn ghost sm" href="#/reset?mode=key">${$t('mail.have_key')}</a><a class="btn ghost sm" href="#/login">${$t('auth.ko_vhodu')}</a></div>`);
  /* свой хостинг без писем (или выбран ключ): личность подтверждает ключ восстановления, который выдаётся при регистрации */
  if(Auth.hosted) return authShell(`<h1 class="h2">${$t('auth.vosstanovlenie_parolya')}</h1><p class="small t2" style="margin:8px 0 18px">${$t('host.reset_intro')}</p>
  <form id="resetForm" novalidate>${$t('auth.label_class_label')}
    <label class="label" for="rKey">${$t('host.recovery_key')}</label><input class="input" id="rKey" autocomplete="off" spellcheck="false" autocapitalize="characters" placeholder="XXXX-XXXX-XXXX-XXXX-XXXX-XXXX" required><p class="field-err" id="e-rkey"></p>
    <label class="label" for="fPw">${$t('auth.novyy_parol')}</label><div class="pw"><input class="input" id="fPw" type="password" autocomplete="new-password" required><button type="button" class="btn sm ghost" data-act="pwToggle" aria-label="${$t('auth.pokazat_parol')}">${$t('auth.pokazat')}</button></div>
    <div class="pw-meter" aria-hidden="true"><i></i><i></i><i></i><i></i></div>${pwRules}
    <label class="label" for="fPw2">${$t('auth.povtorite_parol')}</label><input class="input" id="fPw2" type="password" autocomplete="new-password" required><p class="field-err" id="e-reset"></p>
    <button class="btn primary lg" style="width:100%;margin-top:10px" type="submit">${$t('auth.sohranit_i_voyti')}</button></form>
  <p class="xs muted" style="margin-top:14px">${Auth.mailOn()?$t('mail.no_key_mail'):$t('host.reset_no_key')}</p><div class="row" style="margin-top:10px;gap:8px;flex-wrap:wrap">${Auth.mailOn()?`<a class="btn ghost sm" href="#/reset">${$t('mail.use_email')}</a>`:''}<a class="btn ghost sm" href="#/login">${$t('auth.ko_vhodu')}</a></div>`);
  if(!Auth.canReset()) return authShell(`<h1 class="h2">${$t('auth.vosstanovlenie_parolya')}</h1><p class="t2" style="margin:10px 0">${Auth.platform?$t('auth.dlya_etogo_vhoda'):$t('auth.v_etoy_kopii')}</p><div class="row" style="margin-top:14px"><a class="btn primary" href="#/signup">${$t('auth.zaregistrirovatsya')}</a><a class="btn ghost" href="#/login">${$t('auth.ko_vhodu')}</a></div>`);
  const acc=Auth.platform.account; return authShell(`<h1 class="h2">${acc?$t('auth.novyy_parol'):$t('auth.zadayte_parol')}</h1>
  <div class="sso-card"><img src="${esc(Auth.platform.me.avatarUrl)}" alt="" width="40" height="40" style="border-radius:50%"><div><b class="small" style="display:block">${esc(acc?.email||Auth.platform.legacy?.name||$t('auth.vash_akkaunt'))}</b><span class="xs muted">${$t('auth.lichnost_podtverzhdena')}</span></div></div>
  <form id="resetForm" novalidate>${acc?'':$t('auth.label_class_label')}
    <label class="label" for="fPw">${$t('auth.novyy_parol')}</label><div class="pw"><input class="input" id="fPw" type="password" autocomplete="new-password" required><button type="button" class="btn sm ghost" data-act="pwToggle" aria-label="${$t('auth.pokazat_parol')}">${$t('auth.pokazat')}</button></div>
    <div class="pw-meter" aria-hidden="true"><i></i><i></i><i></i><i></i></div>${pwRules}
    <label class="label" for="fPw2">${$t('auth.povtorite_parol')}</label><input class="input" id="fPw2" type="password" autocomplete="new-password" required>
    ${acc?.enc?$t('auth.label_class_label_2'):''}<p class="field-err" id="e-reset"></p>
    <button class="btn primary lg" style="width:100%;margin-top:10px" type="submit">${$t('auth.sohranit_i_voyti')}</button></form>`) };
function pwEntropy(v){ let pool=0; if(/[a-z]/.test(v)) pool+=26; if(/[A-Z]/.test(v)) pool+=26; if(/[а-яё]/.test(v)) pool+=33; if(/[А-ЯЁ]/.test(v)) pool+=33; if(/\d/.test(v)) pool+=10; if(/[^a-zа-яё0-9]/i.test(v)) pool+=33; let bits=v.length*Math.log2(Math.max(pool,1));
  const low=v.toLowerCase(); if(/(.)\1{2,}/.test(v)) bits*=.75; if(/(0123|1234|2345|3456|4567|5678|6789|abcd|qwer|asdf|йцук|фыва)/.test(low)) bits*=.7; if(/(password|passw0rd|qwerty|admin|letmein|iloveyou|welcome|пароль|секрет|привет|12345678|11111111)/.test(low)) bits*=.4; return Math.round(bits) }
function pwStrength(v){ const r={len:v.length>=8,let:/[a-zа-яё]/i.test(v),num:/\d/.test(v),mix:/[A-ZА-ЯЁ]/.test(v)&&/[a-zа-яё]/.test(v)}; const bits=pwEntropy(v); r.ent=bits>=40; const score=[r.len,r.let,r.num,r.mix].filter(Boolean).length; return {r,score,bits,ok:score>=3&&r.ent} }
function bindPw(root){ const pw=$('#fPw',root); if(!pw||!$('.pw-meter',root)) return; pw.addEventListener('input',()=>{ const {r,score}=pwStrength(pw.value); $$('.pw-meter i',root).forEach((x,i)=>x.className=i<score?'on s'+score:''); $$('.pw-rules li',root).forEach(li=>li.classList.toggle('ok',!!r[li.dataset.r])); Hero3D.energy(score/4*.6) }) }
function authAfter(mode,q){ if(!Auth.isReady) return; Hero3D.mount($('#stage3d'),{compact:true}); bindPw(document);
  const f=$('#authForm'); const rf=$('#resetForm');
  const done=()=>{ Hero3D.pulse(); renderNavAuth(); Signals.log('visit'); Transit.wave=true; toast(`${$t('auth.dobro_pozhalovat')} ${Store.get().name}!`); const next=q.get('next');
    setTimeout(()=>Router.go(Store.get().plan?(next||'#/dashboard'):'#/onboarding'+(next?'?next='+encodeURIComponent(next):'')),REDUCED?0:450) };
  /* письма: «Забыли пароль?» и новый пароль по ссылке */
  const ff=$('#forgotForm'); if(ff){ ff.addEventListener('submit',async e=>{ e.preventDefault(); const em=$('#rEmail').value.trim(), ok=$('#forgotOk'); $('#e-remail').textContent=''; ok.textContent='';
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)){ $('#e-remail').textContent=$t('auth.vvedite_email'); return }
      const btn=$('#forgotBtn'); btn.disabled=true;
      try{ await Auth.forgot(em); ok.textContent=$t('mail.sent'); ok.style.color='var(--ok)' }
      catch(x){ ok.textContent=x.code==='too_many'?$t('mail.too_many'):(hostedErrMsg(x)); ok.style.color='var(--err)' }
      setTimeout(()=>{ btn.disabled=false },15000) }); return }
  const lf=$('#linkForm'); if(lf){ lf.addEventListener('submit',async e=>{ e.preventDefault(); const p1=$('#fPw').value,p2=$('#fPw2').value, er=$('#e-reset'); er.textContent='';
      if(!pwStrength(p1).ok){ er.textContent=$t('auth.parol_slishkom_prostoy'); return } if(p1!==p2){ er.textContent=$t('auth.paroli_ne_sovpadayut'); return }
      if(lf.__busy) return; lf.__busy=true; if(typeof Sec!=='undefined') Sec.resetRecovery=($('#rKey').value||'').trim()||null;
      try{ await Auth.resetByLink(q.get('t'),p1); history.replaceState(null,'',location.pathname+location.search+'#/reset'); toast($t('auth.parol_sohranen')); done() }catch(x){ er.textContent=x.msg||$t('auth.ne_udalos_sohranit'); lf.__busy=false } }); return }
  /* статус сервера (подключены ли письма) приходит чуть позже первой отрисовки — перерисуем страницу, если письма есть */
  if(mode==='reset'&&Auth.hosted&&!Auth.mailOn()&&!q.get('mode')&&typeof Hosted!=='undefined'&&Hosted&&Hosted.status) Hosted.status.then(()=>{ if(Auth.mailOn()&&document.body.dataset.page==='reset') Router.render() });
  if(rf){ rf.addEventListener('submit',async e=>{ e.preventDefault(); const p1=$('#fPw').value,p2=$('#fPw2').value, er=$('#e-reset'); er.textContent='';
    if($('#e-remail')) $('#e-remail').textContent=''; if($('#e-rkey')) $('#e-rkey').textContent='';
    if($('#rEmail')&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($('#rEmail').value)){ $('#e-remail').textContent=$t('auth.vvedite_email'); return }
    if(Auth.hosted&&!($('#rKey')?.value||'').trim()){ $('#e-rkey').textContent=$t('host.need_recovery'); $('#rKey').focus(); return }
    if(!pwStrength(p1).ok){ er.textContent=$t('auth.parol_slishkom_prostoy'); return } if(p1!==p2){ er.textContent=$t('auth.paroli_ne_sovpadayut'); return }
    if(typeof Sec!=='undefined') Sec.resetRecovery=($('#rKey')?.value||'').trim()||null;
    try{ await Auth.resetPassword(p1,null,$('#rEmail')?.value); toast($t('auth.parol_sohranen')); done() }catch(x){ er.textContent=x.msg||$t('auth.ne_udalos_sohranit') } }); return }
  if(!f) return; const err=(k,m)=>{ const e=$('#e-'+k); if(e) e.textContent=m||''; const i=f.querySelector(`[name="${k}"]`); i&&i.setAttribute('aria-invalid',!!m) };
  f.addEventListener('submit',async e=>{ e.preventDefault(); ['name','email','password','password2','terms'].forEach(k=>err(k,''));
    if(f.__busy) return; const d=Object.fromEntries(new FormData(f)); d.remember=$('#fRemember').checked; let bad=false; f.__busy=true; const unbusy=()=>{ f.__busy=false };
    if(mode==='signup'&&(d.name||'').trim().length<2){ err('name',$t('auth.vvedite_imya_tak')); bad=true }
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email||'')){ err('email',$t('auth.vvedite_email_v')); bad=true }
    if(mode==='signup'){ if(!pwStrength(d.password||'').ok){ err('password',$t('auth.parol_slishkom_prostoy')); bad=true }
      else if(typeof Sec!=='undefined'){ const n=await Sec.pwned(d.password); if(n===null) toast($t('auth.proverit_parol_po')); if(n>0){ err('password',`${$t('auth.etot_parol_vstrechalsy')}${n.toLocaleString('ru-RU')} ${$t('auth.raz_pridumayte_drugoy')}`); bad=true } }
      if(d.password!==d.password2){ err('password2',$t('auth.paroli_ne_sovpadayut')); bad=true }
      if(!$('#fTerms').checked){ err('terms',$t('auth.nuzhno_prinyat_usloviy')); bad=true } }
    if(mode==='login'&&!d.password){ err('password',$t('auth.vvedite_parol')); bad=true }
    if(bad){ unbusy(); const first=f.querySelector('[aria-invalid="true"]'); first&&first.focus(); return }
    const b=$('#authBtn'); b.disabled=true; b.textContent=mode==='signup'?$t('auth.sozdaem_akkaunt'):$t('auth.vhodim');
    try{ await Auth[mode==='signup'?'register':'login'](d); done() }
    catch(x){ unbusy(); if(x&&x.need2fa&&!$('#fTotp')){ const pw=$('#e-password')||f.querySelector('[name=password]'); pw.insertAdjacentHTML('afterend',`<div class="totp-box"><label class="label" for="fTotp">${$t('auth.kod_dvuhfaktornoy_zasc')}</label><input class="input" id="fTotp" name="totp" inputmode="numeric" autocomplete="one-time-code" maxlength="11" placeholder="${$t('auth.6_cifr_iz')}"><p class="field-err" id="e-totp"></p></div>`); setTimeout(()=>$('#fTotp').focus(),30) }
      err(x.field||'email',x.msg||$t('auth.ne_poluchilos_poprobuy')); b.disabled=false; b.textContent=mode==='signup'?$t('auth.sozdat_akkaunt'):$t('auth.voyti') } });
  setTimeout(()=>{ const i=f.querySelector('input:not([value]),input[value=""]')||f.querySelector('input'); i&&i.focus() },60) }
function hostedErrMsg(e){ return e&&e.code==='offline'?$t('host.offline'):e&&e.code==='mail_off'?$t('mail.off'):$t('host.server_error') }
/* подтверждение почты по ссылке из письма */
Pages.verify=()=>authShell(`<div id="verifyBox" role="status"><h1 class="h2">${$t('mail.verify_wait')}</h1><div class="skeleton" style="height:60px;margin-top:14px"></div></div>`);
Pages.verify.after=async q=>{ const box=$('#verifyBox'); if(!box) return; const t=q.get('t');
  const home=Auth.user?`<a class="btn primary" href="#/dashboard">${$t('mail.to_cabinet')}</a>`:`<a class="btn primary" href="#/login">${$t('auth.ko_vhodu')}</a>`;
  try{ if(!Auth.hosted||!t) throw {code:'bad_token'}; const r=await Auth.verifyEmail(t); history.replaceState(null,'',location.pathname+location.search+'#/verify');
    box.innerHTML=`<div class="medal3d" style="margin:0 0 12px"></div><h1 class="h2">✓ ${$t('mail.verified')}</h1><p class="t2" style="margin:10px 0 18px">${$t('mail.verified_text')} <b>${esc(r.email||'')}</b>.</p><div class="row">${home}</div>`; Effects.play('success',box) }
  catch(x){ box.innerHTML=`<h1 class="h2">${$t('mail.verify_fail')}</h1><p class="t2" style="margin:10px 0 18px">${$t('mail.verify_fail_text')}</p><div class="row" style="gap:8px">${Auth.user?`<button class="btn primary" id="vResend">${$t('mail.resend')}</button>`:''}${home}</div>`;
    const rb=$('#vResend'); rb&&(rb.onclick=async()=>{ rb.disabled=true; try{ await Auth.resendVerify(); toast($t('mail.resent')) }catch(e){ toast(e.code==='too_many'?$t('mail.too_many'):hostedErrMsg(e)) } }) } };
Pages.signup.after=q=>authAfter('signup',q); Pages.login.after=q=>authAfter('login',q); Pages.reset.after=q=>authAfter('reset',q);
Lazy.mark("auth");
