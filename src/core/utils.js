/* core/utils.js — Мелкие утилиты: DOM-селекторы, экранирование, даты, хэши, форматирование. Без зависимостей. */
/* =========================================================
   SEED DATA
   Все сущности генерируются из компактных описаний — так же,
   как их будет отдавать API. Модель данных = Prisma-схема (см. /admin → Схема).
   ========================================================= */
const COLORS=[["#6C8CFF","#B7A4FF"],["#57D1C9","#6C8CFF"],["#FF9A8B","#B7A4FF"],["#9CD6FF","#57D1C9"],["#C9A7FF","#FF9ACB"],["#7FE0B5","#9CD6FF"],["#F2C77A","#FF9A8B"],["#8FA2FF","#57D1C9"],["#B7A4FF","#6C8CFF"],["#FFB38A","#C9A7FF"]];
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const pal=s=>COLORS[hash(s)%COLORS.length];
const slugify=s=>s.toLowerCase().replace(/[^a-z0-9а-яё]+/gi,'-').replace(/^-|-$/g,'');
/* =========================================================
   CORE: utils · store · AI provider layer · router
   ========================================================= */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches;
const today=()=>new Date().toISOString().slice(0,10);
/* ---------- Search (глобальный, по всем сущностям) ---------- */
function stem(w){ return w.toLowerCase().replace(/[^a-zа-яё0-9]/gi,'').slice(0,5) }
const fmtDate=d=>d.toLocaleDateString('ru-RU',{day:'numeric',month:'long'});
const addDays=n=>new Date(Date.now()+n*864e5).toISOString().slice(0,10);
function seededShuffle(arr,seed){ const a=[...arr]; let h=seed; for(let i=a.length-1;i>0;i--){ h=Math.imul(h^(h>>>15),2246822507)>>>0; const j=h%(i+1); [a[i],a[j]]=[a[j],a[i]] } return a }
/* =========================================================
   ВИДЕОУРОК НА СТРАНИЦЕ — анимированные слайды с озвучкой (Web Speech API)
   и субтитрами. Работает в любой среде без внешних плееров.
   ========================================================= */
const splitSent=t=>(String(t).match(/[^.!?…]+[.!?…]+["»)]?|[^.!?…]+$/g)||[t]).map(s=>s.trim()).filter(Boolean);
function resizeImage(file,max){ return new Promise((res,rej)=>{ const fr=new FileReader(); fr.onerror=rej; fr.onload=()=>{ const img=new Image(); const u=fr.result; img.onload=()=>{ const k=Math.min(1,max/Math.max(img.width,img.height)); const c=document.createElement('canvas'); c.width=Math.round(img.width*k); c.height=Math.round(img.height*k); c.getContext('2d').drawImage(img,0,0,c.width,c.height); res(c.toDataURL('image/jpeg',.85)) }; img.onerror=rej; img.src=u }; fr.readAsDataURL(file) }) }
const has=(A,k,v)=>Array.isArray(A[k])?A[k].includes(v):A[k]===v;
const sleep=ms=>new Promise(r=>setTimeout(r,REDUCED?0:ms));
const fmtT=s=>{ s=Math.max(0,Math.floor(+s||0)); const h=Math.floor(s/3600), m=Math.floor(s%3600/60), x=s%60; return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0') };
const uid7=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const fileSlug=t=>String(t).toLowerCase().replace(/[^a-zа-яё0-9]+/gi,'-').replace(/^-|-$/g,'').slice(0,50)||'lesson';
/* вкладка «Медиа» в кабинете (без переписывания страницы) */

/* дашборд: точка возврата и плитка «Медиа» */

/* главная: виджет «Продолжить» */
function sessionStorageGet(k){ try{ return sessionStorage.getItem('aia:'+k) }catch(e){ return window['__ss'+k] } }
function sessionStorageSet(k,v){ try{ sessionStorage.setItem('aia:'+k,v) }catch(e){ window['__ss'+k]=v } }
const b64e=buf=>{ const a=new Uint8Array(buf); let s=''; for(let i=0;i<a.length;i+=0x8000) s+=String.fromCharCode.apply(null,a.subarray(i,i+0x8000)); return btoa(s) };
const b64d=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const hexOf=buf=>[...new Uint8Array(buf)].map(x=>x.toString(16).padStart(2,'0')).join('');
const sha256hex=async t=>hexOf(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)));
const sha1hex=async t=>hexOf(await crypto.subtle.digest('SHA-1',new TextEncoder().encode(t)));
const rnd=n=>crypto.getRandomValues(new Uint8Array(n));
const safeName=t=>String(t).replace(/[\\/:*?"<>|]+/g,'-').slice(0,80)||'file';
/* ---------- кабинет: «Безопасность», «Хранилище», «Данные и приватность» ---------- */
const fmtB=b=>b>=1073741824?(b/1073741824).toFixed(1)+' ГБ':b>=1048576?(b/1048576).toFixed(1)+' МБ':b>=1024?Math.round(b/1024)+' КБ':(b||0)+' Б';
const fmtDT=t=>new Date(t).toLocaleString('ru-RU',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'});
