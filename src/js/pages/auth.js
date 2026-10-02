/* ---------- Регистрация / вход / восстановление ---------- */
const SETUP=['Аккаунт','Цели','План','Первый урок'];
const setupBar=(n)=>`<ol class="setup" aria-label="Этапы">${SETUP.map((t,i)=>`<li class="${i+1<n?'done':i+1===n?'cur':''}"><i>${i+1<n?'✓':i+1}</i>${t}</li>`).join('')}</ol>`;
function authShell(inner,stage){ return `<div class="wrap">${stage?setupBar(stage):''}<div class="auth">
  <div class="auth-form panel">${inner}</div>
  <div class="auth-stage" aria-hidden="true"><div class="stage-fallback"></div><div class="stage3d" id="stage3d"></div>
    <div class="stage-copy" data-float="5"><p class="display" style="font-size:clamp(1.3rem,2.2vw,1.8rem);line-height:1.2">Регистрация → цели → личный план → курс</p><p class="small t2" style="margin-top:10px;max-width:36ch">Весь прогресс, заметки, файлы и история с наставником сохраняются в вашем аккаунте автоматически.</p></div></div>
</div></div>` }
const pwRules=`<ul class="pw-rules" aria-live="polite"><li data-r="len">Не менее 8 символов</li><li data-r="let">Буквы</li><li data-r="num">Цифры</li><li data-r="mix">Заглавная и строчная буква</li><li data-r="ent">Не угадывается: не меньше 40 бит энтропии</li></ul>`;
const storeNote=()=>Auth.platform?'<p class="xs muted" style="margin-top:12px">🔒 Данные хранятся в вашем приватном облачном разделе и доступны на любом устройстве после входа. Пароль хранится только в виде защищённого хэша.</p>':'<p class="xs muted" style="margin-top:12px">Эта копия открыта вне среды Claude: аккаунт и данные хранятся в этом браузере.</p>';
Pages.signup=(q)=>{ if(!Auth.isReady) return authShell('<div class="skeleton" style="height:320px"></div>',1);
  const nx=q.get('next')?'?next='+encodeURIComponent(q.get('next')):'';
  if(Auth.platform&&Auth.platform.account) return authShell(`<h1 class="h2">У вас уже есть аккаунт</h1><p class="t2" style="margin:10px 0 18px">На этом входе зарегистрирован аккаунт <b>${esc(Auth.platform.account.email)}</b>.</p><a class="btn primary lg" style="width:100%" href="#/login${nx}">Войти</a><p class="small muted" style="margin-top:14px"><a href="#/reset" style="color:var(--ice)">Забыли пароль?</a></p>`,1);
  return authShell(`<h1 class="h2">Создать аккаунт</h1><p class="muted small" style="margin:8px 0 20px">Уже зарегистрированы? <a href="#/login${nx}" style="color:var(--ice)">Войти</a></p>
  <form id="authForm" novalidate>
    <label class="label" for="fName">Имя и фамилия</label><input class="input" id="fName" name="name" autocomplete="name" required><p class="field-err" id="e-name"></p>
    <label class="label" for="fEmail">Email</label><input class="input" id="fEmail" name="email" type="email" autocomplete="email" required><p class="field-err" id="e-email"></p>
    <label class="label" for="fPw">Пароль</label><div class="pw"><input class="input" id="fPw" name="password" type="password" autocomplete="new-password" required><button type="button" class="btn sm ghost" data-act="pwToggle" aria-label="Показать пароль">Показать</button></div>
    <div class="pw-meter" aria-hidden="true"><i></i><i></i><i></i><i></i></div>${pwRules}<p class="field-err" id="e-password"></p>
    <label class="label" for="fPw2">Повторите пароль</label><input class="input" id="fPw2" name="password2" type="password" autocomplete="new-password" required><p class="field-err" id="e-password2"></p>
    <label class="check"><input type="checkbox" id="fRemember" checked> <span class="small t2">Запомнить меня на этом устройстве</span></label>
    <label class="check"><input type="checkbox" id="fTerms"> <span class="small t2">Принимаю условия использования и политику конфиденциальности</span></label><p class="field-err" id="e-terms"></p>
    <button class="btn primary lg" style="width:100%;margin-top:10px" type="submit" id="authBtn">Создать аккаунт</button>
  </form>${storeNote()}`,1) };
