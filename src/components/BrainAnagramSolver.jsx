import { useState } from 'react'

const WORDS = [
  { word: '׳׳•׳—', scrambled: '׳—׳•׳' },
  { word: '׳–׳™׳›׳¨׳•׳', scrambled: '׳¨׳ ׳•׳›׳™׳–' },
  { word: '׳¨׳™׳›׳•׳–', scrambled: '׳–׳•׳›׳¨׳™' },
  { word: '׳—׳©׳™׳‘׳”', scrambled: '׳”׳‘׳™׳©׳—' },
  { word: '׳ ׳•׳™׳¨׳•׳', scrambled: '׳¨׳ ׳™׳•׳ ׳•' },
  { word: '׳׳׳™׳“׳”', scrambled: '׳“׳׳™׳׳”' },
  { word: '׳×׳•׳“׳¢׳”', scrambled: '׳¢׳”׳“׳•׳×' },
  { word: '׳׳™׳ ׳˜׳׳™׳’׳ ׳¦׳™׳”', scrambled: '׳”׳¦׳ ׳’׳™׳׳˜׳ ׳™׳' },
]

function shuffleArray(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function BrainAnagramSolver() {
  const [idx, setIdx] = useState(0)
  const [letters, setLetters] = useState(() => shuffleArray(WORDS[0].word.split('')))
  const [selected, setSelected] = useState([])
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)

  const current = WORDS[idx]
  const answer = selected.join('')

  const pick = (i) => {
    if (selected.includes(i)) return
    const next = [...selected, i]
    setSelected(next)
    if (next.length === current.word.length) {
      const guess = next.map(j => letters[j]).join('')
      if (guess === current.word) {
        setScore(s => s + 1)
        setTimeout(() => {
          if (idx + 1 >= WORDS.length) {
            setDone(true)
          } else {
            setIdx(idx + 1)
            setLetters(shuffleArray(WORDS[idx + 1].word.split('')))
            setSelected([])
          }
        }, 400)
      } else {
        setTimeout(() => setSelected([]), 500)
      }
    }
  }

  const reset = () => {
    setIdx(0)
    setLetters(shuffleArray(WORDS[0].word.split('')))
    setSelected([])
    setScore(0)
    setDone(false)
  }

  if (done) {
    const pct = Math.round((score / WORDS.length) * 100)
    return (
      <div style={{ textAlign: 'center', padding: '10px 0' }}>
        <div style={{ fontSize: 36, marginBottom: 8 }}>נ”₪</div>
        <div style={{ fontSize: 24, fontWeight: 800, color: pct >= 60 ? '#00c853' : '#ffc107', marginBottom: 6 }}>
          {score}/{WORDS.length}
        </div>
        <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>
          {pct >= 80 ? '׳׳•׳— ׳׳©׳•׳ ׳™ ׳׳¢׳•׳׳”!' : pct >= 50 ? '׳׳ ׳¨׳¢!' : '׳×׳¨׳’׳ ׳¢׳•׳“ ׳׳ ׳’׳¨׳׳•׳×!'}
        </div>
        <button onClick={reset} className="restart-btn" style={{ fontSize: 12 }}>׳ ׳¡׳” ׳©׳•׳‘</button>
      </div>
    )
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>׳׳™׳׳” {idx + 1}/{WORDS.length}</div>
        <div style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 700 }}>{score} ׳ ׳›׳•׳ ׳•׳×</div>
      </div>

      <div style={{ display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 12, minHeight: 40 }}>
        {selected.map((si, i) => (
          <div key={`sel-${i}`} style={{
            width: 34, height: 40, borderRadius: 8,
            background: 'var(--primary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18, fontWeight: 800, color: '#000',
          }}>{letters[si]}</div>
        ))}
        {Array.from({ length: current.word.length - selected.length }).map((_, i) => (
          <div key={`empty-${i}`} style={{
            width: 34, height: 40, borderRadius: 8,
            border: '1px dashed rgba(255,255,255,0.15)',
            background: 'rgba(255,255,255,0.02)',
          }} />
        ))}
      </div>

      <div style={{ display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 10 }}>
        {letters.map((l, i) => {
          const used = selected.includes(i)
          return (
            <button
              key={`ltr-${i}`}
              onClick={() => pick(i)}
              disabled={used}
              className="restart-btn"
              style={{
                width: 36, height: 40, padding: 0,
                fontSize: 18, minWidth: 0,
                opacity: used ? 0.3 : 1,
              }}
            >{l}</button>
          )
        })}
      </div>

      <div style={{ textAlign: 'center' }}>
        <button onClick={() => setSelected([])} className="restart-btn" style={{ fontSize: 11, background: 'rgba(255,255,255,0.08)' }}>׳ ׳§׳”</button>
      </div>
    </div>
  )
}

export default BrainAnagramSolver
