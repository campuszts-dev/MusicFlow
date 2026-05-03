# MusicFlow - Istruzioni di Avvio e Installazione

## 🚀 Avvio Rapido

### Metodo 1: Launcher Portabile (Consigliato)
1. Vai sul tuo **Desktop**
2. Fai doppio clic su **`MusicFlow.bat`**
3. L'applicazione si avvierà automaticamente

### Metodo 2: Cartella Progetto
1. Naviga a **`D:\MANUS P\MusicFlow`**
2. Fai doppio clic su **`MusicFlow.bat`**
3. L'applicazione si avvierà

### Metodo 3: Chiavetta USB
1. Copia il file **`MusicFlow_USB.zip`** dal Desktop
2. Estrai il contenuto su una chiavetta USB
3. Naviga nella cartella estratta
4. Fai doppio clic su **`MusicFlow.bat`**
5. L'applicazione si avvierà senza necessità di installazione

---

## 📋 Requisiti di Sistema

- **OS**: Windows 10 o superiore
- **RAM**: Minimo 2GB (consigliato 4GB+)
- **Spazio Disco**: Minimo 500MB liberi
- **Processore**: Qualsiasi processore moderno

---

## 🔧 Installazione da Zero (per Sviluppatori)

Se desideri compilare il progetto da zero:

### Prerequisiti:
- Node.js v24+ (con npm v11+)
- Git

### Passaggi:
```bash
# 1. Clona o scarica il progetto
cd D:\MANUS\ P\MusicFlow

# 2. Installa le dipendenze
npm install

# 3. Compila il progetto
npm run build

# 4. Avvia l'applicazione
npm run dev
```

---

## 📁 Struttura del Progetto

```
MusicFlow/
├── src/                          # Codice sorgente
│   ├── components/               # Componenti React
│   │   ├── archive/             # Archivio e lettore audio
│   │   ├── settings/            # Impostazioni e selettore temi
│   │   ├── projects/            # Gestione progetti
│   │   ├── tasks/               # Gestione task
│   │   ├── calendar/            # Calendario
│   │   ├── clients/             # Gestione clienti
│   │   ├── dashboard/           # Dashboard principale
│   │   └── layout/              # Layout e barra laterale
│   ├── store/                    # Zustand store
│   ├── types/                    # TypeScript types
│   ├── utils/                    # Utility functions
│   ├── App.tsx                   # App principale
│   ├── index.css                 # Stili globali e temi
│   └── main.tsx                  # Entry point
├── electron/                     # Codice Electron
├── dist/                         # Build compilato
├── package.json                  # Dipendenze
├── tailwind.config.js            # Configurazione Tailwind
├── MusicFlow.bat                 # Launcher portabile
└── README.md                     # Documentazione
```

---

## 🎨 Personalizzazione

### Cambiare il Tema Predefinito:
1. Apri **`src/store/useStore.ts`**
2. Trova la riga: `theme: 'theme-dark-grey',`
3. Cambia il valore con uno dei temi disponibili:
   - `'theme-light-grey'`
   - `'theme-grey'`
   - `'theme-dark-grey'`
   - `'theme-black'`
   - `'theme-black-red'`
4. Salva e ricompila

### Aggiungere Nuovi Temi:
1. Apri **`src/index.css`**
2. Aggiungi una nuova classe tema:
```css
.theme-custom {
  --bg-primary: #colore;
  --bg-secondary: #colore;
  /* ... altre variabili ... */
}
```
3. Aggiungi il tema a **`src/components/settings/ThemeSelector.tsx`**

---

## 📦 Distribuzione

### Creare un Installer Windows:
```bash
npm run dist:win
```
Questo creerà un installer NSIS nella cartella `release/`.

### Creare un Archivio Portabile:
```bash
npm run build
# Quindi crea uno ZIP della cartella dist
```

---

## 🔐 Dati e Privacy

- **Tutti i dati sono salvati localmente** sul tuo computer
- **Nessun dato viene inviato** a server esterni
- **Offline-first**: L'app funziona completamente offline
- **Backup**: Puoi esportare i tuoi dati dalle Impostazioni

---

## 🐛 Risoluzione Problemi

### L'app non si avvia:
1. Verifica che Node.js sia installato: `node --version`
2. Prova a eliminare la cartella `node_modules` e reinstallare: `npm install`
3. Ricompila: `npm run build`

### Errori di compilazione:
1. Assicurati di avere Node.js v24+
2. Pulisci la cache: `npm cache clean --force`
3. Reinstalla le dipendenze: `npm install`

### Il lettore audio non funziona:
1. Verifica che il file sia in un formato supportato
2. Prova con un file diverso per escludere file corrotti

### Le impostazioni non vengono salvate:
1. Verifica che la cartella `%APPDATA%\MusicFlow` esista
2. Controlla i permessi di scrittura sulla cartella

---

## 📞 Supporto

Per problemi o domande:
1. Controlla la documentazione in `NUOVE_FUNZIONALITA.md`
2. Verifica i log nella console (F12 in dev mode)
3. Consulta il file `README.md` per informazioni generali

---

## ✅ Checklist di Avvio

- [ ] Ho scaricato MusicFlow
- [ ] Ho estratto i file (se da ZIP)
- [ ] Ho fatto doppio clic su `MusicFlow.bat`
- [ ] L'app si è avviata correttamente
- [ ] Ho provato a cambiare tema
- [ ] Ho caricato un file audio nell'Archivio
- [ ] Ho testato il lettore audio
- [ ] Ho aggiunto una copertina a un progetto

Se tutto funziona, sei pronto a usare MusicFlow! 🎵

---

**Versione**: 1.0.0  
**Data**: Aprile 2026  
**Stack**: Electron + React + TypeScript + Tailwind CSS
