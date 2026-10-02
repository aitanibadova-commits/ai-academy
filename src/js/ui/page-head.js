/* =========================================================
   v6 — отдельные страницы вместо плотных экранов
   ========================================================= */
const pageHead=(kick,title,lead,right)=>`<header class="page-head"><div style="max-width:780px">${kick?`<div class="kick">${kick}</div>`:''}<h1 class="h1">${title}</h1>${lead?`<p class="lead">${lead}</p>`:''}</div>${right?`<div class="row" style="gap:10px">${right}</div>`:''}</header>`;
const backTo=(href,label)=>`<a href="${href}">← ${label}</a>`;
const hubTile=(href,ic,title,desc,big,bigSub,a,b)=>`<a class="hub-tile" href="${href}" data-tilt style="--a:${a};--b:${b}"><span class="ic" aria-hidden="true">${ic}</span><h3>${title}</h3><p>${desc}</p><div class="big"><span><b>${big}</b>${bigSub?` <span>${bigSub}</span>`:''}</span><span class="go">${$t('pagehead.otkryt')}</span></div></a>`;

