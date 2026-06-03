import { useState, useRef } from 'react'

function BrainMindfulnessTimer() {
  const [phase, setPhase] = useState('idle')
  const [timeLeft, setTimeLeft] = useState(0)
  const [breathPhase, setBreathPhase] = useState('inhale')
  const timerRef = useRef(null)

  const start = (seconds) => {
    setTimeLeft(seconds)
    setPhase('active')
    setBreathPhase('inhale')
    let cycle = 0
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current)
          setPhase('done')
          return 0
        }
        cycle++
        if (cycle % 8 === 0) setBreathPhase('inhale')
        else if (cycle % 8 === 4) setBreathPhase('exhale')
        return t - 1
      })
    }, 1000)
  }

  const stop = () => {
    clearInterval(timerRef.current)
    setPhase('idle')
    setTimeLeft(0)
  }

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  return (
    <div>
      {phase === 'idle' && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 14 }}>
            ׳׳“׳™׳˜׳¦׳™׳” ׳׳•׳“׳¨׳›׳× ג€” ׳‘׳—׳¨ ׳׳× ׳׳©׳ ׳”׳–׳׳ ׳•׳”׳×׳—׳.
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
            {[3, 5, 10, 15, 20].map(m => (
              <button key={m} onClick={() => start(m * 60)} className="restart-btn" style={{ fontSize: 12 }}>
                {m} ׳“׳§׳•׳×
              </button>
            ))}
          </div>
        </div>
      )}

      {phase === 'active' && (
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: 100, height: 100, borderRadius: '50%',
            margin: '0 auto 16px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: '2px solid rgba(46, 196, 182,0.3)',
            background: 'rgba(46, 196, 182,0.05)',
            animation: breathPhase === 'exhale' ? 'pulse-ring 4s ease-in-out infinite reverse' : 'pulse-ring 4s ease-in-out infinite',
          }}>
            <span style={{ fontSize: 14, color: 'var(--primary)', fontWeight: 700 }}>
              {breathPhase === 'inhale' ? '׳©׳׳•׳£' : '׳ ׳©׳•׳£'}
            </span>
          </div>
          <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--primary)', marginBottom: 8, fontVariantNumeric: 'tabular-nums' }}>
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </div>
          <button onClick={stop} className="restart-btn" style={{ fontSize: 12, background: 'rgba(255,255,255,0.08)' }}>׳¢׳¦׳•׳¨</button>
        </div>
      )}

      {phase === 'done' && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>נ§˜</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#00c853', marginBottom: 8 }}>׳¡׳™׳™׳׳×!</div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>
            ׳׳—׳§׳¨׳™׳ ׳׳¨׳׳™׳ ׳©׳׳“׳™׳˜׳¦׳™׳” ׳™׳•׳׳™׳× ׳©׳ 10 ׳“׳§׳•׳× ׳׳©׳ ׳” ׳׳× ׳׳‘׳ ׳” ׳”׳׳•׳— ׳×׳•׳ 8 ׳©׳‘׳•׳¢׳•׳×.
          </div>
          <button onClick={() => setPhase('idle')} className="restart-btn" style={{ fontSize: 13 }}>׳”׳×׳—׳ ׳©׳•׳‘</button>
        </div>
      )}
    </div>
  )
}

export default BrainMindfulnessTimer
