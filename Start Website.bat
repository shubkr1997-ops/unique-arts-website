@echo off
title The Unique Arts - Website & Admin Server
cd /d "%~dp0"
echo ========================================================
echo   Starting The Unique Arts Website & Backend Server...
echo ========================================================
echo.
echo Starting Backend API (Port 5000)...
start "Unique Arts Backend (5000)" cmd /c "node server.js"
timeout /t 2 /nobreak >nul
echo.
echo Opening Website in browser (http://localhost:3000)...
start "" "http://localhost:3000"
echo.
echo Starting Vite Frontend (Port 3000)...
call npx vite --port 3000
pause

