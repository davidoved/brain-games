import { useState, useEffect, useRef } from 'react'

export default function BrainAttentionSpan() {
  const [phase, setPhase] = useState('idle')
  const [duration, setDuration] = useState(30)
  const [remaining, setRemaining] = useState(30)
  const [clicks, setClicks] = useState(0)
  const [hits, setHits] = useState(0)
  const [target, setTarget] = useState(null)
  const intervalRef = useRef(null)
  const [result, setResult] = useState(null)

  const start = () => {
    setPhase('playing')
    setRemaining(duration)
    setClicks(0)
    setHits(0)
    setResult(null)
    spawnTarget()
    intervalRef.current = setInterval(() => {
      setRemaining(r => {
        if (r <= 1) {
          clearInterval(intervalRef.current)
          setPhase('done')
          return 0
        }
        return r - 1
      })
    }, 1000)
  }

  const spawnTarget = () => {
    const id = Date.now()
    setTarget({ id, x: 10 + Math.random() * 70, y: 10 + Math.random() * 60, color: `hsl(${Math.random() * 360}, 70%, 60%)` })
    setTimeout(() => setTarget(t => (t && t.id === id) ? null : t), 1200)
  }

  const hit = () => {
    if (!target) return
    setHits(h => h + 1)
    setClicks(c => c + 1)
    setTarget(null)
    setTimeout(spawnTarget, 400 + Math.random() * 600)
  }

  const miss = () => {
    if (phase !== 'playing') return
    setClicks(c => c + 1)
  }

  useEffect(() => {
    if (phase === 'done') {
      const accuracy = clicks > 0 ? Math.round((hits / clicks) * 100) : 0
      const score = Math.round((hits / duration) * 60)
      setResult({ accuracy, score, hits, clicks })
    }
    return () => clearInterval(intervalRef.current)
  }, [phase])

  return (
    <div className="glass-premium" style={{ padding: 24, borderRadius: 20, textAlign: 'center' }}>
      {phase === 'idle' && (
        <>
          <div style={{ fontSize: 32, marginBottom: 12 }}>נ¯</div>
          <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>׳׳‘׳—׳ ׳§׳©׳‘ ׳׳×׳׳©׳</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16 }}>׳׳—׳¥ ׳¢׳ ׳”׳›׳“׳•׳¨׳™׳ ׳”׳׳•׳₪׳™׳¢׳™׳ ׳‘׳׳”׳™׳¨׳•׳×. ׳׳ ׳×׳׳—׳¥ ׳¢׳ ׳¨׳§׳¢ ׳¨׳™׳§!</p>
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 14, marginLeft: 8 }}>׳׳©׳ (׳©׳ ׳™׳•׳×):</label>
            <input type="range" min={15} max={60} value={duration} onChange={e => setDuration(Number(e.target.value))} style={{ width: 120, verticalAlign: 'middle' }} />
            <span style={{ fontSize: 14, marginRight: 8 }}>{duration}</span>
          </div>
          <button className="hero-cta btn-sm" onClick={start}>׳”׳×׳—׳</button>
        </>
      )}
      {phase === 'playing' && (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: 13, color: 'var(--text-muted)' }}>
            <span>ג±ן¸ {remaining}s</span>
            <span>׳₪׳’׳™׳¢׳•׳×: {hits}</span>
            <span>׳“׳™׳•׳§: {clicks > 0 ? Math.round((hits / clicks) * 100) : 0}%</span>
          </div>
          <div
            onClick={miss}
            style={{
              position: 'relative',
              width: '100%',
              height: 220,
              background: 'var(--bg)',
              borderRadius: 16,
              border: '1px solid var(--border)',
              overflow: 'hidden',
              cursor: 'crosshair'
            }}
          >
            {target && (
              <button
                onClick={(e) => { e.stopPropagation(); hit(); }}
                style={{
                  position: 'absolute',
                  left: `${target.x}%`,
                  top: `${target.y}%`,
                  width: 44, height: 44, borderRadius: '50%',
                  background: target.color,
                  border: 'none',
                  boxShadow: `0 0 20px ${target.color}`,
                  cursor: 'pointer',
                  animation: 'pulse 0.6s infinite alternate'
                }}
              />
            )}
          </div>
        </>
      )}
      {phase === 'done' && result && (
        <>
          <div style={{ fontSize: 32, marginBottom: 12 }}>נ“</div>
          <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>׳×׳•׳¦׳׳•׳×</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
            <div className="glass-premium" style={{ padding: 12, borderRadius: 12 }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--primary)' }}>{result.score}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>׳¦׳™׳•׳</div>
            </div>
            <div className="glass-premium" style={{ padding: 12, borderRadius: 12 }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: '#10b981' }}>{result.accuracy}%</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>׳“׳™׳•׳§</div>
            </div>
          </div>
          <button className="hero-cta btn-sm" onClick={start}>׳ ׳¡׳” ׳©׳•׳‘</button>
        </>
      )}
    </div>
  )
}
