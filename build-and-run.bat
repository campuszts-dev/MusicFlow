@echo off
REM Script di build e avvio veloce per MusicFlow
REM Questo script compila il progetto e lo avvia immediatamente

echo.
echo ================================
echo MusicFlow - Build & Run Script
echo ================================
echo.

REM Naviga alla directory del progetto
cd /d "%~dp0"

REM Verifica se node_modules esiste
if not exist "node_modules" (
    echo [1/3] Installazione dipendenze...
    call npm install
    if errorlevel 1 (
        echo Errore durante l'installazione delle dipendenze
        pause
        exit /b 1
    )
)

echo.
echo [2/3] Compilazione del progetto...
call npm run build
if errorlevel 1 (
    echo Errore durante la compilazione
    pause
    exit /b 1
)

echo.
echo [3/3] Avvio dell'applicazione...
start "" node_modules\electron\dist\electron.exe dist-electron\main.js

echo.
echo MusicFlow è in avvio...
echo.
pause
