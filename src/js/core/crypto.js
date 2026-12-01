/* =========================================================
   v8 · SECURITY + STORAGE
   SecureStore — шифрование в покое (AES-GCM-256, ключ данных обёрнут ключом из пароля)
   Sec — сессии, 2FA (TOTP), блокировка перебора, устройства, журнал безопасности
   Guard — фильтр персональных данных перед отправкой в AI, признаки prompt injection
   StorageMgr — квоты, категории, политика хранения, очистка, слияние при синхронизации
   ========================================================= */
/* транспорт: только HTTPS; CSP для собственного хостинга (в песочнице Claude действует политика платформы) */
const CSP_POLICY="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https:; media-src 'self' blob: data: https:; connect-src 'self' https://api.pwnedpasswords.com; frame-src https://www.youtube-nocookie.com; worker-src 'self' blob:; object-src 'none'; base-uri 'none'; form-action 'self'; upgrade-insecure-requests";
(()=>{ try{ if(location.protocol==='http:'&&!/^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/.test(location.hostname)){ location.replace('https:'+location.href.slice(5)); return }
  /* однофайловая версия держит модули внутри страницы и запускает их встроенными скриптами — строгая CSP без хэшей её бы сломала */
  if((!window.claude||window.claude.__hosted)&&/^https?:$/.test(location.protocol)&&!document.querySelector('script[type="text/plain"][data-lazy]')){ const m=document.createElement('meta'); m.httpEquiv='Content-Security-Policy'; m.content=CSP_POLICY; document.head.prepend(m) } }catch(e){ /* необязательная возможность браузера — без неё всё работает */ } })();

const b64e=buf=>{ const a=new Uint8Array(buf); let s=''; for(let i=0;i<a.length;i+=0x8000) s+=String.fromCharCode.apply(null,a.subarray(i,i+0x8000)); return btoa(s) };
const b64d=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const hexOf=buf=>[...new Uint8Array(buf)].map(x=>x.toString(16).padStart(2,'0')).join('');
const sha256hex=async t=>hexOf(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)));
const sha1hex=async t=>hexOf(await crypto.subtle.digest('SHA-1',new TextEncoder().encode(t)));
const rnd=n=>crypto.getRandomValues(new Uint8Array(n));

