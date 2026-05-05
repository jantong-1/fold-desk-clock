@echo off
setlocal
wsl bash -lc "cd /mnt/d/Project/fold-desk-clock && ./build-apk.sh"
pause
