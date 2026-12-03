@echo off
setlocal
title EchoFix - install

set "DEST=%APPDATA%\Vencord\dist"

if not exist "%DEST%\renderer.js" (
    echo.
    echo   Vencord was not found.
    echo   Expected: %DEST%
    echo.
    echo   Install Vencord first, then run this file again.
    echo.
    pause
    exit /b 1
)

set "BAK=%APPDATA%\Vencord\dist.bak-echofix-%RANDOM%"

echo.
echo   Backing up the current build to:
echo   %BAK%
xcopy "%DEST%" "%BAK%\" /e /i /h /y >nul

echo   Copying files...
xcopy "%~dp0dist" "%DEST%\" /e /i /h /y >nul

if errorlevel 1 (
    echo.
    echo   Copy failed. Close Discord completely and try again.
    echo.
    pause
    exit /b 1
)

echo.
echo   Installed.
echo.
echo   Next:
echo     1. Quit Discord completely - right click the tray icon, then Quit.
echo     2. Open Discord again.
echo     3. Vencord Settings - Plugins - EchoFix - enable it.
echo.
pause