const SecureStore=(()=>{ let key=null, fresh=false, owner=null; const ITER=310000, te=new TextEncoder(), td=new TextDecoder();
  const kek=async(secret,salt)=>{ const km=await crypto.subtle.importKey('raw',te.encode(secret),'PBKDF2',false,['deriveKey']); return crypto.subtle.deriveKey({name:'PBKDF2',salt:b64d(salt),iterations:ITER,hash:'SHA-256'},km,{name:'AES-KW',length:256},false,['wrapKey','unwrapKey']) };
  const unwrap=async(w,K,ex)=>crypto.subtle.unwrapKey('raw',b64d(w),K,'AES-KW',{name:'AES-GCM',length:256},ex,['encrypt','decrypt']);
  const wrap=async(dek,K)=>b64e(await crypto.subtle.wrapKey('raw',dek,K,'AES-KW'));
  const norm=c=>String(c).replace(/[-\s]/g,'').toUpperCase();
  const recoveryCode=()=>{ const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let s=''; rnd(24).forEach((x,i)=>{ s+=A[x%32]; if(i%4===3&&i<23) s+='-' }); return s };
  const uidk=()=>Vault.__uid()||'guest';
  return { ITER, get ready(){ return !!key }, get supported(){ return !!(window.crypto&&crypto.subtle) },
    /* пароль → KEK (PBKDF2 310k) → развернуть ключ данных DEK; при первом входе DEK создаётся вместе с ключом восстановления */
    async unlock(pw,acc){ if(!this.supported) return {enc:acc.enc}; let enc=acc.enc, recovery=null;
      if(!enc||!enc.wrapped){ const dek=await crypto.subtle.generateKey({name:'AES-GCM',length:256},true,['encrypt','decrypt']); const salt=b64e(rnd(16)), rsalt=b64e(rnd(16)); recovery=recoveryCode();
        enc={v:1,alg:'AES-GCM-256 · PBKDF2-SHA256 310 000 · AES-KW',salt,wrapped:await wrap(dek,await kek(pw,salt)),rsalt,rwrapped:await wrap(dek,await kek(norm(recovery),rsalt)),created:today()} }
      key=await unwrap(enc.wrapped,await kek(pw,enc.salt),false); fresh=true; return {enc,recovery} },
    async restore(){ const u=uidk(); if(key&&(fresh||owner===u)){ owner=u; if(fresh){ fresh=false; await this.persist() } return true } key=null; owner=u; try{ const k=await IDB.get(u,'__dek'); if(k&&k.type==='secret') key=k }catch(e){ ErrorLog.add('crypto',e,{warn:true}) } return !!key },
    async persist(){ if(key) try{ await IDB.put(uidk(),'__dek',key) }catch(e){ ErrorLog.add('crypto',e,{warn:true}) } },
    async lock(){ try{ await IDB.put(uidk(),'__dek',null) }catch(e){ ErrorLog.add('crypto',e,{warn:true}) } key=null; owner=null },
    async rewrap(enc,oldPw,newPw){ const dek=await unwrap(enc.wrapped,await kek(oldPw,enc.salt),true); const salt=b64e(rnd(16)); return {...enc,salt,wrapped:await wrap(dek,await kek(newPw,salt))} },
    async fromRecovery(enc,code,newPw){ const dek=await unwrap(enc.rwrapped,await kek(norm(code),enc.rsalt),true); const salt=b64e(rnd(16)); key=await unwrap(await wrap(dek,await kek(newPw,salt)),await kek(newPw,salt),false); return {...enc,salt,wrapped:await wrap(dek,await kek(newPw,salt))} },
    async newRecovery(enc,pw){ const dek=await unwrap(enc.wrapped,await kek(pw,enc.salt),true); const code=recoveryCode(), rsalt=b64e(rnd(16)); return {enc:{...enc,rsalt,rwrapped:await wrap(dek,await kek(norm(code),rsalt))},code} },
    async enc(obj){ const iv=rnd(12); const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,te.encode(JSON.stringify(obj))); return {__enc:1,v:1,iv:b64e(iv),ct:b64e(ct)} },
    async dec(o){ return JSON.parse(td.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b64d(o.iv)},key,b64d(o.ct)))) } } })();

/* TOTP (RFC 6238): HMAC-SHA1, 6 цифр, 30 секунд — совместим с Google Authenticator, 1Password, Яндекс Ключом */
const ok2fa=async(t,c)=>!!t&&(await TOTP.verify(t.secret,c)||(t.backup||[]).includes(await sha256hex(String(c).toUpperCase().replace(/[-\s]/g,''))));
const TOTP={ A:'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567',
  secret(){ let bits='',out=''; rnd(20).forEach(b=>bits+=b.toString(2).padStart(8,'0')); for(let i=0;i+5<=bits.length;i+=5) out+=this.A[parseInt(bits.slice(i,i+5),2)]; return out },
  bytes(s){ let bits=''; for(const c of String(s).toUpperCase().replace(/[\s=]/g,'')){ const v=this.A.indexOf(c); if(v>=0) bits+=v.toString(2).padStart(5,'0') } const o=new Uint8Array(Math.floor(bits.length/8)); for(let i=0;i<o.length;i++) o[i]=parseInt(bits.slice(i*8,i*8+8),2); return o },
  async code(secret,t=Date.now()){ const c=Math.floor(t/30000); const buf=new ArrayBuffer(8), v=new DataView(buf); v.setUint32(0,Math.floor(c/2**32)); v.setUint32(4,c>>>0);
    const k=await crypto.subtle.importKey('raw',this.bytes(secret),{name:'HMAC',hash:'SHA-1'},false,['sign']); const h=new Uint8Array(await crypto.subtle.sign('HMAC',k,buf)); const o=h[19]&15; return String((((h[o]&127)<<24)|(h[o+1]<<16)|(h[o+2]<<8)|h[o+3])%1e6).padStart(6,'0') },
  async verify(secret,code){ code=String(code).replace(/\s/g,''); if(!/^\d{6}$/.test(code)) return false; for(const d of [-1,0,1]) if(await this.code(secret,Date.now()+d*30000)===code) return true; return false },
  uri:(secret,email)=>`otpauth://totp/${encodeURIComponent('AI Academy:'+email)}?secret=${secret}&issuer=${encodeURIComponent('AI Academy')}&algorithm=SHA1&digits=6&period=30`,
  backupCodes(){ return Array.from({length:8},()=>{ const s=[...rnd(5)].map(x=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[x%32]).join(''); return s.slice(0,5) }) } };

