import { useState } from 'react'

const SHAPES = ['ג—†', 'ג—', 'ג–²', 'ג– ', 'ג˜…']
const COLORS = ['#2ec4b6', '#a855f7', '#00c853', '#ffc107', '#f44336']

function generatePattern(len) {
  const p = []
  for (let i = 0; i < len; i++) {
    p.push({
      shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    })
  }
  return p
}

function patternsEqual(a, b) {
  if (a.length !== b.length) return false
  return a.every((item, i) => item.shape === b[i].shape && item.color === b[i].color)
}

function BrainPatternMatch() {
  const [phase, setPhase] = useState('idle')
  const [pattern, setPattern] = useState([])
  const [userPattern, setUserPattern] = useState([])
  const [level, setLevel] = useState(3)
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(() => {
    try { return Number.parseInt(localStorage.getItem('brain_pm_streak') || '0') } catch { return 0 }
  })

  const start = () => {
    const p = generatePattern(level)
    setPattern(p)
    setUserPattern([])
    setPhase('show')
    setTimeout(() => setPhase('input'), level * 600 + 500)
  }

  const addShape = (shape, color) => {
    if (phase !== 'input') return
    const next = [...userPattern, { shape, color }]
    setUserPattern(next)
    if (next.length === pattern.length) {
      if (patternsEqual(next, pattern)) {
        setPhase('correct')
        const newStreak = streak + 1
        setStreak(newStreak)
        if (newStreak > bestStreak) {
          setBestStreak(newStreak)
          localStorage.setItem('brain_pm_streak', String(newStreak))
        }
        if (newStreak % 3 === 0) setLevel(l => l + 1)
      } else {
        setPhase('wrong')
        setStreak(0)
      }
    }
  }

  const reset = () => {
    setPhase('idle')
    setPattern([])
    setUserPattern([])
    setLevel(3)
    setStreak(0)
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>׳–׳™׳”׳•׳™ ׳“׳₪׳•׳¡׳™׳</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>׳¨׳׳” {level} ֲ· ׳¨׳¦׳£: {streak} ֲ· ׳©׳™׳: {bestStreak}</div>
        </div>
        <div style={{ fontSize: 20 }}>נ”®</div>
      </div>

      {phase === 'idle' && (
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 14 }}>
            ׳–׳›׳•׳¨ ׳׳× ׳”׳“׳₪׳•׳¡ ׳”׳¦׳‘׳¢׳•׳ ׳™ ׳•׳©׳—׳–׳¨ ׳׳•׳×׳•.
          </div>
          <button onClick={start} className="restart-btn" style={{ fontSize: 13 }}>׳”׳×׳—׳</button>
        </div>
      )}

      {phase === 'show' && (
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 10 }}>׳–׳›׳•׳¨ ׳׳× ׳”׳“׳₪׳•׳¡:</div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            {pattern.map((item, i) => (
              <div key={i} style={{ fontSize: 32, color: item.color, animation: `fadeIn 0.3s ease ${i * 0.1}s both` }}>
                {item.shape}
              </div>
            ))}
          </div>
        </div>
      )}

      {phase === 'input' && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 10 }}>׳‘׳ ׳” ׳׳× ׳”׳“׳₪׳•׳¡:</div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 16, minHeight: 40 }}>
            {userPattern.map((item, i) => (
              <div key={i} style={{ fontSize: 28, color: item.color }}>{item.shape}</div>
            ))}
            {Array.from({ length: pattern.length - userPattern.length }).map((_, i) => (
              <div key={`empty-${i}`} style={{ width: 28, height: 28, borderRadius: 6, border: '1px dashed rgba(255,255,255,0.15)' }} />
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6, maxWidth: 240, margin: '0 auto' }}>
            {SHAPES.map((shape, si) =>
              COLORS.map((color, ci) => (
                <button
                  key={`${si}-${ci}`}
                  onClick={() => addShape(shape, color)}
                  className="restart-btn"
                  style={{ padding: '8px 0', fontSize: 20, minWidth: 0, color }}
                >
                  {shape}
                </button>
              ))
            )}
          </div>
        </div>
      )}

      {phase === 'correct' && (
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>ג…</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#00c853', marginBottom: 6 }}>׳ ׳›׳•׳! ׳¨׳¦׳£: {streak}</div>
          <button onClick={start} className="restart-btn" style={{ fontSize: 13 }}>׳”׳‘׳ ג</button>
        </div>
      )}

      {phase === 'wrong' && (
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>ג</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#f44336', marginBottom: 6 }}>׳˜׳¢׳•׳× ג€” ׳”׳¨׳¦׳£ ׳׳•׳₪׳¡</div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>
            ׳”׳“׳₪׳•׳¡ ׳”׳™׳”: {pattern.map((p, i) => <span key={i} style={{ color: p.color, margin: '0 2px' }}>{p.shape}</span>)}
          </div>
          <button onClick={reset} className="restart-btn" style={{ fontSize: 13 }}>׳”׳×׳—׳ ׳׳—׳“׳©</button>
        </div>
      )}
    </div>
  )
}

export default BrainPatternMatch
