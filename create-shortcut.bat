@echo off
REM Script per creare un collegamento sul Desktop di MusicFlow con l'icona corretta
REM Non richiede diritti di amministratore

setlocal enabledelayedexpansion

REM Ottieni il percorso del Desktop
for /f "tokens=3" %%A in ('reg query "HKCU\Software\Microsoft\Windows\CurrentVersion\Explorer\Shell Folders" /v Desktop ^| findstr /i desktop') do set "DesktopPath=%%A"

REM Ottieni il percorso della cartella del progetto
set "ProjectPath=%~dp0"
set "TargetPath=%ProjectPath%MusicFlow.bat"
set "ShortcutPath=%DesktopPath%\MusicFlow.lnk"

REM Percorsi possibili per l'icona
set "IconPath=%ProjectPath%assets\images\icon.png"
if not exist "!IconPath!" (
    set "IconPath=%ProjectPath%electron\assets\icon.ico"
)
if not exist "!IconPath!" (
    set "IconPath=%ProjectPath%electron\assets\icon.png"
)
if not exist "!IconPath!" (
    set "IconPath=%ProjectPath%dist-electron\icon.ico"
)
if not exist "!IconPath!" (
    set "IconPath=%ProjectPath%icon.ico"
)

REM Se nessuna icona è trovata, usa l'eseguibile di Electron
if not exist "!IconPath!" (
    set "IconPath=%ProjectPath%node_modules\electron\dist\electron.exe"
)

echo.
echo ================================
echo MusicFlow - Creazione Collegamento
echo ================================
echo.
echo Percorso progetto: %ProjectPath%
echo Percorso Desktop: %DesktopPath%
echo Icona: !IconPath!
echo.

REM Crea il collegamento usando VBScript
(
echo Set oWS = WScript.CreateObject("WScript.Shell"^)
echo sLinkFile = "%ShortcutPath%"
echo Set oLink = oWS.CreateShortcut(sLinkFile^)
echo oLink.TargetPath = "%TargetPath%"
echo oLink.WorkingDirectory = "%ProjectPath%"
echo oLink.Description = "MusicFlow - Productivity Suite per Musicisti"
echo oLink.IconLocation = "!IconPath!"
echo oLink.Save
) > "%temp%\create_shortcut.vbs"

cscript "%temp%\create_shortcut.vbs"
del "%temp%\create_shortcut.vbs"

echo.
echo ================================
echo Collegamento creato con successo!
echo ================================
echo.
echo Puoi ora avviare MusicFlow facendo doppio clic sull'icona "MusicFlow" sul Desktop
echo.
pause
