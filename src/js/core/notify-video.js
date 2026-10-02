/* уведомления о вышедших видео (по подписке «Уведомить о публикации») */
const _notif7=notifications;
notifications=function(){ const list=_notif7(); const w=Store.get().sig?.notifyVideo||[]; w.forEach(lid=>{ if(!(lid in MediaStore.shared)) MediaStore.loadShared(lid); const sh=MediaStore.shared[lid]; if(sh?.video?.id&&LESSONS[lid]) list.unshift(['▶',tx('Вышло видео к уроку','A lesson video is out'),lTitle(LESSONS[lid]),'#/lesson/'+lid+'?p=video&tab=video']) }); return list };
