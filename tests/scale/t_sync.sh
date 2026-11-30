#!/bin/sh
# Поднимает локальный сервер своего хостинга и проверяет синхронизацию реальными браузерами (tests/scale/t_sync.py)
# SERVER=dev|node|cf — какой сервер (см. server.sh)
cd "$(dirname "$0")/../.." || exit 1
DATA=$(mktemp -d); PORT=${PORT:-8892}
. tests/scale/server.sh; start_server $PORT "$DATA"
trap 'kill $SRV 2>/dev/null; pkill -P $SRV 2>/dev/null; rm -rf "$DATA"' EXIT
HOSTED_URL="http://localhost:$PORT/" python3 tests/scale/t_sync.py; RC=$?
[ $RC -ne 0 ] && tail -20 "$DATA.log"; exit $RC
