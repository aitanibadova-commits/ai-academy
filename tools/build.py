#!/usr/bin/env python3
"""Сборка AI Academy из src/.
  dist/web/                    — многофайловая версия (публикуется):
      index.html               — каркас страницы
      styles.css               — стили
      js/data.js               — данные каталога (курсы, модели, инструменты, промпты, практики, проекты…)
      js/app.js                — ядро и лёгкие страницы (грузится сразу)
      js/groups/<имя>.js       — группы страниц, подгружаются при первом заходе (урок, кабинет, студия…)
      js/data/lessons/**.js    — контент уроков, по файлу на урок
  dist/ai-academy.html         — один файл для офлайна: всё встроено, порядок тот же.
  hosted/site/                 — та же многофайловая версия для своего хостинга (Netlify): index.html дополнительно
                                 задаёт window.AIA_HOSTED — приложение работает с сервером /api (см. js/core/hosted.js);
  hosted/netlify.toml          — настройки хостинга: папки, заголовки безопасности (CSP — та же, что в js/core/crypto.js).
Порядок и состав задаёт src/manifest.json:
  scripts — грузятся сразу (по порядку); файлы data/* и core/palette.js уходят в data.js, остальные — в app.js;
  groups  — {имя: {deps, files}} ленивые группы; content — файлы контента уроков;
  inline_assets — текстовые вложения (исходник пайплайна), едут вместе с группой studio."""
import base64, hashlib
import hashlib, json, os, re, shutil, gzip
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, DIST = os.path.join(ROOT, 'src'), os.path.join(ROOT, 'dist')
rd = lambda p: open(os.path.join(SRC, p), encoding='utf-8').read()
def rd_path(p): return open(p, encoding='utf-8').read()
def esc_inline(js): return re.sub(r'</(script)', r'<\\/\1', js, flags=re.I)
def wr(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True); open(path, 'w', encoding='utf-8').write(text)
def bundle(files):
    # файлы склеиваются в один скрипт; каждый помечен комментарием с исходным путём
    return ''.join('/* ==== %s ==== */\n%s\n' % (f, rd('js/' + f).rstrip('\n')) for f in files)
IS_DATA = lambda f: f.startswith('data/') or f in ('core/palette.js', 'core/i18n-base.js')

def script_index():
    """Сценарии видеоуроков (data/scripts/<курс>/<модуль>-<номер>.js) → data/script-index.js: id урока → файл.
    Индекс пересоздаётся при каждой сборке, поэтому новый сценарий достаточно положить в папку."""
    base = os.path.join(SRC, 'js', 'data', 'scripts'); files = {}
    if os.path.isdir(base):
        for course in sorted(os.listdir(base)):
            for f in sorted(os.listdir(os.path.join(base, course))):
                if re.fullmatch(r'\d+-\d+\.js', f): files['%s-%s' % (course, f[:-3])] = 'data/scripts/%s/%s' % (course, f)
    js = ('/* СГЕНЕРИРОВАНО tools/build.py — не править руками.\n   SCRIPT_FILES — сценарии видеоуроков (и теория) обычных уроков: id урока → файл, грузится лениво (Content.ensure("script:"+id)). */\n'
          'const SCRIPT_FILES=' + json.dumps(files, ensure_ascii=False, indent=0) + ';\n')
    wr(os.path.join(SRC, 'js', 'data', 'script-index.js'), js)
    return list(files.values())

