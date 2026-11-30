# Общий запуск сервера для тестов: SERVER=dev (Netlify-эмулятор, по умолчанию) | node (свой Node + SQLite) | cf (Cloudflare Worker + D1 в workerd)
# Использование:  . tests/scale/server.sh; start_server PORT DATA_DIR  → в $SRV — PID процесса сервера
start_server() {
  PORT=$1; DATA=$2; SERVER=${SERVER:-dev}
  case "$SERVER" in
    node) ( cd hosted && exec env PORT=$PORT DATA_DIR=$DATA WORKERS=${WORKERS:-2} TRUST_PROXY=1 node server/node.mjs ) > "$DATA.log" 2>&1 & ;;
    cf)   WR=${WRANGLER:-/srv/cfwork/node_modules/.bin/wrangler}
          ( cd hosted/cloudflare && exec "$WR" dev --port $PORT --local --persist-to "$DATA" --var AIA_TEST_TRUST_IP:1 ) > "$DATA.log" 2>&1 & ;;
    *)    ( cd hosted && exec env DEV_FAKE_AI=1 PORT=$PORT DEV_DATA=$DATA node server/dev.mjs ) > "$DATA.log" 2>&1 & ;;
  esac
  SRV=$!
  for i in $(seq 1 300); do curl -sf "http://localhost:$PORT/api/boot" >/dev/null && break; sleep 0.3; done
}
