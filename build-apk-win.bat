@echo off
setlocal
wsl bash -lc "cd /home/janwsl/workspace/fold-desk-clock && ./build-apk.sh"
pause
