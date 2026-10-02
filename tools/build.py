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
Порядок и состав задаёт src/manifest.json:
  scripts — грузятся сразу (по порядку); файлы data/* и core/palette.js уходят в data.js, остальные — в app.js;
  groups  — {имя: {deps, files}} ленивые группы; content — файлы контента уроков;
  inline_assets — текстовые вложения (исходник пайплайна), едут вместе с группой studio."""
import json, os, re, shutil, gzip
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, DIST = os.path.join(ROOT, 'src'), os.path.join(ROOT, 'dist')
rd = lambda p: open(os.path.join(SRC, p), encoding='utf-8').read()
def esc_inline(js): return re.sub(r'</(script)', r'<\\/\1', js, flags=re.I)
def wr(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True); open(path, 'w', encoding='utf-8').write(text)
def bundle(files):
    # файлы склеиваются в один скрипт; каждый помечен комментарием с исходным путём
    return ''.join('/* ==== %s ==== */\n%s\n' % (f, rd('js/' + f).rstrip('\n')) for f in files)
IS_DATA = lambda f: f.startswith('data/') or f in ('core/palette.js', 'core/i18n-base.js')

def build(quiet=False):
    man = json.load(open(os.path.join(SRC, 'manifest.json')))
    shell = rd('index.html'); groups = man.get('groups', {}); content = man.get('content', [])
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
    lazy_tag = '<script>window.__LAZY=%s;window.__INLINE=false</script>' % json.dumps(lazy_map)
    # стили встраиваются в index.html (минус один запрос до первой отрисовки), скрипты подсказываются заранее через preload
    html = (shell.replace('<!--STYLES-->', '<link rel="preload" as="script" href="js/data.js">\n<link rel="preload" as="script" href="js/app.js">\n<style>\n%s</style>' % rd('styles.css'))
                 .replace('<!--SCRIPTS-->', lazy_tag + '\n<script src="js/data.js"></script>\n<script src="js/app.js"></script>')
                 .replace('<!--ASSETS-->', ''))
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
    parts += [sleep(f, rd('js/' + f)) for f in content]
    lazy1 = '<script>window.__LAZY=%s;window.__INLINE=false</script>' % json.dumps(lazy_map)
    html1 = (shell.replace('<!--STYLES-->', '<style>\n%s</style>' % rd('styles.css'))
                  .replace('<!--SCRIPTS-->', lazy1 + '\n' + '\n'.join(parts)).replace('<!--ASSETS-->', ''))
    wr(os.path.join(DIST, 'ai-academy.html'), html1)
    if not quiet: report(web, html1)

def report(web, html1):
    gz = lambda p: len(gzip.compress(open(p, 'rb').read(), 9))
    first = ['index.html', 'js/data.js', 'js/app.js']
    tot = sum(gz(os.path.join(web, p)) for p in first)
    print('first screen gzip: %d KB (%s)' % (tot // 1024, ', '.join('%s %d' % (p, gz(os.path.join(web, p)) // 1024) for p in first)))
    gdir = os.path.join(web, 'js', 'groups')
    print('groups gzip KB:', {f[:-3]: gz(os.path.join(gdir, f)) // 1024 for f in sorted(os.listdir(gdir))})
    print('single file: %d KB, gzip %d KB' % (len(html1.encode()) // 1024, len(gzip.compress(html1.encode(), 9)) // 1024))

if __name__ == '__main__': build()
