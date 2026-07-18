@echo off
cd /d "%~dp0"

rem If the server is already running, just open the browser
powershell -NoProfile -Command "try { Invoke-WebRequest -UseBasicParsing http://localhost:3000/api/status -TimeoutSec 1 | Out-Null; exit 0 } catch { exit 1 }"
if %errorlevel%==0 goto open

start "Icon Generator Server" /min cmd /c "node server.js"

:wait
timeout /t 1 /nobreak >nul
powershell -NoProfile -Command "try { Invoke-WebRequest -UseBasicParsing http://localhost:3000/api/status -TimeoutSec 1 | Out-Null; exit 0 } catch { exit 1 }"
if not %errorlevel%==0 goto wait

:open
start "" http://localhost:3000
