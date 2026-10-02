/* ---------- уведомления безопасности и адаптация по месту ---------- */
const _notif8=notifications;
notifications=function(){ const list=_notif8(); (Store.get().secNotices||[]).filter(n=>n.t>Date.now()-14*864e5).forEach(n=>list.unshift(['🛡',$t('securnotic.bezopasnost'),n.text,'#/account?tab=security'])); if((Store.get().storageWarn||0)>.8) list.unshift(['▤',$t('securnotic.hranilische_pochti_zap'),`${$t('securnotic.zanyato')} ${Math.round(Store.get().storageWarn*100)}${$t('securnotic.ochistite_kesh_video')}`,'#/account?tab=storage']); return list };
const _adapt8=adaptations;
adaptations=function(){ const out=_adapt8(); const w=Store.get().storageWarn||0; if(w>.8) out.push({id:'storage',title:$t('securnotic.osvobodit_mesto_v'),why:`${$t('securnotic.brauzer_zapolnen_na')} ${Math.round(w*100)}${$t('securnotic.starye_video_mozhno')}`,act:'open:#/account?tab=storage'}); return out };
const _sigc8=Signals.compute.bind(Signals);
Signals.compute=function(){ const r=_sigc8(); const g=Store.get(); return [...r,[$t('signa.podderzhka'),$t('securnotic.hranilische_brauzera'),g.storageWarn?Math.round(g.storageWarn*100)+'%':$t('securnotic.v_norme')],[$t('signa.podderzhka'),$t('securnotic.preduprezhdeniy_bezopa'),(g.secNotices||[]).filter(n=>n.t>Date.now()-14*864e5).length]] };