const SEC_LABEL={login:$t('crypt.vhod'),logout:$t('crypt.vyhod'),register:$t('navauth.registraciya'),login_fail:$t('crypt.neudachnaya_popytka_vh'),anomaly:$t('crypt.podozritelnaya_aktivno'),new_device:$t('crypt.vhod_s_novogo'),password_change:$t('crypt.smena_parolya'),password_reset:$t('crypt.vosstanovlenie_parolya'),totp_on:$t('crypt.vklyuchena_dvuhfaktorn'),totp_off:$t('crypt.otklyuchena_dvuhfaktor'),backup_code_used:$t('crypt.ispolzovan_rezervnyy_k'),sessions_end:$t('crypt.zaversheny_seansy_na'),export:$t('crypt.eksport_dannyh'),recovery_new:$t('crypt.sozdan_klyuch_vosstano'),enc_reset:$t('crypt.klyuch_shifrovaniya_pe'),pii_anon:$t('crypt.personalnye_dannye_obe'),pii_send:$t('crypt.otpravka_v_ai'),injection_suspect:$t('crypt.v_fayle_naydeny'),delete_request:$t('crypt.zapros_udaleniya_akkau')};
const Sec={ tok:null, pendLog:[], notice:null, recovery:null, cache:[],
  device(){ let d=null; try{ d=localStorage.getItem('aia:device') }catch(e){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ } if(!d){ d='d_'+hexOf(rnd(8)); try{ localStorage.setItem('aia:device',d) }catch(e){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ } } return d },
  ua(){ const u=navigator.userAgent; const b=/Edg\//.test(u)?'Edge':/OPR\//.test(u)?'Opera':/YaBrowser/.test(u)?$t('crypt.yandeks_brauzer'):/Chrome\//.test(u)?'Chrome':/Firefox\//.test(u)?'Firefox':/Safari\//.test(u)?'Safari':$t('crypt.brauzer'); const o=/Windows/.test(u)?'Windows':/Android/.test(u)?'Android':/iPhone|iPad/.test(u)?'iOS':/Mac OS/.test(u)?'macOS':/Linux/.test(u)?'Linux':''; return b+(o?' · '+o:'') },
  sessOk(acc,ss){ if(!acc.sessAll&&!acc.sess) return true; if(!ss.tok) return !acc.sessAll; return !!(acc.sess&&acc.sess[this.device()]===ss.tok) },
  fk:e=>'aia:fails:'+hash(String(e).toLowerCase()).toString(36),
  fget(e){ try{ return JSON.parse(localStorage.getItem(this.fk(e))||'{}') }catch(x){ return {} } }, fset(e,v){ try{ localStorage.setItem(this.fk(e),JSON.stringify(v)) }catch(x){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ } }, fclear(e){ try{ localStorage.removeItem(this.fk(e)) }catch(x){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ } },
  checkLock(email){ const f=this.fget(email); if(f.until>Date.now()) throw {field:'password',msg:`${$t('crypt.slishkom_mnogo_neudach')} ${Math.ceil((f.until-Date.now())/1000)} ${$t('crypt.s')}`} },
  fail(email){ const f=this.fget(email); f.n=(f.n||0)+1; f.log=[...(f.log||[]),Date.now()].slice(-20); if(f.n>=5) f.until=Date.now()+Math.min(15*60e3,30e3*2**(f.n-5)); this.fset(email,f) },
  async onPassword(acc,pw,save,o={}){
    /* o.verified — код уже проверил сервер (свой хостинг) */
    if(acc.totp&&acc.totp.enabled&&!o.register&&!o.reset&&!o.verified){ const c=String(o.totp||'').replace(/\s/g,''); if(!c) throw {field:'totp',need2fa:true,msg:$t('crypt.vvedite_6_znachnyy')};
      let ok=await TOTP.verify(acc.totp.secret,c); if(!ok){ const h=await sha256hex(c.toUpperCase().replace(/-/g,'')); const i=(acc.totp.backup||[]).indexOf(h); if(i>=0){ ok=true; acc={...acc,totp:{...acc.totp,backup:acc.totp.backup.filter((_,j)=>j!==i)}}; this.pendLog.push(['backup_code_used',{}]) } }
      if(!ok){ this.fail(acc.email); throw {field:'totp',need2fa:true,msg:$t('crypt.kod_ne_podoshel')} } }
    try{ const r=await SecureStore.unlock(pw,acc); acc={...acc,enc:r.enc}; this.recovery=r.recovery||null }catch(e){ console.warn('encryption unlock',e) }
    this.tok=hexOf(rnd(16)); const dev=this.device(), prev=(acc.devices||[]).find(d=>d.id===dev);
    acc={...acc,sess:{...(acc.sess||{}),[dev]:this.tok},devices:[...(acc.devices||[]).filter(d=>d.id!==dev),{id:dev,ua:this.ua(),first:prev?.first||Date.now(),last:Date.now()}].slice(-12)};
    acc=(await save(acc))||acc;
    const f=this.fget(acc.email); this.pendLog.push([o.register?'register':o.reset?'password_reset':'login',{}]);
    if(f.log&&f.log.length){ f.log.forEach(t=>this.pendLog.push(['login_fail',{at:t}])); if(f.log.length>=3){ this.pendLog.push(['anomaly',{fails:f.log.length}]); this.notice=`${$t('crypt.s_proshlogo_vhoda')} ${f.log.length} ${$t('crypt.neudachnyh_popytok_voy')}` } } this.fclear(acc.email);
    if(!prev&&(acc.devices||[]).length>1&&!o.register){ this.pendLog.push(['new_device',{}]); this.notice=(this.notice?this.notice+' ':'')+`${$t('crypt.vhod_s_novogo_2')} ${this.ua()}${$t('crypt.esli_eto_byli')}` }
    return acc },
  async onReset(acc,newPw){ if(!acc.enc) return acc; if(this.resetRecovery){ const code=this.resetRecovery; this.resetRecovery=null; try{ return {...acc,enc:await SecureStore.fromRecovery(acc.enc,code,newPw)} }catch(e){ throw {msg:$t('crypt.klyuch_vosstanovleniya')} } }
    this.pendLog.push(['enc_reset',{}]); this.purgeLocked=true; const {enc,...rest}=acc; return rest },
  async rewrap(acc,oldPw,newPw){ return acc.enc?{...acc,enc:await SecureStore.rewrap(acc.enc,oldPw,newPw)}:acc },
  log(type,detail={}){ const e={t:Date.now(),type,dev:this.device(),ua:this.ua(),...detail}; if(!Auth.user){ this.pendLog.push([type,detail]); return } this.cache=[...(this.cache||[]),e].filter(x=>x.t>Date.now()-365*864e5).slice(-400); Vault.put('security',{events:this.cache});
    if(type==='anomaly'||type==='new_device') Signals.log('auth_anomaly',{type}); if(type==='export') Store.set(s=>({secNotices:[{t:Date.now(),text:$t('crypt.vypolnen_eksport_danny')},...(s.secNotices||[])].slice(0,10)})) },
  async afterStart(){ try{ this.cache=(await Vault.get('security'))?.events||[] }catch(e){ this.cache=[] } const p=this.pendLog; this.pendLog=[]; p.forEach(([t,d])=>this.log(t,d)); await SecureStore.persist();
    this.migrateEnc(); StorageMgr.retention(); StorageMgr.check(); StorageMgr.enforce();
    if(this.notice){ const n=this.notice; this.notice=null; Store.set(s=>({secNotices:[{t:Date.now(),text:n},...(s.secNotices||[])].slice(0,10)})); setTimeout(()=>toast(n),900) }
    if(this.recovery){ Store.set({recoveryPending:this.recovery}); this.recovery=null }
    if(this.purgeLocked){ this.purgeLocked=false; [...Vault.locked].forEach(k=>{ Vault.locked.delete(k); Vault.remove(k) }) }
    if(!SecureStore.ready&&Vault.locked.size) setTimeout(()=>unlockPrompt(),600) },
  async migrateEnc(){ if(!SecureStore.ready) return; for(const k of [...Vault.plainKeys]){ if(k.startsWith('work_')&&Work.cache[k.slice(5)]) Vault.put(k,Work.cache[k.slice(5)]); else if(k.startsWith('file_')&&Files.cache[k.slice(5)]) Vault.put(k,Files.cache[k.slice(5)]) }
    /* чаты без шифрования (от версий до v8) перешифровываются один раз на пользователя — дальше список чатов при входе не запрашивается */
    const mk='aia:encmig:'+(Vault.__uid()||''); try{ if(localStorage.getItem(mk)) return }catch(e){ /* без отметки — проверим и в этот раз */ }
    try{ const chats=await Vault.listRaw('chat_'); for(const [k,v] of Object.entries(chats)) if(v&&!v.__enc) Vault.put(k,v); try{ localStorage.setItem(mk,'1') }catch(e){ /* отметка не сохранится — проверим в следующий раз */ } }catch(e){ ErrorLog.add('crypto',e,{warn:true}) } },
  /* проверка пароля по базе утечек Have I Been Pwned: наружу уходят только первые 5 символов SHA-1 (k-анонимность) */
  async pwned(pw){ try{ const h=(await sha1hex(pw)).toUpperCase(); const ctl=new AbortController(); const tm=setTimeout(()=>ctl.abort(),2500); const r=await fetch('https://api.pwnedpasswords.com/range/'+h.slice(0,5),{signal:ctl.signal,headers:{'Add-Padding':'true'}}); clearTimeout(tm); if(!r.ok) return null; const line=(await r.text()).split('\n').find(l=>l.startsWith(h.slice(5))); return line?+line.split(':')[1]:0 }catch(e){ return null /* сервис недоступен — проверить не удалось (не путать с «пароль не найден в утечках») */ } } };
/* если ключ шифрования на этом устройстве недоступен — просим пароль, данные не перезаписываются */
function unlockPrompt(){ if($('#modal.open')) return; openModal(`<h2 class="h3">${$t('crypt.otkroyte_zashifrovanny')}</h2><p class="small t2" style="margin:8px 0 14px">${$t('crypt.zametki_chernoviki_cha')}</p><input class="input" type="password" id="ulPw" autocomplete="current-password" placeholder="${$t('crypt.parol')}"><p class="field-err" id="ulErr"></p><div class="row" style="justify-content:flex-end;margin-top:12px"><button class="btn ghost" data-act="close">${$t('crypt.pozzhe')}</button><button class="btn primary" id="ulGo">${$t('cours.otkryt')}</button></div>`,$t('crypt.razblokirovka'));
  $('#ulGo').onclick=async()=>{ const pw=$('#ulPw').value; if(!await Auth.checkPassword(pw)){ $('#ulErr').textContent=$t('crypt.parol_ne_podoshel'); return } const a=Auth.account(); if(!a.enc){ closeAll(); return } await SecureStore.unlock(pw,a); await SecureStore.restore(); Vault.locked.clear(); await Promise.all([Work.loadAll(),Files.loadAll()]); Chats.cache={}; closeAll(); toast($t('crypt.dannye_rasshifrovany')); Router.render.keepScroll=true; Router.render() } }

