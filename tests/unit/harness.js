/* Мини-фреймворк модульных тестов, который запускается прямо внутри собранного приложения (все модули — глобальные
   функции и объекты, как в работе). Никаких сторонних пакетов. test(имя, fn) · eq/ok/deepEq/throws · await-ы разрешены. */
(()=>{ const T=[]; window.test=(name,fn)=>T.push({name,fn});
  const fmt=v=>{ try{ return JSON.stringify(v) }catch(e){ return String(v) } };
  window.ok=(v,msg)=>{ if(!v) throw new Error(msg||'ожидалось истинное значение, получено '+fmt(v)) };
  window.eq=(a,b,msg)=>{ if(a!==b) throw new Error((msg?msg+': ':'')+'ожидалось '+fmt(b)+', получено '+fmt(a)) };
  window.deepEq=(a,b,msg)=>{ if(fmt(a)!==fmt(b)) throw new Error((msg?msg+': ':'')+'ожидалось '+fmt(b)+', получено '+fmt(a)) };
  window.throws=async(fn,msg)=>{ let t=false; try{ await fn() }catch(e){ t=true } if(!t) throw new Error(msg||'ожидалось исключение') };
  window.__runTests=async()=>{ const out=[]; for(const t of T){ const t0=performance.now(); try{ await t.fn(); out.push({name:t.name,ok:true,ms:Math.round(performance.now()-t0)}) }catch(e){ out.push({name:t.name,ok:false,err:String(e&&e.message||e).slice(0,300)}) } } return out };
})();