def ext_index():
    """Продолжения видеоуроков (+5 минут): data/ext/<курс>/<модуль>-<номер>.js → data/ext-index.js (EXT_FILES: id → файл)."""
    base = os.path.join(SRC, 'js', 'data', 'ext'); files = {}
    if os.path.isdir(base):
        for course in sorted(os.listdir(base)):
            for f in sorted(os.listdir(os.path.join(base, course))):
                if re.fullmatch(r'\d+-\d+\.js', f): files['%s-%s' % (course, f[:-3])] = 'data/ext/%s/%s' % (course, f)
    # время на чтение продолжения урока (доп. разделы, разбор, вопросы-ответы): слова / 150 в минуту — для честной длительности урока
    read = {}
    for i, p in files.items():
        words = len(re.findall(r'[A-Za-zА-Яа-яЁё0-9]+', open(os.path.join(SRC, 'js', p), encoding='utf-8').read()))
        read[i] = max(1, round(words / 150))
    wr(os.path.join(SRC, 'js', 'data', 'ext-index.js'), '/* СГЕНЕРИРОВАНО tools/build.py — не править руками.\n   EXT_FILES — продолжения видеоуроков: id урока → файл, грузится лениво (Content.ensure("ext:"+id)).\n   EXT_READ_MIN — минуты на чтение продолжения (по числу слов, 150 слов в минуту). */\n'
       'const EXT_FILES=' + json.dumps(files, ensure_ascii=False, indent=0) + ';\nconst EXT_READ_MIN=' + json.dumps(read, separators=(',', ':')) + ';\n')
    return list(files.values())

def en_index(kind):
    """Английские версии: data/scripts-en/… и data/ext-en/… → data/<kind>-en-index.js (SCRIPT_EN_FILES / EXT_EN_FILES: id → файл)."""
    base = os.path.join(SRC, 'js', 'data', kind + '-en'); files = {}
    if os.path.isdir(base):
        for course in sorted(os.listdir(base)):
            for f in sorted(os.listdir(os.path.join(base, course))):
                if re.fullmatch(r'\d+-\d+\.js', f): files['%s-%s' % (course, f[:-3])] = 'data/%s-en/%s/%s' % (kind, course, f)
    name = {'scripts': 'SCRIPT_EN_FILES', 'ext': 'EXT_EN_FILES'}[kind]; key = {'scripts': 'script-en:', 'ext': 'ext-en:'}[kind]
    wr(os.path.join(SRC, 'js', 'data', '%s-en-index.js' % kind), '/* СГЕНЕРИРОВАНО tools/build.py — не править руками.\n   %s — английские версии: id урока → файл, грузится лениво (Content.ensure("%s"+id)). */\n'
       'const %s=' % (name, key, name) + json.dumps(files, ensure_ascii=False, indent=0) + ';\n')
    return list(files.values())

def voice_index():
    """Озвучка уроков голосом курса (tools/voice/build_voice.py): data/voice/<id>.js — таблицы фраз (грузятся лениво),
    media/voice/<id>.mp3 — звук (только в версии для сайта). Индекс id → файл таблицы пересоздаётся при сборке."""
    base = os.path.join(SRC, 'js', 'data', 'voice'); files = {}
    if os.path.isdir(base):
        for f in sorted(os.listdir(base)):
            if f.endswith('.js') and os.path.exists(os.path.join(SRC, 'media', 'voice', f[:-3] + '.mp3')): files[f[:-3]] = 'data/voice/' + f
    mins = {}   # настоящая длина видеоурока (минуты) — по записанной озвучке; нужна, чтобы время этапов не расходилось с таймером видео
    if os.path.isdir(base):
        for f in sorted(os.listdir(base)):
            m = re.search(r'"dur":([\d.]+)', open(os.path.join(base, f), encoding='utf-8').read()) if f.endswith('.js') else None
            if m: mins[f[:-3]] = max(1, round(float(m.group(1)) / 60))
    wr(os.path.join(SRC, 'js', 'data', 'voice-index.js'), '/* СГЕНЕРИРОВАНО tools/build.py — не править руками.\n   VOICE_FILES — уроки, озвученные голосом курса: id урока → таблица фраз (звук — media/voice/<id>.mp3, только в версии для сайта).\n   VOICE_MIN — длительность видеоурока в минутах (по записи). */\n'
       'const VOICE_FILES=' + json.dumps(files, ensure_ascii=False, indent=0) + ';\nconst VOICE_MIN=' + json.dumps(mins, separators=(',', ':')) + ';\n')
    return list(files.values())

