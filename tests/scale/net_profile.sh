#!/bin/sh
# Поднимает локальный сервер своего хостинга и снимает сетевой профиль клиента (tests/scale/net_profile.py)
cd "$(dirname "$0")/../.." || exit 1
DATA=$(mktemp -d); PORT=${PORT:-8891}
( cd hosted && DEV_FAKE_AI=1 PORT=$PORT DEV_DATA=$DATA node server/dev.mjs ) > "$DATA.log" 2>&1 &
SRV=$!; trap 'kill $SRV 2>/dev/null; rm -rf "$DATA"' EXIT
for i in $(seq 1 50); do curl -sf "http://localhost:$PORT/api/auth/me" >/dev/null && break; sleep 0.2; done
HOSTED_URL="http://localhost:$PORT/" python3 tests/scale/net_profile.py; RC=$?
[ $RC -ne 0 ] && tail -20 "$DATA.log"; exit $RC
