# Общий запуск сервера для тестов: SERVER=dev (Netlify-эмулятор, по умолчанию) | node (свой Node + SQLite) | cf (Cloudflare Worker + D1 в workerd)
# Использование:  . tests/scale/server.sh; start_server PORT DATA_DIR  → в $SRV — PID процесса сервера
start_server() {
  PORT=$1; DATA=$2; SERVER=${SERVER:-dev}
  case "$SERVER" in
    node) ( cd hosted && exec env PORT=$PORT DATA_DIR=$DATA WORKERS=${WORKERS:-2} TRUST_PROXY=1 node server/node.mjs ) > "$DATA.log" 2>&1 & ;;
    cf)   WR=${WRANGLER:-/srv/cfwork/node_modules/.bin/wrangler}; FAKE=""
          if [ "$DEV_FAKE_AI" = 1 ]; then   # заглушка модели — отдельным процессом, Worker ходит к ней по адресу из переменной
            FPORT=$((PORT+100)); node -e "import('./hosted/server/fake-ai.mjs').then(m=>m.startFakeAi($FPORT,'dev-key'))" > "$DATA.fake.log" 2>&1 & FAKEPID=$!
            U=http://127.0.0.1:$FPORT
            FAKE="--var ANTHROPIC_API_KEY:dev-key --var AIA_ANTHROPIC_URL:$U/v1/messages --var ELEVENLABS_API_KEY:dev-tts --var AIA_TTS_URL:$U/tts --var AZURE_SPEECH_KEY:dev-az --var AZURE_SPEECH_REGION:dev --var AIA_AZURE_URL:$U/azure --var AI_DAILY_LIMIT:${AI_DAILY_LIMIT:-150}"
          fi
          for v in MAIL_SINK ADMIN_EMAILS ADMIN_IDS AIA_TEST_FRESH_MS; do eval "val=\${$v:-}"; [ -n "$val" ] && FAKE="$FAKE --var $v:$val"; done
          ( cd hosted/cloudflare && exec "$WR" dev --port $PORT --local --persist-to "$DATA" --var AIA_TEST_TRUST_IP:1 $FAKE ) > "$DATA.log" 2>&1 & ;;
    *)    ( cd hosted && exec env DEV_FAKE_AI=1 PORT=$PORT DEV_DATA=$DATA node server/dev.mjs ) > "$DATA.log" 2>&1 & ;;
  esac
  SRV=$!
  for i in $(seq 1 300); do curl -sf "http://localhost:$PORT/api/boot" >/dev/null && break; sleep 0.3; done
}
