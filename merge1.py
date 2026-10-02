# Этап 1a: сводим «обёртки поверх обёрток» в единые определения (поведение не меняется)
import re, sys
P = '/srv/ai-academy/work.html'
s = open(P, encoding='utf-8').read()

def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n:
        sys.exit(f'COUNT {c}!={n} for: {old[:120]!r}')
    s = s.replace(old, new)

def cut_stmt(start, end_marker=None):
    """удалить оператор, начинающийся с start (в начале строки) и заканчивающийся end_marker+перевод строки"""
    global s
    i = s.find('\n' + start)
    if i < 0 or s.count('\n' + start) != 1:
        sys.exit(f'CUT not unique/found: {start[:80]!r} ({s.count(chr(10)+start)})')
    i += 1
    j = s.find(end_marker, i) + len(end_marker) if end_marker else s.find('\n', i)
    if s[j:j+1] == '\n': j += 1
    removed = s[i:j]
    s = s[:i] + s[j:]
    return removed

def take(start, end_marker):
    """вырезать оператор и вернуть его текст"""
    return cut_stmt(start, end_marker)

# ---------- Signals.log / Signals.compute ----------
pre = "if(type==='slow_mode_on'){ const s=Store.get(); Store.set({sig:{...(s.sig||{}),slowLog:[...((s.sig||{}).slowLog||[]),today()].slice(-40)}}) } if(type==='note_at_timestamp'){ const s=Store.get(); Store.set({sig:{...(s.sig||{}),tsNotes:((s.sig||{}).tsNotes||0)+1}}) } if(type==='micro_bad'||type==='micro_ok'){ const s=Store.get(); const g=s.sig||{}; Store.set({sig:{...g,[type==='micro_ok'?'mOk':'mBad']:(g[type==='micro_ok'?'mOk':'mBad']||0)+1}}) }"
post = "if(type==='lab'&&window.__labSnap){ const sn=window.__labSnap; window.__labSnap=null; setTimeout(()=>undoToast(tx(`Лабораторная отправлена · ${data?.score??''}/100`,`Lab submitted · ${data?.score??''}/100`),()=>{ Work.set(sn.lid,{attempts:sn.attempts}); Store.set(s=>({labs:{...(s.labs||{}),[sn.lid]:sn.labs||undefined},xp:sn.xp,portfolio:sn.portfolio,phk:{...(s.phk||{}),[sn.lid]:sn.phk||{}},phases:{...(s.phases||{}),[sn.lid]:sn.ph||[]}})); if(LX&&LX.id===sn.lid) l7Show(LX.ph) }),200) }"
rep("const Signals={ log(type,data={}){ const s=Store.get();",
    "const Signals={\n  /* log: записывает событие обучения в state.sig (счётчики) и в журнал IndexedDB.\n     Сначала — счётчики режимов урока (медленный режим, заметки, микро-проверки), затем общие счётчики,\n     в конце — для лабораторной показывается «Отменить» (снимок кладёт bindLab в window.__labSnap). */\n  log(type,data={}){ " + pre + "\n    const s=Store.get();")
rep("Store.set({sig}); if(typeof IDB!=='undefined') IDB.event(type,data) },",
    "Store.set({sig}); if(typeof IDB!=='undefined') IDB.event(type,data);\n    " + post + " },")
cut_stmt("const _slog7=Signals.log.bind(Signals);")
cut_stmt("Signals.log=function(type,data){ if(type==='slow_mode_on')", " return _slog7(type,data) };")
cut_stmt("const _slog7b=Signals.log;")
cut_stmt("Signals.log=function(type,data){ const r=_slog7b(type,data);", " return r };")
rows7 = "['Понимание','Микро-проверки: точность',(g.mOk||0)+(g.mBad||0)?Math.round((g.mOk||0)/((g.mOk||0)+(g.mBad||0))*100)+'%':'—'],['Формат','Медленный режим за 7 дней',slowWeek()],['Формат','Заметок к таймкодам',g.tsNotes||0]"
rows8 = "['Поддержка','Хранилище браузера',s.storageWarn?Math.round(s.storageWarn*100)+'%':'в норме'],['Поддержка','Предупреждений безопасности (14 дней)',(s.secNotices||[]).filter(n=>n.t>Date.now()-14*864e5).length]"
rep("['Поддержка','Тренд самочувствия',moods.length>1?(moods[moods.length-1].v-moods[0].v>0?'растёт':moods[moods.length-1].v-moods[0].v<0?'падает':'ровно'):'—']] } };",
    "['Поддержка','Тренд самочувствия',moods.length>1?(moods[moods.length-1].v-moods[0].v>0?'растёт':moods[moods.length-1].v-moods[0].v<0?'падает':'ровно'):'—'],\n     " + rows7 + ",\n     " + rows8 + "] } };")
