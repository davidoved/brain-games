import { useCallback, useRef, useState } from 'react'

export function useLongPress(callback, ms = 500) {
  const [pressing, setPressing] = useState(false)
  const timerRef = useRef(null)

  const start = useCallback(() => {
    setPressing(true)
    timerRef.current = setTimeout(() => { setPressing(false); callback() }, ms)
  }, [callback, ms])

  const stop = useCallback(() => {
    setPressing(false)
    if (timerRef.current) { clearTimeout(timerRef.current); timerRef.current = null }
  }, [])

  return { onMouseDown: start, onMouseUp: stop, onMouseLeave: stop, onTouchStart: start, onTouchEnd: stop, pressing }
}
