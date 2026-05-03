# MusicFlow - Risoluzione Problemi di Caricamento

## 🔴 Problema: L'app rimane bloccata sulla schermata di caricamento

Se MusicFlow rimane bloccato sulla schermata "Caricamento in corso..." per più di 5 secondi, segui questa guida per risolvere il problema.

---

## 🔧 Soluzione Rapida (Consigliata)

### Metodo 1: Ricompilazione Completa
1. Naviga alla cartella `D:\MANUS P\MusicFlow`
2. Fai doppio clic su **`build-and-run.bat`**
3. Attendi che la compilazione si completi (2-3 minuti)
4. L'app si avvierà automaticamente

### Metodo 2: Pulizia e Reinstallazione
```bash
# Apri PowerShell nella cartella del progetto
cd "D:\MANUS P\MusicFlow"

# Elimina la cache di build
Remove-Item -Path "dist" -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item -Path "dist-electron" -Recurse -Force -ErrorAction SilentlyContinue

# Reinstalla le dipendenze
npm install

# Ricompila il progetto
npm run build

# Avvia l'app
npm start
```

---

## 🔍 Diagnosi del Problema

### Possibili Cause:

1. **Build Stale (Più Comune)**
   - Il codice sorgente è stato modificato ma non ricompilato
   - **Soluzione**: Esegui `npm run build` prima di avviare

2. **API Mancanti nel Bridge Electron**
   - Le funzioni del renderer non trovano gli handler nel main process
   - **Soluzione**: Verifica che `electron/preload.ts` esponga tutte le API necessarie

3. **Database Corrotto**
   - Il file `musicflow.json` è corrotto o inaccessibile
   - **Soluzione**: Elimina il file e ricrea il database da zero

4. **Dipendenze Non Installate**
   - `node_modules` manca o è incompleto
   - **Soluzione**: Esegui `npm install`

---

## 🛠️ Passaggi di Risoluzione Dettagliati

### Passo 1: Verifica la Build

```bash
# Controlla se dist e dist-electron esistono
dir "D:\MANUS P\MusicFlow\dist"
dir "D:\MANUS P\MusicFlow\dist-electron"

# Se non esistono, compila:
cd "D:\MANUS P\MusicFlow"
npm run build
```

### Passo 2: Verifica le Dipendenze

```bash
# Controlla se node_modules esiste
dir "D:\MANUS P\MusicFlow\node_modules" | head -5

# Se non esiste, installa:
npm install
```

### Passo 3: Pulisci il Database

```bash
# Trova il file del database
# Percorso: %APPDATA%\MusicFlow\musicflow.json

# Elimina il file (opzionale - ricrea il database da zero)
Remove-Item "$env:APPDATA\MusicFlow\musicflow.json" -Force -ErrorAction SilentlyContinue

# Riavvia l'app
```

### Passo 4: Verifica i Log

```bash
# Apri l'app in modalità sviluppo per vedere i log
# Premi F12 quando l'app è avviata per aprire DevTools
# Controlla la console per errori

# Oppure, avvia da terminale per vedere gli errori:
cd "D:\MANUS P\MusicFlow"
npm run dev
```

---

## 📋 Checklist di Risoluzione

- [ ] Ho eseguito `npm run build`
- [ ] Ho verificato che `dist` e `dist-electron` esistono
- [ ] Ho eseguito `npm install` per reinstallare le dipendenze
- [ ] Ho eliminato il file `musicflow.json` e riavviato
- [ ] Ho aperto DevTools (F12) e controllato gli errori
- [ ] Ho riavviato il computer

---

## 🆘 Se il Problema Persiste

Se nessuno dei passaggi precedenti risolve il problema, prova questi ulteriori step:

### Reinstallazione Completa da Zero

```bash
# 1. Elimina tutto
cd "D:\MANUS P\MusicFlow"
Remove-Item -Path "node_modules" -Recurse -Force
Remove-Item -Path "dist" -Recurse -Force
Remove-Item -Path "dist-electron" -Recurse -Force
Remove-Item -Path "package-lock.json" -Force

# 2. Reinstalla
npm install

# 3. Ricompila
npm run build

# 4. Avvia
npm start
```

### Verifica della Versione di Node.js

```bash
# Controlla la versione di Node.js
node --version

# Deve essere v24 o superiore
# Se è più vecchia, aggiorna Node.js da https://nodejs.org/
```

### Verifica dei Permessi di Scrittura

```bash
# Controlla se la cartella è scrivibile
# Naviga a D:\MANUS P\MusicFlow
# Fai clic destro > Proprietà > Sicurezza
# Verifica che il tuo utente abbia permessi di lettura/scrittura
```

---

## 📞 Informazioni Tecniche

### File Importanti:

| File | Descrizione |
| :--- | :--- |
| `electron/main.ts` | Processo principale di Electron |
| `electron/preload.ts` | Bridge tra renderer e main process |
| `src/store/useStore.ts` | Store Zustand con logica di caricamento |
| `src/App.tsx` | Componente principale React |
| `dist-electron/main.js` | Main process compilato |

### Comandi Utili:

```bash
# Avvia in modalità sviluppo (con hot reload)
npm run dev

# Compila il progetto
npm run build

# Compila solo il renderer (Vite)
npm run build:vite

# Compila solo Electron
npm run build:electron

# Pulisci la cache
npm cache clean --force
```

---

## ✅ Verifica che Tutto Funzioni

Dopo aver risolto il problema, verifica che:

1. ✅ L'app si avvia in meno di 2 secondi
2. ✅ La schermata di caricamento scompare rapidamente
3. ✅ La Dashboard è visibile e reattiva
4. ✅ Puoi navigare tra le sezioni (Progetti, Task, Archivio, ecc.)
5. ✅ Puoi caricare file nell'Archivio
6. ✅ Il lettore audio funziona
7. ✅ I temi cambiano correttamente

---

## 📝 Note Importanti

- **Build Obbligatoria**: Ogni volta che modifichi il codice sorgente, devi eseguire `npm run build` prima di avviare l'app.
- **Database Locale**: MusicFlow salva i dati in `%APPDATA%\MusicFlow\musicflow.json`. Se questo file è corrotto, elimina e ricrea.
- **Modalità Sviluppo**: Per sviluppo, usa `npm run dev` che include hot reload e DevTools automaticamente.

---

**Versione**: 1.0.0  
**Data**: Aprile 2026  
**Stack**: Electron + React + TypeScript
