# Этап 1a (часть 2): кабинет, кабинет-хаб, слайды/робот, медиа-подсказка
import re, sys
P = '/srv/ai-academy/work.html'
s = open(P, encoding='utf-8').read()

def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: sys.exit(f'COUNT {c}!={n} for: {old[:120]!r}')
    s = s.replace(old, new)

def cut_stmt(start, end_marker=None):
    global s
    if s.count('\n' + start) != 1: sys.exit(f'CUT not unique/found: {start[:80]!r} ({s.count(chr(10)+start)})')
    i = s.find('\n' + start) + 1
    j = s.find(end_marker, i) + len(end_marker) if end_marker else s.find('\n', i)
    if s[j:j+1] == '\n': j += 1
    r = s[i:j]; s = s[:i] + s[j:]; return r

# ---------- Pages.account: вкладки «Медиа», «Хранилище», «Безопасность», «Данные и приватность» ----------
rep("const tabs=[['profile','Профиль'],['memory','Что AI знает обо мне'],['learning','Обучение'],['files','Файлы'],['security','Безопасность'],['settings','Настройки'],['data','Данные']];",
    "const tabs=[['profile','Профиль'],['memory','Что AI знает обо мне'],['learning','Обучение'],['media',tx('Медиа и заметки','Media & notes')],['files','Файлы'],['storage','Хранилище'],['security','Безопасность'],['settings','Настройки'],['data','Данные и приватность']];")
# старые тела вкладок security/data заменены функциями из модуля безопасности
i = s.find("  if(tab==='security') body=`<div class=\"grid g2\"><form id=\"pwForm\" novalidate>")
j = s.find("  if(tab==='settings') body=", i)
assert i > 0 and j > i
s = s[:i] + "  if(tab==='media') body=mediaTab();\n  if(tab==='storage') body=storageTab();\n  if(tab==='security') body=securityTab();\n" + s[j:]
i = s.find("  if(tab==='data') body=`<div class=\"stack\" style=\"max-width:620px\">")
j = s.find("  return `<div class=\"wrap\"><div class=\"acc-head\"", i)
assert i > 0 and j > i
s = s[:i] + "  if(tab==='data') body=privacyTab();\n" + s[j:]
rep("    try{ await Auth.changePassword($('#pwOld').value,n); toast('Пароль изменён'); pf.reset() }catch(x){ er.textContent=x.msg||'Не удалось сменить пароль' } } } };",
    "    try{ await Auth.changePassword($('#pwOld').value,n); toast('Пароль изменён'); pf.reset() }catch(x){ er.textContent=x.msg||'Не удалось сменить пароль' } } }\n  const tab=q.get('tab'); if(tab==='media') bindMediaTab(); if(tab==='security') bindSecurityTab(); if(tab==='storage') drawStorageTab(); if(tab==='data') bindPrivacyTab() };")
cut_stmt("const _acc7=Pages.account, _accA7=Pages.account.after;")
cut_stmt("Pages.account=q=>{ let h=_acc7(q);", "return h };")
cut_stmt("Pages.account.after=q=>{ _accA7&&_accA7(q);", "bindMediaTab() };")
cut_stmt("const _acc8=Pages.account, _accA8=Pages.account.after;")
cut_stmt("Pages.account=q=>{ const tab=q.get('tab')||'profile'; let h=_acc8(q);", "return h };")
cut_stmt("Pages.account.after=q=>{ _accA8&&_accA8(q);", "bindPrivacyTab() };")

# ---------- Pages.dashboard: «где остановились» + плитка «Медиа и заметки» ----------
rep("  const certs=COURSES.filter(c=>courseProgress(c)===100&&courseCert(c).ok).length; const mem=(s.memory||[]).length; const due=reviewDue().length;\n  return `<div class=\"wrap\">\n  ${pageHead(`Привет,",
    "  const certs=COURSES.filter(c=>courseProgress(c)===100&&courseCert(c).ok).length; const mem=(s.memory||[]).length; const due=reviewDue().length;\n  const rb=cur?resumeBits(cur):''; const nNotes=Object.values(Work.cache).reduce((a,w)=>a+(w.tsn||[]).length,0)+(s.library||[]).length;\n  return `<div class=\"wrap\">\n  ${pageHead(`Привет,")