def voice_en_index():
    """Английская озвучка (build_voice.py --lang en): data/voice-en/<id>.js + media/voice-en/<id>.mp3 → VOICE_EN_FILES."""
    base = os.path.join(SRC, 'js', 'data', 'voice-en'); files = {}
    if os.path.isdir(base):
        for f in sorted(os.listdir(base)):
            if f.endswith('.js') and os.path.exists(os.path.join(SRC, 'media', 'voice-en', f[:-3] + '.mp3')): files[f[:-3]] = 'data/voice-en/' + f
    wr(os.path.join(SRC, 'js', 'data', 'voice-en-index.js'), '/* СГЕНЕРИРОВАНО tools/build.py — не править руками.\n   VOICE_EN_FILES — уроки с английской озвучкой голосом курса: id урока → таблица фраз (звук — media/voice-en/<id>.mp3). */\n'
       'const VOICE_EN_FILES=' + json.dumps(files, ensure_ascii=False, indent=0) + ';\n')
    return list(files.values())

# Две версии сайта: index.html — для компьютера, m.html — для телефона (тот же код, но без тяжёлых эффектов, см. IS_M).
# Телефон, открывший index.html, сразу переходит на m.html; выбор можно поменять в меню («Версия для …») — он запоминается.
_DETECT = ("var P;try{P=localStorage.getItem('aia:dev')}catch(e){}"
           "var ph=/Android.+Mobile|iPhone|iPod|Windows Phone|Mobi/i.test(navigator.userAgent)||(matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<600);"
           "var dev=P||(ph?'m':'d');")
DEV_LAPTOP = "<script>(function(){%sif(dev==='m'){location.replace('m.html'+location.search+location.hash);return}document.documentElement.dataset.dev='d';window.__SPLIT=true})()</script>" % _DETECT
DEV_PHONE = "<script>document.documentElement.dataset.dev='m';window.__SPLIT=true</script>"
DEV_SINGLE = "<script>(function(){%sdocument.documentElement.dataset.dev=dev})()</script>" % _DETECT

def compact_maps(text):
    """Карты файлов уроков (id → путь?h=хэш) в data.js занимают место на первом экране. Если все пути карты строятся из id
    по одному шаблону (data/scripts/<курс>/<модуль>-<номер>.js или data/voice/<id>.js), карта записывается компактно —
    id → хэш, а пути собирает крошечная функция __fx при загрузке. Результат в памяти тот же объект, что и раньше."""
    helper = ('function __fx(d,c,o){var r={};for(var k in o){var m=/^(.*)-(\\d+-\\d+)$/.exec(k);'
              'r[k]=d+(c&&m?m[1]+"/"+m[2]:k)+".js"+(o[k]?"?h="+o[k]:"")}return r}\n')
    def repl(m):
        name, body = m.group(1), m.group(2)
        try: obj = json.loads(body)
        except Exception: return m.group(0)
        if not obj: return m.group(0)
        for d, by_course in (('data/scripts/', True), ('data/ext/', True), ('data/scripts-en/', True), ('data/ext-en/', True), ('data/voice/', False), ('data/voice-en/', False)):
            out = {}
            for k, v in obj.items():
                path, _, h = v.partition('?h=')
                mm = re.match(r'^(.*)-(\d+-\d+)$', k)
                exp = d + ((mm.group(1) + '/' + mm.group(2)) if by_course and mm else k) + '.js'
                if path != exp: out = None; break
                out[k] = h
            if out is not None: return 'const %s=__fx(%s,%d,%s);' % (name, json.dumps(d), 1 if by_course else 0, json.dumps(out, separators=(',', ':')))
        return m.group(0)
    new = re.sub(r'const ([A-Z_]+_FILES)=(\{.*?\});', repl, text, flags=re.S)
    return helper + new if new != text else text

