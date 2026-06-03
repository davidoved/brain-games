import { useState } from 'react'

const TRIVIA = [
  { q: '׳›׳׳” ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳™׳© ׳‘׳׳•׳— ׳”׳׳ ׳•׳©׳™?', options: ['86 ׳׳™׳׳™׳׳¨׳“', '100 ׳׳™׳׳™׳׳¨׳“', '50 ׳׳™׳׳™׳׳¨׳“', '200 ׳׳™׳׳™׳׳¨׳“'], correct: 0, fact: '86 ׳׳™׳׳™׳׳¨׳“ ג€” ׳•׳›׳ ׳׳—׳“ ׳׳×׳—׳‘׳¨ ׳׳¢׳“ 10,000 ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳׳—׳¨׳™׳!' },
  { q: '׳׳”׳™ ׳׳”׳™׳¨׳•׳× ׳”׳׳•׳× ׳”׳¢׳¦׳‘׳™ ׳”׳׳׳•׳¦׳¢׳×?', options: ['120 ׳§׳"׳©', '400 ׳§׳"׳©', '50 ׳§׳"׳©', '800 ׳§׳"׳©'], correct: 1, fact: '׳¢׳“ 400 ׳§׳"׳© ג€” ׳׳‘׳ ׳׳¦׳•׳× ׳׳•׳׳™׳›׳•׳× ׳—׳©׳׳ ׳׳™׳˜׳™ ׳™׳•׳×׳¨ ׳¢׳•׳‘׳¨׳•׳× ׳‘׳׳”׳™׳¨׳•׳× ׳ ׳׳•׳›׳” ׳™׳•׳×׳¨.' },
  { q: '׳›׳׳” ׳׳—׳•׳– ׳׳”׳׳•׳— ׳¢׳•׳¡׳§ ׳‘׳¨׳׳™׳™׳”?', options: ['10%', '20%', '30%', '50%'], correct: 2, fact: '30%! ׳׳ ׳”׳™׳” ׳—׳‘׳¨, ׳–׳” ׳”׳™׳” ׳”׳—׳‘׳¨ ׳©׳×׳׳™׳“ ׳׳¡׳×׳›׳.' },
  { q: '׳׳”׳• BDNF?', options: ['׳—׳׳‘׳•׳ ׳’׳“׳™׳׳” ׳׳•׳—׳™', '׳”׳•׳¨׳׳•׳ ׳©׳™׳ ׳”', '׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨', '׳×׳ ׳¢׳¦׳‘'], correct: 0, fact: 'Brain-Derived Neurotrophic Factor ג€” "׳“׳©׳ ׳׳׳•׳—". ׳׳×׳’׳‘׳¨ ׳‘׳׳™׳¨׳•׳‘׳™ ׳•׳׳׳™׳“׳”.' },
  { q: '׳›׳׳” ׳׳™׳׳™׳•׳ ׳™׳ ׳©׳ ׳¡׳™׳ ׳₪׳¡׳•׳× ׳™׳© ׳‘׳׳•׳—?', options: ['100', '500', '1,000', '100,000'], correct: 3, fact: '100 ׳˜׳¨׳™׳׳™׳•׳ (100,000 ׳׳™׳׳™׳׳¨׳“) ׳¡׳™׳ ׳₪׳¡׳•׳×! ׳™׳•׳×׳¨ ׳—׳™׳‘׳•׳¨׳™׳ ׳׳›׳•׳›׳‘׳™׳ ׳‘׳’׳׳§׳¡׳™׳”.' },
  { q: '׳׳” ׳§׳•׳¨׳” ׳׳׳•׳— ׳‘׳©׳™׳ ׳”?', options: ['׳ ׳›׳‘׳”', '׳׳×׳ ׳§׳” ׳׳¨׳¢׳׳ ׳™׳', '׳’׳“׳ ׳‘׳’׳•׳“׳', '׳׳ ׳§׳•׳¨׳” ׳›׳׳•׳'], correct: 1, fact: '׳׳¢׳¨׳›׳× ׳”-glymphatic ׳ ׳™׳§׳•׳–׳™׳× ׳₪׳•׳¢׳׳× ׳¨׳§ ׳‘׳©׳™׳ ׳” ג€” ׳׳¡׳™׳¨׳” ׳¨׳¢׳׳ ׳™׳ ׳›׳•׳׳ beta-amyloid.' },
]

