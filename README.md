# MusicFlow

**Productivity Suite per Musicisti e Produttori Freelance**

Applicazione desktop professionale, offline-first, costruita con Electron + React + TypeScript.

---

## Avvio Rapido (Windows)

### Metodo 1: Doppio click (consigliato)
Fai doppio click su **`MusicFlow.bat`** nella cartella del progetto.

### Metodo 2: Da PowerShell
```powershell
Invoke-Item "D:\MANUS P\MusicFlow\MusicFlow.bat"
```

### Metodo 3: Setup completo (prima installazione)
```powershell
# Apri PowerShell nella cartella MusicFlow, poi:
.\setup.ps1
```

---

## Prerequisiti

- **Node.js** v18+ ([scarica qui](https://nodejs.org))
- **npm** v9+

---

## Struttura del Progetto

```
MusicFlow/
├── dist/                   # Frontend React compilato
├── dist-electron/          # Electron main process compilato
│   ├── main.js             # Processo principale (JSON storage)
│   └── preload.js          # Bridge sicuro renderer↔main
├── electron/               # Sorgente TypeScript Electron
│   ├── main.ts
│   └── preload.ts
├── src/                    # Sorgente React/TypeScript
│   ├── components/
│   │   ├── layout/         # Sidebar, Titlebar, LoadingScreen
│   │   ├── dashboard/      # Dashboard con widget
│   │   ├── calendar/       # Calendario mensile
│   │   ├── projects/       # Gestione progetti musicali
│   │   ├── tasks/          # Kanban board
│   │   ├── clients/        # CRM base
│   │   └── settings/       # Impostazioni e backup
│   ├── store/              # Zustand state management
│   ├── types/              # TypeScript types
│   └── utils/              # Utility functions
├── node_modules/           # Dipendenze (installate)
├── MusicFlow.bat           # Launcher principale
├── package.json
└── README.md
```

---

## Funzionalità

### Dashboard
- Agenda giornaliera con eventi del giorno
- Task urgenti con priorità
- Countdown scadenze (14 giorni)
- Progetti attivi con progress bar
- Statistiche: fatturato, task, clienti

### Calendario
- Vista mensile con eventi colorati
- Panel laterale per il giorno selezionato
- Creazione eventi con tipo, orario, cliente, progetto
- Tipi: Recording, Mixing, Mastering, Meeting, Live, Content, Deadline

### Progetti Musicali
- Gestione completa con checklist interattiva
- Template pronti: Singolo, EP/Album, Mix & Master, Beat Pack
- Tracking budget e pagamenti
- Color coding personalizzato
- Filtri per stato e ricerca

### Task & Deadline
- Kanban board: Da Fare → In Corso → In Revisione → Completato
- Drag & drop tra colonne
- Priorità: Urgente, Alta, Media, Bassa
- Tag, scadenze, link a progetti

### Clienti & Collaboratori
- CRM base con storico progetti
- Tipi: Artista, Label, DJ, Band, Agenzia
- Contatti (email, telefono, azienda)
- Fatturato per cliente

### Impostazioni
- Esportazione dati JSON
- Backup database
- Statistiche generali

---

## Storage Dati

I dati vengono salvati in formato JSON in:
- **Windows**: `%APPDATA%\MusicFlow\musicflow.json`
- **macOS**: `~/Library/Application Support/MusicFlow/musicflow.json`
- **Linux**: `~/.config/MusicFlow/musicflow.json`

---

## Color Coding

| Colore | Significato |
|--------|-------------|
| Rosso | Urgente / Scaduto |
| Blu | Cliente / Meeting |
| Viola | Produzione Musicale |
| Verde | Completato / Pagato |
| Arancio | In scadenza / Attenzione |
| Ciano | Live / Performance |

---

## Tecnologie

- **Electron** 31 — Framework desktop cross-platform
- **React** 18 + **TypeScript** — UI reattiva e type-safe
- **Vite** — Build tool ultra-veloce
- **Tailwind CSS** — Styling utility-first
- **Zustand** — State management leggero
- **JSON File Storage** — Database locale senza dipendenze native
- **date-fns** — Manipolazione date
- **lucide-react** — Icone moderne

---

*MusicFlow è offline-first: tutti i dati rimangono sul tuo computer.*
