import { app, BrowserWindow, ipcMain, dialog, Notification, shell, protocol } from 'electron'
import path from 'path'
import fs from 'fs'

const isDev = process.env.NODE_ENV === 'development'

let mainWindow: BrowserWindow | null = null

// ─── In-memory database with JSON file persistence ─────────────────────────────

interface DbRecord {
  id: number
  [key: string]: unknown
}

interface AppData {
  projects: DbRecord[]
  tasks: DbRecord[]
  events: DbRecord[]
  clients: DbRecord[]
  archive: DbRecord[]
  deals_cache: DbRecord[]
  saved_deals: string[]
  settings: Record<string, string>
  _counters: { projects: number; tasks: number; events: number; clients: number; archive: number }
}

let db: AppData = {
  projects: [],
  tasks: [],
  events: [],
  clients: [],
  archive: [],
  deals_cache: [],
  saved_deals: [],
  settings: {},
  _counters: { projects: 0, tasks: 0, events: 0, clients: 0, archive: 0 },
}

function getDbPath(): string {
  const userDataPath = app.getPath('userData')
  return path.join(userDataPath, 'musicflow.json')
}

function loadDatabase(): void {
  const dbPath = getDbPath()
  try {
    if (fs.existsSync(dbPath)) {
      const raw = fs.readFileSync(dbPath, 'utf-8')
      const loaded = JSON.parse(raw) as AppData
      db = {
        projects: loaded.projects || [],
        tasks: loaded.tasks || [],
        events: loaded.events || [],
        clients: loaded.clients || [],
        archive: loaded.archive || [],
        settings: loaded.settings || {},
        _counters: loaded._counters || {
          projects: Math.max(0, ...(loaded.projects || []).map((r: DbRecord) => r.id || 0)),
          tasks: Math.max(0, ...(loaded.tasks || []).map((r: DbRecord) => r.id || 0)),
          events: Math.max(0, ...(loaded.events || []).map((r: DbRecord) => r.id || 0)),
          clients: Math.max(0, ...(loaded.clients || []).map((r: DbRecord) => r.id || 0)),
          archive: Math.max(0, ...(loaded.archive || []).map((r: DbRecord) => r.id || 0)),
        },
      }
    }
  } catch (e) {
    console.error('Error loading database:', e)
  }
}

function saveDatabase(): void {
  const dbPath = getDbPath()
  try {
    const dir = path.dirname(dbPath)
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
    fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), 'utf-8')
  } catch (e) {
    console.error('Error saving database:', e)
  }
}

function nextId(table: keyof AppData['_counters']): number {
  db._counters[table] = (db._counters[table] || 0) + 1
  return db._counters[table]
}

// ─── IPC Handlers ─────────────────────────────────────────────────────────────

