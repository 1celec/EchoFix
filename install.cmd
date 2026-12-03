@echo off
setlocal
title EchoFix - install

set "SRC=%~dp0dist"
set "DEST=%APPDATA%\Vencord\dist"

echo.
echo   EchoFix installer
echo   -----------------

rem ---- 1. is the package complete?
if not exist "%SRC%\renderer.js" goto nodist

rem ---- 2. is Vencord installed?
if not exist "%DEST%\renderer.js" goto novencord

rem ---- 3. is Discord running?
set "DISCORD="
tasklist /fi "imagename eq Discord.exe" /nh 2>nul | find /i "Discord.exe" >nul && set "DISCORD=1"
if defined DISCORD (
    echo.
    echo   Note: Discord is running. It keeps the old build until you restart it.
)

set "BAK=%APPDATA%\Vencord\dist.bak-echofix-%RANDOM%"
echo.
echo   Backing up the current build to:
echo   %BAK%
xcopy "%DEST%" "%BAK%\" /e /i /h /y >nul

echo.
echo   Copying files from:
echo   %SRC%
xcopy "%SRC%" "%DEST%\" /e /i /h /y >nul
if errorlevel 1 goto copyfailed

for %%A in ("%DEST%\renderer.js") do set "SZ=%%~zA"
if not defined SZ goto copyfailed
if %SZ% LSS 200000 goto copyfailed

echo.
echo   Installed successfully.
echo.
echo   Next:
echo     1. Quit Discord completely - right click the tray icon, then Quit.
echo     2. Open Discord again.
echo     3. Vencord Settings - Plugins - EchoFix - enable it.
echo.
pause
exit /b 0

:nodist
echo.
echo   ERROR: the "dist" folder was not found next to this file.
echo   Looked in: %SRC%
echo.
echo   This happens when the archive is opened without extracting it first.
echo   Fix: right click EchoFix.zip - Extract All - then run install.cmd
echo   from the extracted folder. Do not run it from inside the zip.
echo.
pause
exit /b 1

:novencord
echo.
echo   ERROR: Vencord was not found.
echo   Expected: %DEST%\renderer.js
echo.
echo   Install Vencord on Discord first, then run this file again.
echo.
pause
exit /b 1

:copyfailed
echo.
echo   ERROR: copying failed.
echo.
echo   Close Discord completely (tray icon - Quit) and run this again.
echo   If it still fails, make sure this folder is writable:
echo   %DEST%
echo.
pause
exit /b 1
