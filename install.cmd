@echo off
setlocal
title EchoFix - install

set "SRC=%~dp0dist"
set "DEST=%APPDATA%\Vencord\dist"
set "LOST=%TEMP%\echofix-lost-%RANDOM%.txt"

echo.
echo   EchoFix installer
echo   -----------------

rem ---- 1. is the package complete?
if not exist "%SRC%\renderer.js" goto nodist

rem ---- 2. is Vencord installed?
if not exist "%DEST%\renderer.js" goto novencord

rem ---- 3. would this build remove plugins the user already has?
rem      Vencord keeps every plugin inside renderer.js, so a build compiled
rem      without them deletes them from the client. Stop before touching
rem      anything and let the user decide.
if not exist "%~dp0scan-plugins.ps1" goto checkdiscord
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scan-plugins.ps1" -Old "%DEST%\renderer.js" -New "%SRC%\renderer.js" > "%LOST%" 2>nul
if errorlevel 1 goto wouldlose

:checkdiscord
set "DISCORD="
tasklist /fi "imagename eq Discord.exe" /nh 2>nul | find /i "Discord.exe" >nul && set "DISCORD=1"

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

rem ---- 4. verify the copy really landed
set "S1="
set "S2="
set "S3="
set "S4="
for %%A in ("%SRC%\renderer.js") do set "S1=%%~zA"
for %%A in ("%DEST%\renderer.js") do set "S2=%%~zA"
for %%A in ("%SRC%\vencordDesktopMain.js") do set "S3=%%~zA"
for %%A in ("%DEST%\vencordDesktopMain.js") do set "S4=%%~zA"
if not defined S1 goto copyfailed
if not "%S1%"=="%S2%" goto copyfailed
if not "%S3%"=="%S4%" goto copyfailed
if %S1% LSS 200000 goto copyfailed

echo.
echo   Files verified.

rem ---- 5. the main process keeps the old build until Discord is really closed
if not defined DISCORD goto done

echo.
echo   ---------------------------------------------------------------
echo   Discord is still running.
echo.
echo   Its main process holds the OLD build in memory. EchoFix will
echo   NOT work until Discord is fully closed - closing the window is
echo   not enough, it must be Quit from the tray icon.
echo   ---------------------------------------------------------------
echo.
choice /c YN /n /m "  Close Discord now and restart it? [Y/N] "
if errorlevel 2 goto notrestarted

echo.
echo   Closing Discord...
taskkill /im Discord.exe /f >nul 2>&1
timeout /t 3 /nobreak >nul

if not exist "%LOCALAPPDATA%\Discord\Update.exe" goto manualstart
start "" "%LOCALAPPDATA%\Discord\Update.exe" --processStart Discord.exe
echo   Discord restarted.
goto done

:manualstart
echo   Discord was closed. Open it again from the Start menu.

:notrestarted
echo.
echo   Remember: quit Discord from the tray icon before using EchoFix.

:done
echo.
echo   Installed successfully.
echo.
echo   Next:
echo     1. Make sure Discord was fully quit and opened again.
echo     2. Vencord Settings - Plugins - EchoFix - enable it.
echo.
pause
exit /b 0

:wouldlose
echo.
echo   ---------------------------------------------------------------
echo   STOPPED - nothing was changed.
echo.
echo   This build would remove these plugins you already have:
echo.
type "%LOST%"
echo.
echo   Vencord keeps every plugin inside one file (renderer.js), so a
echo   build compiled without them deletes them from your client.
echo.
echo   What to do:
echo     - press N to stop here (recommended)
echo     - press Y to continue and remove the plugins listed above
echo.
echo   If you need those plugins, install a build that was made with
echo   them included instead of this one.
echo   ---------------------------------------------------------------
echo.
choice /c YN /n /m "  Continue and remove them? [Y/N] "
if errorlevel 2 goto aborted
del "%LOST%" >nul 2>&1
goto checkdiscord

:aborted
del "%LOST%" >nul 2>&1
echo.
echo   Cancelled. Your plugins and your Vencord build are untouched.
echo.
pause
exit /b 2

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
echo   ERROR: copying failed or the files did not land correctly.
echo.
echo   Close Discord completely (tray icon - Quit) and run this again.
echo   If it still fails, make sure this folder is writable:
echo   %DEST%
echo.
pause
exit /b 1
