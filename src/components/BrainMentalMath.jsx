import { useState, useCallback } from 'react'

function rand(max) { return Math.floor(Math.random() * max) + 1 }

function makeProblem() {
  const ops = ['+', '-', '*']
  const op = ops[Math.floor(Math.random() * ops.length)]
  let a = rand(20), b = rand(10)
  if (op === '-') { if (a < b) [a, b] = [b, a] }
  if (op === '*') { a = rand(12); b = rand(12) }
  const ans = op === '+' ? a + b : op === '-' ? a - b : a * b
  return { text: `${a} ${op} ${b}`, ans }
}

function BrainMentalMath() {
  const [problem, setProblem] = useState(() => makeProblem())
  const [input, setInput] = useState('')
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(() => {
    try { return Number.parseInt(localStorage.getItem('brain_math_streak') || '0') } catch { return 0 }
  })
  const [feedback, setFeedback] = useState(null)

  const submit = useCallback(() => {
    const val = Number.parseInt(input)
    if (Number.isNaN(val)) return
    if (val === problem.ans) {
      const newStreak = streak + 1
      setStreak(newStreak)
      setScore(s => s + 1 + Math.floor(newStreak / 3))
      if (newStreak > bestStreak) {
        setBestStreak(newStreak)
        localStorage.setItem('brain_math_streak', String(newStreak))
      }
      setFeedback('correct')
    } else {
      setStreak(0)
      setFeedback('wrong')
    }
    setInput('')
    setTimeout(() => {
      setProblem(makeProblem())
      setFeedback(null)
    }, 600)
  }, [input, problem, streak, bestStreak])

  const handleKey = (e) => { if (e.key === 'Enter') submit() }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div style={{ fontSize: 14, fontWeight: 700 }}>׳—׳©׳‘׳•׳ ׳׳”׳™׳¨</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>׳¨׳¦׳£: {streak} ֲ· ׳©׳™׳: {bestStreak} ֲ· ׳ ׳§׳•׳“׳•׳×: {score}</div>
      </div>

      <div style={{ textAlign: 'center', marginBottom: 12 }}>
        <div style={{
          fontSize: 28, fontWeight: 800, color: feedback === 'correct' ? '#00c853' : feedback === 'wrong' ? '#f44336' : 'var(--primary)',
          transition: 'color 0.2s ease',
          minHeight: 40,
        }}>
          {problem.text} = ?
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
        <input
          type="number"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="׳×׳©׳•׳‘׳”"
          style={{
            flex: 1, padding: '10px 14px', borderRadius: 10,
            border: '1px solid rgba(255,255,255,0.1)',
            background: 'rgba(255,255,255,0.03)',
            color: 'var(--text)',
            fontSize: 16, fontFamily: 'inherit',
            outline: 'none',
            textAlign: 'center',
          }}
          autoFocus
        />
        <button onClick={submit} className="restart-btn" style={{ fontSize: 14 }}>׳‘׳“׳•׳§</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
        {[-3,-2,-1,0,1,2,3,4,5,6,7,8,9].map(n => (
          <button key={n} onClick={() => setInput(v => v + String(n))} className="restart-btn" style={{ padding: '8px 0', fontSize: 14, minWidth: 0 }}>
            {n >= 0 ? n : `גˆ’${Math.abs(n)}`}
          </button>
        ))}
        <button onClick={() => setInput('')} className="restart-btn" style={{ padding: '8px 0', fontSize: 12, minWidth: 0, background: 'rgba(255,255,255,0.08)' }}>׳ ׳§׳”</button>
      </div>
    </div>
  )
}

export default BrainMentalMath
