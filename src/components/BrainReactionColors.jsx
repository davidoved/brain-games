import { useState, useRef } from 'react'

const COLORS = [
  { name: '׳׳“׳•׳', code: '#f44336' },
  { name: '׳›׳—׳•׳', code: '#2196f3' },
  { name: '׳™׳¨׳•׳§', code: '#00c853' },
  { name: '׳¦׳”׳•׳‘', code: '#ffc107' },
  { name: '׳¡׳’׳•׳', code: '#a855f7' },
]

function BrainReactionColors() {
  const [phase, setPhase] = useState('idle')
  const [round, setRound] = useState(0)
  const [target, setTarget] = useState(null)
  const [rtSum, setRtSum] = useState(0)
  const [rtCount, setRtCount] = useState(0)
  const [startTime, setStartTime] = useState(0)
  const total = 10
  const timerRef = useRef(null)

  const startRound = () => {
    const t = COLORS[Math.floor(Math.random() * COLORS.length)]
    setTarget(t)
    setStartTime(Date.now())
    setPhase('playing')
  }

  const start = () => {
    setRound(0)
    setRtSum(0)
    setRtCount(0)
    startRound()
  }

  const clickColor = (c) => {
    if (phase !== 'playing') return
    const rt = Date.now() - startTime
    if (c.code === target.code) {
      setRtSum(s => s + rt)
      setRtCount(c => c + 1)
    }
    const next = round + 1
    if (next >= total) {
      setPhase('done')
    } else {
      setRound(next)
      timerRef.current = setTimeout(startRound, 300)
    }
  }

  const avgRT = rtCount > 0 ? Math.round(rtSum / rtCount) : 0

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
        <div style={{ fontSize: 14, fontWeight: 700 }}>׳×׳’׳•׳‘׳” ׳׳¦׳‘׳¢</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
          {phase === 'done' ? `׳׳׳•׳¦׳¢: ${avgRT}ms` : `${round}/${total}`}
        </div>
      </div>

      {phase === 'idle' && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>
            ׳׳—׳¥ ׳¢׳ ׳”׳¦׳‘׳¢ ׳©׳׳•׳₪׳™׳¢ ׳‘׳©׳. ׳׳”׳¨ ׳›׳›׳ ׳”׳׳₪׳©׳¨!
          </div>
          <button onClick={start} className="restart-btn" style={{ fontSize: 12 }}>׳”׳×׳—׳</button>
        </div>
      )}

      {phase === 'playing' && target && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 28, fontWeight: 800, color: target.code, marginBottom: 14 }}>
            {target.name}
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
            {COLORS.map(c => (
              <button
                key={c.name}
                onClick={() => clickColor(c)}
                style={{
                  width: 50, height: 50, borderRadius: '50%',
                  background: c.code,
                  border: '2px solid rgba(255,255,255,0.2)',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              />
            ))}
          </div>
        </div>
      )}

      {phase === 'done' && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>נ¨</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--primary)', marginBottom: 6 }}>
            ׳׳׳•׳¦׳¢: {avgRT}ms
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>
            {avgRT < 400 ? '׳¨׳₪׳׳§׳¡׳™׳ ׳׳‘׳¨׳™׳§׳™׳!' : avgRT < 600 ? '׳׳”׳™׳¨' : avgRT < 800 ? '׳‘׳¡׳“׳¨' : '׳׳₪׳©׳¨ ׳׳©׳₪׳¨'}
          </div>
          <button onClick={start} className="restart-btn" style={{ fontSize: 12 }}>׳©׳—׳§ ׳©׳•׳‘</button>
        </div>
      )}
    </div>
  )
}

export default BrainReactionColors
