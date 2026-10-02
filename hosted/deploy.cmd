@echo off
rem Windows: двойной щелчок — публикация сайта (то же, что node deploy.mjs)
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul || (echo Нужен Node.js: https://nodejs.org ^(кнопка LTS^), затем запустите снова. & pause & exit /b 1)
node deploy.mjs %*
pause
