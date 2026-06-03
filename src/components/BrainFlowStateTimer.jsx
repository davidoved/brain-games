import { useState, useEffect } from 'react'

export default function BrainFlowStateTimer() {
  const [phase, setPhase] = useState('idle')
  const [time, setTime] = useState(0)
  const [target, setTarget] = useState(25)
  const [sessions, setSessions] = useState(0)

  useEffect(() => {
    if (phase === 'running') {
      const interval = setInterval(() => {
        setTime(t => {
          if (t >= target * 60) {
            setPhase('done')
            setSessions(s => s + 1)
            clearInterval(interval)
            return target * 60
          }
          return t + 1
        })
      }, 1000)
      return () => clearInterval(interval)
    }
  }, [phase, target])

  const format = (s) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${m}:${String(sec).padStart(2, '0')}`
  }

  const progress = Math.min((time / (target * 60)) * 100, 100)

  return (
    <div className="glass-premium" style={{ padding: 24, borderRadius: 20, textAlign: 'center' }}>
      <div style={{ fontSize: 32, marginBottom: 12 }}>נ</div>
      <h3 style={{ fontSize: 18, fontWeight: 700 }}>׳˜׳™׳™׳׳¨ ׳׳¦׳‘ ׳–׳¨׳™׳׳”</h3>
      {phase === 'idle' && (
        <>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: '12px 0' }}>׳”׳×׳—׳ ׳׳¦׳‘ ׳–׳¨׳™׳׳” ג€” {target} ׳“׳§׳•׳×</p>
          <div style={{ marginBottom: 16 }}>
            <input type="range" min={15} max={90} step={5} value={target} onChange={e => setTarget(Number(e.target.value))} style={{ width: 140 }} />
            <span style={{ fontSize: 14, marginRight: 8 }}>{target} ׳“׳§׳•׳×</span>
          </div>
          <button className="hero-cta btn-sm" onClick={() => { setTime(0); setPhase('running'); }}>׳”׳×׳—׳</button>
        </>
      )}
      {(phase === 'running' || phase === 'done') && (
        <>
          <div style={{ fontSize: 42, fontWeight: 800, color: 'var(--primary)', margin: '16px 0' }}>{format(time)}</div>
          <div style={{ height: 8, borderRadius: 4, background: 'var(--border)', overflow: 'hidden', marginBottom: 16 }}>
            <div style={{ height: '100%', width: `${progress}%`, background: 'linear-gradient(90deg, var(--primary), #a855f7)', borderRadius: 4, transition: 'width 1s' }} />
          </div>
          {phase === 'done' && (
            <>
              <div style={{ fontSize: 20, fontWeight: 700, color: '#10b981', marginBottom: 8 }}>נ‰ ׳׳¦׳‘ ׳–׳¨׳™׳׳” ׳”׳•׳©׳׳!</div>
              <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 12 }}>׳¡׳©׳ ׳™׳ ׳”׳™׳•׳: {sessions}</div>
            </>
          )}
          <button className="hero-cta btn-sm" onClick={() => setPhase('idle')}>{phase === 'done' ? '׳¡׳©׳ ׳ ׳•׳¡׳£' : '׳¢׳¦׳•׳¨'}</button>
        </>
      )}
    </div>
  )
}