def build(quiet=False):
    man = json.load(open(os.path.join(SRC, 'manifest.json')))
    shell = rd('index.html'); groups = man.get('groups', {}); content = man.get('content', []) + script_index() + ext_index() + en_index('scripts') + en_index('ext') + voice_index() + voice_en_index()
    assets = man.get('inline_assets', [])
    lazy_map = {g: {'deps': v.get('deps', [])} for g, v in groups.items()}
    asset_html = '\n'.join('<script type="text/plain" id="%s">%s</script>' % (a['id'], rd(a['src'])) for a in assets)
    # ---------- многофайловая версия ----------
    web = os.path.join(DIST, 'web'); shutil.rmtree(web, ignore_errors=True); os.makedirs(web)
    # styles.css встраивается в index.html (см. ниже)
    data_files = [f for f in man['scripts'] if IS_DATA(f)]; app_files = [f for f in man['scripts'] if not IS_DATA(f)]
    wr(os.path.join(web, 'js', 'data.js'), bundle(data_files))
    wr(os.path.join(web, 'js', 'app.js'), bundle(app_files))
    for g, v in groups.items():
        extra = ''
        if g == 'studio' and assets:
            extra = 'document.body.insertAdjacentHTML("beforeend",%s);\n' % json.dumps(asset_html, ensure_ascii=False).replace('</', '<\\/')
        wr(os.path.join(web, 'js', 'groups', g + '.js'), bundle(v['files']) + extra + 'Lazy.mark(%s);\n' % json.dumps(g))
    for f in content:
        d = os.path.join(web, 'js', f); os.makedirs(os.path.dirname(d), exist_ok=True); shutil.copy(os.path.join(SRC, 'js', f), d)
    # сторонние библиотеки — со своего же сайта (three.js для 3D-заставки): скрипты только с 'self', без внешних CDN в CSP
    vend = os.path.join(SRC, 'vendor')
    if os.path.isdir(vend): shutil.copytree(vend, os.path.join(web, 'js', 'vendor'), dirs_exist_ok=True)
    # шрифты — свои копии (src/fonts, SIL OFL): в адресе отпечаток содержимого, @font-face встраивается в стили страницы
    fonts_css = ''; fsrc = os.path.join(SRC, 'fonts')
    if os.path.isdir(fsrc):
        fdst = os.path.join(web, 'fonts'); os.makedirs(fdst, exist_ok=True); fh7 = {}
        for f in sorted(os.listdir(fsrc)):
            if f.endswith('.woff2') or f.startswith('OFL-'): shutil.copy(os.path.join(fsrc, f), os.path.join(fdst, f))
            if f.endswith('.woff2'): fh7[f] = hashlib.sha1(open(os.path.join(fsrc, f), 'rb').read()).hexdigest()[:7]
        fonts_css = re.sub(r'url\(FILE:([^)]+)\)', lambda m: 'url(fonts/%s?h=%s)' % (m.group(1), fh7[m.group(1)]), rd('fonts/fonts.css'))
        fonts_css = '\n'.join(l for l in fonts_css.split('\n') if l.startswith('@font-face')) + '\n'
    # __MEDIA: звуковые файлы озвучки лежат рядом (media/) — только в многофайловой версии и на хостинге
    media = os.path.join(SRC, 'media')
    if os.path.isdir(media): shutil.copytree(media, os.path.join(web, 'media'))
    # ---------- сжатие кода (esbuild из tools/node_modules; нет его — сайт собирается без сжатия) ----------
    mz = os.system('node "%s" "%s"%s' % (os.path.join(ROOT, 'tools', 'minify.js'), os.path.join(web, 'js'), ' >/dev/null' if quiet else ''))
    if mz and not quiet: print('minify: пропущено (нет esbuild: cd tools && npm i)')
    # ---------- адреса с отпечатком содержимого (?h=…) ----------
    # Каждый js-файл получает в адресе короткий хэш своего содержимого. Не изменился файл — тот же адрес, и service worker
    # отдаёт его из кэша без сети (повторный визит — ноль загрузок кода); изменился — новый адрес, старая копия не используется.
    # Отпечатки пишутся в карты файлов внутри data.js (LESSON_FILES, SCRIPT_FILES, VOICE_FILES…), в карту групп __LAZY и в index.html.
    fh = lambda path: hashlib.sha1(open(path, 'rb').read()).hexdigest()[:7]
    jsdir = os.path.join(web, 'js'); hashes = {}
    for dp, _, fs in os.walk(jsdir):
        for f in fs:
            full = os.path.join(dp, f); rel = os.path.relpath(full, jsdir).replace(os.sep, '/')
            if rel != 'data.js': hashes[rel] = fh(full)
    for g in lazy_map: lazy_map[g]['h'] = hashes.get('groups/%s.js' % g, '')
    dpath = os.path.join(jsdir, 'data.js'); dtext = rd_path(dpath)
    dtext = re.sub(r'"(data/[A-Za-z0-9_\-./]+\.js)"', lambda m: '"%s?h=%s"' % (m.group(1), hashes[m.group(1)]) if m.group(1) in hashes else m.group(0), dtext)
    dtext = compact_maps(dtext)
    wr(dpath, dtext); hashes['data.js'] = fh(dpath)
    hd, ha = hashes['data.js'], hashes['app.js']
    lazy_tag = '<script>window.__LAZY=%s;window.__INLINE=false;window.__MEDIA=true</script>' % json.dumps(lazy_map)
    # стили встраиваются в index.html (минус один запрос до первой отрисовки), скрипты подсказываются заранее через preload
    shell_web = re.sub(r'<!--FONTS:.*?<!--/FONTS-->\n', '', shell, flags=re.S) if fonts_css else shell
    html = (shell_web.replace('<!--STYLES-->', '<link rel="preload" as="script" href="js/data.js?h=%s">\n<link rel="preload" as="script" href="js/app.js?h=%s">\n<style>\n%s%s</style>' % (hd, ha, fonts_css, styles_min()))
                 .replace('<!--SCRIPTS-->', lazy_tag + '\n<script src="js/data.js?h=%s"></script>\n<script src="js/app.js?h=%s"></script>' % (hd, ha))
                 .replace('<!--ASSETS-->', ''))
    # PWA: манифест, иконки и service worker в корне сайта; версия — хэш всех отпечатков (любое изменение → новый service worker)
    pwa = os.path.join(SRC, 'pwa'); ver = hashlib.sha1(json.dumps(hashes, sort_keys=True).encode()).hexdigest()[:10]
    if os.path.isdir(pwa):
        for f in os.listdir(pwa):
            if f == 'sw.js': wr(os.path.join(web, f), rd_path(os.path.join(pwa, f)).replace('__VERSION__', ver).replace('__SHELL_JS__', json.dumps(['js/data.js?h=' + hd, 'js/app.js?h=' + ha])))
            else: shutil.copy(os.path.join(pwa, f), os.path.join(web, f))
    html = html.replace('<!--PWA-->', '<link rel="manifest" href="manifest.webmanifest">\n<meta name="theme-color" content="#0b0d1a">\n<link rel="apple-touch-icon" href="icon-192.png">\n<meta name="apple-mobile-web-app-capable" content="yes">')
    wr(os.path.join(web, 'm.html'), html.replace('<!--DEVICE-->', DEV_PHONE))
    html = html.replace('<!--DEVICE-->', DEV_LAPTOP)
    wr(os.path.join(web, 'index.html'), html)
    # ---------- один файл ----------
    # Всё внутри, но с ленивой загрузкой: ядро (data.js + app.js) выполняется сразу, а код групп и контент уроков
    # лежат «спящими» блоками <script type="text/plain" data-lazy="…"> и запускаются при первом заходе (см. core/lazy.js).
    sleep = lambda path, body: '<script type="text/plain" data-lazy="%s">\n%s</script>' % (path, esc_inline(body))
    parts = ['<script>\n%s</script>' % esc_inline(bundle(data_files)), '<script>\n%s</script>' % esc_inline(bundle(app_files))]
    for g, v in groups.items():
        extra = ''
        if g == 'studio' and assets:
            extra = 'document.body.insertAdjacentHTML("beforeend",%s);\n' % json.dumps(asset_html, ensure_ascii=False).replace('</', '<\\/')
        parts.append(sleep('groups/%s.js' % g, bundle(v['files']) + extra + 'Lazy.mark(%s);\n' % json.dumps(g)))
    parts += [sleep(f, rd('js/' + f)) for f in content if not f.startswith('data/voice/')]  # озвучки в одном файле нет — таблицы фраз не нужны
    lazy1 = '<script>window.__LAZY=%s;window.__INLINE=false</script>' % json.dumps({g: {'deps': v['deps']} for g, v in lazy_map.items()})
    shell1 = re.sub(r'<!--FONTS:[^>]*-->\n|<!--/FONTS-->\n', '', shell)   # один файл: шрифты — с Google (рядом с файлом папки fonts нет)
    html1 = (shell1.replace('<!--STYLES-->', '<style>\n%s</style>' % styles_min())
                  .replace('<!--SCRIPTS-->', lazy1 + '\n' + '\n'.join(parts)).replace('<!--ASSETS-->', '').replace('<!--DEVICE-->', DEV_SINGLE).replace('<!--PWA-->', ''))
    wr(os.path.join(DIST, 'ai-academy.html'), html1)
    build_hosted(web, html)
    if not quiet: report(web, html1)

