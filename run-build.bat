@echo off
call npm run build > build-out.log 2>&1
echo %ERRORLEVEL% > build-exit.txt
