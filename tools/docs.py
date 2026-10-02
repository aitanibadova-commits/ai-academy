#!/usr/bin/env python3
"""Генерирует docs/MODULES.md: какие файлы есть, в каком порядке грузятся и что делает каждый (по первому комментарию файла)."""
import json,os,re,gzip
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); JS=os.path.join(ROOT,'src','js')
m=json.load(open(os.path.join(ROOT,'src','manifest.json')))
def about(f):
    s=open(os.path.join(JS,f),encoding='utf-8').read()
    mm=re.search(r'/\*+\s*(.*?)\*/',s,re.S)
    if not mm: return ''
    t=re.sub(r'[=\-]{4,}','',mm.group(1)); t=' '.join(x.strip(' *') for x in t.split('\n') if x.strip(' *'))
    return t[:220]+('…' if len(t)>220 else '')
gz=lambda f:len(gzip.compress(open(os.path.join(JS,f),'rb').read(),9))/1024
out=['# Модули AI Academy','','Сгенерировано `tools/docs.py`. Порядок = порядок загрузки.','',
     '## Грузятся сразу (`js/data.js` + `js/app.js`)','','| Файл | gzip, КБ | Что делает |','|---|---|---|']
out+=[f'| `{f}` | {gz(f):.1f} | {about(f).replace("|","/")} |' for f in m['scripts']]
for g,v in m['groups'].items():
    out+=['',f'## Группа `{g}` — подгружается при первом заходе' + (f' (после: {", ".join(v["deps"])})' if v.get('deps') else ''),'','| Файл | gzip, КБ | Что делает |','|---|---|---|']
    out+=[f'| `{f}` | {gz(f):.1f} | {about(f).replace("|","/")} |' for f in v['files']]
out+=['',f'## Контент уроков — {len(m["content"])} файлов, по одному на урок (`data/lessons/<курс>/<модуль>-<номер>.js`)','']
os.makedirs(os.path.join(ROOT,'docs'),exist_ok=True); open(os.path.join(ROOT,'docs','MODULES.md'),'w').write('\n'.join(out)+'\n'); print('ok',len(out))
