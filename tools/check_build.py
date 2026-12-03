#!/usr/bin/env python3
"""Проверка итоговой сборки dist/web (запускается после tools/build.py; входит в tests/run_tests.sh).
   1. Пути: каждый скрипт и файл шрифта из index.html, каждая ленивая группа (__LAZY) и каждый файл из карт data.js (LESSON_FILES,
      SCRIPT_FILES, VOICE_FILES…) существует, а его ?h= совпадает с хэшем содержимого — иначе пользователь получит 404
      или устаревший файл из кэша.
   2. Бюджеты размера после gzip: первый экран и каждая группа. Превышение — ошибка (код выхода 1): рост размера
      должен быть осознанным решением, а не случайностью. Бюджеты — с запасом ~15 % к размерам декабря 2026.
   3. --repro: собрать ещё раз и сравнить хэши всех файлов кода — сборка должна быть воспроизводимой.
   python3 tools/check_build.py [--repro]"""
import gzip, hashlib, json, os, re, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); WEB = os.path.join(ROOT, 'dist', 'web')
BUDGET_KB = {'first': 230, 'group': 70, 'single_gzip': 3600}
errs = []
def gz(p): return len(gzip.compress(open(p, 'rb').read(), 9))
def sha7(p): return hashlib.sha1(open(p, 'rb').read()).hexdigest()[:7]
def code_hashes():
    out = {}
    for dp, _, fs in os.walk(os.path.join(WEB, 'js')):
        for f in fs:
            full = os.path.join(dp, f); out[os.path.relpath(full, WEB)] = hashlib.sha1(open(full, 'rb').read()).hexdigest()
    out['index.html'] = hashlib.sha1(open(os.path.join(WEB, 'index.html'), 'rb').read()).hexdigest(); return out
if not os.path.exists(os.path.join(WEB, 'index.html')): sys.exit('нет dist/web — сначала python3 tools/build.py')
html = open(os.path.join(WEB, 'index.html'), encoding='utf-8').read()
# 1. пути и отпечатки
refs = re.findall(r'src="(js/[^"?]+)\?h=(\w+)"', html)
lazy = json.loads(re.search(r'window\.__LAZY=(\{.*?\});', html).group(1))
refs += [('js/groups/%s.js' % g, v.get('h', '')) for g, v in lazy.items()]
refs += [(path, h) for path, h in re.findall(r'url\((fonts/[^?)]+)\?h=(\w+)\)', html)]   # свои шрифты (src/fonts)
data = open(os.path.join(WEB, 'js', 'data.js'), encoding='utf-8').read()
refs += [('js/' + p, h) for p, h in re.findall(r'"(data/[A-Za-z0-9_\-./]+\.js)\?h=(\w+)"', data)]
for path, h in refs:
    full = os.path.join(WEB, path)
    if not os.path.exists(full): errs.append('нет файла: ' + path)
    elif h and sha7(full) != h: errs.append('отпечаток не совпадает: %s (?h=%s, файл %s)' % (path, h, sha7(full)))
print('пути: проверено %d ссылок' % len(refs))
# 2. бюджеты
first = gz(os.path.join(WEB, 'index.html')) + gz(os.path.join(WEB, 'js', 'data.js')) + gz(os.path.join(WEB, 'js', 'app.js'))
print('первый экран: %d КБ gzip (бюджет %d)' % (first // 1024, BUDGET_KB['first']))
if first // 1024 > BUDGET_KB['first']: errs.append('первый экран больше бюджета')
for g in lazy:
    kb = gz(os.path.join(WEB, 'js', 'groups', g + '.js')) // 1024
    if kb > BUDGET_KB['group']: errs.append('группа %s: %d КБ gzip > %d' % (g, kb, BUDGET_KB['group']))
print('группы: %s' % ', '.join('%s %d' % (g, gz(os.path.join(WEB, 'js', 'groups', g + '.js')) // 1024) for g in lazy))
single = os.path.join(ROOT, 'dist', 'ai-academy.html')
if os.path.exists(single):
    kb = gz(single) // 1024; print('однофайловая версия: %d КБ gzip (бюджет %d)' % (kb, BUDGET_KB['single_gzip']))
    if kb > BUDGET_KB['single_gzip']: errs.append('однофайловая версия больше бюджета')
# 3. воспроизводимость
if '--repro' in sys.argv:
    a = code_hashes(); subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'build.py')], stdout=subprocess.DEVNULL, check=True); b = code_hashes()
    diff = sorted(k for k in set(a) | set(b) if a.get(k) != b.get(k))
    print('воспроизводимость: %s' % ('совпадает (%d файлов)' % len(a) if not diff else 'отличаются %d файлов' % len(diff)))
    if diff: errs.append('сборка невоспроизводима: ' + ', '.join(diff[:5]))
for e in errs: print('ОШИБКА', e)
print('СБОРКА В ПОРЯДКЕ' if not errs else 'СБОРКА С ОШИБКАМИ'); sys.exit(1 if errs else 0)
