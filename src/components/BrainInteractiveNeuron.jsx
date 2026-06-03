import { useState } from 'react'

export default function BrainInteractiveNeuron() {
  const [voltage, setVoltage] = useState(-70)
  const [state, setState] = useState('resting')
  const [history, setHistory] = useState([{ v: -70, t: 0 }])

  const stimulate = () => {
    if (state === 'resting') {
      const newV = voltage + 15
      if (newV >= -55) {
        setState('depolarizing')
        setVoltage(40)
        setHistory(h => [...h, { v: 40, t: h.length }])
        setTimeout(() => {
          setState('repolarizing')
          setVoltage(-90)
          setHistory(h => [...h, { v: -90, t: h.length + 1 }])
          setTimeout(() => {
            setState('resting')
            setVoltage(-70)
            setHistory(h => [...h, { v: -70, t: h.length + 2 }])
          }, 500)
        }, 300)
      } else {
        setVoltage(newV)
        setHistory(h => [...h, { v: newV, t: h.length }])
      }
    }
  }

  const reset = () => {
    setState('resting')
    setVoltage(-70)
    setHistory([{ v: -70, t: 0 }])
  }

  const minV = Math.min(...history.map(h => h.v))
  const maxV = Math.max(...history.map(h => h.v))
  const rangeV = maxV - minV || 1

  return (
    <div className="glass-premium" style={{ padding: 24, borderRadius: 20 }}>
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>ג¡</div>
        <h3 style={{ fontSize: 18, fontWeight: 700 }}>׳₪׳•׳˜׳ ׳¦׳™׳׳ ׳₪׳¢׳•׳׳” ׳׳™׳ ׳˜׳¨׳׳§׳˜׳™׳‘׳™</h3>
        <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>׳׳—׳¥ "׳’׳™׳¨׳•׳™" ׳›׳“׳™ ׳׳’׳¨׳•׳ ׳׳ ׳•׳™׳¨׳•׳ ׳׳™׳¨׳•׳×! ׳¦׳₪׳” ׳‘-graf ׳”׳׳×׳— ׳”׳—׳©׳׳׳™.</p>
      </div>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 16 }}>
        <button onClick={stimulate} disabled={state !== 'resting'} style={{
          padding: '10px 20px', borderRadius: 20, border: '1px solid var(--primary)',
          background: state === 'resting' ? 'var(--primary)' : 'var(--surface)',
          color: state === 'resting' ? '#000' : 'var(--text-muted)', fontSize: 14,
          cursor: state === 'resting' ? 'pointer' : 'default', fontWeight: 600
        }}>ג¡ ׳’׳™׳¨׳•׳™</button>
        <button onClick={reset} style={{
          padding: '10px 20px', borderRadius: 20, border: '1px solid var(--border)',
          background: 'var(--surface)', color: 'var(--text)', fontSize: 14,
          cursor: 'pointer', fontWeight: 600
        }}>נ”„ ׳׳™׳₪׳•׳¡</button>
      </div>
      <div style={{ textAlign: 'center', marginBottom: 12 }}>
        <div style={{ fontSize: 24, fontWeight: 700, color: voltage > -55 ? '#ef4444' : voltage < -80 ? '#3b82f6' : 'var(--primary)' }}>{voltage} mV</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{state === 'resting' ? '׳׳ ׳•׳—׳” (-70 mV)' : state === 'depolarizing' ? '׳“׳”-׳₪׳•׳׳¨׳™׳–׳¦׳™׳”!' : state === 'repolarizing' ? '׳¨׳”-׳₪׳•׳׳¨׳™׳–׳¦׳™׳” + hyperpolarization' : ''}</div>
      </div>
      <div style={{ height: 150, position: 'relative', border: '1px solid var(--border)', borderRadius: 8, background: 'rgba(0,0,0,0.2)', padding: '8px 16px' }}>
        <svg width="100%" height="100%" viewBox={`0 0 ${Math.max(200, history.length * 12)} 130`} preserveAspectRatio="none">
          <line x1="0" y1="65" x2="1000" y2="65" stroke="var(--border)" strokeDasharray="4" />
          <text x="5" y="20" fontSize="10" fill="var(--text-muted)">+40 mV</text>
          <text x="5" y="65" fontSize="10" fill="var(--text-muted)">-55 mV (threshold)</text>
          <text x="5" y="110" fontSize="10" fill="var(--text-muted)">-90 mV</text>
          {history.length > 1 && (
            <polyline
              points={history.map((p, i) => {
                const x = i * 12
                const y = 110 - ((p.v - minV) / rangeV) * 100
                return `${x},${y}`
              }).join(' ')}
              fill="none"
              stroke={state === 'depolarizing' ? '#ef4444' : 'var(--primary)'}
              strokeWidth="2"
            />
          )}
          {history.map((p, i) => (
            <circle key={`${p.v}-${p.t}`} cx={i * 12} cy={110 - ((p.v - minV) / rangeV) * 100} r="3" fill={p.v > -55 ? '#ef4444' : 'var(--primary)'} />
          ))}
        </svg>
      </div>
      <div style={{ display: 'flex', gap: 12, marginTop: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}><span style={{ color: 'var(--primary)' }}>ג—</span> ׳׳ ׳•׳—׳”: -70 mV</div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}><span style={{ color: '#ef4444' }}>ג—</span> Threshold: -55 mV</div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}><span style={{ color: '#3b82f6' }}>ג—</span> Hyperpolarization: -90 mV</div>
      </div>
    </div>
  )
}
