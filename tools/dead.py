# Итеративно удаляет верхнеуровневые определения, на которые больше никто не ссылается.
import json,re,subprocess,sys
while True:
  m=json.load(open('../manifest.json')); order=m['scripts']+[f for g in m.get('lazy',{}).values() for f in g]
  src={f:open(f).read() for f in order}; allt='\n'.join(src.values()); found={}
  for f in order:
    if f.startswith('data/content'): continue
    for mm in re.finditer(r'^(?:async\s+)?function\s+([A-Za-z_$][\w$]*)|^(?:const|let)\s+([A-Za-z_$][\w$]*)\s*=',src[f],re.M):
      n=mm.group(1) or mm.group(2)
      if len(re.findall(r'(?<![\w$])(?:(?<=\.\.\.)|(?<!\.))'+re.escape(n)+r'(?![\w$])',allt))<=1: found.setdefault(f,[]).append(n)
  if not found: break
  for f,ns in found.items():
    r=subprocess.run(['node','../../tools/stmts.js','drop',f,','.join(ns)],capture_output=True,text=True); print(f,ns,r.stdout.strip(),r.stderr.strip()[:200])
    if r.returncode: sys.exit(1)