rep("${cur?`<a class=\"btn primary lg magnetic\" href=\"#/lesson/${cur.id}\">",
    "${cur?`${rb?`<span class=\"xs muted resume-note\">↺ ${esc(rb)}</span>`:''}<a class=\"btn primary lg magnetic\" href=\"#/lesson/${cur.id}\">")
rep("  <div class=\"hub-sec\"><h2 class=\"h2\">Персональный AI</h2><div class=\"hub hub-2\" style=\"margin-top:0\">",
    "  <div class=\"hub-sec\"><h2 class=\"h2\">Персональный AI</h2><div class=\"hub hub-2\" style=\"margin-top:0\">${hubTile('#/account?tab=media','◉',tx('Медиа и заметки','Media & notes'),tx('Прогресс видео, слайдов и подкастов, заметки с таймкодами и сохранённые фрагменты.','Video, slides and podcast progress, timestamped notes and saved clips.'),nNotes,tx('заметок и фрагментов','notes & clips'),'#22D3EE','#B46BFF')}")
cut_stmt("const _dash7=Pages.dashboard;")
cut_stmt("Pages.dashboard=(...a)=>{ let h=_dash7(...a);", "'#22D3EE','#B46BFF')}`) };")

# ---------- Deck.build: озвучка слайдов (NARR) ----------
db = cut_stmt("Deck.build=function(L){ const key=L.id+':'+lessonLang(L)+':'+CUR_LANG;", "return this.cache[key]=S };")
cut_stmt("const _deckBuild8=Deck.build.bind(Deck);")
rep("return this.cache[key]=S }\n    const intro=tx('Вступление','Intro')", "return this.cache[key]=this.narrate(L,S) }\n    const intro=tx('Вступление','Intro')")
rep("    return this.cache[key]=S },\n  card(s,i,n){",
    "    return this.cache[key]=this.narrate(L,S) },\n  /* narrate: если для урока есть сценарий озвучки (NARR/NARR_EN) той же длины — подставить его в слайды */\n  narrate(L,S){ const N=(lessonLang(L)==='en'&&typeof NARR_EN!=='undefined'?NARR_EN:typeof NARR!=='undefined'?NARR:{})[L.title];\n    if(N&&N.length===S.length) S.forEach((s,i)=>{ s.narr=N[i]; s.say=Narr.plain(N[i]); s.parts=Narr.parts(N[i]) }); return S },\n  card(s,i,n){")

# ---------- mountDeck: робот-ведущий и голосовая дорожка ----------
md = cut_stmt("mountDeck=function(host,L){ _mountDeck8(host,L);", "attachVoiceTrack(host,L,v) }) };")
cut_stmt("const _mountDeck8=mountDeck;")
body = md[len("mountDeck=function(host,L){ _mountDeck8(host,L); "):md.rindex(" };")]
rep("function mountDeck(host,L){ const S=Deck.build(L), lg=lessonLang(L);",
    "/* mountDeck: слайды урока + робот-ведущий + голосовая дорожка (если загружена) */\nfunction mountDeck(host,L){ mountDeckCore(host,L); addRoboHost(host,L) }\n/* addRoboHost: робот в углу слайдов «говорит», пока идёт воспроизведение */\nfunction addRoboHost(host,L){ " + body + " }\nfunction mountDeckCore(host,L){ const S=Deck.build(L), lg=lessonLang(L);")

# ---------- MediaStore.voice ----------
mv = cut_stmt("MediaStore.voice=async function(L){", "kind:'local'}:null };")
mbody = mv[len("MediaStore.voice=async function(L){"):mv.rindex(" };")]
rep("const MediaStore={ shared:{}, mem:{}, urls:{},", "const MediaStore={ shared:{}, mem:{}, urls:{},\n  /* voice: озвучка урока — сначала общая (облако), затем загруженная на это устройство */\n  async voice(L){" + mbody + " },")

# ---------- MediaHint.show: позиционирование через Place и пауза во время тура ----------
mh = cut_stmt("MediaHint.show=function(key,text,anchor){", "b.remove() }) };")
i = s.find("const MediaHint={ show(key,text,anchor){"); j = s.find("Router.onLeave(()=>b.remove()) } };", i) + len("Router.onLeave(()=>b.remove()) } };")
assert i > 0 and j > i
s = s[:i] + "const MediaHint={ " + mh.rstrip('\n')[len("MediaHint."):].replace("show=function(key,text,anchor){", "show(key,text,anchor){", 1)[:-1] + " };" + s[j:]

open(P, 'w', encoding='utf-8').write(s)
print('ok')