def build_hosted(web, html):
    """Сборка для своего хостинга: копия dist/web + флаг AIA_HOSTED + netlify.toml с заголовками безопасности."""
    hosted = os.path.join(ROOT, 'hosted')
    if not os.path.isdir(hosted): return
    # AIA_MEDIA_BASE=https://<cdn>/ — звук озвучки (основной трафик: ~3–4 МБ на урок) отдаётся с отдельного бесплатного CDN
    # для статики (например, Cloudflare Pages), а не с Netlify, где трафик бесплатного тарифа ограничен. Тогда media/ не кладётся
    # в hosted/site, а собирается в hosted/media-cdn/ вместе с файлом _headers (разрешение CORS — для «Скачать для офлайна»).
    mbase = os.environ.get('AIA_MEDIA_BASE', '').strip()
    site = os.path.join(hosted, 'site'); shutil.rmtree(site, ignore_errors=True)
    shutil.copytree(web, site, ignore=(lambda d, names: ['media'] if mbase and os.path.abspath(d) == os.path.abspath(web) else []))
    cdn = os.path.join(hosted, 'media-cdn'); shutil.rmtree(cdn, ignore_errors=True)
    if mbase:
        shutil.copytree(os.path.join(web, 'media'), os.path.join(cdn, 'media'))
        wr(os.path.join(cdn, '_headers'), '/media/*\n  Access-Control-Allow-Origin: *\n  Cache-Control: public, max-age=86400\n')
    flag = '<script>window.AIA_HOSTED={api:"/api"}%s</script>\n' % (';window.AIA_MEDIA_BASE=%s' % json.dumps(mbase) if mbase else '')
    assert '<script>window.__LAZY=' in html  # (вместе с сайтом копируются и media/ — звук озвучки)
    wr(os.path.join(site, 'index.html'), html.replace('<script>window.__LAZY=', flag + '<script>window.__LAZY=', 1))
    mh = rd_path(os.path.join(web, 'm.html')); assert '<script>window.__LAZY=' in mh
    wr(os.path.join(site, 'm.html'), mh.replace('<script>window.__LAZY=', flag + '<script>window.__LAZY=', 1))
    csp = re.search(r'const CSP_POLICY="([^"]+)"', rd('js/core/crypto.js')).group(1)
    csp = csp.replace("object-src 'none'", "object-src 'none'; frame-ancestors 'none'")
    # встроенные <script> страниц (определение устройства, шрифты, флаг хостинга, карта модулей) разрешаются только по хэшу
    # содержимого: любой другой встроенный скрипт или обработчик on…= (например, внедрённый через данные) браузер не исполнит
    hashes = []
    for name in ('index.html', 'm.html'):
        for body in re.findall(r'<script>(.*?)</script>', rd_path(os.path.join(site, name)), re.S):
            h = "'sha256-%s'" % base64.b64encode(hashlib.sha256(body.encode('utf-8')).digest()).decode()
            if h not in hashes: hashes.append(h)
    csp = csp.replace("script-src 'self'", "script-src 'self' " + ' '.join(hashes), 1)
    if mbase: o = re.match(r'https?://[^/]+', mbase).group(0); csp = csp.replace("connect-src 'self'", "connect-src 'self' " + o)
    wr(os.path.join(hosted, 'netlify.toml'), NETLIFY_TOML % {'csp': csp})
    # свой сервер (server/node.mjs) берёт ту же политику CSP отсюда
    wr(os.path.join(hosted, 'server', 'csp.json'), json.dumps({'csp': csp}, ensure_ascii=False) + '\n')
    build_cloudflare(hosted, site, csp)

