@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Konsalt Dt Kt - local server

set "PY="
python --version >nul 2>nul && set "PY=python"
if not defined PY py --version >nul 2>nul && set "PY=py"
if not defined PY (
  echo Python не знайдено. Встановіть його з https://www.python.org/downloads/ і запустіть start.bat ще раз.
  pause
  exit /b 1
)

echo Сайт: http://localhost:8000
echo Щоб зупинити сервер, закрийте це вікно.
start "" /b powershell -NoProfile -Command "Start-Sleep -Seconds 1; Start-Process 'http://localhost:8000'"
%PY% -m http.server 8000
