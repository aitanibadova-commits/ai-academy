#!/bin/bash
# macOS: двойной щелчок — публикация сайта (то же, что node deploy.mjs)
cd "$(dirname "$0")" || exit 1
if ! command -v node >/dev/null 2>&1; then echo "Нужен Node.js: https://nodejs.org (кнопка LTS), затем запустите снова."; read -r -p "Нажмите Enter…"; exit 1; fi
node deploy.mjs "$@"
read -r -p "Нажмите Enter, чтобы закрыть окно…"
