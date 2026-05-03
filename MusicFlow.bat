@echo off
setlocal
set "APP_DIR=%~dp0"
if "%APP_DIR:~-1%"=="\" set "APP_DIR=%APP_DIR:~0,-1%"
set "ELECTRON=%APP_DIR%\node_modules\electron\dist\electron.exe"
set "MAIN_JS=%APP_DIR%\dist-electron\main.js"
if not exist "%ELECTRON%" (
    echo ERRORE: Non trovo electron.exe in %ELECTRON%
    pause
    exit /b
)
if not exist "%MAIN_JS%" (
    echo ERRORE: Non trovo main.js in %MAIN_JS%
    pause
    exit /b
)
start "" "%ELECTRON%" "%MAIN_JS%"
endlocal