rep("  compute(){ const s=Store.get(), g=s.sig||{};",
    "  /* compute: таблица сигналов для страницы «Сигналы обучения» — [группа, показатель, значение] */\n  compute(){ const s=Store.get(), g=s.sig||{};")
cut_stmt("const _sigc7=Signals.compute.bind(Signals);")
cut_stmt("Signals.compute=function(){ const r=_sigc7();", "] };")
cut_stmt("const _sigc8=Signals.compute.bind(Signals);")
cut_stmt("Signals.compute=function(){ const r=_sigc8();", "] };")

# ---------- adaptations: правила плана + правила медиа/хранилища ----------
rep("function adaptations(){ const s=Store.get(), g=s.sig||{}, out=[]; if(!s.plan) return out;",
    "/* planAdaptations: предложения перестроить план по сигналам (точность, темп, настроение, повторения).\n   Возвращает [{id,title,why,act}], act — действие для applyAdapt. Без плана — пусто. */\nfunction planAdaptations(){ const s=Store.get(), g=s.sig||{}, out=[]; if(!s.plan) return out;")
a7 = cut_stmt("adaptations=function(){ const out=_adapt7();", " return out };")
a8 = cut_stmt("adaptations=function(){ const out=_adapt8();", " return out };")
cut_stmt("const _adapt7=adaptations;"); cut_stmt("const _adapt8=adaptations;")
body7 = a7[a7.index('const s=Store.get();'):a7.rindex(' return out };')]
body8 = a8[a8.index('const w=Store.get()'):a8.rindex(' return out };')]
rep("function applyAdapt(", "/* adaptations: все рекомендации методолога — правила плана, медленный режим за неделю, заполненность хранилища */\nfunction adaptations(){ const out=planAdaptations();\n  { " + body7 + " }\n  { " + body8 + " }\n  return out }\n\nfunction applyAdapt(")

# ---------- notifications ----------
rep("function notifications(){ const s=Store.get(), out=[]; if(!Auth.user) return out;",
    "/* planNotifications: напоминания по учёбе (повторение, отставание, план на сегодня, экзамены, серия) */\nfunction planNotifications(){ const s=Store.get(), out=[]; if(!Auth.user) return out;")
n7 = cut_stmt("notifications=function(){ const list=_notif7();", " return list };")
n8 = cut_stmt("notifications=function(){ const list=_notif8();", " return list };")
cut_stmt("const _notif7=notifications;"); cut_stmt("const _notif8=notifications;")
b7 = n7[n7.index('const w=Store.get()'):n7.rindex(' return list };')]
b8 = n8[n8.index('(Store.get().secNotices'):n8.rindex(' return list };')]
i = s.find('function planNotifications(){'); j = s.find('\n  return out }\n', i) + len('\n  return out }\n')
s = s[:j] + "/* notifications: колокольчик — учёба + новые видео к урокам + безопасность и хранилище (самые важные — сверху) */\nfunction notifications(){ const list=planNotifications();\n  { " + b7 + " }\n  " + b8 + "\n  return list }\n" + s[j:]

# ---------- savePlan ----------
rep("function savePlan(p){ Store.set(s=>({plan:p,", "/* writePlan: сохранить план и записать курсы плана как начатые */\nfunction writePlan(p){ Store.set(s=>({plan:p,")
sp = cut_stmt("savePlan=function(p){ const prev=Store.get().plan;", " return r };")
cut_stmt("const _savePlan7=savePlan;")
sp = sp.replace("savePlan=function(p){", "/* savePlan: сохранить план; если план меняют вне онбординга — предложить «Отменить» */\nfunction savePlan(p){").replace("_savePlan7(", "writePlan(").replace(" return r };", " return r }")
rep("function writePlan(p){", sp.rstrip('\n') + "\nfunction writePlan(p){")