Pages.login=(q)=>{ if(!Auth.isReady) return authShell('<div class="skeleton" style="height:240px"></div>');
  const nx=q.get('next')?'?next='+encodeURIComponent(q.get('next')):''; const legacy=Auth.platform&&!Auth.platform.account&&Auth.platform.legacy;
  return authShell(`<h1 class="h2">Вход</h1><p class="muted small" style="margin:8px 0 20px">Нет аккаунта? <a href="#/signup${nx}" style="color:var(--ice)">Зарегистрироваться</a></p>
  ${legacy?`<div class="callout small" style="margin-bottom:14px">Ваш прогресс найден, но для аккаунта ещё не задан пароль. <a href="#/reset" style="color:var(--ice)">Задать пароль</a></div>`:''}
  <form id="authForm" novalidate>
    <label class="label" for="fEmail">Email</label><input class="input" id="fEmail" name="email" type="email" autocomplete="email" value="${esc(Auth.platform?.account?.email||'')}" required><p class="field-err" id="e-email"></p>
    <div class="row between"><label class="label" for="fPw" style="margin:12px 0 6px">Пароль</label><a href="#/reset" class="xs" style="color:var(--ice)">Забыли пароль?</a></div>
    <div class="pw"><input class="input" id="fPw" name="password" type="password" autocomplete="current-password" required><button type="button" class="btn sm ghost" data-act="pwToggle" aria-label="Показать пароль">Показать</button></div><p class="field-err" id="e-password"></p>
    <label class="check"><input type="checkbox" id="fRemember" checked> <span class="small t2">Запомнить меня</span></label>
    <button class="btn primary lg" style="width:100%;margin-top:10px" type="submit" id="authBtn">Войти</button>
  </form>${storeNote()}`) };
Pages.reset=()=>{ if(!Auth.isReady) return authShell('<div class="skeleton" style="height:240px"></div>');
  if(!Auth.canReset()) return authShell(`<h1 class="h2">Восстановление пароля</h1><p class="t2" style="margin:10px 0">${Auth.platform?'Для этого входа аккаунт ещё не создан.':'В этой копии аккаунты хранятся в браузере, а отправка писем не подключена, поэтому пароль восстановить нельзя.'}</p><div class="row" style="margin-top:14px"><a class="btn primary" href="#/signup">Зарегистрироваться</a><a class="btn ghost" href="#/login">Ко входу</a></div>`);
  const acc=Auth.platform.account; return authShell(`<h1 class="h2">${acc?'Новый пароль':'Задайте пароль'}</h1>
  <div class="sso-card"><img src="${esc(Auth.platform.me.avatarUrl)}" alt="" width="40" height="40" style="border-radius:50%"><div><b class="small" style="display:block">${esc(acc?.email||Auth.platform.legacy?.name||'Ваш аккаунт')}</b><span class="xs muted">Личность подтверждена вашим входом в Claude — письмо не нужно</span></div></div>
  <form id="resetForm" novalidate>${acc?'':'<label class="label" for="rEmail">Email для входа</label><input class="input" id="rEmail" type="email" autocomplete="email" required><p class="field-err" id="e-remail"></p>'}
    <label class="label" for="fPw">Новый пароль</label><div class="pw"><input class="input" id="fPw" type="password" autocomplete="new-password" required><button type="button" class="btn sm ghost" data-act="pwToggle" aria-label="Показать пароль">Показать</button></div>
    <div class="pw-meter" aria-hidden="true"><i></i><i></i><i></i><i></i></div>${pwRules}
    <label class="label" for="fPw2">Повторите пароль</label><input class="input" id="fPw2" type="password" autocomplete="new-password" required>
    ${acc?.enc?'<label class="label" for="rKey">Ключ восстановления (для зашифрованных заметок, чатов и файлов)</label><input class="input" id="rKey" autocomplete="off" placeholder="XXXX-XXXX-XXXX-XXXX-XXXX-XXXX"><p class="xs muted" style="margin:4px 0 0">Без ключа доступ к аккаунту вернётся, но ранее зашифрованные данные открыть будет нельзя.</p>':''}<p class="field-err" id="e-reset"></p>
    <button class="btn primary lg" style="width:100%;margin-top:10px" type="submit">Сохранить и войти</button></form>`) };
function pwEntropy(v){ let pool=0; if(/[a-z]/.test(v)) pool+=26; if(/[A-Z]/.test(v)) pool+=26; if(/[а-яё]/.test(v)) pool+=33; if(/[А-ЯЁ]/.test(v)) pool+=33; if(/\d/.test(v)) pool+=10; if(/[^a-zа-яё0-9]/i.test(v)) pool+=33; let bits=v.length*Math.log2(Math.max(pool,1));
  const low=v.toLowerCase(); if(/(.)\1{2,}/.test(v)) bits*=.75; if(/(0123|1234|2345|3456|4567|5678|6789|abcd|qwer|asdf|йцук|фыва)/.test(low)) bits*=.7; if(/(password|passw0rd|qwerty|admin|letmein|iloveyou|welcome|пароль|секрет|привет|12345678|11111111)/.test(low)) bits*=.4; return Math.round(bits) }
