#!/bin/sh
# Нагрузочный тест API на локальном сервере своего хостинга (см. комментарий в load_api.mjs)
cd "$(dirname "$0")/../.." || exit 1
DATA=$(mktemp -d); PORT=${PORT:-8893}
( cd hosted && exec env PORT=$PORT DEV_DATA=$DATA node server/dev.mjs ) > "$DATA.log" 2>&1 &
SRV=$!; trap 'kill $SRV 2>/dev/null; rm -rf "$DATA" "$DATA.log"' EXIT
for i in $(seq 1 50); do curl -sf "http://localhost:$PORT/api/auth/me" >/dev/null && break; sleep 0.2; done
HOSTED_URL="http://localhost:$PORT/" SRV_PID=$SRV node tests/scale/load_api.mjs; RC=$?
[ $RC -ne 0 ] && tail -20 "$DATA.log"; exit $RC
