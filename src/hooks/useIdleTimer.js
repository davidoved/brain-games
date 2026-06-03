import { useEffect, useRef, useState } from 'react'

const EVENTS = ['mousemove', 'keydown', 'touchstart', 'scroll', 'click']

export function useIdleTimer(threshold = 60000) {
  const [idle, setIdle] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    const reset = () => {
      setIdle(false)
      clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setIdle(true), threshold)
    }

    EVENTS.forEach(e => document.addEventListener(e, reset))
    timerRef.current = setTimeout(() => setIdle(true), threshold)

    return () => {
      clearTimeout(timerRef.current)
      EVENTS.forEach(e => document.removeEventListener(e, reset))
    }
  }, [threshold])

  return idle
}