function setupIpcHandlers() {

  // ── Projects ──
  ipcMain.handle('projects:getAll', () => {
    return [...db.projects].sort((a, b) =>
      String(b.updated_at || '').localeCompare(String(a.updated_at || ''))
    )
  })

  ipcMain.handle('projects:getById', (_e, id: number) => {
    return db.projects.find(p => p.id === id) || null
  })

  ipcMain.handle('projects:create', (_e, data: Record<string, unknown>) => {
    const now = new Date().toISOString()
    const record: DbRecord = {
      id: nextId('projects'),
      name: data.name || '',
      artist: data.artist || '',
      type: data.type || 'other',
      status: data.status || 'active',
      deadline: data.deadline || null,
      budget: data.budget || 0,
      paid: data.paid || 0,
      notes: data.notes || '',
      color: data.color || '#3b82f6',
      file_links: JSON.stringify(data.file_links || []),
      checklist: JSON.stringify(data.checklist || []),
      created_at: now,
      updated_at: now,
    }
    db.projects.push(record)
    saveDatabase()
    return record
  })

  ipcMain.handle('projects:update', (_e, id: number, data: Record<string, unknown>) => {
    const idx = db.projects.findIndex(p => p.id === id)
    if (idx === -1) return null
    db.projects[idx] = {
      ...db.projects[idx],
      ...data,
      id,
      file_links: JSON.stringify(data.file_links || []),
      checklist: JSON.stringify(data.checklist || []),
      updated_at: new Date().toISOString(),
    }
    saveDatabase()
    return db.projects[idx]
  })

  ipcMain.handle('projects:delete', (_e, id: number) => {
    db.projects = db.projects.filter(p => p.id !== id)
    saveDatabase()
    return { success: true }
  })

  // ── Tasks ──
  ipcMain.handle('tasks:getAll', () => {
    const priorityOrder: Record<string, number> = { urgent: 4, high: 3, medium: 2, low: 1 }
    return [...db.tasks].sort((a, b) => {
      const pa = priorityOrder[String(a.priority)] || 0
      const pb = priorityOrder[String(b.priority)] || 0
      if (pa !== pb) return pb - pa
      return String(a.due_date || '9999').localeCompare(String(b.due_date || '9999'))
    })
  })

  ipcMain.handle('tasks:create', (_e, data: Record<string, unknown>) => {
    const now = new Date().toISOString()
    const record: DbRecord = {
      id: nextId('tasks'),
      title: data.title || '',
      description: data.description || '',
      status: data.status || 'todo',
      priority: data.priority || 'medium',
      tags: JSON.stringify(data.tags || []),
      subtasks: JSON.stringify(data.subtasks || []),
      project_id: data.project_id || null,
      client_id: data.client_id || null,
      due_date: data.due_date || null,
      completed_at: null,
      pomodoro_count: 0,
      created_at: now,
      updated_at: now,
    }
    db.tasks.push(record)
    saveDatabase()
    return record
  })

  ipcMain.handle('tasks:update', (_e, id: number, data: Record<string, unknown>) => {
    const idx = db.tasks.findIndex(t => t.id === id)
    if (idx === -1) return null
    db.tasks[idx] = {
      ...db.tasks[idx],
      ...data,
      id,
      tags: JSON.stringify(data.tags || []),
      subtasks: JSON.stringify(data.subtasks || []),
      updated_at: new Date().toISOString(),
    }
    saveDatabase()
    return db.tasks[idx]
  })

  ipcMain.handle('tasks:delete', (_e, id: number) => {
    db.tasks = db.tasks.filter(t => t.id !== id)
    saveDatabase()
    return { success: true }
  })

  // ── Events ──
  ipcMain.handle('events:getAll', () => {
    return [...db.events].sort((a, b) =>
      String(a.start_time || '').localeCompare(String(b.start_time || ''))
    )
  })

  ipcMain.handle('events:getByRange', (_e, start: string, end: string) => {
    return db.events
      .filter(e => String(e.start_time) >= start && String(e.start_time) <= end)
      .sort((a, b) => String(a.start_time).localeCompare(String(b.start_time)))
  })

  ipcMain.handle('events:create', (_e, data: Record<string, unknown>) => {
    const now = new Date().toISOString()
    const record: DbRecord = {
      id: nextId('events'),
      title: data.title || '',
      description: data.description || '',
      type: data.type || 'other',
      start_time: data.start_time,
      end_time: data.end_time || null,
      all_day: data.all_day ? 1 : 0,
      recurring: data.recurring || 'none',
      recurring_end: data.recurring_end || null,
      color: data.color || '#3b82f6',
      location: data.location || '',
      client_id: data.client_id || null,
      project_id: data.project_id || null,
      reminder_minutes: data.reminder_minutes || 30,
      created_at: now,
      updated_at: now,
    }
    db.events.push(record)
    saveDatabase()
    return record
  })

  ipcMain.handle('events:update', (_e, id: number, data: Record<string, unknown>) => {
    const idx = db.events.findIndex(e => e.id === id)
    if (idx === -1) return null
    db.events[idx] = {
      ...db.events[idx],
      ...data,
      id,
      all_day: data.all_day ? 1 : 0,
      updated_at: new Date().toISOString(),
    }
    saveDatabase()
    return db.events[idx]
  })

  ipcMain.handle('events:delete', (_e, id: number) => {
    db.events = db.events.filter(e => e.id !== id)
    saveDatabase()
    return { success: true }
  })

  // ── Clients ──
  ipcMain.handle('clients:getAll', () => {
    return [...db.clients].sort((a, b) => String(a.name).localeCompare(String(b.name)))
  })

  ipcMain.handle('clients:create', (_e, data: Record<string, unknown>) => {
    const now = new Date().toISOString()
    const record: DbRecord = {
      id: nextId('clients'),
      name: data.name || '',
      email: data.email || '',
      phone: data.phone || '',
      company: data.company || '',
      type: data.type || 'artist',
      notes: data.notes || '',
      tags: JSON.stringify(data.tags || []),
      total_earned: 0,
      created_at: now,
      updated_at: now,
    }
    db.clients.push(record)
    saveDatabase()
    return record
  })

  ipcMain.handle('clients:update', (_e, id: number, data: Record<string, unknown>) => {
    const idx = db.clients.findIndex(c => c.id === id)
    if (idx === -1) return null
    db.clients[idx] = {
      ...db.clients[idx],
      ...data,
      id,
      tags: JSON.stringify(data.tags || []),
      updated_at: new Date().toISOString(),
    }
    saveDatabase()
    return db.clients[idx]
  })

  ipcMain.handle('clients:delete', (_e, id: number) => {
    db.clients = db.clients.filter(c => c.id !== id)
    saveDatabase()
    return { success: true }
  })

  // ── Archive ──
  ipcMain.handle('archive:getAll', () => {
    return [...db.archive].sort((a, b) =>
      String(b.created_at || '').localeCompare(String(a.created_at || ''))
    )
  })

  ipcMain.handle('archive:create', (_e, data: Record<string, unknown>) => {
    const now = new Date().toISOString()
    const record: DbRecord = {
      id: nextId('archive'),
      title: data.title || 'Nuovo Progetto Archiviato',
      artist: data.artist || 'Artista Sconosciuto',
      type: data.type || 'single',
      status: data.status || 'demo',
      genre: data.genre || '',
      notes: data.notes || '',
      cover_art: data.cover_art || null,
      file_paths: JSON.stringify(data.file_paths || []),
      created_at: now,
      updated_at: now,
    }
    db.archive.push(record)
    saveDatabase()
    return record
  })

  ipcMain.handle('archive:update', (_e, id: number, data: Record<string, unknown>) => {
    const idx = db.archive.findIndex(a => a.id === id)
    if (idx === -1) return null
    db.archive[idx] = {
      ...db.archive[idx],
      ...data,
      id,
      file_paths: JSON.stringify(data.file_paths || []),
      updated_at: new Date().toISOString(),
    }
    saveDatabase()
    return db.archive[idx]
  })

  ipcMain.handle('archive:delete', (_e, id: number) => {
    db.archive = db.archive.filter(a => a.id !== id)
    saveDatabase()
    return { success: true }
  })

  // ── System / Files ──
  ipcMain.handle('system:selectFiles', async (_e, options: { multi?: boolean; filters?: any[] }) => {
    const result = await dialog.showOpenDialog({
      properties: options.multi ? ['openFile', 'multiSelections'] : ['openFile'],
      filters: options.filters || [{ name: 'All Files', extensions: ['*'] }]
    })
    return result.filePaths
  })

  ipcMain.handle('system:selectImage', async () => {
    const result = await dialog.showOpenDialog({
      properties: ['openFile'],
      filters: [{ name: 'Images', extensions: ['jpg', 'png', 'jpeg', 'webp'] }]
    })
    return result.filePaths[0] || null
  })

  ipcMain.handle('system:openPath', (_e, path: string) => {
    shell.openPath(path)
  })

  ipcMain.handle('system:notify', (_e, title: string, body: string) => {
    new Notification({ title, body }).show()
  })

  ipcMain.handle('system:exportData', async () => {
    const result = await dialog.showSaveDialog({
      defaultPath: 'musicflow_backup.json',
      filters: [{ name: 'JSON', extensions: ['json'] }]
    })
    if (!result.canceled && result.filePath) {
      fs.writeFileSync(result.filePath, JSON.stringify(db, null, 2), 'utf-8')
      return true
    }
    return false
  })

  ipcMain.handle('system:importData', async () => {
    const result = await dialog.showOpenDialog({
      properties: ['openFile'],
      filters: [{ name: 'JSON', extensions: ['json'] }]
    })
    if (!result.canceled && result.filePaths[0]) {
      const raw = fs.readFileSync(result.filePaths[0], 'utf-8')
      const imported = JSON.parse(raw) as AppData
      db = imported
      saveDatabase()
      return true
    }
    return false
  })

  // ── Deals Cache ──
  ipcMain.handle('deals:getCache', () => {
    return db.deals_cache || []
  })

  ipcMain.handle('deals:updateCache', (_e, deals: Record<string, unknown>[]) => {
    db.deals_cache = deals
    saveDatabase()
    return { success: true }
  })

  ipcMain.handle('deals:getSaved', () => {
    return db.saved_deals || []
  })

  ipcMain.handle('deals:saveDeal', (_e, dealId: string) => {
    if (!db.saved_deals.includes(dealId)) {
      db.saved_deals.push(dealId)
      saveDatabase()
    }
    return { success: true }
  })

  ipcMain.handle('deals:removeSaved', (_e, dealId: string) => {
    db.saved_deals = db.saved_deals.filter(id => id !== dealId)
    saveDatabase()
    return { success: true }
  })

  // ── Shell / External URLs ──
  ipcMain.handle('shell:openExternal', (_e, url: string) => {
    shell.openExternal(url)
    return { success: true }
  })
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1000,
    minHeight: 700,
    frame: false,
    backgroundColor: '#F8F9FA',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      webSecurity: false, // Permette il caricamento di file locali per il player
    },
  })

  if (isDev) {
    mainWindow.loadURL('http://localhost:5173')
    mainWindow.webContents.openDevTools()
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'))
  }

  mainWindow.on('closed', () => {
    mainWindow = null
  })
}

app.whenReady().then(() => {
  // Registra protocollo per file locali (più sicuro di webSecurity: false)
  protocol.registerFileProtocol('local-file', (request, callback) => {
    const url = request.url.replace('local-file://', '')
    try {
      return callback(decodeURIComponent(url))
    } catch (error) {
      console.error(error)
    }
  })

  loadDatabase()
  setupIpcHandlers()
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})

ipcMain.on('window:minimize', () => mainWindow?.minimize())
ipcMain.on('window:maximize', () => {
  if (mainWindow?.isMaximized()) mainWindow.unmaximize()
  else mainWindow?.maximize()
})
ipcMain.on('window:close', () => mainWindow?.close())
