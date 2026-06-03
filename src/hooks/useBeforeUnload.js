import { useEffect } from 'react'

export function useBeforeUnload(enabled, message = '׳”׳׳©׳—׳§ ׳‘׳×׳”׳׳™׳ ג€” ׳‘׳˜׳•׳— ׳©׳‘׳¨׳¦׳•׳ ׳ ׳׳¢׳–׳•׳‘?') {
  useEffect(() => {
    if (!enabled) return
    const handler = (e) => {
      e.preventDefault()
      e.returnValue = message
      return message
    }
    globalThis.addEventListener('beforeunload', handler)
    return () => globalThis.removeEventListener('beforeunload', handler)
  }, [enabled, message])
}
