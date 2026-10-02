/* «?» — горячие клавиши на любой странице */
addEventListener('keydown',e=>{ const ae=document.activeElement; if(e.key!=='?'||/INPUT|TEXTAREA|SELECT/.test(ae?.tagName)||ae?.isContentEditable) return; e.preventDefault(); showHotkeys() });
/* окно со списком горячих клавиш (доступно на любой странице по «?») */
function showHotkeys(){ const K=[['Space / K',$t('hotke.play_pause_media')],['← →',$t('hotke.seek_5_s')],['F',$t('hotke.media_fullscreen_focus')],['M',$t('hotke.mute_voice')],['N',$t('hotke.next_in_the')],['P',$t('hotke.back_in_the')],['S',$t('hotke.slow_mode')],['/ · Ctrl K',$t('hotke.search')],['?',$t('hotke.this_help')],['Esc',$t('hotke.close_dialog')]];
  openModal(`<h2 class="h3">${$t('hotke.keyboard_shortcuts')}</h2><table class="kbd-t">${K.map(([k,d])=>`<tr><td><kbd>${k}</kbd></td><td class="small t2">${d}</td></tr>`).join('')}</table><p class="xs muted" style="margin-top:12px">${$t('hotke.on_a_phone')}</p>`,$t('hotke.keyboard_shortcuts')) }
