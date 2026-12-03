@echo off
setlocal enabledelayedexpansion
title EchoFix - uninstall

set "BASE=%APPDATA%\Vencord"
set "LATEST="

for /f "delims=" %%d in ('dir /b /ad /o-d "%BASE%\dist.bak-echofix-*" 2^>nul') do (
    if not defined LATEST set "LATEST=%%d"
)

if not defined LATEST (
    echo.
    echo   No EchoFix backup found. Nothing to restore.
    echo.
    pause
    exit /b 1
)

echo.
echo   Restoring from %LATEST%
xcopy "%BASE%\!LATEST!" "%BASE%\dist\" /e /i /h /y >nul

echo.
echo   Done. Restart Discord.
echo.
pause
