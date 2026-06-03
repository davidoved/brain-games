import { useCallback, useState } from 'react'

export function useCopyToClipboard(timeout = 2000) {
  const [copied, setCopied] = useState(false)

  const copy = useCallback(async (text) => {
    try {
      await navigator.clipboard.writeText(String(text))
      setCopied(true)
      setTimeout(() => setCopied(false), timeout)
      return true
    } catch {
      setCopied(false)
      return false
    }
  }, [timeout])

  return { copy, copied }
}
