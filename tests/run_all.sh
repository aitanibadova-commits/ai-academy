#!/bin/bash
# Прогон регрессии: APP=<url> ./run_all.sh  → краткая сводка (по 3 теста параллельно, иначе PBKDF2 не успевает)
cd "$(dirname "$0")"; mkdir -p out; rm -f out/*.txt
printf "%s\n" t40 t30 t42 t33 t20 t34 t60 "crawl d" "crawl m" t_onb t_mode t_ux nav_ux mobile_lesson t_store | xargs -P 2 -I{} bash -c 'n=$(echo {} | tr " " _); timeout 500 python3 $(echo {} | cut -d" " -f1).py $(echo {} | cut -s -d" " -f2) > out/$n.txt 2>&1; echo "exit $?" >> out/$n.txt'
for f in out/*.txt; do echo "== $f"; grep -v "proxy\|connect_rejected\|For details\|^$" $f | tail -3 | cut -c1-250; done
