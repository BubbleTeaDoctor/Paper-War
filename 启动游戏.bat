@echo off
setlocal

cd /d "%~dp0"
title Paper War - Local Server

where node.exe >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Node.js was not found. Install Node.js 22.13 or newer first.
    pause
    exit /b 1
)

where npm.cmd >nul 2>nul
if errorlevel 1 (
    echo [ERROR] npm was not found. Reinstall Node.js and add npm to PATH.
    pause
    exit /b 1
)

if not exist "node_modules\" (
    echo First launch: installing dependencies...
    call npm.cmd install
    if errorlevel 1 goto :failed
)

echo Updating the local game bundle from the current source...
call npm.cmd run build:pages
if errorlevel 1 goto :failed

powershell.exe -NoProfile -Command "try { $response = Invoke-WebRequest -UseBasicParsing 'http://localhost:3000/' -TimeoutSec 2; if ($response.StatusCode -eq 200) { exit 0 } } catch {}; exit 1"
if not errorlevel 1 (
    echo The game is already running. Opening the updated version in your browser...
    start "" "http://localhost:3000/"
    exit /b 0
)

echo Starting the game at http://localhost:3000/
echo Your browser will open when the server is ready.
echo Keep this window open. Press Ctrl+C here to stop the server.
echo.

start "" /b powershell.exe -NoProfile -WindowStyle Hidden -Command "$url = 'http://localhost:3000/'; for ($i = 0; $i -lt 120; $i++) { try { $response = Invoke-WebRequest -UseBasicParsing $url -TimeoutSec 1; if ($response.StatusCode -eq 200) { Start-Process $url; exit 0 } } catch {}; Start-Sleep -Milliseconds 500 }; exit 1"
call npm.cmd run dev

if errorlevel 1 goto :failed
exit /b 0

:failed
echo.
echo [ERROR] The game could not start. Review the message above.
pause
exit /b 1
