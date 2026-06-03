import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

const rootEl = document.getElementById('root')

// Global error logging to DOM for easier debugging
function showError(msg) {
  const el = document.createElement('div')
  el.style.cssText = 'padding:20px;font-family:monospace;background:#1a1a2e;color:#ff6b6b;white-space:pre-wrap;z-index:999999;position:fixed;inset:0;overflow:auto;'
  el.textContent = msg
  document.body.appendChild(el)
}

window.onerror = (msg, url, line, col, err) => {
  showError(`Runtime Error:\n${msg}\nat ${url}:${line}:${col}\n${err?.stack || ''}`)
}
window.onunhandledrejection = (e) => {
  showError(`Unhandled Promise Rejection:\n${e.reason?.stack || e.reason || ''}`)
}

try {
  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
} catch (err) {
  showError(`Render Error:\n${err?.stack || err?.message || err}`)
}

// In dev, unregister any stale service workers to prevent blank pages from bad caches
const isDev = import.meta.env.DEV
if (isDev && 'serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then((regs) => {
    for (const reg of regs) {
      reg.unregister()
    }
  })
} else if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {})
  })
}
