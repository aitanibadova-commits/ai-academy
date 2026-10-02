#!/usr/bin/env python3
"""Подбор ленивых групп: из кандидатов исключаются файлы, чьи имена нужны коду вне группы (точка неподвижности).
Группа может зависеть от других групп (deps) — их имена считаются доступными."""
import json,sys,gzip,os
sys.path.insert(0,os.path.dirname(__file__)); import deps as D
cand=json.load(open(sys.argv[1]))   # {group:{files:[...], deps:[...]}}
groups={g:list(v['files']) for g,v in cand.items()}
changed=True
while changed:
    changed=False
    for g,v in cand.items():
        allowed=set(groups[g]); 
        for d in v.get('deps',[]): allowed|=set(groups[d])
        # кто может ссылаться: файлы этой группы и групп, которые зависят от неё (они грузят её раньше)
        dependents=set(groups[g])
        for h,w in cand.items():
            if g in w.get('deps',[]) or h==g: dependents|=set(groups[h])
        for f in list(groups[g]):
            bad=[(n,r) for n in D.defs.get(f,[]) for r in D.refs(n,f) if r not in dependents]
            if bad:
                groups[g].remove(f); changed=True
                print(f'  - {g}: keep eager {f} (нужно: {bad[0][0]} в {bad[0][1]}{" …" if len(bad)>1 else ""})')
lazy=set(f for g in groups.values() for f in g)
gz=lambda fs:len(gzip.compress('\n'.join(D.src[f] for f in fs).encode(),9))//1024
eager=[f for f in D.files if f not in lazy]
print('EAGER gz KB',gz(eager))
for g,fs in groups.items(): print(g,gz(fs) if fs else 0,'KB',fs)
json.dump(groups,open('/tmp/groups_out.json','w'),indent=1)
