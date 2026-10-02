/* ---------- уведомления безопасности и адаптация по месту ---------- */
const _notif8=notifications;
notifications=function(){ const list=_notif8(); (Store.get().secNotices||[]).filter(n=>n.t>Date.now()-14*864e5).forEach(n=>list.unshift(['🛡','Безопасность',n.text,'#/account?tab=security'])); if((Store.get().storageWarn||0)>.8) list.unshift(['▤','Хранилище почти заполнено',`Занято ${Math.round(Store.get().storageWarn*100)}% — очистите кэш видео`,'#/account?tab=storage']); return list };
const _adapt8=adaptations;
adaptations=function(){ const out=_adapt8(); const w=Store.get().storageWarn||0; if(w>.8) out.push({id:'storage',title:'Освободить место в хранилище',why:`браузер заполнен на ${Math.round(w*100)}% — старые видео можно удалить, прогресс не пострадает`,act:'open:#/account?tab=storage'}); return out };
const _sigc8=Signals.compute.bind(Signals);
Signals.compute=function(){ const r=_sigc8(); const g=Store.get(); return [...r,['Поддержка','Хранилище браузера',g.storageWarn?Math.round(g.storageWarn*100)+'%':'в норме'],['Поддержка','Предупреждений безопасности (14 дней)',(g.secNotices||[]).filter(n=>n.t>Date.now()-14*864e5).length]] };

