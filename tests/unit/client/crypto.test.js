// Шифрование заметок: AES-GCM, обёртка ключа паролем и ключом восстановления; TOTP по RFC 6238
test('шифрование → расшифровка возвращает те же данные; IV каждый раз новый', async()=>{
  const acc={}; const {enc,recovery}=await SecureStore.unlock('Pass-Word-77',acc); ok(enc&&enc.wrapped&&recovery,'ключ создан');
  const a=await SecureStore.enc({t:'секрет ✓'}), b=await SecureStore.enc({t:'секрет ✓'});
  deepEq(await SecureStore.dec(a),{t:'секрет ✓'}); ok(a.iv!==b.iv,'IV не повторяется'); ok(!a.ct.includes('секрет'));
  window.__enc=enc; window.__rec=recovery });
test('неверный пароль не разворачивает ключ', async()=>{ await throws(()=>SecureStore.unlock('wrong-pass',{enc:window.__enc})) });
test('испорченный шифртекст не расшифровывается (целостность GCM)', async()=>{ await SecureStore.unlock('Pass-Word-77',{enc:window.__enc}); const a=await SecureStore.enc({x:1}); const bad={...a,ct:a.ct.slice(0,-4)+(a.ct.slice(-4)==='AAAA'?'BBBB':'AAAA')}; await throws(()=>SecureStore.dec(bad)) });
test('смена пароля: старым больше нельзя, новым — можно, данные те же', async()=>{
  const a=await SecureStore.enc({n:7}); const enc2=await SecureStore.rewrap(window.__enc,'Pass-Word-77','New-Pass-88');
  await throws(()=>SecureStore.unlock('Pass-Word-77',{enc:enc2})); await SecureStore.unlock('New-Pass-88',{enc:enc2}); deepEq(await SecureStore.dec(a),{n:7}); window.__enc2=enc2 });
test('ключ восстановления открывает данные и задаёт новый пароль', async()=>{
  const a=await SecureStore.enc({r:1}); const enc3=await SecureStore.fromRecovery(window.__enc2,window.__rec,'Third-Pass-99');
  await SecureStore.unlock('Third-Pass-99',{enc:enc3}); deepEq(await SecureStore.dec(a),{r:1});
  await throws(()=>SecureStore.fromRecovery(window.__enc2,'AAAA-BBBB-CCCC-DDDD-EEEE-FFFF','x')) });
test('TOTP: тестовый вектор RFC 6238 (SHA-1, T=59 → 287082)', async()=>{
  const secret='GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ'; /* «12345678901234567890» */ eq(await TOTP.code(secret,59*1000),'287082') });
test('TOTP: секрет — 32 символа base32', ()=>{ ok(/^[A-Z2-7]{32}$/.test(TOTP.secret())) });
