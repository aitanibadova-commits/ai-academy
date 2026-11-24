#!/usr/bin/env python3
"""Переход на программу v2 (tools/curriculum_v2.py): переносит сценарии и расширения уроков под новые id,
собирает объединённые уроки (tools/curriculum_merge.py), переписывает модули в courses.js / courses.en.js
и карту переноса прогресса учеников (CURRICULUM_MOVES в courses.js). Запускается один раз на программе v1.
Новые уроки ('new') не создаются — их сценарии пишутся отдельно."""
import json, os, re, shutil, subprocess, sys
sys.path.insert(0, os.path.dirname(__file__))
from curriculum_v2 import C, plan
from curriculum_merge import M

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = os.path.join(ROOT, 'src', 'js', 'data')
CJS, CEN = os.path.join(D, 'courses.js'), os.path.join(D, 'courses.en.js')


def load_old():
    js = r"""const fs=require('fs');const out={};
for(const kind of ['scripts','ext']){const R=process.argv[1]+'/'+kind;for(const c of fs.readdirSync(R))for(const f of fs.readdirSync(R+'/'+c)){const src=fs.readFileSync(R+'/'+c+'/'+f,'utf8');
 const Content={script:(id,d)=>out['script:'+id]=d,ext:(id,d)=>out['ext:'+id]=d};new Function('Content',src)(Content)}}
process.stdout.write(JSON.stringify(out))"""
    return json.loads(subprocess.run(['node', '-e', js, D], capture_output=True, text=True, check=True).stdout)


def old_titles():
    """{курс: {'m-n': название}} из текущего COURSE_DEF (v1)."""
    js = r"""const fs=require('fs');const src=fs.readFileSync(process.argv[1],'utf8');const m=src.match(/const COURSE_DEF=(\[[\s\S]*?\n\]);/);
const D=eval(m[1]);const o={};for(const c of D){o[c[0]]={};c[9].forEach((md,mi)=>md.split('|')[1].split(';').forEach((t,li)=>o[c[0]][(mi+1)+'-'+(li+1)]=t))}
process.stdout.write(JSON.stringify(o))"""
    return json.loads(subprocess.run(['node', '-e', js, CJS], capture_output=True, text=True, check=True).stdout)


def q(s): return json.dumps(s, ensure_ascii=False)


def fmt_script(lid, title, course_title, d):
    L = [f'/* Сценарий видеоурока и теория: {lid} · «{title}» (курс {course_title})',
         '   Поля: lead — вступление; hook — ситуация; learn — что сможете после урока; s — разделы [заголовок, текст];',
         '   sx — углубление; viz — схемы для слайдов; cs — разбор примера; err — частые ошибки; why — почему это работает. */',
         f'Content.script({q(lid)}, {{', f' lead: {q(d["lead"])},', f' hook: {q(d["hook"])},', ' learn: [']
    L += [f'  {q(x)}' + (',' if i < len(d['learn']) - 1 else '') for i, x in enumerate(d['learn'])] + [' ],', ' s: [']
    L += [f'  [{q(h)}, {q(p)}]' + (',' if i < len(d['s']) - 1 else '') for i, (h, p) in enumerate(d['s'])] + [' ],']
    if d.get('sx'): L += [' sx: ['] + [f'  [{q(h)}, {q(p)}]' + (',' if i < len(d['sx']) - 1 else '') for i, (h, p) in enumerate(d['sx'])] + [' ],']
    L += [' viz: ['] + [f'  {q(v)}' + (',' if i < len(d['viz']) - 1 else '') for i, v in enumerate(d['viz'])] + [' ],']
    L += [f' cs: {q(d["cs"])},', ' err: ['] + [f'  {q(x)}' + (',' if i < 3 else '') for i, x in enumerate(d['err'])] + [' ],', f' why: {q(d["why"])}', '});', '']
    return '\n'.join(L)


def fmt_ext(lid, title, d):
    L = [f'/* Расширение видеоурока: {lid} · «{title}» */', f'Content.ext({q(lid)}, {{', ' s: [']
    L += [f'  [{q(h)}, {q(p)}]' + (',' if i < len(d['s']) - 1 else '') for i, (h, p) in enumerate(d['s'])] + [' ],']
    w = d['walk']; L += [' walk: {', f'  title: {q(w["title"])},', f'  task: {q(w["task"])},', '  steps: [']
    L += [f'   [{q(h)}, {q(p)}]' + (',' if i < len(w['steps']) - 1 else '') for i, (h, p) in enumerate(w['steps'])] + ['  ]', ' },', ' faq: [']
    L += [f'  [{q(h)}, {q(p)}]' + (',' if i < len(d['faq']) - 1 else '') for i, (h, p) in enumerate(d['faq'])] + [' ]', '});', '']
    return '\n'.join(L)


