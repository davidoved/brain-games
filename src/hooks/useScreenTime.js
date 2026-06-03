import { useEffect, useRef, useState } from 'react'

const KEY = 'da_screen_time'

function getTodayStr() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function useScreenTime() {
  const [seconds, setSeconds] = useState(0)
  const startRef = useRef(Date.now())

  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || '{}')
      const today = getTodayStr()
      setSeconds(raw[today] || 0)
    } catch {}

    const iv = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startRef.current) / 1000)
      const total = elapsed + (() => { try { const r = JSON.parse(localStorage.getItem(KEY) || '{}'); return r[getTodayStr()] || 0 } catch { return 0 } })()
      setSeconds(total)
    }, 5000)

    const save = () => {
      try {
        const raw = JSON.parse(localStorage.getItem(KEY) || '{}')
        const today = getTodayStr()
        const elapsed = Math.floor((Date.now() - startRef.current) / 1000)
        raw[today] = (raw[today] || 0) + elapsed
        localStorage.setItem(KEY, JSON.stringify(raw))
        startRef.current = Date.now()
      } catch {}
    }

    window.addEventListener('beforeunload', save)
    const visHandler = () => { if (document.hidden) save() }
    document.addEventListener('visibilitychange', visHandler)

    return () => {
      clearInterval(iv)
      window.removeEventListener('beforeunload', save)
      document.removeEventListener('visibilitychange', visHandler)
      save()
    }
  }, [])

  const format = (s) => {
    const m = Math.floor(s / 60)
    const h = Math.floor(m / 60)
    if (h > 0) return `${h}׳© ${m % 60}׳“`
    return `${m}׳“ ${s % 60}׳©`
  }

  return { seconds, formatted: format(seconds) }
}
