/* ---------- RoboHost: единый робот-ведущий платформы ---------- */
const ROBOT_SVG=(sz=160,bg=null)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="${sz}" height="${sz}" role="img" aria-label="${$t('robohost.robot_veduschiy')}">${bg?`<rect width="200" height="200" fill="${bg}"/><circle cx="100" cy="92" r="92" fill="#1B2150"/>`:''}
  <defs><linearGradient id="rb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F2F5FF"/><stop offset="1" stop-color="#AFC4FF"/></linearGradient><linearGradient id="rv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141A3D"/><stop offset="1" stop-color="#0A0D22"/></linearGradient><radialGradient id="re" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#CFF6FF"/><stop offset=".55" stop-color="#57D1FF"/><stop offset="1" stop-color="#57D1FF" stop-opacity="0"/></radialGradient></defs>
  <g class="rb-body"><rect x="58" y="150" width="84" height="40" rx="18" fill="url(#rb)"/><rect x="88" y="138" width="24" height="16" rx="6" fill="#98A9E8"/></g>
  <g class="rb-head"><line x1="100" y1="22" x2="100" y2="40" stroke="#AFC4FF" stroke-width="4" stroke-linecap="round"/><circle class="rb-ant" cx="100" cy="18" r="7" fill="#FF8FD0"/>
   <rect x="34" y="38" width="132" height="104" rx="40" fill="url(#rb)"/><rect x="26" y="74" width="14" height="32" rx="7" fill="#98A9E8"/><rect x="160" y="74" width="14" height="32" rx="7" fill="#98A9E8"/>
   <rect x="48" y="54" width="104" height="72" rx="30" fill="url(#rv)"/>
   <g class="rb-eyes"><circle cx="78" cy="84" r="15" fill="url(#re)"/><circle cx="122" cy="84" r="15" fill="url(#re)"/><ellipse class="rb-eye" cx="78" cy="84" rx="7" ry="8" fill="#E9FBFF"/><ellipse class="rb-eye" cx="122" cy="84" rx="7" ry="8" fill="#E9FBFF"/></g>
   <circle cx="60" cy="106" r="5" fill="#FF8FD0" opacity=".55"/><circle cx="140" cy="106" r="5" fill="#FF8FD0" opacity=".55"/>
   <rect class="rb-mouth" x="86" y="106" width="28" height="7" rx="3.5" fill="#7FE0FF"/></g></svg>`;
const RoboHost={ html(lg){ const c=mediaCfg().avatar; return `<div class="robo" aria-hidden="true"><div class="robo-disc">${ROBOT_SVG(120)}</div><span class="robo-name">${esc(lg==='en'?c.nameEn:c.name)}</span></div>` },
  set(host,on){ const r=host&&host.querySelector('.robo'); r&&r.classList.toggle('talk',!!on) },
  async png(){ const svg=ROBOT_SVG(1024,'#0A0D1F'); const img=new Image(); img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg); await img.decode(); const c=document.createElement('canvas'); c.width=c.height=1024; c.getContext('2d').drawImage(img,0,0,1024,1024); return await new Promise(r=>c.toBlob(r,'image/png')) } };