_CSS = None
def styles_min():
    """styles.css для встраивания в страницы — сжатый esbuild (tools/minify_css.js); нет esbuild — как есть."""
    global _CSS
    if _CSS is None:
        src = os.path.join(SRC, 'styles.css'); tmp = os.path.join(DIST, '.styles.min.css')
        os.makedirs(DIST, exist_ok=True)
        rc = os.system('node "%s" "%s" "%s" >/dev/null 2>&1' % (os.path.join(ROOT, 'tools', 'minify_css.js'), src, tmp))
        _CSS = rd_path(tmp) if rc == 0 and os.path.exists(tmp) else rd('styles.css')
    return _CSS

def build_cloudflare(hosted, site, csp):
    """Cloudflare Workers Static Assets: папка public = hosted/site (жёсткие ссылки — место на диске не удваивается) + _headers."""
    cf = os.path.join(hosted, 'cloudflare')
    if not os.path.isdir(cf): return
    pub = os.path.join(cf, 'public'); shutil.rmtree(pub, ignore_errors=True)
    def link(src, dst):
        try: os.link(src, dst)
        except OSError: shutil.copy2(src, dst)
    shutil.copytree(site, pub, copy_function=link)
    wr(os.path.join(pub, '_headers'), CF_HEADERS % {'csp': csp})

