import { useState, useEffect, useCallback, useRef } from 'react'

const MODES = [
  { name: '׳₪׳•׳§׳•׳¡', minutes: 25, color: '#2ec4b6', desc: '25 ׳“׳§׳•׳× ׳׳™׳׳•׳ ׳׳•׳—׳™ ׳׳׳•׳§׳“' },
  { name: '׳§׳¦׳¨', minutes: 5, color: '#00c853', desc: '5 ׳“׳§׳•׳× ׳׳ ׳•׳—׳” ׳₪׳¢׳™׳׳”' },
  { name: '׳׳¨׳•׳', minutes: 15, color: '#a855f7', desc: '15 ׳“׳§׳•׳× ׳׳ ׳•׳—׳” ׳׳¢׳׳™׳§׳”' },
]

function FocusTimer() {
  const [modeIdx, setModeIdx] = useState(0)
  const [timeLeft, setTimeLeft] = useState(MODES[0].minutes * 60)
  const [running, setRunning] = useState(false)
  const [completed, setCompleted] = useState(0)
  const intervalRef = useRef(null)

  const mode = MODES[modeIdx]
  const total = mode.minutes * 60
  const progress = ((total - timeLeft) / total) * 100

  useEffect(() => {
    setTimeLeft(mode.minutes * 60)
    setRunning(false)
  }, [modeIdx])

  useEffect(() => {
    if (running && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) {
            clearInterval(intervalRef.current)
            setRunning(false)
            setCompleted(c => c + 1)
            // Trigger a brain toast when timer completes
            window.dispatchEvent(new CustomEvent('brain-toast', {
              detail: { message: `ג… ׳¡׳™׳™׳׳× ${mode.name}! ׳”׳׳•׳— ׳©׳׳ ׳׳•׳“׳” ׳׳.`, type: 'xp' }
            }))
            return 0
          }
          return t - 1
        })
      }, 1000)
    }
    return () => clearInterval(intervalRef.current)
  }, [running, timeLeft, mode])

  const toggle = useCallback(() => setRunning(r => !r), [])
  const reset = useCallback(() => {
    setRunning(false)
    setTimeLeft(mode.minutes * 60)
  }, [mode])

  const mins = Math.floor(timeLeft / 60)
  const secs = timeLeft % 60

  return (
    <div className="glass-premium" style={{ padding: '24px 20px', borderRadius: 20, textAlign: 'center' }}>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 16, flexWrap: 'wrap' }}>
        {MODES.map((m, i) => (
          <button
            key={m.name}
            onClick={() => setModeIdx(i)}
            style={{
              padding: '6px 14px',
              borderRadius: 20,
              fontFamily: 'inherit',
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
              background: i === modeIdx ? m.color + '20' : 'rgba(255,255,255,0.05)',
              color: i === modeIdx ? m.color : 'var(--text-secondary)',
              border: `1px solid ${i === modeIdx ? m.color + '50' : 'rgba(255,255,255,0.08)'}`,
              outline: 'none',
              transition: 'all 0.2s ease',
            }}
          >
            {m.name}
          </button>
        ))}
      </div>

      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12 }}>{mode.desc}</div>

      <div style={{
        width: 160,
        height: 160,
        borderRadius: '50%',
        margin: '0 auto 16px',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: `conic-gradient(from -90deg, ${mode.color} ${progress * 3.6}deg, rgba(255,255,255,0.05) 0deg)`,
      }}>
        <div style={{
          width: 135,
          height: 135,
          borderRadius: '50%',
          background: 'var(--surface)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <div style={{ fontSize: 36, fontWeight: 800, color: mode.color, fontVariantNumeric: 'tabular-nums' }}>
            {mins}:{secs.toString().padStart(2, '0')}
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
            {running ? 'ג¸ן¸ ׳׳—׳¥ ׳׳¢׳¦׳™׳¨׳”' : 'ג–¶ן¸ ׳׳—׳¥ ׳׳”׳×׳—׳׳”'}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginBottom: 12 }}>
        <button
          onClick={toggle}
          className="restart-btn"
          style={{ minWidth: 100, background: mode.color + '20', color: mode.color }}
        >
          {running ? '׳¢׳¦׳•׳¨' : '׳”׳×׳—׳'}
        </button>
        <button onClick={reset} className="restart-btn" style={{ background: 'var(--surface)', color: 'var(--text)' }}>
          ׳׳₪׳¡
        </button>
      </div>

      {completed > 0 && (
        <div style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 700 }}>
          נ† ׳”׳©׳׳׳× {completed} ׳¡׳©׳ ׳™ {mode.name}
        </div>
      )}
    </div>
  )
}

export default FocusTimer
