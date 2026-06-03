import { useSyncExternalStore } from 'react'

function subscribe(callback) {
  globalThis.addEventListener('online', callback)
  globalThis.addEventListener('offline', callback)
  return () => {
    globalThis.removeEventListener('online', callback)
    globalThis.removeEventListener('offline', callback)
  }
}

function getSnapshot() {
  return navigator.onLine
}

function getServerSnapshot() {
  return true
}

export function useOnline() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
