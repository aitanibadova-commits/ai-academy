/* ---------- экспорт урока: конспект .md и офлайн-версия .html ---------- */
function lessonMarkdown(L){ const P=isPro(L)?proData(L):null, X=proX(L), lg=lessonLang(L); let md=`# ${lTitle(L)}\n\n`;
  if(!P){ lessonBlocks(L).forEach(b=>{ if(b.type==='text') md+=b.paras.join('\n\n')+'\n\n'; if(b.type==='prompt') md+=`### ${b.title||''}\n\n\`\`\`\n${b.text}\n\`\`\`\n\n`; if(b.type==='checklist') md+=b.items.map(x=>'- [ ] '+x).join('\n')+'\n\n' }) }
  else { md+=`> ${P.lead}\n\n`; if(X) md+=`**${$t('deck.the_situation')}.** ${X.hook}\n\n## ${$t('deck.after_this_lesson')}\n\n${X.learn.map(x=>'- '+x).join('\n')}\n\n`;
    [...P.s,...(X?X.sx:[])].forEach(([h,p])=>md+=`## ${h}\n\n${p}\n\n`);
    if(P.cs) md+=`## ${T(lg,'case')}: ${P.cs.title}\n\n- **${T(lg,'before')}:** ${P.cs.before}\n- **${T(lg,'did')}:** ${P.cs.after}\n- **${T(lg,'result')}:** ${P.cs.result}\n\n`;
    if(X) md+=`## ${$t('deck.why_it_works')}\n\n${X.why.join('\n\n')}\n\n## ${$t('lessoexpor.what_if')}\n\n${X.edge.map(([q,a])=>`**${q}**\n${a}`).join('\n\n')}\n\n`;
    md+=`## ${T(lg,'mistakes')}\n\n${[...P.err,...(X?X.err2:[])].map(x=>'- '+x).join('\n')}\n\n## ${$t('lessoexpor.working_templates')}\n\n${[P.tpl,...(X?X.tpl2:[])].filter(Boolean).map(t=>`### ${t.title}\n\n\`\`\`\n${t.text}\n\`\`\``).join('\n\n')}\n\n`;
    if(X&&X.read.length) md+=`## ${$t('lessoexpor.further_reading')}\n\n${X.read.map(([t,u,s])=>`- [${t}](${u}) — ${s}`).join('\n')}\n\n` }
  const w=Work.get(L.id); if(w.notes) md+=`## ${$t('lessoexpor.my_notes')}\n\n${w.notes}\n\n`; const ts=TsNotes.list(L.id); if(ts.length) md+=`## ${$t('lessoexpor.timestamped_notes')}\n\n${ts.map(n=>`- **${n.label}** (${n.src}): ${n.text}`).join('\n')}\n\n`;
  return md }
function lessonOfflineHtml(L){ const md=lessonMarkdown(L)+'\n\n---\n\n'+podMarkdown(L); return `<!doctype html><html lang="${lessonLang(L)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(lTitle(L))} — AI Academy</title><style>body{font:17px/1.7 -apple-system,Segoe UI,Inter,sans-serif;max-width:760px;margin:40px auto;padding:0 20px;color:#1b1d2a;background:#fbfbfe}h1,h2,h3{line-height:1.25;letter-spacing:-.01em}h2{margin-top:2em}pre{background:#eef0f7;padding:14px;border-radius:10px;white-space:pre-wrap;font-size:14px}blockquote{border-left:3px solid #8b7bff;margin:0;padding:4px 16px;color:#444}a{color:#5a4bff}</style></head><body>${MD(md)}<hr><p style="color:#777;font-size:13px">AI Academy · ${$t('lessoexpor.offline_copy_of')} · ${today()}</p></body></html>` }

