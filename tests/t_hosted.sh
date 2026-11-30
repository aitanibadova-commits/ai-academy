#!/bin/sh
# Поднимает локальный сервер своего хостинга (с заглушкой модели и лимитом 3 вопроса в день) и гоняет t_hosted.py
# SERVER=dev (по умолчанию) | node — какой сервер (tests/scale/server.sh)
cd "$(dirname "$0")/.." || exit 1
DATA=$(mktemp -d); PORT=${PORT:-8890}
export DEV_FAKE_AI=1 AI_DAILY_LIMIT=3
. tests/scale/server.sh; start_server $PORT "$DATA"
trap 'kill $SRV $FAKEPID 2>/dev/null; pkill -P $SRV 2>/dev/null; rm -rf "$DATA"' EXIT
HOSTED_URL="http://localhost:$PORT/" python3 tests/t_hosted.py; RC=$?
[ $RC -ne 0 ] && tail -40 "$DATA.log"; exit $RC
