const { app, BrowserWindow, ipcMain, shell, Tray, Menu, nativeImage, dialog, Notification, globalShortcut } = require('electron')
const path = require('path')
const Store = require('electron-store')
const { autoUpdater } = require('electron-updater')

const store = new Store()

const isDev = process.env.NODE_ENV === 'development'
const isMac = process.platform === 'darwin'

let mainWindow = null
let splashWindow = null
let tray = null

// ========== SPLASH SCREEN ==========
function createSplash() {
  splashWindow = new BrowserWindow({
    width: 480,
    height: 320,
    frame: false,
    alwaysOnTop: true,
    transparent: true,
    resizable: false,
    skipTaskbar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  })
  splashWindow.loadFile(path.join(__dirname, 'splash.html'))
  splashWindow.center()
}

// ========== MAIN WINDOW ==========
function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 1480,
    height: 940,
    minWidth: 1024,
    minHeight: 720,
    title: 'דע — אקדמיית אימון קוגניטיבי',
    icon: path.join(__dirname, '../public/icon.svg'),
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
      allowRunningInsecureContent: false,
      experimentalFeatures: false
    },
    titleBarStyle: isMac ? 'hiddenInset' : 'default',
    vibrancy: isMac ? 'under-window' : undefined,
    backgroundMaterial: !isMac ? 'mica' : undefined
  })

  // Load content
  if (isDev) {
    mainWindow.loadURL('http://localhost:5173')
    mainWindow.webContents.openDevTools({ mode: 'detach' })
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'))
  }

  // Show window when ready (after splash)
  mainWindow.once('ready-to-show', () => {
    setTimeout(() => {
      if (splashWindow && !splashWindow.isDestroyed()) {
        splashWindow.close()
      }
      mainWindow.show()
      mainWindow.focus()

      // Welcome notification
      const hasSeenWelcome = store.get('welcome_seen', false)
      if (!hasSeenWelcome) {
        store.set('welcome_seen', true)
        new Notification({
          title: 'ברוכים הבאים לדע!',
          body: '900+ מודולים מוחיים מחכים לך — גם אופליין.',
          icon: path.join(__dirname, '../public/icon.svg')
        }).show()
      }
    }, isDev ? 500 : 2500)
  })

  // External links in default browser
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url)
    return { action: 'deny' }
  })

  // Remember window size
  const savedBounds = store.get('window_bounds')
  if (savedBounds) mainWindow.setBounds(savedBounds)

  mainWindow.on('close', () => {
    store.set('window_bounds', mainWindow.getBounds())
  })

  mainWindow.on('closed', () => {
    mainWindow = null
  })
}

// ========== SYSTEM TRAY ==========
function createTray() {
  const iconPath = path.join(__dirname, '../public/icon.svg')
  const trayIcon = nativeImage.createFromPath(iconPath).resize({ width: 22, height: 22 })
  tray = new Tray(trayIcon)

  const contextMenu = Menu.buildFromTemplate([
    { label: 'דע — אקדמיית אימון קוגניטיבי', enabled: false },
    { type: 'separator' },
    {
      label: 'פתח',
      click: () => {
        if (mainWindow) {
          mainWindow.show()
          mainWindow.focus()
        } else {
          createMainWindow()
        }
      }
    },
    {
      label: 'משחקים',
      click: () => {
        if (!mainWindow) createMainWindow()
        mainWindow.show()
        mainWindow.webContents.send('navigate', '/games')
      }
    },
    {
      label: 'אימון',
      click: () => {
        if (!mainWindow) createMainWindow()
        mainWindow.show()
        mainWindow.webContents.send('navigate', '/training')
      }
    },
    { type: 'separator' },
    {
      label: 'נקודות',
      click: () => {
        if (!mainWindow) createMainWindow()
        mainWindow.show()
        mainWindow.webContents.send('navigate', '/profile')
      }
    },
    {
      label: 'הגדרות',
      click: () => {
        if (!mainWindow) createMainWindow()
        mainWindow.show()
        mainWindow.webContents.send('navigate', '/profile')
      }
    },
    { type: 'separator' },
    {
      label: 'יציאה',
      role: 'quit'
    }
  ])

  tray.setToolTip('דע — אקדמיית אימון קוגניטיבי')
  tray.setContextMenu(contextMenu)

  tray.on('click', () => {
    if (mainWindow) {
      if (mainWindow.isVisible()) {
        mainWindow.hide()
      } else {
        mainWindow.show()
        mainWindow.focus()
      }
    } else {
      createMainWindow()
    }
  })
}