# ---------- searchAll ----------
rep("function searchAll(q){", "/* searchCatalog: поиск по курсам, урокам, промптам, инструментам, проектам и моделям */\nfunction searchCatalog(q){")
sa = cut_stmt("searchAll=function(qs){ const r=_search7(qs);", "...r} };")
cut_stmt("const _search7=searchAll;")
sa = sa.replace("searchAll=function(qs){ const r=_search7(qs);", "/* searchAll: каталог + «моменты уроков» (разделы теории, реплики подкаста, заметки к таймкодам) */\nfunction searchAll(qs){ const r=searchCatalog(qs);").replace("...r} };", "...r} }")
rep("function searchCatalog(q){", sa.rstrip('\n') + "\nfunction searchCatalog(q){")

# ---------- chatSuggest ----------
rep("function chatSuggest(ctx){ const en=chatLang(ctx)==='en'; return ctx.lessonId?",
    "function chatSuggest(ctx){ if(ctx.role==='mentor') return ['Я отстаю — что делать?','Как не бросить на середине?','Подходит ли мне мой темп?','Какой проект сделать для портфолио?']; const en=chatLang(ctx)==='en'; return ctx.lessonId?")
cut_stmt("const _chatSuggest0=chatSuggest; chatSuggest=function(ctx){", "_chatSuggest0(ctx) };")

# ---------- mountChat + голосовой ввод ----------
mc = cut_stmt("mountChat=function(host,ctx){ _mountChat7(host,ctx);", "toast(en?'Voice input is not supported here':'Голосовой ввод здесь не поддерживается') } } };")
cut_stmt("const _mountChat7=mountChat;")
mc = mc.replace("mountChat=function(host,ctx){ _mountChat7(host,ctx); const SR=", "/* addDictation: кнопка 🎙 — диктовка вопроса через Web Speech API (если браузер поддерживает) */\nfunction addDictation(host,ctx){ const SR=").rstrip('\n')
mc = mc[:-len(' } } };')] + ' } } }'
rep("function mountChat(host,ctx){", "/* mountChat: чат наставника/методолога — история, файлы, подсказки, диктовка */\nfunction mountChat(host,ctx){ mountChatCore(host,ctx); addDictation(host,ctx) }\n" + mc + "\nfunction mountChatCore(host,ctx){")

# ---------- Tutor.system / Tutor.ask ----------
rep("const Tutor={\n  system(ctx){", "const Tutor={\n  /* system: системный промпт наставника; для методолога — свой; к уроку добавляется память об ученике и тон */\n  system(ctx){ if(ctx.role==='mentor') return mentorSystem(); const s=Store.get(); const L=ctx.lessonId?LESSONS[ctx.lessonId]:null; const en=L&&lessonLang(L)==='en';\n    return this.coreSystem(ctx)+`\\n<что_известно_об_ученике>\\n${memoryText()||'—'}\\n</что_известно_об_ученике>\\nТон обратной связи: ${s.plan?.answers?.feedback||'спокойно и по делу'}. Глубина объяснений: ${s.plan?.answers?.depth||'баланс'}.${en?'\\nКурс идёт на английском: отвечай по-английски, если ученик не пишет на другом языке.':''}` },\n  /* ask: вопрос в AI; методолог без модели отвечает офлайн-шаблоном */\n  async ask(o){ Signals.log(o.ctx.role==='mentor'?'mentor':'tutor'); if(o.ctx.role==='mentor'&&AI.current.id==='mock') return mentorOffline(); return this.coreAsk(o) },\n  coreSystem(ctx){")
# найти первый метод ask( внутри Tutor после coreSystem
ti = s.find("const Tutor={"); te = s.find("\n};", ti)
seg = s[ti:te]
m = list(re.finditer(r"\n  (async )?ask\(", seg))
if len(m) != 2: sys.exit('Tutor ask count %d' % len(m))
k = ti + m[1].start()
s = s[:k] + s[k:].replace("ask(", "coreAsk(", 1)
cut_stmt("const _tSys=Tutor.system.bind(Tutor), _tAsk=Tutor.ask.bind(Tutor);")
cut_stmt("Tutor.system=function(ctx){", "''}` };")
cut_stmt("Tutor.ask=async function(o){", "return _tAsk(o) };")

