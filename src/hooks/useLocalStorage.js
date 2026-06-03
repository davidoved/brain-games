import { useCallback, useState } from 'react'

export function useLocalStorage(key, initialValue) {
  const [stored, setStored] = useState(() => {
    try {
      const item = globalThis.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch {
      return initialValue
    }
  })

  const setValue = useCallback((value) => {
    try {
      const next = value instanceof Function ? value(stored) : value
      setStored(next)
      globalThis.localStorage.setItem(key, JSON.stringify(next))
    } catch {}
  }, [key, stored])

  const remove = useCallback(() => {
    try {
      globalThis.localStorage.removeItem(key)
      setStored(initialValue)
    } catch {}
  }, [key, initialValue])

  return [stored, setValue, remove]
}
