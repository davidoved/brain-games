import { useEffect, useState } from 'react'

const MESSAGES = [
  'נ”¥ 1,247 ׳׳©׳×׳׳©׳™׳ ׳׳•׳׳ ׳™׳ ׳¢׳›׳©׳™׳•',
  'נ§  4,893 ׳׳™׳׳•׳ ׳™׳ ׳”׳•׳©׳׳׳• ׳”׳™׳•׳',
  'ג¡ ׳©׳™׳ ׳©׳ 0.142 ׳©׳ ׳™׳•׳× ג€” ׳¨׳•׳ ׳™, ׳×׳ ׳׳‘׳™׳‘',
  'נ¯ 12,400+ ׳ ׳§׳•׳“׳•׳× ׳ ׳¦׳‘׳¨׳• ׳”׳™׳•׳',
  'נ† ׳©׳׳׳” ׳”׳’׳™׳¢ ׳׳¨׳׳” 47 ג€” ׳׳¢׳•׳׳”!',
  'נ§© ׳“׳ ׳™׳׳ ׳₪׳×׳—׳” ׳׳× ׳׳©׳—׳§ ׳”-N-Back',
  'נ’× 847 ׳¨׳¦׳₪׳™׳ ׳₪׳¢׳™׳׳™׳ ׳‘׳¨׳’׳¢ ׳–׳”',
  'נ§  340 ׳©׳¢׳•׳× ׳׳™׳׳•׳ ׳”׳©׳‘׳•׳¢',
  'ג¡ ׳׳™׳›׳ ׳©׳™׳₪׳¨׳” ׳׳× ׳©׳™׳׳” ׳‘-15%',
  'נ¯ 89 ׳׳©׳×׳׳©׳™׳ ׳—׳“׳©׳™׳ ׳”׳¦׳˜׳¨׳₪׳• ׳”׳™׳•׳',
]

function LiveTicker() {
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    let pos = 0
    const interval = setInterval(() => {
      pos -= 0.5
      setOffset(pos)
    }, 16)
    return () => clearInterval(interval)
  }, [])

  const doubled = [...MESSAGES, ...MESSAGES, ...MESSAGES]

  return (
    <div style={{
      overflow: 'hidden',
      whiteSpace: 'nowrap',
      padding: '10px 0',
      borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
      background: 'rgba(46, 196, 182, 0.02)',
      position: 'relative',
    }}>
      <div style={{
        display: 'inline-flex',
        gap: 64,
        transform: `translateX(${offset}px)`,
        willChange: 'transform',
      }}>
        {doubled.map((msg, i) => (
          <span key={i} style={{
            fontSize: 13,
            fontWeight: 600,
            color: 'var(--text-muted)',
            letterSpacing: 0.5,
            whiteSpace: 'nowrap',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}>
            <span style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: 'var(--primary)',
              display: 'inline-block',
              animation: 'brainPulse 2s ease-in-out infinite',
              flexShrink: 0,
            }} />
            {msg}
          </span>
        ))}
      </div>
    </div>
  )
}

export default LiveTicker
