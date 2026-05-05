@echo off
setlocal
set "PROJECT_DIR=%~dp0"
set "PREVIEW_FILE=%PROJECT_DIR%web-preview\index.html"

if not exist "%PREVIEW_FILE%" (
  echo Preview file not found: "%PREVIEW_FILE%"
  pause
  exit /b 1
)

start "" "%PREVIEW_FILE%"
