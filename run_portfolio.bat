@echo off
echo ===================================================
echo   Gokavarapu S V S Manikanta Raju - Portfolio Server
echo ===================================================
echo.
echo Starting local development server...
echo.

where npm >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    npm run dev
) else (
    echo [Info] Node.js/npm was not found on system PATH.
    echo Running native PowerShell server for pre-built portfolio...
    echo.
    start http://127.0.0.1:8080/
    powershell -ExecutionPolicy Bypass -File .\server.ps1
)
pause