def main():
    old = load_old(); ot = old_titles()
    ctitle = {}
    src = open(CJS, encoding='utf-8').read()
    for slug in C: ctitle[slug] = re.search(r"\['%s','([^']+)'" % re.escape(slug), src).group(1)
    stage = os.path.join(ROOT, '.cur_stage'); shutil.rmtree(stage, ignore_errors=True)
    moves = {}   # старый id → новый id (для переноса прогресса)
    made = 0
    for slug, nid, title, s in plan():
        new_id = f'{slug}-{nid}'
        if s == 'pro':
            oid = next(k for k, t in ot[slug].items() if t == title); moves[f'{slug}-{oid}'] = new_id
            if f'ext:{slug}-{oid}' in old:
                p = os.path.join(stage, 'ext', slug); os.makedirs(p, exist_ok=True)
                txt = open(os.path.join(D, 'ext', slug, oid + '.js'), encoding='utf-8').read().replace(f'"{slug}-{oid}"', f'"{new_id}"').replace(f'{slug}-{oid} ·', f'{new_id} ·')
                open(os.path.join(p, nid + '.js'), 'w', encoding='utf-8').write(txt)
            continue
        if s == 'new': continue
        for kind in ('scripts', 'ext'): os.makedirs(os.path.join(stage, kind, slug), exist_ok=True)
        if isinstance(s, str):
            moves[f'{slug}-{s}'] = new_id
            for kind in ('scripts', 'ext'):
                f = os.path.join(D, kind, slug, s + '.js')
                if not os.path.exists(f): continue
                txt = open(f, encoding='utf-8').read().replace(f'"{slug}-{s}"', f'"{new_id}"')
                txt = re.sub(r'^/\*([^\n]*?)%s · «[^»]*»' % re.escape(f'{slug}-{s}'), lambda m: f'/*{m.group(1)}{new_id} · «{title}»', txt, count=1)
                open(os.path.join(stage, kind, slug, nid + '.js'), 'w', encoding='utf-8').write(txt)
            made += 1; continue
        a, b = s; spec = M[(slug, nid)]
        for o in s: moves[f'{slug}-{o}'] = new_id
        A, B = old[f'script:{slug}-{a}'], old[f'script:{slug}-{b}']; src_of = {a: A, b: B}
        d = {'lead': spec['lead'], 'hook': spec['hook'], 'learn': spec['learn'],
             's': [src_of[o]['s'][i] for o, i in spec['s']],
             'viz': [A['viz'][0], B['viz'][0]] + ([A['viz'][1]] if A['viz'][1]['kind'] not in (A['viz'][0]['kind'], B['viz'][0]['kind']) else []),
             'cs': A['cs'], 'err': A['err'][:2] + B['err'][:2], 'why': A['why']}
        open(os.path.join(stage, 'scripts', slug, nid + '.js'), 'w', encoding='utf-8').write(fmt_script(new_id, title, ctitle[slug], d))
        EA, EB = old.get(f'ext:{slug}-{a}'), old.get(f'ext:{slug}-{b}')
        if EA and EB:
            e = {'s': EA['s'][:3] + EB['s'][:3], 'walk': EA['walk'], 'faq': EA['faq'][:2] + EB['faq'][:2]}
            open(os.path.join(stage, 'ext', slug, nid + '.js'), 'w', encoding='utf-8').write(fmt_ext(new_id, title, e))
        made += 1
    # заменить папки
    for kind in ('scripts', 'ext'):
        for slug in C:
            dst = os.path.join(D, kind, slug); srcd = os.path.join(stage, kind, slug)
            if not os.path.isdir(srcd): continue
            shutil.rmtree(dst, ignore_errors=True); shutil.copytree(srcd, dst)
    shutil.rmtree(stage)
    # модули в courses.js
    for slug, (dru, den, mods) in C.items():
        start = src.index(f"\n ['{slug}',"); end = src.index("]]", start) + 2
        block = src[start:end]
        head = block[:block.index(",[\n") + 3]
        if dru: head = re.sub(r",'[^']*',\[\n$", "," + q(dru).replace('"', "'") + ",[\n", head)
        body = ',\n'.join("  '%s|%s'" % (mt, ';'.join(t for t, _, _ in ls)) for mt, _, ls in mods)
        src = src[:start] + head + body + ']]' + src[end:]
    mv = 'const CURRICULUM_MOVES=' + json.dumps({k: v for k, v in moves.items() if k != v}, ensure_ascii=False, separators=(',', ':')) + ';'
    marker = '/* Перенос прогресса на программу v2 (ноябрь 2026): старый id урока → новый (tools/curriculum_v2.py) */\n'
    if 'const CURRICULUM_MOVES=' in src: src = re.sub(r'const CURRICULUM_MOVES=.*?;', mv, src)
    else: src = src.replace('\nconst LESSON_KIND=', '\n' + marker + mv + '\nconst LESSON_KIND=', 1)
    open(CJS, 'w', encoding='utf-8').write(src)
    # courses.en.js
    en = open(CEN, encoding='utf-8').read()
    for slug, (dru, den, mods) in C.items():
        line = re.search(r"^ '%s':\[.*$" % re.escape(slug), en, re.M).group(0)
        t = re.match(r" '%s':\['((?:[^'\\]|\\.)*)'" % re.escape(slug), line).group(1)
        dcur = re.match(r" '%s':\['(?:[^'\\]|\\.)*','((?:[^'\\]|\\.)*)'" % re.escape(slug), line).group(1)
        dd = (den or dcur).replace("'", "’")
        ms = ','.join('[' + q(me) + ',[' + ','.join(q(le) for _, le, _ in ls) + ']]' for _, me, ls in mods)
        new = f" '{slug}':['{t}','{dd}',[{ms}]]" + (',' if line.endswith(',') else '')
        en = en.replace(line, new)
    open(CEN, 'w', encoding='utf-8').write(en)
    print('перенесено/собрано', made, 'карта', len(moves))


if __name__ == '__main__':
    main()
