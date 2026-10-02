/* core/crypto.js — Шифрование: ключ данных (AES-GCM), его обёртка паролем и ключом восстановления, TOTP. */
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
    async restore(){ const u=uidk(); if(key&&(fresh||owner===u)){ owner=u; if(fresh){ fresh=false; await this.persist() } return true } key=null; owner=u; try{ const k=await IDB.get(u,'__dek'); if(k&&k.type==='secret') key=k }catch(e){} return !!key },
    async persist(){ if(key) try{ await IDB.put(uidk(),'__dek',key) }catch(e){} },
    async lock(){ try{ await IDB.put(uidk(),'__dek',null) }catch(e){} key=null; owner=null },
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
