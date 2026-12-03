/* ---------- Кабинет → «Диагностика»: журнал ошибок приложения (ErrorLog) и состояние окружения ----------
   Нужна, чтобы ошибка не терялась: человек видит, что случилось, и может скопировать отчёт для поддержки.
   В отчёт попадают только технические данные (сообщение, место, страница) — без паролей, заметок и ответов. */
function diagTab(){ const L=ErrorLog.list().slice().reverse(); const f=t=>new Date(t).toLocaleString('ru-RU',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
  const env=[[$t('accoudiagn.rezhim'),SysBanner.local()?$t('accoudiagn.lokalnyy_dannye_v'):Auth.hosted?$t('host.diag_mode'):$t('accoudiagn.vnutri_claude_oblachna')],[$t('accoudiagn.sinhronizaciya'),{saved:$t('accoudiagn.sohraneno'),saving:$t('accoudiagn.sohranyaem'),offline:$t('accoudiagn.net_seti_povtorim'),local:$t('accoudiagn.na_etom_ustroystve')}[Vault.status]||Vault.status],[$t('accoudiagn.model_ai'),AI.current&&AI.current.id!=='mock'?$t('accoudiagn.nastoyaschaya_model'):$t('accoudiagn.oflayn_rezhim')],[$t('accoudiagn.set'),navigator.onLine?$t('accoudiagn.est'):$t('accoudiagn.net')],[$t('accoudiagn.brauzer'),navigator.userAgent.replace(/^Mozilla\/5\.0 /,'').slice(0,90)]];
  return `<div class="stack" style="max-width:760px"><p class="small t2">${$t('accoudiagn.zdes_vidno_chto')}</p>
    <dl class="diag-env">${env.map(([k,v])=>`<dt>${k}</dt><dd>${esc(String(v))}</dd>`).join('')}</dl>
    ${perfBlock()}
    <div class="row between" style="gap:10px;flex-wrap:wrap"><b>${$t('accoudiagn.zhurnal_oshibok')} ${L.length}</b><span class="row" style="gap:8px"><button type="button" class="btn sm" id="diagCopy">${$t('accoudiagn.skopirovat_otchet')}</button><button type="button" class="btn sm ghost" id="diagSave">${$t('accoudiagn.save_report')}</button><button type="button" class="btn sm ghost" id="diagClear" ${L.length?'':'disabled'}>${$t('accoudiagn.ochistit_zhurnal')}</button></span></div>
    ${L.length?`<ol class="diag-list">${L.map(r=>`<li class="${r.level==='warn'?'warn':'err'}"><span class="xs muted">${f(r.t)}${r.n>1?` · ×${r.n}`:''} · ${esc(r.route||'')}</span><b class="small">${esc(r.where)}<span class="xs muted"> · ${esc(r.cat||ErrorLog.catOf(r.where))}</span></b><span class="small t2">${esc(r.message)}</span></li>`).join('')}</ol>`:$t('accoudiagn.p_class_small')}</div>` }
/* «Скорость на этом устройстве» — сводка Perf.summary() (только эта вкладка браузера; полная версия — в отчёте .json) */
function perfBlock(){ const m=Perf.summary(), ms=v=>v==null?'—':v+' '+$t('accoudiagn.ms'), L=m.load;
  const rows=[[$t('accoudiagn.perf_load'),`FCP ${ms(L.fcpMs)} · LCP ${ms(L.lcpMs)} · ${$t('accoudiagn.perf_ready')} ${ms(L.loadMs)}`],[ 'CLS',String(L.cls)],
    [$t('accoudiagn.perf_long'),`${m.longTasks.count} · ${$t('accoudiagn.perf_max')} ${ms(m.longTasks.maxMs)}`],
    [$t('accoudiagn.perf_input'),m.interactions.count?`p75 ${ms(m.interactions.p75Ms)} · ${$t('accoudiagn.perf_max')} ${ms(m.interactions.maxMs)}`:'—'],
    [$t('accoudiagn.perf_nav'),m.transitions.count?`${$t('accoudiagn.perf_draw')} p50 ${ms(m.transitions.drawP50Ms)} · p95 ${ms(m.transitions.drawP95Ms)}`:'—'],
    [$t('accoudiagn.perf_mods'),`${m.modules.count} · ${$t('accoudiagn.perf_failed')} ${m.modules.failed} · p95 ${ms(m.modules.p95Ms)}`],
    [$t('accoudiagn.perf_mem'),m.memory?m.memory.usedMB+$t('accouv4.mb'):$t('accoudiagn.perf_na')]];
  return `<b class="small">${$t('accoudiagn.perf_title')}</b><dl class="diag-env">${rows.map(([k,v])=>`<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl>` }
/* отчёт — ErrorLog.report(): окружение, журнал, производительность, хранилище (без личных данных) + режим работы */
const diagReport=async()=>JSON.stringify({...(await ErrorLog.report()),mode:SysBanner.local()?'local':Auth.hosted?'hosted':'claude',sync:Vault.status},null,2);
function bindDiagTab(){ const c=$('#diagCopy'); c&&(c.onclick=async()=>copyText(await diagReport()));
  const sv=$('#diagSave'); sv&&(sv.onclick=async()=>{ const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([await diagReport()],{type:'application/json'})); a.download='ai-academy-diagnostics-'+today()+'.json'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),4000) });
  const x=$('#diagClear'); x&&(x.onclick=async()=>{ if(!await Dialog.confirm({title:$t('accoudiagn.ochistit_zhurnal_oshib'),text:$t('accoudiagn.zapisi_udalyatsya_tolk'),ok:$t('accoudiagn.ochistit')})) return; ErrorLog.clear(); Router.render.keepScroll=true; Router.render() }) }
