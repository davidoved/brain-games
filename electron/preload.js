const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  // Store
  storeGet: (key) => ipcRenderer.invoke('store:get', key),
  storeSet: (key, value) => ipcRenderer.invoke('store:set', key, value),
  storeDelete: (key) => ipcRenderer.invoke('store:delete', key),
  storeHas: (key) => ipcRenderer.invoke('store:has', key),

  // Auth
  authCheck: () => ipcRenderer.invoke('auth:check'),
  authSave: (data) => ipcRenderer.invoke('auth:save', data),
  authLogout: () => ipcRenderer.invoke('auth:logout'),

  // Points
  pointsGet: () => ipcRenderer.invoke('points:get'),
  pointsAdd: (amount) => ipcRenderer.invoke('points:add', amount),
  pointsSpend: (amount) => ipcRenderer.invoke('points:spend', amount),

  // Games
  gamesUnlocked: () => ipcRenderer.invoke('games:unlocked'),
  gamesUnlock: (gameId) => ipcRenderer.invoke('games:unlock', gameId),
  gamesIsUnlocked: (gameId) => ipcRenderer.invoke('games:isUnlocked', gameId),

  // License
  licenseActivate: (key) => ipcRenderer.invoke('license:activate', key),
  licenseCheck: () => ipcRenderer.invoke('license:check'),

  // App info
  appVersion: () => ipcRenderer.invoke('app:version'),
  appPlatform: () => ipcRenderer.invoke('app:platform'),

  // Window control
  windowMinimize: () => ipcRenderer.invoke('window:minimize'),
  windowMaximize: () => ipcRenderer.invoke('window:maximize'),
  windowClose: () => ipcRenderer.invoke('window:close'),

  // Notifications
  sendNotification: (title, body) => ipcRenderer.invoke('notify:send', { title, body }),

  // Navigation listener
  onNavigate: (callback) => ipcRenderer.on('navigate', callback),
  removeNavigateListener: (callback) => ipcRenderer.removeListener('navigate', callback),

  // Auto updater
  onUpdateAvailable: (callback) => ipcRenderer.on('update-available', callback),
  onUpdateDownloaded: (callback) => ipcRenderer.on('update-downloaded', callback),
  removeUpdateListeners: () => {
    ipcRenderer.removeAllListeners('update-available')
    ipcRenderer.removeAllListeners('update-downloaded')
  },

  // Deep link
  onDeepLink: (callback) => ipcRenderer.on('deep-link', callback),
  removeDeepLinkListener: (callback) => ipcRenderer.removeListener('deep-link', callback),

  // Platform info
  getPlatform: () => process.platform,
  isMac: () => process.platform === 'darwin',
  isWindows: () => process.platform === 'win32',
  isLinux: () => process.platform === 'linux',
})
