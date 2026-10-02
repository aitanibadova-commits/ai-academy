#!/usr/bin/env python3
"""Анализ зависимостей между файлами: какие верхнеуровневые имена группы используются снаружи.
python3 tools/deps.py groups.json  → для каждой группы: имена, на которые ссылаются файлы вне группы."""
import json,re,subprocess,sys,os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); JS=os.path.join(ROOT,'src','js')
m=json.load(open(os.path.join(ROOT,'src','manifest.json'))); files=m['scripts']+[f for g in m.get('groups',{}).values() for f in g['files']]
src={f:open(os.path.join(JS,f)).read() for f in files}
defs={}
for f in files:
    out=subprocess.run(['node',os.path.join(ROOT,'tools','stmts.js'),'list',os.path.join(JS,f)],capture_output=True,text=True).stdout
    for line in out.splitlines():
        parts=line.split(' ',4)
        if len(parts)<5: continue
        k,names=parts[3],parts[4]
        if k in ('fn','var','class'):
            for n in names.split(','):
                if n and n!='?': defs.setdefault(f,set()).add(n)
def refs(name,f):
    pat=re.compile(r'(?<![\w$])(?:(?<=\.\.\.)|(?<!\.))'+re.escape(name)+r'(?![\w$])')
    return [g for g in files if g!=f and pat.search(src[g])]
if __name__=='__main__':
    groups=json.load(open(sys.argv[1]))
    for gname,gfiles in groups.items():
        print('=== group',gname)
        for f in gfiles:
            for n in sorted(defs.get(f,[])):
                ext=[g for g in refs(n,f) if g not in gfiles]
                if ext: print(f'  {f}: {n} <- {", ".join(ext[:6])}{" …" if len(ext)>6 else ""}')
