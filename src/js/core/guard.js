/* ---------- Guard: персональные данные и prompt injection ---------- */
const Guard={
  luhn(d){ let s=0,alt=false; for(let i=d.length-1;i>=0;i--){ let n=+d[i]; if(alt){ n*=2; if(n>9) n-=9 } s+=n; alt=!alt } return s%10===0 },
  rules:[['key',/\b(?:sk-(?:ant-)?[A-Za-z0-9_-]{16,}|AKIA[0-9A-Z]{16}|AIza[0-9A-Za-z_-]{30,}|gh[pousr]_[A-Za-z0-9]{30,}|xox[baprs]-[A-Za-z0-9-]{10,}|eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{5,})/g,$t('guard.klyuch'),$t('guard.api_klyuch_ili')],
    ['pass',/(?:пароль|password|passwd|pwd)\s*[:=]\s*\S+/gi,$t('guard.parol'),$t('guard.parol_2')],
    ['card',/\b(?:\d[ -]?){12,18}\d\b/g,$t('guard.karta'),$t('guard.nomer_bankovskoy_karty'),(m)=>Guard.luhn(m.replace(/\D/g,''))],
    ['email',/[\w.+-]+@[\w-]+(?:\.[\w-]+)*\.[a-zа-я]{2,}/gi,'EMAIL','email'],
    ['inn',/(?:ИНН|INN)\s*:?\s*\d{10,12}/gi,$t('guard.inn'),$t('guard.inn')],
    ['snils',/\b\d{3}-\d{3}-\d{3}[ -]\d{2}\b/g,$t('guard.snils'),$t('guard.snils')],
    ['passport',/паспорт\S*\s*:?\s*(?:серия\s*)?\d{2}\s?\d{2}\s*(?:№|номер)?\s*\d{6}/gi,$t('guard.pasport'),$t('guard.pasportnye_dannye')],
    ['iban',/\b[A-Z]{2}\d{2}(?:\s?[A-Z0-9]{4}){3,7}\b/g,'IBAN','IBAN'],
    ['phone',/(?:\+\d{1,3}[\s-]?)?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}\b/g,$t('guard.telefon'),$t('guard.telefon_2'),(m)=>{ const d=m.replace(/\D/g,''); return d.length>=10&&d.length<=13 }]],
  scan(t){ const out=[]; let rest=String(t); for(const [kind,re,tag,label,ok] of this.rules){ rest.replace(re,m=>{ if(!ok||ok(m)){ out.push({kind,tag,label,value:m}); } return m }); rest=rest.replace(re,m=>(!ok||ok(m))?' ':m) } return out },
  anonymize(t){ const cnt={}; let s=String(t); for(const [kind,re,tag,label,ok] of this.rules){ const seen={}; s=s.replace(re,m=>{ if(ok&&!ok(m)) return m; if(!seen[m]){ cnt[tag]=(cnt[tag]||0)+1; seen[m]=`[${tag}_${cnt[tag]}]` } return seen[m] }) } return s },
  mask:v=>v.length<=4?'••••':v.slice(0,2)+'•'.repeat(Math.min(8,v.length-4))+v.slice(-2),
  ask(found){ return new Promise(res=>{ let done=false; const fin=v=>{ if(done) return; done=true; clearInterval(iv); closeAll(); res(v) };
    const kinds=[...new Map(found.map(f=>[f.kind,f])).values()];
    openModal(`<h2 class="h3">${$t('guard.v_soobschenii_est')}</h2><p class="small t2" style="margin:8px 0 12px">${$t('guard.pered_otpravkoy_v')}</p><ul class="small" style="padding-left:18px;margin:0 0 12px">${kinds.map(f=>`<li><b>${esc(f.label)}</b> <span class="muted">(${esc(Guard.mask(f.value))})</span></li>`).join('')}</ul><p class="xs muted">${$t('guard.obezlichit_zamenit_ih')}</p><div class="row" style="justify-content:flex-end;margin-top:14px;flex-wrap:wrap"><button class="btn ghost" id="gCancel">${$t('guard.otmena')}</button><button class="btn" id="gSend">${$t('guard.otpravit_kak_est')}</button><button class="btn primary" id="gAnon">${$t('guard.obezlichit_i_otpravit')}</button></div>`,$t('guard.personalnye_dannye'));
    $('#gAnon').onclick=()=>fin('anon'); $('#gSend').onclick=()=>fin('send'); $('#gCancel').onclick=()=>fin('cancel'); const iv=setInterval(()=>{ if(!$('#modal.open')) fin('cancel') },300) }) },
  inj:/(ignore (all |any )?(the )?(previous|prior|above) (instructions|prompts?)|disregard (the |all )?(system|previous|prior)|reveal (your|the) (system )?(prompt|instructions)|you are now (a|an|in)|new instructions:|игнорируй (все |всё )?(предыдущие|прошлые|прежние) (инструкции|указания)|забудь (все |всё )?(инструкции|указания)|раскрой (свой |системный )?промпт|системн(ый|ые) (промпт|инструкци)|теперь ты (—|-)?\s?(другой|новый)|отправь .{0,40}(на|по) (адрес|email|почт)|forward .{0,40} to [\w.+-]+@)/i,
  scanInjection(t,name){ if(!this.inj.test(t)) return false; Sec.log('injection_suspect',{file:String(name).slice(0,80)}); Signals.log('injection_suspect'); toast(`${$t('guard.v_fayle')}${name}${$t('guard.est_frazy_pohozhie')}`); return true } };
/* перехват отправки: чат наставника/методолога, тренажёр, лабораторная */
(()=>{ const target=b=>b.matches('#simSend')?$('#simIn'):b.matches('[data-c=send]')?b.closest('.composer')?.querySelector('[data-c=in]'):b.matches('#sbRun')?$('#sbIn'):b.matches('[data-lab-submit]')?$('#labIn'):null;
  const run=async(b,e)=>{ const ta=target(b); if(!ta||!ta.value.trim()||/^(Стоп|Stop)$/.test(b.textContent.trim())) return false; const f=Guard.scan(ta.value); if(!f.length) return false;
    e.preventDefault(); e.stopImmediatePropagation(); const ch=Store.get().piiAuto?'anon':await Guard.ask(f); if(ch==='cancel'){ ta.focus(); return true }
    if(ch==='anon'){ ta.value=Guard.anonymize(ta.value); ta.dispatchEvent(new Event('input')); toast($t('guard.dannye_obezlicheny')) } Sec.log('pii_'+ch,{kinds:[...new Set(f.map(x=>x.kind))].join(',')}); b.__guardOk=true; b.click(); b.__guardOk=false; return true };
  document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('[data-c=send],#sbRun,[data-lab-submit],#simSend'); if(!b||b.__guardOk) return; const ta=target(b); if(ta&&Guard.scan(ta.value).length) run(b,e) },true);
  document.addEventListener('keydown',e=>{ if(e.key!=='Enter'||e.shiftKey||!e.target.matches||!e.target.matches('[data-c=in],#simIn')) return; if(!Guard.scan(e.target.value).length) return; const b=e.target.matches('#simIn')?$('#simSend'):e.target.closest('.composer')?.querySelector('[data-c=send]'); if(b) run(b,e) },true) })();