// ========== NATIVE MENU ==========
function createMenu() {
  const template = [
    {
      label: 'דע',
      submenu: [
        { label: 'אודות דע', role: 'about' },
        { type: 'separator' },
        { label: 'בדוק עדכונים', click: () => checkForUpdates() },
        { type: 'separator' },
        { label: 'העדפות...', accelerator: 'CmdOrCtrl+,' },
        { type: 'separator' },
        isMac ? { label: 'יציאה', role: 'quit' } : { label: 'סגור', role: 'close' }
      ]
    },
    {
      label: 'עריכה',
      submenu: [
        { role: 'undo', label: 'בטל' },
        { role: 'redo', label: 'בצע שוב' },
        { type: 'separator' },
        { role: 'cut', label: 'גזור' },
        { role: 'copy', label: 'העתק' },
        { role: 'paste', label: 'הדבק' },
        { role: 'selectAll', label: 'בחר הכל' }
      ]
    },
    {
      label: 'תצוגה',
      submenu: [
        { label: 'מסך מלא', role: 'togglefullscreen' },
        { type: 'separator' },
        { label: 'הגדל', role: 'zoomIn' },
        { label: 'הקטן', role: 'zoomOut' },
        { label: 'איפוס זום', role: 'resetZoom' },
        { type: 'separator' },
        { label: 'מצב מפתחים', accelerator: 'F12', click: () => mainWindow?.webContents.toggleDevTools() }
      ]
    },
    {
      label: 'ניווט',
      submenu: [
        { label: 'דף הבית', accelerator: 'CmdOrCtrl+H', click: () => mainWindow?.webContents.send('navigate', '/') },
        { label: 'משחקים', accelerator: 'CmdOrCtrl+G', click: () => mainWindow?.webContents.send('navigate', '/games') },
        { label: 'אימון', accelerator: 'CmdOrCtrl+T', click: () => mainWindow?.webContents.send('navigate', '/training') },
        { label: 'מדע', accelerator: 'CmdOrCtrl+S', click: () => mainWindow?.webContents.send('navigate', '/science') },
        { type: 'separator' },
        { label: 'אחורה', role: 'back' },
        { label: 'קדימה', role: 'forward' },
        { label: 'רענן', role: 'reload' }
      ]
    },
    {
      label: 'חלון',
      submenu: [
        { label: 'מזער', role: 'minimize' },
        { label: 'הגדל/הקטן', role: 'zoom' },
        { label: 'הבא לקדמת המסך', role: 'front' },
        { type: 'separator' },
        { label: 'סגור חלון', role: 'close' }
      ]
    },
    {
      label: 'עזרה',
      submenu: [
        { label: 'מדריך למשתמש', click: () => shell.openExternal('https://daakademya.com/guide') },
        { label: 'דיווח על תקלה', click: () => shell.openExternal('mailto:daakademya@gmail.com') },
        { type: 'separator' },
        { label: 'אודות', click: () => dialog.showMessageBox(mainWindow, {
          type: 'info',
          title: 'אודות דע',
          message: 'דע — אקדמיית אימון קוגניטיבי',
          detail: 'גרסה 1.0.0\n900+ מודולים מוחיים\nעובד אופליין לחלוטין\n\nפותח על ידי צוות דע'
        })}
      ]
    }
  ]

  const menu = Menu.buildFromTemplate(template)
  Menu.setApplicationMenu(menu)
}

