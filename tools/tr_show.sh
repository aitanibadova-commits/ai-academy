#!/bin/bash
# Показать русский сценарий и продолжение урока для перевода: tools/tr_show.sh <id> [<id> …]
cd "$(dirname "$0")/.."
for id in "$@"; do c=${id%-*-*}; mn=${id#$c-}
  echo "=== $id ==="; python3 -c "
import re,sys
s=open('src/js/data/courses.en.js',encoding='utf-8').read(); c,m,n=sys.argv[1],int(sys.argv[2])-1,int(sys.argv[3])-1
i=s.index(\"'%s':\"%c); seg=s[i:s.index('\n',i)]
import ast; arr=ast.literal_eval(seg.split(':',1)[1].rstrip(','))
print('EN title:',arr[2][m][1][n])" $c ${mn%-*} ${mn#*-}
  [ -f src/js/data/scripts/$c/$mn.js ] && sed '1,/^Content.script/{/^Content.script/!d}' src/js/data/scripts/$c/$mn.js
  [ -f src/js/data/ext/$c/$mn.js ] && sed '1,/^Content.ext/{/^Content.ext/!d}' src/js/data/ext/$c/$mn.js
done
