#!/usr/bin/env python3
"""Для набора файлов группы: каждое внешнее использование имени с куском строки — чтобы решить вручную."""
import json,sys,re,os
sys.path.insert(0,os.path.dirname(__file__)); import deps as D
grp=json.load(open(sys.argv[1])); allowed=set(sys.argv[2].split(',')) if len(sys.argv)>2 else set()
for f in grp:
    for n in sorted(D.defs.get(f,[])):
        pat=re.compile(r'(?<![\w$])(?:(?<=\.\.\.)|(?<!\.))'+re.escape(n)+r'(?![\w$])')
        for g in D.files:
            if g in grp or g==f or g in allowed: continue
            for i,line in enumerate(D.src[g].split('\n'),1):
                for mm in pat.finditer(line):
                    a=max(0,mm.start()-70); print(f'{n:16s} {f.split("/")[-1]:18s} <- {g}:{i}: …{line[a:mm.end()+50]}…')
                    break
