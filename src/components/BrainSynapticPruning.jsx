import { useState, useEffect } from 'react'

export default function BrainSynapticPruning() {
  const [phase, setPhase] = useState('idle')
  const [synapses, setSynapses] = useState(100)
  const [pruned, setPruned] = useState(0)

  useEffect(() => {
    if (phase === 'pruning') {
      const interval = setInterval(() => {
        setSynapses(s => {
          if (s <= 40) { setPhase('done'); clearInterval(interval); return 40 }
          const remove = Math.floor(Math.random() * 3) + 1
          setPruned(p => p + remove)
          return s - remove
        })
      }, 200)
      return () => clearInterval(interval)
    }
  }, [phase])

  const start = () => {
    setSynapses(100)
    setPruned(0)
    setPhase('pruning')
  }

  return (
    <div className="glass-premium" style={{ padding: 24, borderRadius: 20, textAlign: 'center' }}>
      <div style={{ fontSize: 32, marginBottom: 12 }}>ג‚ן¸</div>
      <h3 style={{ fontSize: 18, fontWeight: 700 }}>׳’׳™׳–׳•׳ ׳¡׳™׳ ׳₪׳˜׳™</h3>
      <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 16 }}>׳”׳׳•׳— ׳׳©׳׳™׳“ ׳—׳™׳‘׳•׳¨׳™׳ ׳—׳׳©׳™׳ ׳•׳׳—׳–׳§ ׳—׳–׳§׳™׳</p>
      {phase === 'idle' && (
        <button className="hero-cta btn-sm" onClick={start}>׳”׳×׳—׳ ׳’׳™׳–׳•׳</button>
      )}
      {(phase === 'pruning' || phase === 'done') && (
        <>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
            {Array.from({ length: Math.ceil(synapses / 4) }).map((_, i) => (
              <div key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: '#2ec4b6', opacity: 0.6 }} />
            ))}
          </div>
          <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--primary)' }}>{synapses} ׳¡׳™׳ ׳₪׳¡׳•׳×</div>
          <div style={{ fontSize: 14, color: 'var(--text-secondary)', margin: '8px 0' }}>{pruned} ׳ ׳’׳–׳׳•</div>
          {phase === 'done' && (
            <>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: '12px 0' }}>׳ ׳©׳׳¨׳• ׳¨׳§ ׳”׳—׳™׳‘׳•׳¨׳™׳ ׳”׳—׳–׳§׳™׳ ׳•׳”׳™׳¢׳™׳׳™׳ ׳‘׳™׳•׳×׳¨!</p>
              <button className="hero-cta btn-sm" onClick={() => setPhase('idle')}>׳©׳—׳§ ׳©׳•׳‘</button>
            </>
          )}
        </>
      )}
    </div>
  )
}
