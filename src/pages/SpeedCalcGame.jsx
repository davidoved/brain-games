import { useEffect, useRef, useState } from 'react'
import { useAudio } from '../hooks/useAudio'
import BrainTip from '../components/BrainTip'

function makeProblem(difficulty) {
  let a, b, op, ans
  if (difficulty === 1) {
    op = Math.random() > 0.5 ? '+' : '-'
    a = Math.floor(Math.random() * 20) + 1
    b = Math.floor(Math.random() * 20) + 1
    if (op === '-' && a < b) [a, b] = [b, a]
    ans = op === '+' ? a + b : a - b
  } else if (difficulty === 2) {
    op = ['+', '-', '*'][Math.floor(Math.random() * 3)]
    a = Math.floor(Math.random() * 50) + 1
    b = Math.floor(Math.random() * 12) + 1
    if (op === '-') { if (a < b) [a, b] = [b, a]; ans = a - b }
    else if (op === '+') ans = a + b
    else ans = a * b
  } else {
    op = ['+', '-', '*', '/'][Math.floor(Math.random() * 4)]
    if (op === '/') { b = Math.floor(Math.random() * 9) + 2; ans = Math.floor(Math.random() * 12) + 1; a = b * ans }
    else {
      a = Math.floor(Math.random() * 99) + 1
      b = Math.floor(Math.random() * 99) + 1
      if (op === '-') { if (a < b) [a, b] = [b, a]; ans = a - b }
      else if (op === '+') ans = a + b
      else ans = a * b
    }
  }
  return { text: `${a} ${op} ${b} = ?`, ans }
}

