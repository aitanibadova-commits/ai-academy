/* =========================================================
   CORE: utils · store · AI provider layer · router
   ========================================================= */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* версия для телефона (m.html или автоопределение в однофайловой версии): без тяжёлых эффектов — WebGL, размытия, покадровой физики */
const IS_M=document.documentElement.dataset.dev==='m';
const today=()=>new Date().toISOString().slice(0,10);
/* адрес звука озвучки: по умолчанию рядом с сайтом (media/…); сборка может вынести звук на отдельный бесплатный CDN —
   тогда window.AIA_MEDIA_BASE = 'https://<cdn>/' (трафик звука — основная часть трафика сайта, см. docs/SCALE.md) */
const mediaURL=p=>(window.AIA_MEDIA_BASE&&/^media\//.test(p)?window.AIA_MEDIA_BASE.replace(/\/?$/,'/')+p:p);