# ---------- Pages.home.after: виджет «Продолжить» ----------
ha = cut_stmt("Pages.home.after=(...a)=>{ _homeA7&&_homeA7(...a);", "Router.onLeave(()=>$('#contW')?.remove()) };")
cut_stmt("const _homeA7=Pages.home.after;")
hb = ha[ha.index("const s=Store.get();"):ha.rindex(" };")]
rep("  const hc=$('#heroCta'); hc.addEventListener('pointerenter',()=>Hero3D.energy(.7)); hc.addEventListener('pointerleave',()=>Hero3D.energy(0)); hc.addEventListener('focus',()=>Hero3D.energy(.7)); hc.addEventListener('blur',()=>Hero3D.energy(0));\n\n};",
    "  const hc=$('#heroCta'); hc.addEventListener('pointerenter',()=>Hero3D.energy(.7)); hc.addEventListener('pointerleave',()=>Hero3D.energy(0)); hc.addEventListener('focus',()=>Hero3D.energy(.7)); hc.addEventListener('blur',()=>Hero3D.energy(0));\n  homeContinueWidget() };\n/* homeContinueWidget: плашка «Продолжить с того места» для вошедшего пользователя */\nfunction homeContinueWidget(){ " + hb.replace("if(!L||sessionStorageGet('contHide')) return;", "if(!L||sessionStorageGet('contHide')) return;") + " }")

# ---------- ROUTES: студия ----------
cut_stmt("ROUTES.push([/^\\/studio$/,'studio']);")
i = s.find("const ROUTES=["); j = s.find("];", i)
s = s[:j] + ",[/^\\/studio$/,'studio']" + s[j:]

# ---------- Actions: exportData, userMenu, complete ----------
cut_stmt("Actions.exportData=()=>exportAll(false);")
i = s.find("  exportData:async()=>{"); j = s.find("copyText(data) },\n", i) + len("copyText(data) },\n")
assert i > 0 and s.count("  exportData:async()=>{") == 1
s = s[:i] + "  exportData:()=>exportAll(false),\n" + s[j:]
cut_stmt("const _um8=Actions.userMenu; Actions.userMenu=el=>{ _um8(el);", "Студия видеоуроков</a>') } };")
cut_stmt("const _um9=Actions.userMenu; Actions.userMenu=el=>{ _um9(el);", "pageTour(true) }) } };")
rep("""<a href="#/review">Повторение${reviewDue().length?' · '+reviewDue().length:''}</a><button data-act="theme">Сменить тему</button><div class="hr" style="margin:4px 0"></div><button data-act="logout" style="color:var(--err)">Выйти</button>`; m.hidden=false },""",
    """<a href="#/review">Повторение${reviewDue().length?' · '+reviewDue().length:''}</a><a href="#/account?tab=security">Безопасность</a><a href="#/account?tab=storage">Хранилище</a><a href="#/studio">Студия видеоуроков</a><button data-tour="1">${tx('Подсказки по странице','Page tips')}</button><button data-act="theme">Сменить тему</button><div class="hr" style="margin:4px 0"></div><button data-act="logout" style="color:var(--err)">Выйти</button>`; m.hidden=false; m.querySelector('[data-tour]').onclick=()=>{ m.hidden=true; pageTour(true) } },""")
cm = cut_stmt("Actions.complete=el=>{ const id=el.dataset.id; const was=!!Store.get().done[id]; const s=Store.get();", "Router.go('#/lesson/'+id+'?p=summary') }),500) };")
cut_stmt("const _complete7=Actions.complete;")
# базовую логику выносим в функцию markLessonComplete
i = s.find("  complete:(el)=>{ const id=el.dataset.id; const L=LESSONS[id];"); j = s.find("    Router.go(nx?'#/lesson/'+nx:'#/course/'+L.course) },\n", i) + len("    Router.go(nx?'#/lesson/'+nx:'#/course/'+L.course) },\n")
base = s[i:j]
s = s[:i] + "  complete:" + cm[cm.index("el=>{"):].rstrip('\n').replace("_complete7(el);", "markLessonComplete(el);")[:-1] + ",\n" + s[j:]
fn = "/* markLessonComplete: отметить урок пройденным, начислить XP, показать итог модуля/курса или перейти дальше */\nfunction markLessonComplete(el){" + base[len("  complete:(el)=>{"):].rstrip('\n').rstrip(',')[:-1].rstrip() + " }\n"
rep("const Actions={", fn + "const Actions={")

# ---------- showHotkeys: кнопка «Показать подсказки» ----------
hk = cut_stmt("const _hk9=showHotkeys; showHotkeys=function(){ _hk9();", "setTimeout(()=>pageTour(true),150) } };")
add = hk[hk.index("$('#modalBody')"):hk.rindex(" };")]
rep("tx('Горячие клавиши','Keyboard shortcuts')) }", "tx('Горячие клавиши','Keyboard shortcuts'));\n  " + add + " }")

open(P, 'w', encoding='utf-8').write(s)
print('ok')
