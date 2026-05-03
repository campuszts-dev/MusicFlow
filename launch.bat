@echo off
echo Avvio MusicFlow...
cd /d "%~dp0"
node_modules\electron\dist\electron.exe dist-electron/main.js