export default function SpeedCalcGame() {
  const { play } = useAudio()
  const [phase, setPhase] = useState('idle')
  const [problem, setProblem] = useState(null)
  const [input, setInput] = useState('')
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(() => { try { return Number(localStorage.getItem('da_calc_streak')) || 0 } catch { return 0 } })
  const [timeLeft, setTimeLeft] = useState(60)
  const [difficulty, setDifficulty] = useState(1)
  const [correct, setCorrect] = useState(0)
  const timerRef = useRef(null)

  const startGame = () => {
    setScore(0)
    setStreak(0)
    setCorrect(0)
    setTimeLeft(60)
    setProblem(makeProblem(difficulty))
    setInput('')
    setPhase('playing')
    timerRef.current = setInterval(() => {
      setTimeLeft(t => { if (t <= 1) { clearInterval(timerRef.current); setPhase('done'); return 0 } return t - 1 })
    }, 1000)
  }

  const submit = () => {
    if (!problem || phase !== 'playing') return
    const val = Number(input)
    if (val === problem.ans) {
      play('pop')
      const nextStreak = streak + 1
      setStreak(nextStreak)
      if (nextStreak > bestStreak) {
        setBestStreak(nextStreak)
        try { localStorage.setItem('da_calc_streak', String(nextStreak)) } catch {}
      }
      setScore(s => s + 10 + nextStreak * 2)
      setCorrect(c => c + 1)
      setProblem(makeProblem(difficulty + Math.floor(nextStreak / 5)))
    } else {
      play('error')
      setStreak(0)
    }
    setInput('')
  }

  useEffect(() => { return () => clearInterval(timerRef.current) }, [])

  return (
    <div className="game-page">
      <div className="game-container" style={{ maxWidth: 480, margin: '0 auto', padding: '120px 20px 60px', textAlign: 'center' }}>
        <h1 className="game-title" style={{ fontSize: 'clamp(26px, 5vw, 38px)', fontWeight: 800, marginBottom: 8 }}>ג¡ ׳—׳™׳©׳•׳‘ ׳׳”׳™׳¨</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>׳₪׳×׳•׳¨ ׳›׳׳” ׳©׳™׳•׳×׳¨ ׳‘׳¢׳™׳•׳× ׳—׳©׳‘׳•׳ ׳‘׳“׳§׳”.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳ ׳§׳•׳“׳•׳×: {score}</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>ג³ {timeLeft}s</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳¨׳¦׳£: {streak}</div>
        </div>
        {phase === 'idle' && (
          <>
            <BrainTip />
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 13, color: 'var(--text-secondary)', marginRight: 8 }}>׳¨׳׳”:</label>
              <select value={difficulty} onChange={e => setDifficulty(Number(e.target.value))} style={{ padding: 6, borderRadius: 8, background: 'var(--surface-elevated)', color: 'var(--text)', border: '1px solid var(--border)' }}>
                <option value={1}>׳§׳׳”</option>
                <option value={2}>׳‘׳™׳ ׳•׳ ׳™׳×</option>
                <option value={3}>׳§׳©׳”</option>
              </select>
            </div>
            <button className="hero-cta" onClick={startGame}>׳”׳×׳—׳</button>
          </>
        )}
        {phase === 'playing' && problem && (
          <>
            <div style={{ fontSize: 32, fontWeight: 800, marginBottom: 20, direction: 'ltr' }}>{problem.text}</div>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 16 }}>
              <input
                autoFocus
                type="number"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && submit()}
                style={{ padding: 12, borderRadius: 10, border: '2px solid var(--border)', background: 'var(--surface-elevated)', color: 'var(--text)', fontSize: 20, width: 120, textAlign: 'center', outline: 'none' }}
              />
              <button className="hero-cta" style={{ padding: '10px 18px' }} onClick={submit}>׳‘׳“׳•׳§</button>
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>׳ ׳›׳•׳ ׳•׳×: {correct} | ׳©׳™׳ ׳¨׳¦׳£: {bestStreak}</div>
          </>
        )}
        {phase === 'done' && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>נ ׳¡׳™׳™׳׳×!</h2>
            <p style={{ fontSize: 18, marginBottom: 16 }}>׳ ׳§׳•׳“׳•׳×: {score} | ׳ ׳›׳•׳ ׳•׳×: {correct} | ׳¨׳¦׳£ ׳׳§׳¡: {streak}</p>
            <button className="hero-cta" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
          </div>
        )}
      </div>

      {/* BRAIN SCIENCE SECTION */}
      <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳—׳™׳©׳•׳‘</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳—׳™׳©׳•׳‘ ׳׳”׳™׳¨ ׳׳׳׳ ׳‘׳׳•׳—</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳—׳™׳©׳•׳‘׳™׳ ׳׳”׳™׳¨׳™׳ ׳׳₪׳¢׳™׳׳™׳ ׳׳× ׳”-IPS ג€” "׳׳—׳©׳‘׳•׳ ׳”׳‘׳™׳•׳׳•׳’׳™" ׳©׳ ׳”׳׳•׳— ג€” ׳™׳—׳“ ׳¢׳ ׳”-PFC ׳•׳”׳‘׳¡׳ ׳’׳ ׳’׳׳™׳”</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { title: 'Intraparietal Sulcus', desc: 'IPS = ׳”׳׳–׳•׳¨ ׳”׳׳×׳׳˜׳™ ׳©׳ ׳”׳׳•׳—. ׳’׳ ׳—׳™׳•׳× ׳׳¨׳׳•׳× IPS ׳₪׳¢׳™׳ ׳›׳©׳”׳ ׳׳—׳©׳‘׳•׳× ׳›׳׳•׳™׳•׳×. ׳׳×׳׳˜׳™׳§׳” = ׳׳•׳ ׳™׳‘׳¨׳¡׳׳™׳×.', icon: 'נ”¢' },
            { title: 'Fact Retrieval', desc: '2+2=4 ׳ ׳©׳׳¨ ׳‘׳–׳™׳›׳¨׳•׳ declarative. ׳—׳™׳©׳•׳‘ ׳׳”׳™׳¨ = "׳׳—׳–׳•׳¨" ׳׳”׳™׳¨ ׳׳”׳׳׳’׳¨. ׳׳™׳׳•׳ ׳׳’׳‘׳™׳¨ ׳׳× ׳”׳׳”׳™׳¨׳•׳×.', icon: 'ג¡' },
            { title: 'Procedure Memory', desc: '׳”׳›׳₪׳׳× ׳©׳‘׳¨׳™׳ = ׳₪׳¨׳•׳¦׳“׳•׳¨׳”. ׳”-basal ganglia ׳©׳•׳׳¨׳•׳× ׳׳× ׳”׳₪׳¨׳•׳¦׳“׳•׳¨׳”. "׳™׳“׳¢ ׳׳™׳" ׳׳—׳©׳‘ ג€” ׳׳ ׳¨׳§ "׳™׳“׳¢ ׳׳”".', icon: 'נ§ ' },
            { title: 'Prefrontal & Multi-step', desc: '׳—׳™׳©׳•׳‘׳™׳ ׳׳¨׳•׳‘׳™ ׳©׳׳‘׳™׳ ׳“׳•׳¨׳©׳™׳ PFC. ׳”-PFC ׳׳—׳–׳™׳§ ׳©׳׳‘ ׳׳—׳“ ׳×׳•׳ ׳›׳“׳™ ׳‘׳™׳¦׳•׳¢ ׳”׳©׳ ׳™. Working memory ׳₪׳¢׳™׳.', icon: 'נ¯' },
            { title: 'Dopamine & Correct', desc: '׳×׳©׳•׳‘׳” ׳ ׳›׳•׳ ׳” ׳׳©׳—׳¨׳¨׳× ׳“׳•׳₪׳׳™׳. ׳”׳׳•׳— "׳׳×׳•׳’׳׳" ׳¢׳ ׳“׳™׳•׳§. ׳–׳• ׳׳›׳ ׳™׳§׳× reinforcement learning ׳‘׳™׳•׳׳•׳’׳™.', icon: 'נ' },
            { title: 'STEM Foundation', desc: '׳׳”׳™׳¨׳•׳× ׳—׳™׳©׳•׳‘׳™׳× ׳‘׳¡׳™׳¡׳™׳× ׳׳ ׳‘׳׳× ׳”׳¦׳׳—׳” ׳‘׳׳×׳׳˜׳™׳§׳” ׳׳×׳§׳“׳׳×. ׳”׳‘׳¡׳™׳¡ ׳—׳™׳™׳‘ ׳׳”׳™׳•׳× ׳׳•׳˜׳•׳׳˜׳™ ׳›׳“׳™ "׳׳₪׳ ׳•׳×" ׳׳§׳•׳ ׳׳—׳©׳™׳‘׳”.', icon: 'נ”¬' },
          ].map((item) => (
            <div key={item.title} className="glass-premium hover-lift" style={{ padding: 16, borderRadius: 14, textAlign: 'right' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <span style={{ fontSize: 20 }}>{item.icon}</span>
                <h4 style={{ fontSize: 14, fontWeight: 700, margin: 0 }}>{item.title}</h4>
              </div>
              <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
