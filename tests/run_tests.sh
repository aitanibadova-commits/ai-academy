#!/bin/bash
# Единый запуск автотестов AI Academy. Перед запуском: python3 tools/build.py (тесты проверяют собранный dist/web).
#   bash tests/run_tests.sh            — быстрый набор: модульные + интеграция + основные сквозные (≈ 10–15 мин)
#   bash tests/run_tests.sh full       — всё: + регрессия интерфейса, совместимость, визуальная, безопасность на 3 серверах, нагрузка-лайт
#   bash tests/run_tests.sh unit       — модульные + проверка сборки (≈ 1–2 мин)
# Итог — таблица PASS/FAIL по наборам и код выхода 1, если что-то упало. Журналы — tests/out/run_*.log
cd "$(dirname "$0")/.." || exit 1
MODE=${1:-quick}; mkdir -p tests/out; rm -f tests/out/run_*.log*; export APP=${APP:-file://$PWD/dist/web/index.html}
# серверы, оставшиеся от прерванного прошлого запуска, заняли бы порты тестов
pkill -f "hosted/server/dev.mjs|server/node.mjs|server/dev.mjs" 2>/dev/null; pkill -f "wrangler dev --port 88" 2>/dev/null; sleep 1
declare -a NAMES RESULTS
N=0
run(){ local name=$1; shift; N=$((N+1)); local log; log=$(printf 'tests/out/run_%02d.log' $N); local t0=$SECONDS
  echo "$name" > "$log.name"
  echo "▶ $name"; timeout ${TMO:-1800} "$@" > "$log" 2>&1; local rc=$?
  local tail; tail=$(grep -E "ALL PASS|SOME FAILED|# pass|# fail|PASS ни|ИТОГО|СБОРКА" "$log" | tail -2 | tr '\n' ' ')
  NAMES+=("$name"); RESULTS+=("$([ $rc -eq 0 ] && echo PASS || echo "FAIL($rc)") $((SECONDS-t0))с  $tail"); }
# --- модульные ---
run "unit: сервер (node --test)"          node --test tests/unit/server.test.mjs
run "unit: клиент"                         python3 tests/unit/run_client.py
run "сборка: пути, отпечатки, бюджеты"      python3 tools/check_build.py $([ "$MODE" = full ] && echo --repro)
[ "$MODE" = unit ] && { :; } || {
# --- интеграция: сервер + браузеры ---
run "интеграция: синхронизация (Netlify-эмулятор)"  sh tests/scale/t_sync.sh
run "интеграция: свой хостинг (вход, 2FA, данные)"    sh tests/t_hosted.sh
run "интеграция: письма"                              sh tests/t_mail.sh
# --- сквозные сценарии ---
run "e2e: резервная копия"         python3 tests/e2e/backup_e2e.py
run "e2e: клавиатура и фокус"      python3 tests/e2e/keyboard.py
run "e2e: устойчивость к сбоям"    python3 tests/resilience/fault_injection.py
run "e2e: обход сайта (компьютер)" python3 tests/crawl.py d
run "e2e: обход сайта (телефон)"   python3 tests/crawl.py m
run "безопасность: XSS-фаззинг"    python3 tests/security/xss_fuzz.py
if [ "$MODE" = full ]; then
  bash tests/run_all.sh > tests/out/run_regression.log 2>&1; NAMES+=("регрессия интерфейса (run_all)"); RESULTS+=("$(grep -c '^exit 0' tests/out/run_regression.log) из $(grep -c '^exit' tests/out/run_regression.log) наборов без ошибок")
  for t in t_voice t_voice_en t_pwa t_listen a11y; do run "регрессия: $t" python3 tests/$t.py; done
  run "регрессия: большие объёмы данных"   python3 tests/scale/client_scale.py
  run "совместимость: устройства и условия" python3 tests/compat/devices.py
  run "адаптивность: 8 размеров экрана"    python3 tests/responsive.py
  [ -d "${VISUAL_REF:-}" ] && run "визуальная регрессия" python3 tests/visual/snapshots.py compare "$VISUAL_REF"
  TYPES=1 run "безопасность: XSS с подменой типов" python3 tests/security/xss_fuzz.py
  for S in dev node cf; do
    SERVER=$S run "безопасность: атаки на сервер ($S)" sh tests/security/t_server_attacks.sh
    [ "$S" != dev ] && SERVER=$S run "интеграция: свой хостинг ($S)" sh tests/t_hosted.sh
    [ "$S" != dev ] && SERVER=$S run "интеграция: синхронизация ($S)" sh tests/scale/t_sync.sh
  done
  LEVELS=100,1000 SERVER=node run "нагрузка API: свой сервер, 100 и 1000 сеансов" sh tests/scale/load_api.sh
fi; }
echo; echo "──────── итог ($MODE) ────────"; fail=0
for i in "${!NAMES[@]}"; do printf '%-52s %s\n' "${NAMES[$i]}" "${RESULTS[$i]}"; [[ "${RESULTS[$i]}" == FAIL* ]] && fail=1; done
date '+%Y-%m-%d %H:%M' > tests/out/last_summary.txt; for i in "${!NAMES[@]}"; do printf '%s\t%s\n' "${NAMES[$i]}" "${RESULTS[$i]}" >> tests/out/last_summary.txt; done
exit $fail
