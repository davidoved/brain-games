import { useCallback, useEffect, useRef, useState } from 'react'

export function useCountdown(initialSeconds = 60) {
  const [seconds, setSeconds] = useState(initialSeconds)
  const [active, setActive] = useState(false)
  const ref = useRef(null)

  const start = useCallback(() => setActive(true), [])
  const pause = useCallback(() => setActive(false), [])
  const reset = useCallback((val = initialSeconds) => { setActive(false); setSeconds(val) }, [initialSeconds])

  useEffect(() => {
    if (!active) { clearInterval(ref.current); return }
    ref.current = setInterval(() => {
      setSeconds(s => { if (s <= 1) { clearInterval(ref.current); setActive(false); return 0 } return s - 1 })
    }, 1000)
    return () => clearInterval(ref.current)
  }, [active])

  return { seconds, active, start, pause, reset }
}
