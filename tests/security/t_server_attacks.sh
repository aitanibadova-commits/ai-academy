#!/bin/sh
# Атаки на сервер: SERVER=dev|node|cf sh tests/security/t_server_attacks.sh
cd "$(dirname "$0")/../.." || exit 1
DATA=$(mktemp -d); PORT=${PORT:-8894}
[ "${SERVER:-dev}" = dev ] && export EMULATOR=1
export DEV_FAKE_AI=1 AI_DAILY_LIMIT=3 MAIL_SINK=1 ADMIN_EMAILS=boss@example.com AIA_TEST_FRESH_MS=1500
. tests/scale/server.sh; start_server $PORT "$DATA"
trap 'kill $SRV $FAKEPID 2>/dev/null; pkill -P $SRV 2>/dev/null; rm -rf "$DATA"' EXIT
HOSTED_URL="http://localhost:$PORT/" node tests/security/t_server_attacks.mjs; RC=$?
[ $RC -ne 0 ] && tail -20 "$DATA.log"; exit $RC
