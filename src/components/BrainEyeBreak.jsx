import { useEffect, useState } from 'react'

const TIPS = [
  '20-20-20: ׳›׳ 20 ׳“׳§׳•׳×, ׳”׳‘׳˜ ׳׳׳¨׳—׳§ 20 ׳׳˜׳¨ ׳׳׳©׳ 20 ׳©׳ ׳™׳•׳×.',
  '׳¡׳’׳•׳¨ ׳׳× ׳”׳¢׳™׳ ׳™׳™׳ ׳׳׳©׳ 10 ׳©׳ ׳™׳•׳× ג€” ׳–׳” ׳׳¨׳₪׳” ׳׳× ׳©׳¨׳™׳¨׳™ ׳”׳¨׳׳™׳™׳”.',
  '׳”׳–׳– ׳׳× ׳”׳¢׳™׳ ׳™׳™׳ ׳™׳׳™׳ ׳” ׳•׳©׳׳׳׳” 5 ׳₪׳¢׳׳™׳ ג€” ׳×׳¨׳’׳™׳ ׳׳©׳¨׳™׳¨׳™ ׳”׳¨׳׳™׳™׳”.',
  '׳‘׳”׳” ׳‘׳§׳¦׳” ׳”׳׳¦׳‘׳¢ ׳׳¨׳—׳§ 30 ׳¡"׳, ׳”׳¢׳‘׳¨ ׳׳׳¨׳—׳§ 60 ׳¡"׳, ׳—׳–׳•׳¨ 5 ׳₪׳¢׳׳™׳.',
  '׳׳—׳¥ ׳¢׳“׳™׳ ׳¢׳ ׳׳¦׳— ׳”׳¢׳™׳ ג€” ׳¢׳•׳–׳¨ ׳׳”׳•׳¨׳“׳× ׳׳—׳¥ ׳×׳•׳ ׳¢׳™׳ ׳™.',
]

export default function BrainEyeBreak() {
  const [open, setOpen] = useState(false)
  const [tip, setTip] = useState(TIPS[0])
  const [timer, setTimer] = useState(0)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => {
      setTimer(t => {
        if (t <= 1) { setRunning(false); setOpen(true); return 0 }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [running])

  const start = () => {
    setTip(TIPS[Math.floor(Math.random() * TIPS.length)])
    setTimer(20)
    setRunning(true)
    setOpen(false)
  }

  const mins = Math.floor(timer / 60)
  const secs = timer % 60

  return (
    <div className="glass" style={{ padding: 20, borderRadius: 16, textAlign: 'center', maxWidth: 340, margin: '0 auto' }}>
      <div style={{ fontSize: 24, marginBottom: 8 }}>נ‘ן¸</div>
      <h3 style={{ fontSize: 15, fontWeight: 800, marginBottom: 8 }}>׳”׳₪׳¡׳§׳× ׳¢׳™׳ ׳™׳™׳</h3>
      {running ? (
        <div>
          <div style={{ fontSize: 32, fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>
            {String(mins).padStart(2,'0')}:{String(secs).padStart(2,'0')}
          </div>
          <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 6 }}>׳¢׳“ ׳”׳”׳₪׳¡׳§׳” ׳”׳‘׳׳”</p>
        </div>
      ) : (
        <button className="hero-cta" style={{ fontSize: 13, padding: '8px 18px' }} onClick={start}>
          ׳”׳×׳—׳ ׳˜׳™׳™׳׳¨ 20 ׳“׳§׳•׳×
        </button>
      )}
      {open && (
        <div style={{ marginTop: 12, padding: 12, borderRadius: 12, background: 'rgba(46, 196, 182,0.08)', border: '1px solid var(--border)' }}>
          <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>ג¸ן¸ ׳–׳׳ ׳׳”׳₪׳¡׳§׳”!</div>
          <div style={{ fontSize: 13, lineHeight: 1.5 }}>{tip}</div>
          <button className="hero-cta" style={{ marginTop: 10, fontSize: 12, padding: '6px 14px' }} onClick={start}>
            ׳¡׳™׳™׳׳×׳™, ׳”׳׳©׳
          </button>
        </div>
      )}
    </div>
  )
}