function pwStrength(v){ const r={len:v.length>=8,let:/[a-zа-яё]/i.test(v),num:/\d/.test(v),mix:/[A-ZА-ЯЁ]/.test(v)&&/[a-zа-яё]/.test(v)}; const bits=pwEntropy(v); r.ent=bits>=40; const score=[r.len,r.let,r.num,r.mix].filter(Boolean).length; return {r,score,bits,ok:score>=3&&r.ent} }
function bindPw(root){ const pw=$('#fPw',root); if(!pw||!$('.pw-meter',root)) return; pw.addEventListener('input',()=>{ const {r,score}=pwStrength(pw.value); $$('.pw-meter i',root).forEach((x,i)=>x.className=i<score?'on s'+score:''); $$('.pw-rules li',root).forEach(li=>li.classList.toggle('ok',!!r[li.dataset.r])); Hero3D.energy(score/4*.6) }) }
function authAfter(mode,q){ if(!Auth.isReady) return; Hero3D.mount($('#stage3d'),{compact:true}); bindPw(document);
  const f=$('#authForm'); const rf=$('#resetForm');
  const done=()=>{ Hero3D.pulse(); renderNavAuth(); Signals.log('visit'); Transit.wave=true; toast(`Добро пожаловать, ${Store.get().name}!`); const next=q.get('next');
    setTimeout(()=>Router.go(Store.get().plan?(next||'#/dashboard'):'#/onboarding'+(next?'?next='+encodeURIComponent(next):'')),REDUCED?0:450) };
  if(rf){ rf.addEventListener('submit',async e=>{ e.preventDefault(); const p1=$('#fPw').value,p2=$('#fPw2').value, er=$('#e-reset'); er.textContent='';
    if($('#rEmail')&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($('#rEmail').value)){ $('#e-remail').textContent='Введите email.'; return }
    if(!pwStrength(p1).ok){ er.textContent='Пароль слишком простой или угадываемый: минимум 8 символов, буквы и цифры, без «qwerty», «12345» и повторов.'; return } if(p1!==p2){ er.textContent='Пароли не совпадают.'; return }
    if(typeof Sec!=='undefined') Sec.resetRecovery=($('#rKey')?.value||'').trim()||null;
    try{ await Auth.resetPassword(p1,null,$('#rEmail')?.value); toast('Пароль сохранён'); done() }catch(x){ er.textContent=x.msg||'Не удалось сохранить пароль.' } }); return }
  if(!f) return; const err=(k,m)=>{ const e=$('#e-'+k); if(e) e.textContent=m||''; const i=f.querySelector(`[name="${k}"]`); i&&i.setAttribute('aria-invalid',!!m) };
  f.addEventListener('submit',async e=>{ e.preventDefault(); ['name','email','password','password2','terms'].forEach(k=>err(k,''));
    if(f.__busy) return; const d=Object.fromEntries(new FormData(f)); d.remember=$('#fRemember').checked; let bad=false; f.__busy=true; const unbusy=()=>{ f.__busy=false };
    if(mode==='signup'&&(d.name||'').trim().length<2){ err('name','Введите имя — так к вам будет обращаться наставник.'); bad=true }
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email||'')){ err('email','Введите email в формате name@example.com.'); bad=true }
    if(mode==='signup'){ if(!pwStrength(d.password||'').ok){ err('password','Пароль слишком простой или угадываемый: минимум 8 символов, буквы и цифры, без «qwerty», «12345» и повторов.'); bad=true }
      else if(typeof Sec!=='undefined'){ const n=await Sec.pwned(d.password); if(n===null) toast('Проверить пароль по базе утечек не удалось — сервис недоступен. Регистрация продолжена.'); if(n>0){ err('password',`Этот пароль встречался в утечках данных (${n.toLocaleString('ru-RU')} раз). Придумайте другой.`); bad=true } }
      if(d.password!==d.password2){ err('password2','Пароли не совпадают.'); bad=true }
      if(!$('#fTerms').checked){ err('terms','Нужно принять условия, чтобы продолжить.'); bad=true } }
    if(mode==='login'&&!d.password){ err('password','Введите пароль.'); bad=true }
    if(bad){ unbusy(); const first=f.querySelector('[aria-invalid="true"]'); first&&first.focus(); return }
    const b=$('#authBtn'); b.disabled=true; b.textContent=mode==='signup'?'Создаём аккаунт…':'Входим…';
    try{ await Auth[mode==='signup'?'register':'login'](d); done() }
    catch(x){ unbusy(); if(x&&x.need2fa&&!$('#fTotp')){ const pw=$('#e-password')||f.querySelector('[name=password]'); pw.insertAdjacentHTML('afterend',`<div class="totp-box"><label class="label" for="fTotp">Код двухфакторной защиты</label><input class="input" id="fTotp" name="totp" inputmode="numeric" autocomplete="one-time-code" maxlength="11" placeholder="6 цифр из приложения или резервный код"><p class="field-err" id="e-totp"></p></div>`); setTimeout(()=>$('#fTotp').focus(),30) }
      err(x.field||'email',x.msg||'Не получилось. Попробуйте ещё раз.'); b.disabled=false; b.textContent=mode==='signup'?'Создать аккаунт':'Войти' } });
  setTimeout(()=>{ const i=f.querySelector('input:not([value]),input[value=""]')||f.querySelector('input'); i&&i.focus() },60) }
Pages.signup.after=q=>authAfter('signup',q); Pages.login.after=q=>authAfter('login',q); Pages.reset.after=q=>authAfter('reset',q);
