@echo off
setlocal EnableExtensions EnableDelayedExpansion
cd /d "%~dp0"

chcp 65001 >nul 2>nul
mode con: cols=94 lines=38 >nul 2>nul

set "GAME_EXE=EACLauncher.exe"
set "EXPECTED_BUILD=24830161"
set "BRIDGE=%~dp0frida-il2cpp-bridge.js"
set "MAP=%~dp0symbols.ts"
set "MODS=%~dp0Mods.ts"
set "PC_MODE_FLAG=%~dp0pcmenu.flag"
set "STEAM_MANIFEST=C:\Program Files (x86)\Steam\steamapps\appmanifest_4551040.acf"

for /F "delims=#" %%E in ('"prompt #$E# & for %%E in (1) do rem"') do set "ESC=%%E"
set "PURPLE=!ESC![38;5;141m"
set "CYAN=!ESC![38;5;81m"
set "GREEN=!ESC![38;5;84m"
set "YELLOW=!ESC![38;5;221m"
set "GOLD=!ESC![38;5;220m"
set "RED=!ESC![38;5;203m"
set "WHITE=!ESC![97m"
set "DIM=!ESC![38;5;245m"
set "RESET=!ESC![0m"
set "GREY=!ESC![38;5;250m"

title NULL ^| Animal Company Loader

:home
cls
call :header
call :preflight
echo.
echo !DIM! ----------------------------------------------------------------------------------------!RESET!
if "!READY!"=="1" (
    echo !GREEN! READY!RESET! All checks passed. The menu can be injected.
) else (
    echo !RED! NOT READY!RESET! Fix the failed check above, then refresh.
)
echo !DIM! ----------------------------------------------------------------------------------------!RESET!
echo.
echo !CYAN![I]!RESET! InGameMenu
echo !PURPLE![R]!RESET! Refresh checks
echo !PURPLE![B]!RESET! Bypass
echo !PURPLE![C]!RESET! Credits
echo !RED![X]!RESET! Exit Loader
echo.
choice /C IRBCX /N /M " Select an option: "
if errorlevel 5 goto :exit_loader
if errorlevel 4 goto :credits
if errorlevel 3 goto :bypass
if errorlevel 2 goto :home
if errorlevel 1 goto :ingame_menu
goto :home

:ingame_menu
set "PC_SESSION=0"
set "SESSION_TITLE=IN-GAME MENU SESSION"
if exist "!PC_MODE_FLAG!" del /q "!PC_MODE_FLAG!" >nul 2>nul
if "!READY!"=="1" goto :inject
echo.
call :bad "Injection blocked because a check failed."
timeout /t 2 /nobreak >nul
goto :home

:bypass
cls
call :header
echo !GOLD!  BYPASS LAUNCHER!RESET!
echo !DIM!  ----------------------------------------------------------------------------------------!RESET!
echo.
if exist "%~dp0bypass\bypass.py" (
    where py >nul 2>nul
    if not errorlevel 1 (
        call :ok "Starting bypass.py in a new console window."
        start "Null Bypass" /D "%~dp0bypass" cmd /k py -3 "%~dp0bypass\bypass.py"
    ) else (
        where python >nul 2>nul
        if not errorlevel 1 (
            call :ok "Starting bypass.py in a new console window."
            start "Null Bypass" /D "%~dp0bypass" cmd /k python "%~dp0bypass\bypass.py"
        ) else (
            call :bad "Python was not found. Install Python, then try Bypass again."
            timeout /t 3 /nobreak >nul
        )
    )
) else (
    call :bad "Missing bypass\bypass.py"
    timeout /t 2 /nobreak >nul
)
goto :home

:inject
cls
call :header
if not defined SESSION_TITLE set "SESSION_TITLE=INJECTION SESSION"
echo !WHITE!  !SESSION_TITLE!!RESET!
echo !DIM!  ----------------------------------------------------------------------------------------!RESET!
echo.
call :ok "Target locked: !GAME_EXE! (PID !GAMEPID!)"
call :info "Waiting for GameAssembly.dll..."
call :wait_gameassembly
if errorlevel 1 goto :session_failed

echo.
call :stage "1/3" "Loading IL2CPP bridge"
call :stage "2/3" "Applying symbols.ts for build !EXPECTED_BUILD!"
call :stage "3/3" "Starting Null menu"
echo.
echo !GREEN!  LIVE!RESET!  Menu injected. Keep this window open.
echo !DIM!  Press Ctrl+C to detach, or close this window when finished.!RESET!
echo.

