/* =========================================================
   VoiceTrack — озвучка урока голосом курса («М4», Supertonic 3), записанная заранее (tools/voice/build_voice.py).
   На урок — один звуковой файл (media/voice/<id>.mp3) и таблица фраз: [слайд, фраза, начало, конец, хэш текста].
   Таблица лежит в data/voice/<id>.js и подгружается лениво; список озвученных уроков — VOICE_FILES (data/voice-index.js).
   Звуковые файлы есть только в версии для сайта (window.__MEDIA): в одном файле и в Claude озвучка — голосом браузера.
   • VoiceTrack.ensure(id) → Promise<таблица|null>;  VoiceTrack.seg(id, слайд, фраза, текст) → {start,end}|null
     (null, если текст фразы с тех пор изменили — хэш не совпал; тогда фразу читает другой голос).
   • VoiceTrack.chosen(lg, id) — выбран ли голос курса (по умолчанию — да, если урок озвучен).
   ========================================================= */
const VoiceTrack=(()=>{
  const T={}, wait={}; let broken=false;
  /* тот же короткий хэш FNV-1a по байтам UTF-8, что и в tools/voice/build_voice.py */
  const fnv=s=>{ let h=0x811c9dc5; for(const b of new TextEncoder().encode(s)){ h^=b; h=Math.imul(h,0x01000193)>>>0 } return h.toString(16).padStart(8,'0') };
  const has=id=>!!(window.__MEDIA&&!broken&&typeof VOICE_FILES!=='undefined'&&VOICE_FILES[id]);
  function add(id,d){ const idx={}; d.segs.forEach(([k,j,a,b,h])=>{ idx[k+':'+j]={start:a,end:b,h} }); T[id]={...d,idx}; (wait[id]||[]).forEach(f=>f(T[id])); delete wait[id] }
  function ensure(id){ if(!has(id)) return Promise.resolve(null); if(T[id]) return Promise.resolve(T[id]);
    return Lazy.script(VOICE_FILES[id]).then(()=>T[id]||new Promise(r=>{ (wait[id]=wait[id]||[]).push(r) })).catch(e=>{ ErrorLog.add('voice-track',e,{warn:true}); return null }) }
  function seg(id,k,j,text){ const t=T[id]; if(!t||broken) return null; const s=t.idx[k+':'+j]; return s&&s.h===fnv(text)?s:null }
  const audios={};
  function audio(id){ if(!audios[id]){ const a=new Audio(); a.preload='auto'; a.src=T[id].file; audios[id]=a } return audios[id] }
  function chosen(lg,id){ if(!has(id)||!T[id]) return false; const want=(Store.get().vVoice||{})[lg]; return want==null||want==='__course' }
  /* файл не загрузился (нет сети, старая версия сайта) — до перезагрузки страницы озвучка идёт другими голосами */
  function fail(e){ broken=true; ErrorLog.add('voice-track',e||'audio error',{warn:true}) }
  return { add, ensure, seg, audio, chosen, fail, has, ready:id=>!!T[id], fnv };
})();
