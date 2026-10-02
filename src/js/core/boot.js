/* ---------- boot ---------- */
document.documentElement.dataset.theme=Store.get().theme==='light'?'light':'dark';
if(Store.get().notifsRead) $('#notifDot').hidden=true;
renderNavAuth();
Vault.onStatus(()=>{ const d=$('.sync-dot'); if(!d) return; const st={saved:['ok',$t('navauth.sohraneno_v_oblake')],saving:['warn',$t('navauth.sohranyaem')],offline:['err',$t('navauth.net_svyazi_povtorim')],local:['muted',$t('navauth.dannye_na_etom')]}[Vault.status]; d.className='sync-dot '+st[0]; d.title=st[1] });
initAssistant();
Auth.init();
AI.onChange(()=>{ $$('.ai-src').forEach(e=>e.outerHTML=aiBadge()) });
let lastRoute=parseRoute(location.hash);
addEventListener('hashchange',()=>{ const to=parseRoute(location.hash), from=lastRoute; const m=$('#main'); const same=from&&from.path===to.path; lastRoute=to;
  if(same){ Transit.cur=null; return Router.render() } Wash.play(); const k=Transit.kind(from,to); Transit.cur=k; Transit.d=Transit.dir(from,to);
  if(REDUCED||!m.firstElementChild||!m.animate||k==='wave') return Router.render();
  const a=m.animate(Transit.out[k](Transit.d),{duration:k==='dissolve'?260:220,easing:'cubic-bezier(.4,0,1,1)'}); a.onfinish=()=>Router.render() });
document.addEventListener('click',e=>{ const m=$('#userMenu'); if(!m.hidden&&!e.target.closest('#userMenu,[data-act=userMenu]')) m.hidden=true });
Router.render.focus=false; Router.render();
try{ performance.mark('aia:first-render') }catch(e){ ErrorLog.add('boot',e,{warn:true}) }
/* после первой отрисовки: подсказки-туры, а в свободное время — плеер и материалы урока, к которому человек скорее всего вернётся
   (не на медленной сети и не в режиме экономии трафика) */
Lazy.need('tours').catch(e=>ErrorLog.add('tours',e));
(Auth.ready||Promise.resolve()).then(()=>(window.requestIdleCallback||(f=>setTimeout(f,1500)))(()=>{ try{
  const c=navigator.connection; if(c&&(c.saveData||/(^|-)2g$/.test(c.effectiveType||''))) return;
  const s=Store.get(), L=Auth.user&&s.lastLesson&&LESSONS[s.lastLesson]; if(!L) return;
  Lazy.need('lesson').catch(()=>{}); Content.ensure(contentNeeds('lesson',L.id)||[]).catch(()=>{});
}catch(e){ ErrorLog.add('prefetch',e) } }));
