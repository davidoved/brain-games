import { useState, useEffect } from 'react'

export default function BrainOxygenation() {
  const [phase, setPhase] = useState('idle')
  const [oxygen, setOxygen] = useState(50)
  const [breathing, setBreathing] = useState(false)

  useEffect(() => {
    if (breathing) {
      const interval = setInterval(() => {
        setOxygen(o => {
          if (o >= 100) { setBreathing(false); setPhase('done'); return 100 }
          return o + 2
        })
      }, 100)
      return () => clearInterval(interval)
    }
  }, [breathing])

  const start = () => {
    setOxygen(50)
    setPhase('breathing')
    setBreathing(true)
  }

  const getColor = () => {
    if (oxygen < 60) return '#ef4444'
    if (oxygen < 80) return '#f59e0b'
    return '#10b981'
  }

  return (
    <div className="glass-premium" style={{ padding: 24, borderRadius: 20, textAlign: 'center' }}>
      <div style={{ fontSize: 32, marginBottom: 12 }}>נ«</div>
      <h3 style={{ fontSize: 18, fontWeight: 700 }}>׳—׳׳¦׳•׳ ׳׳•׳—׳™</h3>
      <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 16 }}>׳ ׳©׳™׳׳•׳× ׳׳—׳׳¦׳ ׳•׳× ׳׳× ׳”׳׳•׳—</p>
      {phase === 'idle' && <button className="hero-cta btn-sm" onClick={start}>׳”׳×׳—׳ ׳ ׳©׳™׳׳•׳×</button>}
      {(phase === 'breathing' || phase === 'done') && (
        <>
          <div style={{
            width: 120, height: 120, borderRadius: '50%', margin: '0 auto 16px',
            background: `${getColor()}20`, border: `4px solid ${getColor()}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 28, fontWeight: 800, color: getColor(),
            transition: 'all 0.3s'
          }}>{oxygen}%</div>
          <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 12 }}>
            {oxygen < 60 ? '׳—׳׳¦׳•׳ ׳ ׳׳•׳ ג€” ׳ ׳©׳•׳ ׳¢׳׳•׳§' : oxygen < 80 ? '׳—׳׳¦׳•׳ ׳‘׳™׳ ׳•׳ ׳™' : '׳—׳׳¦׳•׳ ׳׳¢׳•׳׳”!'}
          </div>
          <div style={{ height: 8, borderRadius: 4, background: 'var(--border)', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${oxygen}%`, background: getColor(), borderRadius: 4, transition: 'width 0.1s' }} />
          </div>
          {phase === 'done' && <button className="hero-cta btn-sm" style={{ marginTop: 16 }} onClick={() => setPhase('idle')}>׳©׳—׳§ ׳©׳•׳‘</button>}
        </>
      )}
    </div>
  )
}
