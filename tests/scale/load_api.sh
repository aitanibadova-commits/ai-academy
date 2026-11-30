#!/bin/sh
# Нагрузочный тест API на локальном сервере (см. комментарий в load_api.mjs). SERVER=dev|node|cf — какой сервер (server.sh)
cd "$(dirname "$0")/../.." || exit 1
DATA=$(mktemp -d); PORT=${PORT:-8893}
. tests/scale/server.sh; start_server $PORT "$DATA"
trap 'kill $SRV 2>/dev/null; pkill -P $SRV 2>/dev/null; rm -rf "$DATA" "$DATA.log"' EXIT
HOSTED_URL="http://localhost:$PORT/" SRV_PID=${SRV_PID:-$SRV} node tests/scale/load_api.mjs; RC=$?
[ $RC -ne 0 ] && tail -20 "$DATA.log"; exit $RC
