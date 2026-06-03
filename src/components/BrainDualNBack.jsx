import { useState, useCallback } from 'react'

const SHAPES = ['ג—†', 'ג—', 'ג–²', 'ג– ']
const COLORS = ['#2ec4b6', '#a855f7', '#00c853', '#ffc107']

function randomItem() {
  return {
    shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
  }
}

function BrainDualNBack() {
  const [phase, setPhase] = useState('idle')
  const [n, setN] = useState(1)
  const [sequence, setSequence] = useState([])
  const [idx, setIdx] = useState(0)
  const [matches, setMatches] = useState(0)
  const [totalMatches, setTotalMatches] = useState(0)
  const [score, setScore] = useState(0)
  const [showItem, setShowItem] = useState(null)

  const generateSequence = useCallback((len) => {
    const seq = [randomItem()]
    for (let i = 1; i < len; i++) {
      let item = randomItem()
      if (Math.random() < 0.3 && i >= n) {
        item = { ...seq[i - n] }
      }
      seq.push(item)
    }
    return seq
  }, [n])

  const start = () => {
    const seq = generateSequence(15)
    setSequence(seq)
    setIdx(0)
    setMatches(0)
    setTotalMatches(0)
    setScore(0)
    setPhase('playing')
    setShowItem(seq[0])
  }

  const checkMatch = (type) => {
    if (phase !== 'playing' || idx < n) return
    const current = sequence[idx]
    const back = sequence[idx - n]
    const isMatch = type === 'position'
      ? current.shape === back.shape
      : current.color === back.color
    if (isMatch) {
      setMatches(m => m + 1)
      setScore(s => s + 10)
    }
    setTotalMatches(t => t + 1)
    advance()
  }

  const advance = () => {
    const next = idx + 1
    if (next >= sequence.length) {
      setPhase('done')
    } else {
      setIdx(next)
      setShowItem(sequence[next])
    }
  }

  const nextRound = () => {
    setN(n => n + 1)
    setPhase('idle')
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div style={{ fontSize: 14, fontWeight: 700 }}>Dual N-Back (n={n})</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>׳ ׳§׳•׳“׳•׳×: {score}</div>
      </div>

      {phase === 'idle' && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 14 }}>
            ׳–׳›׳•׳¨ ׳¦׳•׳¨׳” ׳•׳¦׳‘׳¢ ׳-{n} ׳©׳׳‘׳™׳ ׳׳—׳•׳¨׳”. Dual N-Back ׳”׳•׳ "׳׳™׳׳•׳ ׳”׳׳•׳— ׳”׳›׳™ ׳׳₪׳§׳˜׳™׳‘׳™" ׳׳₪׳™ ׳׳—׳§׳¨׳™׳.
          </div>
          <button onClick={start} className="restart-btn" style={{ fontSize: 13 }}>׳”׳×׳—׳</button>
        </div>
      )}

      {phase === 'playing' && showItem && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 40, color: showItem.color, marginBottom: 16, minHeight: 50 }}>
            {showItem.shape}
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 10 }}>
            {idx + 1}/15 ג€” ׳”׳׳ ׳–׳” ׳×׳•׳׳ ׳-{n} ׳©׳׳‘׳™׳ ׳׳—׳•׳¨׳”?
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
            <button onClick={() => checkMatch('position')} className="restart-btn" style={{ fontSize: 12 }}>
              ׳¦׳•׳¨׳” ׳–׳”׳”
            </button>
            <button onClick={() => checkMatch('color')} className="restart-btn" style={{ fontSize: 12 }}>
              ׳¦׳‘׳¢ ׳–׳”׳”
            </button>
            <button onClick={advance} className="restart-btn" style={{ fontSize: 12, background: 'rgba(255,255,255,0.08)' }}>
              ׳©׳•׳ ׳”
            </button>
          </div>
        </div>
      )}

      {phase === 'done' && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>נ§ </div>
          <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--primary)', marginBottom: 6 }}>
            {matches}/{totalMatches} ׳–׳™׳”׳•׳™׳™׳ ׳ ׳›׳•׳ ׳™׳
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 8 }}>
            ׳ ׳§׳•׳“׳•׳×: {score}
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12, lineHeight: 1.5 }}>
            ׳׳—׳§׳¨׳™׳ ׳׳¨׳׳™׳ ׳©-Dual N-Back ׳׳©׳₪׳¨ ׳׳× ׳–׳™׳›׳¨׳•׳ ׳”׳¢׳‘׳•׳“׳” ׳•׳׳× IQ ׳”׳ ׳•׳–׳׳™.
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
            <button onClick={start} className="restart-btn" style={{ fontSize: 12 }}>׳©׳—׳§ ׳©׳•׳‘ (n={n})</button>
            <button onClick={nextRound} className="restart-btn" style={{ fontSize: 12 }}>׳¢׳׳” ׳-n={n + 1} ג</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default BrainDualNBack
