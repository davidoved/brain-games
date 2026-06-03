import { useState } from 'react'

function makeSequence() {
  const rules = ['+2', '+3', 'ֳ—2', 'ֳ—2+1', 'גˆ’1']
  const rule = rules[Math.floor(Math.random() * rules.length)]
  const start = Math.floor(Math.random() * 5) + 1
  const seq = [start]
  for (let i = 1; i < 5; i++) {
    const prev = seq[i - 1]
    let next = prev
    if (rule === '+2') next = prev + 2
    else if (rule === '+3') next = prev + 3
    else if (rule === 'ֳ—2') next = prev * 2
    else if (rule === 'ֳ—2+1') next = prev * 2 + 1
    else if (rule === 'גˆ’1') next = prev - 1
    seq.push(next)
  }
  const hidden = Math.floor(Math.random() * 3) + 2
  return { seq, hidden, answer: seq[hidden], options: [seq[hidden], seq[hidden] + 2, seq[hidden] - 2, seq[hidden] + 1].sort(() => Math.random() - 0.5) }
}

function BrainSequenceLogic() {
  const [round, setRound] = useState(0)
  const [problem, setProblem] = useState(() => makeSequence())
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState(false)
  const [selected, setSelected] = useState(null)
  const total = 8

  const pick = (opt) => {
    if (answered) return
    setSelected(opt)
    setAnswered(true)
    if (opt === problem.answer) setScore(s => s + 1)
  }

  const next = () => {
    if (round + 1 >= total) {
      setRound(total)
    } else {
      setRound(r => r + 1)
      setProblem(makeSequence())
      setAnswered(false)
      setSelected(null)
    }
  }

  const reset = () => {
    setRound(0)
    setProblem(makeSequence())
    setScore(0)
    setAnswered(false)
    setSelected(null)
  }

  if (round >= total) {
    const pct = Math.round((score / total) * 100)
    return (
      <div style={{ textAlign: 'center', padding: '10px 0' }}>
        <div style={{ fontSize: 36, marginBottom: 8 }}>נ“</div>
        <div style={{ fontSize: 24, fontWeight: 800, color: pct >= 60 ? '#00c853' : '#ffc107', marginBottom: 6 }}>{score}/{total}</div>
        <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>
          {pct >= 80 ? '׳—׳©׳™׳‘׳” ׳׳•׳’׳™׳× ׳׳¢׳•׳׳”!' : pct >= 50 ? '׳׳•׳— ׳׳•׳’׳™ ׳‘׳¡׳“׳¨' : '׳×׳¨׳’׳ ׳¢׳•׳“ ׳“׳₪׳•׳¡׳™׳!'}
        </div>
        <button onClick={reset} className="restart-btn" style={{ fontSize: 12 }}>׳ ׳¡׳” ׳©׳•׳‘</button>
      </div>
    )
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>׳¡׳™׳‘׳•׳‘ {round + 1}/{total}</div>
        <div style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 700 }}>{score} ׳ ׳›׳•׳ ׳•׳×</div>
      </div>

      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 14 }}>
        {problem.seq.map((n, i) => (
          <div key={`seq-${i}`} style={{
            width: 40, height: 44, borderRadius: 10,
            background: i === problem.hidden ? 'rgba(46, 196, 182,0.1)' : 'rgba(255,255,255,0.03)',
            border: `1px solid ${i === problem.hidden ? 'var(--primary)40' : 'rgba(255,255,255,0.1)'}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18, fontWeight: 700,
            color: i === problem.hidden ? 'var(--primary)' : 'var(--text)',
          }}>
            {i === problem.hidden ? '?' : n}
          </div>
        ))}
      </div>

      <div style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', marginBottom: 10 }}>׳׳¦׳ ׳׳× ׳”׳“׳₪׳•׳¡:</div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
        {problem.options.map((opt, i) => {
          const isCorrect = opt === problem.answer
          const isSelected = opt === selected
          return (
            <button
              key={`opt-${i}`}
              onClick={() => pick(opt)}
              disabled={answered}
              className="restart-btn"
              style={{
                fontSize: 16,
                background: answered && isCorrect ? 'rgba(0,200,83,0.1)' : answered && isSelected && !isCorrect ? 'rgba(244,67,54,0.1)' : undefined,
                color: answered && isCorrect ? '#00c853' : answered && isSelected && !isCorrect ? '#f44336' : undefined,
                border: answered && isCorrect ? '1px solid #00c85340' : answered && isSelected && !isCorrect ? '1px solid #f4433640' : undefined,
              }}
            >{opt}</button>
          )
        })}
      </div>

      {answered && (
        <div style={{ textAlign: 'center', marginTop: 10 }}>
          <button onClick={next} className="restart-btn" style={{ fontSize: 12 }}>
            {round + 1 >= total ? '׳¡׳™׳•׳' : '׳”׳‘׳ ג'}
          </button>
        </div>
      )}
    </div>
  )
}

export default BrainSequenceLogic
