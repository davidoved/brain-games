import { useEffect, useState } from 'react'

export default function BrainFocusMode() {
  const [active, setActive] = useState(false)
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    if (!active) return
    const id = setInterval(() => setSeconds(s => s + 1), 1000)
    return () => clearInterval(id)
  }, [active])

  const format = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

  const toggle = () => {
    if (active) {
      setActive(false)
      setSeconds(0)
    } else {
      setActive(true)
      setSeconds(0)
    }
  }

  return (
    <div className="glass-premium" style={{ padding: 20, borderRadius: 20, textAlign: 'center', maxWidth: 340, margin: '0 auto' }}>
      <h3 style={{ fontSize: 15, fontWeight: 800, marginBottom: 12 }}>נ¯ ׳׳¦׳‘ ׳¨׳™׳›׳•׳–</h3>
      <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>
        {active ? '׳”׳×׳¨׳׳•׳× ׳׳•׳©׳×׳§׳•׳×, ׳׳׳©׳§ ׳׳™׳ ׳™׳׳׳™.' : '׳”׳₪׳¢׳ ׳׳”׳¡׳×׳¨׳× ׳”׳₪׳¨׳¢׳•׳× ׳•׳׳¢׳§׳‘ ׳–׳׳ ׳¨׳™׳›׳•׳–.'}
      </p>
      {active && (
        <div style={{ fontSize: 32, fontWeight: 800, marginBottom: 12, color: 'var(--primary)' }}>
          {format(seconds)}
        </div>
      )}
      <button
        onClick={toggle}
        style={{
          padding: '10px 24px', borderRadius: 12, border: 'none', fontSize: 14, fontWeight: 700, cursor: 'pointer',
          background: active ? '#FF5252' : 'var(--primary)', color: '#fff',
        }}
      >
        {active ? '׳¡׳™׳™׳ ׳¨׳™׳›׳•׳–' : '׳”׳₪׳¢׳ ׳׳¦׳‘ ׳¨׳™׳›׳•׳–'}
      </button>
    </div>
  )
}
