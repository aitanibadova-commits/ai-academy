// Архив экспорта: CRC-32 и структура ZIP
test('CRC-32 совпадает с эталоном («123456789» → 0xCBF43926)', ()=>{ eq(Zip.crc(new TextEncoder().encode('123456789')),0xCBF43926) });
test('Zip.make: правильные сигнатуры, число файлов и содержимое', async()=>{
  const blob=await Zip.make([{name:'a.txt',data:'привет'},{name:'папка/b.json',data:'{"x":1}'}]); const u=new Uint8Array(await (blob.arrayBuffer?blob.arrayBuffer():new Response(blob).arrayBuffer()));
  const dv=new DataView(u.buffer); eq(dv.getUint32(0,true),0x04034b50,'локальный заголовок');
  let eocd=-1; for(let i=u.length-22;i>=0;i--) if(dv.getUint32(i,true)===0x06054b50){ eocd=i; break } ok(eocd>0,'конец каталога'); eq(dv.getUint16(eocd+10,true),2,'файлов в каталоге');
  const txt=new TextDecoder().decode(u); ok(txt.includes('привет')&&txt.includes('{"x":1}')) });
test('Zip.make: большой файл (>1 МБ) — CRC через фоновый поток совпадает с прямым расчётом', async()=>{
  const big=new Uint8Array(1.5*1048576); for(let i=0;i<big.length;i++) big[i]=i*31&255; const {crcs}=await Zip.crcAll([big]); eq(crcs[0],Zip.crc(big)) });