function BrainNeuroTrivia() {
  const [idx, setIdx] = useState(0)
  const [answered, setAnswered] = useState(false)
  const [selected, setSelected] = useState(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)

  const q = TRIVIA[idx]

  const pick = (i) => {
    if (answered) return
    setSelected(i)
    setAnswered(true)
    if (i === q.correct) setScore(s => s + 1)
  }

  const next = () => {
    if (idx + 1 >= TRIVIA.length) {
      setDone(true)
    } else {
      setIdx(idx + 1)
      setAnswered(false)
      setSelected(null)
    }
  }

  const reset = () => {
    setIdx(0)
    setAnswered(false)
    setSelected(null)
    setScore(0)
    setDone(false)
  }

  if (done) {
    const pct = Math.round((score / TRIVIA.length) * 100)
    return (
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 36, marginBottom: 8 }}>{pct >= 60 ? 'נ§ ' : 'נ₪¯'}</div>
        <div style={{ fontSize: 24, fontWeight: 800, color: pct >= 60 ? '#00c853' : '#ffc107', marginBottom: 6 }}>{score}/{TRIVIA.length}</div>
        <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>
          {pct >= 80 ? '׳׳•׳׳—׳” ׳ ׳•׳™׳¨׳•׳׳•׳’׳™!' : pct >= 60 ? '׳™׳•׳“׳¢ ׳“׳‘׳¨ ׳׳• ׳©׳ ׳™׳™׳!' : '׳–׳׳ ׳׳׳׳•׳“ ׳¢׳•׳“ ׳¢׳ ׳”׳׳•׳—!'}
        </div>
        <button onClick={reset} className="restart-btn" style={{ fontSize: 12 }}>׳ ׳¡׳” ׳©׳•׳‘</button>
      </div>
    )
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>׳©׳׳׳” {idx + 1}/{TRIVIA.length}</div>
        <div style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 700 }}>{score} ׳ ׳›׳•׳ ׳•׳×</div>
      </div>
      <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 12, textAlign: 'center', lineHeight: 1.5 }}>{q.q}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 10 }}>
        {q.options.map((opt, i) => {
          const isCorrect = i === q.correct
          const isSelected = i === selected
          return (
            <button
              key={opt}
              onClick={() => pick(i)}
              disabled={answered}
              className="restart-btn"
              style={{
                textAlign: 'right', direction: 'rtl',
                fontSize: 13,
                background: answered && isCorrect ? 'rgba(0,200,83,0.1)' : answered && isSelected && !isCorrect ? 'rgba(244,67,54,0.1)' : undefined,
                color: answered && isCorrect ? '#00c853' : answered && isSelected && !isCorrect ? '#f44336' : undefined,
                border: answered && isCorrect ? '1px solid #00c85340' : answered && isSelected && !isCorrect ? '1px solid #f4433640' : undefined,
                opacity: answered && !isCorrect && !isSelected ? 0.5 : 1,
              }}
            >
              {answered && isCorrect && 'ג“ '}{opt}{answered && isSelected && !isCorrect && ' ג•'}
            </button>
          )
        })}
      </div>
      {answered && (
        <div style={{ padding: '10px 12px', borderRadius: 10, background: 'rgba(46, 196, 182,0.06)', border: '1px solid rgba(46, 196, 182,0.15)' }}>
          <div style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 700, marginBottom: 4 }}>נ’¡ ׳¢׳•׳‘׳“׳”:</div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{q.fact}</div>
          <button onClick={next} className="restart-btn" style={{ marginTop: 8, fontSize: 12 }}>{idx + 1 >= TRIVIA.length ? '׳¡׳™׳•׳' : '׳”׳‘׳ ג'}</button>
        </div>
      )}
    </div>
  )
}

export default BrainNeuroTrivia