// ========== AUTO UPDATER ==========
function setupAutoUpdater() {
  autoUpdater.autoDownload = true
  autoUpdater.autoInstallOnAppQuit = true

  autoUpdater.on('checking-for-update', () => {
    console.log('[AutoUpdater] Checking for updates...')
  })

  autoUpdater.on('update-available', (info) => {
    console.log('[AutoUpdater] Update available:', info.version)
    mainWindow?.webContents?.send('update-available', { version: info.version })
    dialog.showMessageBox(mainWindow, {
      type: 'info',
      title: 'עדכון זמין',
      message: `גרסה ${info.version} זמינה להורדה.`,
      detail: 'העדכון יורד ברקע ויותקן בעת יציאה מהאפליקציה.',
      buttons: ['אישור']
    })
  })

  autoUpdater.on('update-not-available', () => {
    console.log('[AutoUpdater] No updates available')
  })

  autoUpdater.on('download-progress', (progress) => {
    console.log(`[AutoUpdater] Download progress: ${Math.round(progress.percent)}%`)
  })

  autoUpdater.on('update-downloaded', (info) => {
    mainWindow?.webContents?.send('update-downloaded', { version: info.version })
    dialog.showMessageBox(mainWindow, {
      type: 'info',
      title: 'עדכון מוכן',
      message: `גרסה ${info.version} הורדה בהצלחה.`,
      detail: 'האפליקציה תותקן כעת ותופעל מחדש.',
      buttons: ['התקן עכשיו', 'התקן מאוחר יותר'],
      defaultId: 0
    }).then(({ response }) => {
      if (response === 0) {
        autoUpdater.quitAndInstall()
      }
    })
  })

  autoUpdater.on('error', (err) => {
    console.error('[AutoUpdater] Error:', err.message)
  })
}

function checkForUpdates() {
  autoUpdater.checkForUpdatesAndNotify()
}

// ========== APP LIFECYCLE ==========
app.whenReady().then(() => {
  // Protocol handler
  if (process.defaultApp) {
    if (process.argv.length >= 2) {
      app.setAsDefaultProtocolClient('da-brain', process.execPath, [path.resolve(process.argv[1])])
    }
  } else {
    app.setAsDefaultProtocolClient('da-brain')
  }

  createSplash()
  createMainWindow()
  createTray()
  createMenu()
  setupAutoUpdater()

  // Global keyboard shortcuts
  globalShortcut.register('CommandOrCtrl+Shift+H', () => {
    if (mainWindow) {
      mainWindow.show()
      mainWindow.webContents.send('navigate', '/')
    }
  })
  globalShortcut.register('CommandOrCtrl+Shift+G', () => {
    if (mainWindow) {
      mainWindow.show()
      mainWindow.webContents.send('navigate', '/games')
    }
  })
  globalShortcut.register('CommandOrCtrl+Shift+D', () => {
    if (mainWindow) {
      mainWindow.show()
      mainWindow.webContents.send('navigate', '/dashboard')
    }
  })

  // Check for updates on startup (non-dev only)
  if (!isDev) {
    setTimeout(() => autoUpdater.checkForUpdatesAndNotify(), 3000)
  }

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createMainWindow()
    } else if (mainWindow) {
      mainWindow.show()
    }
  })
})

app.on('window-all-closed', () => {
  if (!isMac) app.quit()
})

// Deep link protocol handler
app.on('open-url', (event, url) => {
  event.preventDefault()
  handleDeepLink(url)
})

app.on('second-instance', (_, argv) => {
  if (mainWindow) {
    if (mainWindow.isMinimized()) mainWindow.restore()
    mainWindow.show()
    mainWindow.focus()
  }
  // Handle protocol on Windows
  const deepLink = argv.find((arg) => arg.startsWith('da-brain://'))
  if (deepLink) handleDeepLink(deepLink)
})

