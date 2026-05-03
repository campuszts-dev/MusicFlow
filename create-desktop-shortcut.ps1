# Script per creare un collegamento sul Desktop di MusicFlow
# Esegui questo script con diritti di amministratore

$DesktopPath = [Environment]::GetFolderPath('Desktop')
$ShortcutPath = Join-Path $DesktopPath "MusicFlow.lnk"
$ProjectPath = Split-Path -Parent $MyInvocation.MyCommand.Path
$TargetPath = Join-Path $ProjectPath "MusicFlow.bat"
$IconPath = Join-Path $ProjectPath "electron\assets\icon.png"

# Crea l'oggetto WshShell
$WshShell = New-Object -ComObject WScript.Shell

# Crea il collegamento
$Shortcut = $WshShell.CreateShortcut($ShortcutPath)
$Shortcut.TargetPath = $TargetPath
$Shortcut.WorkingDirectory = $ProjectPath
$Shortcut.Description = "MusicFlow - Productivity Suite per Musicisti"
$Shortcut.IconLocation = $IconPath

# Salva il collegamento
$Shortcut.Save()

Write-Host "✓ Collegamento creato con successo su Desktop!" -ForegroundColor Green
Write-Host "Puoi ora avviare MusicFlow facendo doppio clic sull'icona 'MusicFlow' sul Desktop" -ForegroundColor Green
