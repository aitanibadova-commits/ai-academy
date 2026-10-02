#!/usr/bin/env python3
"""Этап 7: пустые catch {} → либо осмысленный комментарий (ожидаемый сбой: хранилище браузера, необязательные API),
либо запись в журнал ErrorLog (сбой облака, IndexedDB, шифрования, медиа — то, что раньше пропадало молча)."""
import re,json,os,sys
m=json.load(open('../manifest.json')); files=m['scripts']+[f for g in m['groups'].values() for f in g['files']]
STORAGE=re.compile(r'^(?:[^;]*\b(localStorage|sessionStorage)\b[^;]*;?\s*)+$')
OPTIONAL=re.compile(r'speechSynthesis|requestFullscreen|exitFullscreen|navigator\.share|window\.open|\.focus\(|history\.replaceState|Effects\.play|AudioContext|createOscillator|\.connect\(|currentScript|v\.buffered|closeAll|toast\(|f\(null\)|subs\.forEach|crash\(|CSP_POLICY|\.pause\(\)|document\.head\.prepend')
tot={'storage':0,'optional':0,'log':0,'skip':0}
for f in files:
    if f.startswith('data/') or f=='core/errors.js': continue
    s=open(f).read(); out=[]; pos=0; changed=False
    for mm in re.finditer(r'catch\s*\((\w*)\)\s*\{\s*\}',s):
        # тело try: идём назад от "}" перед catch к парной "{"
        i=mm.start()-1
        while s[i].isspace(): i-=1
        if s[i]!='}': tot['skip']+=1; continue
        depth=0; j=i
        while j>=0:
            if s[j]=='}': depth+=1
            elif s[j]=='{':
                depth-=1
                if depth==0: break
            j-=1
        body=s[j+1:i]; pre=s[max(0,j-4):j].strip()
        if not pre.endswith('try'): tot['skip']+=1; continue
        v=mm.group(1) or 'e'
        if STORAGE.match(body.strip()): rep='catch(%s){ /* хранилище браузера недоступно (приватный режим или нет места) — продолжаем без него */ }'%v; tot['storage']+=1
        elif OPTIONAL.search(body): rep='catch(%s){ /* необязательная возможность браузера — без неё всё работает */ }'%v; tot['optional']+=1
        else:
            ctx=os.path.splitext(os.path.basename(f))[0]
            rep="catch(%s){ ErrorLog.add('%s',%s,{warn:true}) }"%(v,ctx,v); tot['log']+=1
        out.append((mm.start(),mm.end(),rep)); changed=True
    for a,b,r in reversed(out): s=s[:a]+r+s[b:]
    if changed and '--write' in sys.argv: open(f,'w').write(s)
    if changed and '--show' in sys.argv:
        for a,b,r in out: print(f,r[:70])
print(tot)