function handleDeepLink(url) {
  const parsed = new URL(url)
  const path = parsed.pathname || '/'
  const gameId = parsed.searchParams.get('game')
  const payload = { url, path, gameId, params: Object.fromEntries(parsed.searchParams) }
  mainWindow?.webContents?.send('deep-link', payload)
  if (gameId) {
    mainWindow?.webContents?.send('navigate', `/game/${gameId}`)
  } else {
    mainWindow?.webContents?.send('navigate', path)
  }
}

// Unregister shortcuts on quit
app.on('will-quit', () => {
  globalShortcut.unregisterAll()
})

// Prevent multiple instances
const gotTheLock = app.requestSingleInstanceLock()
if (!gotTheLock) {
  app.quit()
}

// ========== IPC HANDLERS ==========

// Store
ipcMain.handle('store:get', (_, key) => store.get(key))
ipcMain.handle('store:set', (_, key, value) => store.set(key, value))
ipcMain.handle('store:delete', (_, key) => store.delete(key))
ipcMain.handle('store:has', (_, key) => store.has(key))

// Auth
ipcMain.handle('auth:check', () => ({
  token: store.get('auth_token'),
  userId: store.get('auth_userId'),
  email: store.get('auth_email'),
  displayName: store.get('auth_displayName')
}))

ipcMain.handle('auth:save', (_, { token, userId, email, displayName }) => {
  store.set('auth_token', token)
  store.set('auth_userId', userId)
  store.set('auth_email', email)
  store.set('auth_displayName', displayName)
  store.set('auth_timestamp', Date.now())
  return true
})

ipcMain.handle('auth:logout', () => {
  store.delete('auth_token')
  store.delete('auth_userId')
  store.delete('auth_email')
  store.delete('auth_displayName')
  store.delete('auth_timestamp')
  return true
})

// Points
ipcMain.handle('points:get', () => store.get('points', 0))
ipcMain.handle('points:add', (_, amount) => {
  const updated = store.get('points', 0) + amount
  store.set('points', updated)
  return updated
})
ipcMain.handle('points:spend', (_, amount) => {
  const current = store.get('points', 0)
  if (current >= amount) {
    const updated = current - amount
    store.set('points', updated)
    return { success: true, remaining: updated }
  }
  return { success: false, remaining: current }
})

// Games
ipcMain.handle('games:unlocked', () => store.get('unlocked_games', []))
ipcMain.handle('games:unlock', (_, gameId) => {
  const list = store.get('unlocked_games', [])
  if (!list.includes(gameId)) {
    list.push(gameId)
    store.set('unlocked_games', list)
  }
  return list
})
ipcMain.handle('games:isUnlocked', (_, gameId) => {
  const list = store.get('unlocked_games', [])
  return list.includes(gameId)
})

// License
ipcMain.handle('license:activate', (_, key) => {
  const validKeys = store.get('valid_licenses', [])
  if (validKeys.includes(key)) {
    return { success: false, error: 'already_used' }
  }
  if (key && key.length >= 10) {
    validKeys.push(key)
    store.set('valid_licenses', validKeys)
    store.set('premium_active', true)
    return { success: true }
  }
  return { success: false, error: 'invalid_key' }
})

ipcMain.handle('license:check', () => store.get('premium_active', false))

// App info
ipcMain.handle('app:version', () => app.getVersion())
ipcMain.handle('app:platform', () => process.platform)

// Window control
ipcMain.handle('window:minimize', () => mainWindow?.minimize())
ipcMain.handle('window:maximize', () => {
  if (mainWindow?.isMaximized()) {
    mainWindow.unmaximize()
  } else {
    mainWindow?.maximize()
  }
})
ipcMain.handle('window:close', () => mainWindow?.hide())

// Notifications
ipcMain.handle('notify:send', (_, { title, body }) => {
  if (Notification.isSupported()) {
    new Notification({ title, body }).show()
  }
})
