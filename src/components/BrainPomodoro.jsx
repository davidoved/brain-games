import { useEffect, useRef, useState } from 'react'
import { useAudio } from '../hooks/useAudio'

const MODES = {
  focus: { label: '׳¨׳™׳›׳•׳–', minutes: 25, color: '#2ec4b6' },
  short: { label: '׳”׳₪׳¡׳§׳” ׳§׳¦׳¨׳”', minutes: 5, color: '#00C853' },
  long: { label: '׳”׳₪׳¡׳§׳” ׳׳¨׳•׳›׳”', minutes: 15, color: '#7C4DFF' },
}

export default function BrainPomodoro() {
  const { play } = useAudio()
  const [mode, setMode] = useState('focus')
  const [remaining, setRemaining] = useState(MODES.focus.minutes * 60)
  const [phase, setPhase] = useState('idle')
  const [completed, setCompleted] = useState(() => { try { return Number(localStorage.getItem('da_pomodoro_count')) || 0 } catch { return 0 } })
  const intervalRef = useRef(null)

  const start = () => {
    play('click')
    setPhase('running')
    setRemaining(MODES[mode].minutes * 60)
  }

  const stop = () => {
    clearInterval(intervalRef.current)
    setPhase('idle')
  }

  const reset = () => {
    stop()
    setRemaining(MODES[mode].minutes * 60)
  }

  useEffect(() => {
    if (phase !== 'running') { clearInterval(intervalRef.current); return }
    intervalRef.current = setInterval(() => {
      setRemaining(r => {
        if (r <= 1) {
          clearInterval(intervalRef.current)
          play('levelup')
          setPhase('done')
          if (mode === 'focus') {
            const next = completed + 1
            setCompleted(next)
            try { localStorage.setItem('da_pomodoro_count', String(next)) } catch {}
          }
          return 0
        }
        return r - 1
      })
    }, 1000)
    return () => clearInterval(intervalRef.current)
  }, [phase, mode, completed, play])

  useEffect(() => { reset() }, [mode])

  const format = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
  const pct = mode ? ((MODES[mode].minutes * 60 - remaining) / (MODES[mode].minutes * 60)) * 100 : 0

  return (
    <div className="glass-premium" style={{ padding: 24, borderRadius: 20, maxWidth: 380, margin: '0 auto', textAlign: 'center' }}>
      <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 12 }}>ג±ן¸ ׳˜׳›׳ ׳™׳§׳× ׳₪׳•׳׳•׳“׳•׳¨׳•</h3>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 16 }}>
        {Object.entries(MODES).map(([k, v]) => (
          <button
            key={k}
            onClick={() => setMode(k)}
            style={{
              padding: '6px 12px', borderRadius: 10, border: '1px solid var(--border)',
              background: mode === k ? v.color : 'var(--surface)', color: mode === k ? '#fff' : 'var(--text-secondary)',
              fontSize: 12, fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s',
            }}
          >
            {v.label}
          </button>
        ))}
      </div>
      <div style={{ fontSize: 56, fontWeight: 800, fontVariantNumeric: 'tabular-nums', marginBottom: 8, color: MODES[mode].color }}>
        {format(remaining)}
      </div>
      <div style={{ width: '100%', height: 6, background: 'var(--surface)', borderRadius: 3, overflow: 'hidden', marginBottom: 16 }}>
        <div style={{ width: `${pct}%`, height: '100%', background: MODES[mode].color, borderRadius: 3, transition: 'width 1s linear' }} />
      </div>
      {phase === 'idle' && <button className="hero-cta" onClick={start}>׳”׳×׳—׳</button>}
      {phase === 'running' && (
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <button className="hero-cta" style={{ fontSize: 14, padding: '10px 24px' }} onClick={stop}>׳¢׳¦׳•׳¨</button>
          <button className="hero-cta" style={{ fontSize: 14, padding: '10px 24px', background: 'transparent', border: '1px solid var(--border)' }} onClick={reset}>׳׳₪׳¡</button>
        </div>
      )}
      {phase === 'done' && (
        <div>
          <p style={{ fontSize: 16, fontWeight: 700, marginBottom: 12, color: '#00C853' }}>ג… ׳”׳•׳©׳׳!</p>
          <button className="hero-cta" style={{ fontSize: 14, padding: '10px 24px' }} onClick={() => setMode(mode === 'focus' ? 'short' : 'focus')}>{mode === 'focus' ? '׳”׳₪׳¡׳§׳” ׳§׳¦׳¨׳”' : '׳¨׳™׳›׳•׳–'}</button>
        </div>
      )}
      <div style={{ marginTop: 16, fontSize: 13, color: 'var(--text-muted)' }}>׳₪׳•׳׳•׳“׳•׳¨׳• ׳”׳•׳©׳׳׳•: {completed}</div>
    </div>
  )
}
