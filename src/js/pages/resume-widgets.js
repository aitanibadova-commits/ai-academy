/* дашборд: точка возврата и плитка «Медиа» */
const _dash7=Pages.dashboard;
Pages.dashboard=(...a)=>{ let h=_dash7(...a); const s=Store.get(); const cur=s.lastLesson&&LESSONS[s.lastLesson]; const rb=cur?resumeBits(cur):'';
  if(rb) h=h.replace('<a class="btn primary lg magnetic" href="#/lesson/',`<span class="xs muted resume-note">↺ ${esc(rb)}</span><a class="btn primary lg magnetic" href="#/lesson/`);
  const nNotes=Object.values(Work.cache).reduce((a,w)=>a+(w.tsn||[]).length,0)+(s.library||[]).length;
  return h.replace(/(<div class="hub-sec"><h2 class="h2">(Персональный AI|Personal AI)<\/h2><div class="hub hub-2" style="margin-top:0">)/,`$1${hubTile('#/account?tab=media','◉',$t('resumwidge.media_notes'),$t('resumwidge.video_slides_and'),nNotes,$t('resumwidge.notes_clips'),'#22D3EE','#B46BFF')}`) };

/* главная: виджет «Продолжить» */
const _homeA7=Pages.home.after;
Pages.home.after=(...a)=>{ _homeA7&&_homeA7(...a); const s=Store.get(); const L=Auth.user&&s.lastLesson&&LESSONS[s.lastLesson]; if(!L||sessionStorageGet('contHide')) return; const rb=resumeBits(L);
  document.body.insertAdjacentHTML('beforeend',`<div class="cont-widget glass" id="contW" role="complementary" aria-label="${$t('resumwidge.continue_learning')}"><div style="min-width:0"><span class="xs muted">${$t('resumwidge.pick_up_where')}</span><b class="small">${esc(lTitle(L))}</b>${rb?`<span class="xs t2">${esc(rb)}</span>`:''}</div><a class="btn sm primary" href="#/lesson/${L.id}">▶ ${$t('resumwidge.continue')}</a><button class="btn sm ghost icon" id="contX" aria-label="${$t('resumwidge.hide')}">✕</button></div>`);
  $('#contX').onclick=()=>{ sessionStorageSet('contHide',1); $('#contW').remove() }; Router.onLeave(()=>$('#contW')?.remove()) };
function sessionStorageGet(k){ try{ return sessionStorage.getItem('aia:'+k) }catch(e){ return window['__ss'+k] } }
function sessionStorageSet(k,v){ try{ sessionStorage.setItem('aia:'+k,v) }catch(e){ window['__ss'+k]=v } }