CF_HEADERS = """# Файл создаётся сборкой (tools/build.py). Заголовки для Cloudflare Workers Static Assets — те же, что в netlify.toml.
/*
  Content-Security-Policy: %(csp)s
  Strict-Transport-Security: max-age=63072000; includeSubDomains
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), geolocation=(), microphone=(self)
  Cross-Origin-Opener-Policy: same-origin

/js/*
  Cache-Control: public, max-age=0, must-revalidate

/media/*
  Cache-Control: public, max-age=86400
"""

NETLIFY_TOML = """# Файл создаётся сборкой (tools/build.py) — правьте шаблон там.
[build]
  publish = "site"
  functions = "netlify/functions"

[functions]
  node_bundler = "esbuild"

# Кэш: Netlify отдаёт файлы со своего CDN по всему миру и сбрасывает его при каждой публикации; браузер
# переспрашивает «не изменилось ли?» (ответ 304 — без загрузки), поэтому после обновления все сразу получают новую версию
# и старые части никогда не смешиваются с новыми.
[[headers]]
  for = "/*"
  [headers.values]
    Content-Security-Policy = "%(csp)s"
    Strict-Transport-Security = "max-age=63072000; includeSubDomains"
    X-Content-Type-Options = "nosniff"
    X-Frame-Options = "DENY"
    Referrer-Policy = "strict-origin-when-cross-origin"
    Permissions-Policy = "camera=(), geolocation=(), microphone=(self)"
    Cross-Origin-Opener-Policy = "same-origin"

[[headers]]
  for = "/js/*"
  [headers.values]
    Cache-Control = "public, max-age=0, must-revalidate"

# ответы сервера: не кэшируются нигде и не встраиваются в чужие страницы
[[headers]]
  for = "/api/*"
  [headers.values]
    Cache-Control = "no-store"
    Cross-Origin-Resource-Policy = "same-origin"
"""

def report(web, html1):
    gz = lambda p: len(gzip.compress(open(p, 'rb').read(), 9))
    first = ['index.html', 'js/data.js', 'js/app.js']
    tot = sum(gz(os.path.join(web, p)) for p in first)
    print('first screen gzip: %d KB (%s)' % (tot // 1024, ', '.join('%s %d' % (p, gz(os.path.join(web, p)) // 1024) for p in first)))
    gdir = os.path.join(web, 'js', 'groups')
    print('groups gzip KB:', {f[:-3]: gz(os.path.join(gdir, f)) // 1024 for f in sorted(os.listdir(gdir))})
    print('single file: %d KB, gzip %d KB' % (len(html1.encode()) // 1024, len(gzip.compress(html1.encode(), 9)) // 1024))

if __name__ == '__main__': build()
