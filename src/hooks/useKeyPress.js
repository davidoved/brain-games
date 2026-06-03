import { useEffect, useRef, useState } from 'react'

export function useKeyPress(targetKey) {
  const [pressed, setPressed] = useState(false)

  useEffect(() => {
    const down = (e) => { if (e.key === targetKey) setPressed(true) }
    const up = (e) => { if (e.key === targetKey) setPressed(false) }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up) }
  }, [targetKey])

  return pressed
}

export function useKeySequence(sequence, callback, timeout = 2000) {
  const bufferRef = useRef([])
  const timerRef = useRef(null)

  useEffect(() => {
    const down = (e) => {
      bufferRef.current.push(e.key)
      if (bufferRef.current.length > sequence.length) bufferRef.current.shift()
      if (bufferRef.current.join('') === sequence.join('')) {
        callback()
        bufferRef.current = []
      }
      clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => { bufferRef.current = [] }, timeout)
    }
    window.addEventListener('keydown', down)
    return () => { window.removeEventListener('keydown', down); clearTimeout(timerRef.current) }
  }, [sequence, callback, timeout])
}
