import { useEffect, useRef, useState } from 'react'

export function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])
  return debounced
}

export function useThrottle(callback, limit = 300) {
  const lastRef = useRef(0)
  const timerRef = useRef(null)
  return (...args) => {
    const now = Date.now()
    if (now - lastRef.current >= limit) {
      lastRef.current = now
      callback(...args)
    } else {
      clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => { lastRef.current = Date.now(); callback(...args) }, limit - (now - lastRef.current))
    }
  }
}
