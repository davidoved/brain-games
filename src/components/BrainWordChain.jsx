import { useState } from 'react'

const PAIRS = [
  { left: ['׳©׳׳©', '׳׳•׳¨', '׳—׳•׳'], right: ['׳™׳¨׳—', '׳¦׳', '׳§׳•׳¨'], target: '׳™׳¨׳—', hint: '׳”׳”׳₪׳ ׳-׳©׳׳©' },
  { left: ['׳׳™׳', '׳׳©', '׳׳•׳•׳™׳¨'], right: ['׳׳“׳׳”', '׳§׳¨׳—', '׳¨׳•׳—'], target: '׳׳“׳׳”', hint: '׳׳—׳“ ׳-4 ׳”׳™׳¡׳•׳“׳•׳×' },
  { left: ['׳’׳“׳•׳', '׳§׳˜׳', '׳¢׳ ׳§'], right: ['׳§׳˜׳ ׳˜׳', '׳¢׳¦׳•׳', '׳׳™׳ ׳™'], target: '׳¢׳¦׳•׳', hint: '׳’׳“׳•׳ ׳׳׳•׳“' },
  { left: ['׳׳”׳¨', '׳׳׳˜', '׳׳™׳“'], right: ['׳׳™׳˜׳™', '׳׳™׳™׳“׳™', '׳׳׳•׳—׳¨'], target: '׳׳™׳™׳“׳™', hint: '׳‘׳׳•׳×׳• ׳¨׳’׳¢' },
  { left: ['׳©׳׳—', '׳¢׳¦׳•׳‘', '׳׳¨׳•׳’׳©'], right: ['׳©׳׳—׳”', '׳“׳׳’׳”', '׳¢׳¦׳‘'], target: '׳“׳׳’׳”', hint: '׳”׳¨׳’׳©׳” ׳©׳ ׳—׳•׳¡׳¨ ׳©׳§׳˜' },
]

function BrainWordChain() {
  const [idx, setIdx] = useState(0)
  const [selected, setSelected] = useState(null)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [done, setDone] = useState(false)

  const q = PAIRS[idx]

  const pick = (word) => {
    if (selected) return
    setSelected(word)
    if (word === q.target) {
      setScore(s => s + 1)
      setStreak(s => s + 1)
    } else {
      setStreak(0)
    }
  }

  const next = () => {
    if (idx + 1 >= PAIRS.length) {
      setDone(true)
    } else {
      setIdx(idx + 1)
      setSelected(null)
    }
  }

  const reset = () => {
    setIdx(0)
    setSelected(null)
    setScore(0)
    setStreak(0)
    setDone(false)
  }

  if (done) {
    const pct = Math.round((score / PAIRS.length) * 100)
    return (
      <div style={{ textAlign: 'center', padding: '10px 0' }}>
        <div style={{ fontSize: 36, marginBottom: 8 }}>{pct >= 60 ? 'נ”—' : 'נ§©'}</div>
        <div style={{ fontSize: 24, fontWeight: 800, color: pct >= 60 ? '#00c853' : '#ffc107', marginBottom: 6 }}>
          {score}/{PAIRS.length}
        </div>
        <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>
          {pct >= 80 ? '׳§׳©׳¨׳™׳ ׳¡׳׳ ׳˜׳™׳™׳ ׳׳¦׳•׳™׳ ׳™׳!' : pct >= 60 ? '׳׳ ׳¨׳¢!' : '׳×׳¨׳’׳ ׳¢׳•׳“ ׳§׳©׳¨׳™׳ ׳׳™׳׳•׳׳™׳™׳!'}
        </div>
        <button onClick={reset} className="restart-btn" style={{ fontSize: 12 }}>׳ ׳¡׳” ׳©׳•׳‘</button>
      </div>
    )
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>׳©׳׳׳” {idx + 1}/{PAIRS.length}</div>
        <div style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 700 }}>{score} ׳ ׳›׳•׳ ׳•׳× ֲ· ׳¨׳¦׳£ {streak}</div>
      </div>

      <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12, textAlign: 'center' }}>
        נ’¡ {q.hint}
      </div>

      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginBottom: 12 }}>
        {q.left.map(w => (
          <div key={w} style={{
            padding: '8px 14px', borderRadius: 10,
            background: 'rgba(46, 196, 182,0.08)',
            border: '1px solid rgba(46, 196, 182,0.2)',
            fontSize: 13, color: 'var(--primary)',
          }}>{w}</div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
        {q.right.map(w => {
          const isCorrect = w === q.target
          const showResult = selected !== null
          return (
            <button
              key={w}
              onClick={() => pick(w)}
              disabled={selected !== null}
              className="restart-btn"
              style={{
                padding: '8px 14px',
                fontSize: 13,
                background: showResult && isCorrect ? 'rgba(0,200,83,0.15)' : showResult && w === selected && !isCorrect ? 'rgba(244,67,54,0.15)' : undefined,
                color: showResult && isCorrect ? '#00c853' : showResult && w === selected && !isCorrect ? '#f44336' : undefined,
                border: showResult && isCorrect ? '1px solid #00c85340' : showResult && w === selected && !isCorrect ? '1px solid #f4433640' : undefined,
              }}
            >
              {showResult && isCorrect && 'ג“ '} {w} {showResult && w === selected && !isCorrect && ' ג•'}
            </button>
          )
        })}
      </div>

      {selected && (
        <div style={{ textAlign: 'center', marginTop: 12 }}>
          <button onClick={next} className="restart-btn" style={{ fontSize: 12 }}>
            {idx + 1 >= PAIRS.length ? '׳¡׳™׳•׳' : '׳”׳‘׳ ג'}
          </button>
        </div>
      )}
    </div>
  )
}

export default BrainWordChain
