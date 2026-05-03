import { contextBridge, ipcRenderer } from 'electron'

// Espone API sicure al processo renderer via contextBridge
contextBridge.exposeInMainWorld('api', {
  // Projects
  projects: {
    getAll: () => ipcRenderer.invoke('projects:getAll'),
    getById: (id: number) => ipcRenderer.invoke('projects:getById', id),
    create: (data: Record<string, unknown>) => ipcRenderer.invoke('projects:create', data),
    update: (id: number, data: Record<string, unknown>) => ipcRenderer.invoke('projects:update', id, data),
    delete: (id: number) => ipcRenderer.invoke('projects:delete', id),
  },

  // Tasks
  tasks: {
    getAll: () => ipcRenderer.invoke('tasks:getAll'),
    create: (data: Record<string, unknown>) => ipcRenderer.invoke('tasks:create', data),
    update: (id: number, data: Record<string, unknown>) => ipcRenderer.invoke('tasks:update', id, data),
    delete: (id: number) => ipcRenderer.invoke('tasks:delete', id),
  },

  // Events
  events: {
    getAll: () => ipcRenderer.invoke('events:getAll'),
    getByRange: (start: string, end: string) => ipcRenderer.invoke('events:getByRange', start, end),
    create: (data: Record<string, unknown>) => ipcRenderer.invoke('events:create', data),
    update: (id: number, data: Record<string, unknown>) => ipcRenderer.invoke('events:update', id, data),
    delete: (id: number) => ipcRenderer.invoke('events:delete', id),
  },

  // Clients
  clients: {
    getAll: () => ipcRenderer.invoke('clients:getAll'),
    create: (data: Record<string, unknown>) => ipcRenderer.invoke('clients:create', data),
    update: (id: number, data: Record<string, unknown>) => ipcRenderer.invoke('clients:update', id, data),
    delete: (id: number) => ipcRenderer.invoke('clients:delete', id),
  },

  // Archive
  archive: {
    getAll: () => ipcRenderer.invoke('archive:getAll'),
    create: (data: Record<string, unknown>) => ipcRenderer.invoke('archive:create', data),
    update: (id: number, data: Record<string, unknown>) => ipcRenderer.invoke('archive:update', id, data),
    delete: (id: number) => ipcRenderer.invoke('archive:delete', id),
  },

  // System / Files
  system: {
    selectFiles: (options: any) => ipcRenderer.invoke('system:selectFiles', options),
    selectImage: () => ipcRenderer.invoke('system:selectImage'),
    openPath: (path: string) => ipcRenderer.invoke('system:openPath', path),
    notify: (title: string, body: string) => ipcRenderer.invoke('system:notify', title, body),
    exportData: () => ipcRenderer.invoke('system:exportData'),
    importData: () => ipcRenderer.invoke('system:importData'),
    getLocalFileUrl: (path: string) => `local-file://${path}`,
  },

  // Deals Cache
  deals: {
    getCache: () => ipcRenderer.invoke('deals:getCache'),
    updateCache: (deals: any[]) => ipcRenderer.invoke('deals:updateCache', deals),
    getSaved: () => ipcRenderer.invoke('deals:getSaved'),
    saveDeal: (dealId: string) => ipcRenderer.invoke('deals:saveDeal', dealId),
    removeSaved: (dealId: string) => ipcRenderer.invoke('deals:removeSaved', dealId),
  },

  // Shell / External URLs
  shell: {
    openExternal: (url: string) => ipcRenderer.invoke('shell:openExternal', url),
  },

  // Window controls
  window: {
    minimize: () => ipcRenderer.send('window:minimize'),
    maximize: () => ipcRenderer.send('window:maximize'),
    close: () => ipcRenderer.send('window:close'),
  },
})
