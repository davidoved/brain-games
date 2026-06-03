import { useState, useEffect, useRef } from 'react'

function BrainPomodoroTimer() {
  const [mode, setMode] = useState('idle')
  const [timeLeft, setTimeLeft] = useState(25 * 60)
  const [completed, setCompleted] = useState(() => {
    try { return Number.parseInt(localStorage.getItem('brain_pomo_count') || '0') } catch { return 0 }
  })
  const timerRef = useRef(null)

  const LABELS = {
    focus: { label: '׳¨׳™׳›׳•׳–', color: '#2ec4b6', emoji: 'נ¯', sec: 25 * 60, tip: '25 ׳“׳§׳•׳× ׳¨׳™׳›׳•׳– ׳׳׳ ג€” ׳׳™׳ ׳”׳₪׳¨׳¢׳•׳×!' },
    short: { label: '׳׳ ׳•׳—׳” ׳§׳¦׳¨׳”', color: '#00c853', emoji: 'נ¿', sec: 5 * 60, tip: '׳§׳•׳, ׳”׳×׳׳×׳—, ׳©׳×׳” ׳׳™׳' },
    long: { label: '׳׳ ׳•׳—׳” ׳׳¨׳•׳›׳”', color: '#a855f7', emoji: 'נ§˜', sec: 15 * 60, tip: '׳¦׳ ׳”׳—׳•׳¦׳”, ׳ ׳©׳•׳ ׳׳•׳•׳™׳¨, ׳׳₪׳¡ ׳׳× ׳”׳׳•׳—' },
  }

  const start = (m) => {
    clearInterval(timerRef.current)
    setMode(m)
    setTimeLeft(LABELS[m].sec)
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current)
          if (m === 'focus') {
            const next = completed + 1
            setCompleted(next)
            localStorage.setItem('brain_pomo_count', String(next))
          }
          setMode('done')
          return 0
        }
        return t - 1
      })
    }, 1000)
  }

  const stop = () => {
    clearInterval(timerRef.current)
    setMode('idle')
  }

  const m = Math.floor(timeLeft / 60)
  const s = timeLeft % 60
  const info = LABELS[mode] || LABELS.focus

  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: 12 }}>
        <div style={{
          width: 100, height: 100, borderRadius: '50%',
          margin: '0 auto 10px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          border: `3px solid ${mode === 'idle' ? 'rgba(255,255,255,0.1)' : info.color + '40'}`,
          background: mode === 'idle' ? 'rgba(255,255,255,0.03)' : info.color + '10',
          fontSize: 22, fontWeight: 800, color: mode === 'idle' ? 'var(--text-muted)' : info.color,
          fontVariantNumeric: 'tabular-nums',
        }}>
          {mode === 'idle' ? 'נ…' : `${m}:${String(s).padStart(2, '0')}`}
        </div>
        <div style={{ fontSize: 13, fontWeight: 700, color: info.color, marginBottom: 4 }}>
          {mode === 'idle' ? '׳˜׳›׳ ׳™׳§׳× ׳₪׳•׳׳•׳“׳•׳¨׳•' : info.label}
        </div>
        {mode !== 'idle' && mode !== 'done' && (
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 8 }}>{info.tip}</div>
        )}
        {mode === 'done' && (
          <div style={{ fontSize: 13, color: '#00c853', marginBottom: 8 }}>
            ׳¡׳™׳™׳׳×! ׳¡׳”"׳› ׳₪׳•׳׳•׳“׳•׳¨׳•׳¡: {completed}
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap' }}>
        {mode === 'idle' && (
          <button onClick={() => start('focus')} className="restart-btn" style={{ fontSize: 12 }}>נ¯ ׳”׳×׳—׳ ׳¨׳™׳›׳•׳–</button>
        )}
        {mode === 'done' && (
          <>
            <button onClick={() => start('short')} className="restart-btn" style={{ fontSize: 12 }}>נ¿ ׳׳ ׳•׳—׳” ׳§׳¦׳¨׳”</button>
            {completed % 4 === 0 && (
              <button onClick={() => start('long')} className="restart-btn" style={{ fontSize: 12 }}>נ§˜ ׳׳ ׳•׳—׳” ׳׳¨׳•׳›׳”</button>
            )}
            <button onClick={() => start('focus')} className="restart-btn" style={{ fontSize: 12 }}>נ¯ ׳¢׳•׳“ ׳¨׳™׳›׳•׳–</button>
          </>
        )}
        {(mode === 'focus' || mode === 'short' || mode === 'long') && (
          <button onClick={stop} className="restart-btn" style={{ fontSize: 12, background: 'rgba(255,255,255,0.08)' }}>׳¢׳¦׳•׳¨</button>
        )}
      </div>
    </div>
  )
}

export default BrainPomodoroTimer