frida -p !GAMEPID! -l "!BRIDGE!" -l "!MAP!" -l "!MODS!"
set "EXIT_CODE=!ERRORLEVEL!"
if "!PC_SESSION!"=="1" if exist "!PC_MODE_FLAG!" del /q "!PC_MODE_FLAG!" >nul 2>nul

echo.
if "!EXIT_CODE!"=="0" (
    call :ok "Frida detached cleanly."
) else (
    call :bad "Frida exited with code !EXIT_CODE!."
    echo.
    echo !YELLOW!  QUICK FIXES!RESET!
    echo !DIM!   - If an export cannot resolve, confirm the map build matches the installed build.
    echo   - If access is denied, restart the game and loader at the same privilege level.
    echo   - If the process terminates, wait for the game's main menu before injecting.
    echo   - Update Frida with: py -m pip install --upgrade frida-tools!RESET!
)
goto :session_end

:session_failed
if "!PC_SESSION!"=="1" if exist "!PC_MODE_FLAG!" del /q "!PC_MODE_FLAG!" >nul 2>nul
echo.
call :bad "The game closed before injection completed."

:session_end
echo.
echo !PURPLE!     [R]!RESET! Return to loader       !DIM![X]!RESET! Exit
choice /C RX /N /M "  Select an option: "
if errorlevel 2 goto :exit_loader
goto :home

:preflight
set "READY=1"
set "GAMEPID="
set "INSTALLED_BUILD="

echo !WHITE!  CHECKS!RESET!
echo !DIM!  ----------------------------------------------------------------------------------------!RESET!

where frida >nul 2>nul
if errorlevel 1 (
    call :bad "Frida CLI not found."
    echo !DIM!       Install: py -m pip install --upgrade frida-tools!RESET!
    set "READY=0"
) else (
    for /f "delims=" %%V in ('frida --version 2^>nul') do if not defined FRIDA_VERSION set "FRIDA_VERSION=%%V"
    call :ok "Frida CLI !FRIDA_VERSION!"
)

if exist "!BRIDGE!" (
    call :ok "Bridge: frida-il2cpp-bridge.js"
) else (
    call :bad "Missing frida-il2cpp-bridge.js"
    set "READY=0"
)

if exist "!MAP!" (
    findstr /L /C:"Il2Cpp.$config.exports" "!MAP!" >nul
    if errorlevel 1 (
        call :bad "Export map is missing Il2Cpp.$config.exports."
        set "READY=0"
    ) else (
        findstr /L /C:"il2cpp_get_corlib" "!MAP!" >nul
        if errorlevel 1 (
            call :bad "Export map is incomplete."
            set "READY=0"
        ) else (
            findstr /L /C:"declare const Il2Cpp: any;" "!MAP!" >nul
            if errorlevel 1 (
                call :bad "symbols.ts is missing its Il2Cpp declaration."
                set "READY=0"
            ) else (
                call :ok "Export map: symbols.ts (build !EXPECTED_BUILD!)"
            )
        )
    )
) else (
    call :bad "Missing symbols.ts for build !EXPECTED_BUILD!"
    set "READY=0"
)

if exist "!MODS!" (
    call :ok "Menu: Mods.ts"
) else (
    call :bad "Missing Mods.ts"
    set "READY=0"
)

if exist "!STEAM_MANIFEST!" (
    for /f "tokens=2" %%B in ('findstr /I "buildid" "!STEAM_MANIFEST!" 2^>nul') do (
        if not defined INSTALLED_BUILD set "INSTALLED_BUILD=%%~B"
    )
)

if defined INSTALLED_BUILD (
    if "!INSTALLED_BUILD!"=="!EXPECTED_BUILD!" (
        call :ok "Steam build !INSTALLED_BUILD! matches the export map."
    ) else (
        call :bad "Steam build !INSTALLED_BUILD! does not match map !EXPECTED_BUILD!."
        set "READY=0"
    )
) else (
    call :warn "Steam build could not be read; map validation is limited."
)

for /f "usebackq tokens=1,2 delims=," %%A in (`tasklist /FI "IMAGENAME eq !GAME_EXE!" /FO CSV /NH 2^>nul`) do (
    if /I "%%~A"=="!GAME_EXE!" if not defined GAMEPID set "GAMEPID=%%~B"
)

if defined GAMEPID (
    call :ok "!GAME_EXE! running (PID !GAMEPID!)"
) else (
    call :bad "!GAME_EXE! is not running."
    echo !DIM!       Launch the game and reach its main menu, then press R.!RESET!
    set "READY=0"
)
exit /b 0

