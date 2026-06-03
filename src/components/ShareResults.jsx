import { useState } from 'react'
import { useAudio } from '../hooks/useAudio'

export default function ShareResults({ title, score, gameUrl }) {
  const { play } = useAudio()
  const [copied, setCopied] = useState(false)
  const text = `׳”׳©׳’׳×׳™ ${score} ׳ ׳§׳•׳“׳•׳× ׳‘-${title} ׳‘׳׳©׳—׳§׳™ ׳”׳׳•׳—! נ§  ׳ ׳¡׳” ׳׳©׳‘׳•׳¨ ׳׳× ׳”׳©׳™׳ ׳©׳׳™ נ‘‡`
  const url = typeof window !== 'undefined' ? `${window.location.origin}${gameUrl || window.location.pathname}` : ''

  const share = async () => {
    play('click')
    if (navigator.share) {
      try { await navigator.share({ title: '׳׳©׳—׳§׳™ ׳”׳׳•׳—', text, url }) } catch {}
      return
    }
    try {
      await navigator.clipboard.writeText(`${text} ${url}`)
      setCopied(true)
      play('success')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = `${text} ${url}`
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      setCopied(true)
      play('success')
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <button className="hero-cta" style={{ fontSize: 13, padding: '8px 18px', display: 'inline-flex', alignItems: 'center', gap: 6 }} onClick={share}>
      {copied ? 'ג… ׳”׳•׳¢׳×׳§!' : 'נ”— ׳©׳×׳£ ׳×׳•׳¦׳׳”'}
    </button>
  )
}
