import { useEffect, useRef } from 'react'

export function useWakeLock() {
  const wakeLockRef = useRef(null)

  const request = async () => {
    try {
      if ('wakeLock' in navigator) {
        wakeLockRef.current = await navigator.wakeLock.request('screen')
      }
    } catch {}
  }

  const release = async () => {
    try {
      await wakeLockRef.current?.release()
      wakeLockRef.current = null
    } catch {}
  }

  useEffect(() => {
    const onVis = () => {
      if (!document.hidden && wakeLockRef.current === null) request()
    }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      document.removeEventListener('visibilitychange', onVis)
      release()
    }
  }, [])

  return { request, release }
}
