import { useState, useEffect } from 'react'

export default function BrainStressResponse() {
  const [phase, setPhase] = useState('idle')
  const [stress, setStress] = useState(80)
  const [breathing, setBreathing] = useState(false)

  useEffect(() => {
    if (breathing) {
      const interval = setInterval(() => {
        setStress(s => {
          if (s <= 20) { setBreathing(false); setPhase('done'); return 20 }
          return s - 1
        })
      }, 150)
      return () => clearInterval(interval)
    }
  }, [breathing])

  const start = () => {
    setStress(80)
    setPhase('breathing')
    setBreathing(true)
  }

  const getColor = () => {
    if (stress > 60) return '#ef4444'
    if (stress > 40) return '#f59e0b'
    return '#10b981'
  }

  return (
    <div className="glass-premium" style={{ padding: 24, borderRadius: 20, textAlign: 'center' }}>
      <div style={{ fontSize: 32, marginBottom: 12 }}>נ§˜</div>
      <h3 style={{ fontSize: 18, fontWeight: 700 }}>׳×׳’׳•׳‘׳× ׳׳—׳¥</h3>
      <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 16 }}>׳”׳₪׳—׳× ׳׳—׳¥ ׳¢׳ ׳ ׳©׳™׳׳•׳× ׳׳•׳“׳¢׳•׳×</p>
      {phase === 'idle' && <button className="hero-cta btn-sm" onClick={start}>׳”׳×׳—׳ ׳”׳¨׳’׳¢׳”</button>}
      {(phase === 'breathing' || phase === 'done') && (
        <>
          <div style={{
            width: 100, height: 100, borderRadius: '50%', margin: '0 auto 16px',
            background: `${getColor()}30`, border: `3px solid ${getColor()}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 24, fontWeight: 800, color: getColor(),
            transition: 'all 0.3s', transform: breathing ? 'scale(1.1)' : 'scale(1)'
          }}>{stress}%</div>
          <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 12 }}>
            {stress > 60 ? '׳¨׳׳× ׳׳—׳¥ ׳’׳‘׳•׳”׳”' : stress > 40 ? '׳¨׳׳× ׳׳—׳¥ ׳‘׳™׳ ׳•׳ ׳™׳×' : '׳¨׳’׳•׳¢'}
          </div>
          <div style={{ height: 8, borderRadius: 4, background: 'var(--border)', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${stress}%`, background: getColor(), borderRadius: 4, transition: 'width 0.15s' }} />
          </div>
          {phase === 'done' && <button className="hero-cta btn-sm" style={{ marginTop: 16 }} onClick={() => setPhase('idle')}>׳©׳—׳§ ׳©׳•׳‘</button>}
        </>
      )}
    </div>
  )
}