:wait_gameassembly
set /a WAIT_LEFT=30
:wait_gameassembly_loop
tasklist /FI "PID eq !GAMEPID!" /NH 2>nul | find /I "!GAME_EXE!" >nul
if errorlevel 1 exit /b 1

tasklist /M GameAssembly.dll /FI "PID eq !GAMEPID!" /NH 2>nul | find /I "!GAME_EXE!" >nul
if not errorlevel 1 (
    call :ok "GameAssembly.dll is ready."
    exit /b 0
)

if "!WAIT_LEFT!"=="0" (
    call :warn "GameAssembly.dll was not listed after 30 seconds; continuing carefully."
    exit /b 0
)

set /a WAIT_LEFT-=1
timeout /t 1 /nobreak >nul
goto :wait_gameassembly_loop

:wait_game_process
set /a PC_WAIT_LEFT=90
:wait_game_process_loop
set "GAMEPID="
for /f "usebackq tokens=1,2 delims=," %%A in (`tasklist /FI "IMAGENAME eq !GAME_EXE!" /FO CSV /NH 2^>nul`) do (
    if /I "%%~A"=="!GAME_EXE!" if not defined GAMEPID set "GAMEPID=%%~B"
)
if defined GAMEPID (
    call :ok "!GAME_EXE! started (PID !GAMEPID!)."
    exit /b 0
)
if "!PC_WAIT_LEFT!"=="0" exit /b 1
set /a PC_WAIT_LEFT-=1
timeout /t 1 /nobreak >nul
goto :wait_game_process_loop

:pc_attach_delay
echo.
call :info "Waiting 30 seconds for the game to finish its startup initialization..."
timeout /t 30 /nobreak >nul
call :ok "PC Menu startup delay complete."
exit /b 0

:header
echo.
echo !PURPLE!  +----------------------------------------------------------------------------------------+!RESET!
echo !PURPLE!  ^|!RESET!                                                                                        !PURPLE!^|!RESET!
echo !PURPLE!  ^|!RESET!       !WHITE!NULL V2!RESET!  !DIM!//  ANIMAL COMPANY LOADER              !RESET!                                 !PURPLE!^|!RESET!
echo !PURPLE!  ^|!RESET!       !DIM!Build !EXPECTED_BUILD!  -  bridge / exports / menu!RESET!                                       !PURPLE!^|!RESET!
echo !PURPLE!  ^|!RESET!       !DIM!Launcher V6.0                                                                  !PURPLE!  ^|!RESET!
echo !PURPLE!  ^|!RESET!                                                                                        !PURPLE!^|!RESET!
echo !PURPLE!  +----------------------------------------------------------------------------------------+!RESET!
echo.
exit /b 0

:ok
echo !GREEN!  [OK]!RESET!  %~1
exit /b 0

:bad
echo !RED!  [X] !RESET!  %~1
exit /b 0

:warn
echo !YELLOW!  [!] !RESET! %~1
exit /b 0

:info
echo !CYAN!  [>] !RESET! %~1
exit /b 0

:stage
echo !PURPLE!  [%~1]!RESET! %~2...
exit /b 0

:exit_loader
if exist "!PC_MODE_FLAG!" del /q "!PC_MODE_FLAG!" >nul 2>nul
cls
call :header
echo !DIM!  Loader closed. No background loader process was left running.!RESET!
echo.
timeout /t 1 /nobreak >nul
exit /b 0

:credits
cls
call :header
echo !WHITE! CREDITS!RESET!
echo !DIM! ----------------------------------------------------------------------------------------!RESET!
echo.
echo  !CYAN! Creator And Owner: Caly
echo  !CYAN! Owner And Menu Dev: Auth
echo  !CYAN! Null Launcher Updator: Elliott
echo.
echo !DIM! ----------------------------------------------------------------------------------------!RESET!
echo.
echo !WHITE! OFFICIAL LINKS
echo.
echo !DIM! ----------------------------------------------------------------------------------------!RESET!
echo.
echo !WHITE! Caly Youtube: https://www.youtube.com/@calymakesgames
echo !WHITE! Elliott Youtube: https://www.youtube.com/@EliteElliottOfficial
echo !WHITE! Official Null Youtube: https://www.youtube.com/@NullModding
echo !WHITE! Official Discord: https://discord.com/invite/kpYbU5AQnP
echo.
echo !DIM! ----------------------------------------------------------------------------------------!RESET!
echo.
echo !WHITE! to click links hold ctrl then click
echo.
echo !DIM! ----------------------------------------------------------------------------------------!RESET!
echo  Press any key to return to the main menu...
pause >nul
goto :home
