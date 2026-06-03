import { useEffect, useRef, useState } from 'react'

export function useOnScreen(options) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true)
    }, options)
    observer.observe(el)
    return () => observer.disconnect()
  }, [options])

  return [ref, visible]
}
