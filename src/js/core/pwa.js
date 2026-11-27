/* =========================================================
   PWA — установка на главный экран и уроки без интернета.
   Работает только в версии для сайта (http/https): у файла, открытого двойным щелчком (file://), браузер
   не разрешает service worker. Служебный файл — sw.js в корне сайта (src/pwa/sw.js, кладёт сборка).
   • Pwa.install()        — системное окно «Установить приложение» (Chrome/Edge/Android) или подсказка для iPhone.
   • Pwa.saveCourse(slug) — заранее скачать уроки курса вместе с озвучкой в кэш, чтобы они открывались офлайн.
   ========================================================= */
const Pwa=(()=>{
  const ok=/^https?:$/.test(location.protocol)&&'serviceWorker' in navigator&&!!window.__MEDIA;
  const OFF='aia-offline'; let prompt=null;
  const isIOS=/iPhone|iPad|iPod/i.test(navigator.userAgent), standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  if(ok){ addEventListener('load',()=>navigator.serviceWorker.register('sw.js'+(window.AIA_MEDIA_BASE?'?m='+encodeURIComponent(new URL(window.AIA_MEDIA_BASE).origin):'')).catch(e=>ErrorLog.add('pwa',e)));
    addEventListener('beforeinstallprompt',e=>{ e.preventDefault(); prompt=e });
    addEventListener('appinstalled',()=>{ prompt=null; try{ toast($t('pwa.installed')) }catch(e){ /* уведомления ещё не готовы */ } }) }
  const saved=()=>{ try{ return JSON.parse(localStorage.getItem('aia:offline')||'{}') }catch(e){ return {} } };
  const mark=(slug,v)=>{ const s=saved(); if(v) s[slug]=v; else delete s[slug]; try{ localStorage.setItem('aia:offline',JSON.stringify(s)) }catch(e){ /* хранилище недоступно — отметка не сохранится, кэш останется */ } };
  /* все файлы, нужные урокам курса офлайн: контент на обоих языках, таблицы фраз и звук озвучки, код страницы урока */
  function courseFiles(slug){ const c=courseBy(slug); if(!c) return []; const L=window.__LAZY||{}; const F=new Set(Object.keys(L).map(g=>'js/groups/'+g+'.js'+(L[g].h?'?h='+L[g].h:'')));  /* весь код страниц — он небольшой, а без него офлайн не откроется вход или кабинет */
    const add=(map,k)=>{ if(typeof map!=='undefined'&&map&&map[k]) F.add('js/'+map[k]) };
    allLessons(c).forEach(L=>{ add(typeof LESSON_FILES!=='undefined'?LESSON_FILES:null,L.title); add(typeof SCRIPT_FILES!=='undefined'?SCRIPT_FILES:null,L.id); add(typeof EXT_FILES!=='undefined'?EXT_FILES:null,L.id);
      add(typeof SCRIPT_EN_FILES!=='undefined'?SCRIPT_EN_FILES:null,L.id); add(typeof EXT_EN_FILES!=='undefined'?EXT_EN_FILES:null,L.id);
      if(typeof VOICE_FILES!=='undefined'&&VOICE_FILES[L.id]){ F.add('js/'+VOICE_FILES[L.id]); F.add(mediaURL('media/voice/'+L.id+'.mp3')) }
      if(typeof VOICE_EN_FILES!=='undefined'&&VOICE_EN_FILES[L.id]){ F.add('js/'+VOICE_EN_FILES[L.id]); F.add(mediaURL('media/voice-en/'+L.id+'.mp3')) } });
    return [...F] }
  async function saveCourse(slug,onp){ if(!ok) throw new Error($t('pwa.need_site')); const files=courseFiles(slug), cache=await caches.open(OFF); let done=0, bytes=0;
    for(let i=0;i<files.length;i+=4){ await Promise.all(files.slice(i,i+4).map(async f=>{ const r=await fetch(f,{cache:'no-cache',mode:/^https?:/.test(f)?'cors':undefined}); if(!r.ok) throw new Error(f+': '+r.status);
      bytes+=+(r.headers.get('content-length')||0); await cache.put(new URL(f,location.href).href,r); done++; onp&&onp(done,files.length) })) }
    mark(slug,{at:Date.now(),mb:Math.round(bytes/1048576)}); return {files:files.length,mb:Math.round(bytes/1048576)} }
  async function removeCourse(slug){ if(!ok) return; const cache=await caches.open(OFF); await Promise.all(courseFiles(slug).map(f=>cache.delete(new URL(f,location.href).href))); mark(slug,null) }
  function install(){ if(prompt){ const p=prompt; prompt=null; return p.prompt() }
    const k=isIOS?'pwa.ios_howto':ok?'pwa.menu_howto':'pwa.need_site'; return Dialog.confirm({title:$t('pwa.install'),text:$t(k),ok:$t('pwa.ok'),cancel:''}) }
  return { ok, install, saveCourse, removeCourse, courseFiles, saved, get canInstall(){ return !!prompt||(ok&&isIOS&&!standalone()) }, get installed(){ return standalone() } };
})();
