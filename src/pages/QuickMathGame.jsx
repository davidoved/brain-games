import { useState, useCallback, useEffect, useRef } from 'react'
import { useUser } from '../context/UserContext'
import { useKeyboardRestart } from '../hooks/useEffects'
import ShareResult from '../components/ShareResult'
import BrainRegionBadge from '../components/BrainRegionBadge'
import BrainTip from '../components/BrainTip'
import SynapseSpark from '../components/SynapseSpark'
import BrainPathwayUnlock from '../components/BrainPathwayUnlock'

function generateProblem(level) {
  const ops = ['+', '-', 'ֳ—', 'ֳ·']
  const opCount = level >= 5 ? 4 : level >= 3 ? 3 : 2
  const op = ops[Math.floor(Math.random() * opCount)]
  let a, b

  if (op === '+') {
    a = Math.floor(Math.random() * (10 + level * 5)) + 1
    b = Math.floor(Math.random() * (10 + level * 5)) + 1
  } else if (op === '-') {
    a = Math.floor(Math.random() * (15 + level * 5)) + 5
    b = Math.floor(Math.random() * a) + 1
  } else if (op === 'ֳ—') {
    a = Math.floor(Math.random() * (5 + level)) + 2
    b = Math.floor(Math.random() * (5 + level)) + 2
  } else {
    b = Math.floor(Math.random() * (4 + level)) + 2
    const result = Math.floor(Math.random() * (5 + level)) + 2
    a = b * result
  }

  let answer
  if (op === '+') answer = a + b
  else if (op === '-') answer = a - b
  else if (op === 'ֳ—') answer = a * b
  else answer = a / b

  return { text: `${a} ${op} ${b} = ?`, answer, a, b, op }
}

function QuickMathGame() {
  const { addPoints } = useUser()
  const [phase, setPhase] = useState('idle')
  const [problem, setProblem] = useState(null)
  const [input, setInput] = useState('')
  const [score, setScore] = useState(0)
  const [level, setLevel] = useState(1)
  const [timeLeft, setTimeLeft] = useState(30)
  const [correct, setCorrect] = useState(0)
  const [wrong, setWrong] = useState(0)
  const [streak, setStreak] = useState(0)
  const [highScore, setHighScore] = useState(() => Number.parseInt(localStorage.getItem('mathHighScore')) || 0)
  const [feedback, setFeedback] = useState(null)
  const [celebration, setCelebration] = useState(null)
  const timerRef = useRef(null)
  const inputRef = useRef(null)
  const timeoutsRef = useRef([])

  useEffect(() => {
    return () => {
      clearInterval(timerRef.current)
      timeoutsRef.current.forEach(clearTimeout)
      timeoutsRef.current = []
    }
  }, [])

  const nextProblem = useCallback((lvl) => {
    const p = generateProblem(lvl)
    setProblem(p)
    setInput('')
    setFeedback(null)
    const t = setTimeout(() => inputRef.current?.focus(), 50)
    timeoutsRef.current.push(t)
  }, [])

  const startGame = useCallback(() => {
    setPhase('playing')
    setScore(0)
    setLevel(1)
    setTimeLeft(30)
    setCorrect(0)
    setWrong(0)
    setStreak(0)
    nextProblem(1)

    timerRef.current = setInterval(() => {
      if (document.hidden) return
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current)
          setPhase('over')
          return 0
        }
        return t - 1
      })
    }, 1000)
  }, [nextProblem])
  useKeyboardRestart(startGame, phase)

  const submitAnswer = useCallback(() => {
    if (!problem || phase !== 'playing') return
    const val = Number.parseInt(input)
    if (Number.isNaN(val)) return

    if (val === problem.answer) {
      const newStreak = streak + 1
      const bonus = newStreak >= 3 ? 5 : 0
      const newScore = score + 10 + bonus + level * 2
      setScore(newScore)
      setCorrect(c => c + 1)
      setStreak(newStreak)
      setFeedback('correct')
      if (newScore > highScore) {
        setHighScore(newScore)
        localStorage.setItem('mathHighScore', newScore.toString())
      }
      if (correct > 0 && (correct + 1) % 5 === 0) {
        setLevel(l => l + 1)
        nextProblem(level + 1)
      } else {
        nextProblem(level)
      }
    } else {
      setWrong(w => w + 1)
      setStreak(0)
      setFeedback('wrong')
      const t = setTimeout(() => {
        setInput('')
        setFeedback(null)
        inputRef.current?.focus()
      }, 600)
      timeoutsRef.current.push(t)
    }
  }, [problem, input, phase, score, level, correct, streak, highScore, nextProblem])

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Enter') submitAnswer()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [submitAnswer])

  useEffect(() => {
    if (phase === 'over' && !celebration) {
      const accuracy = correct + wrong > 0 ? Math.round((correct / (correct + wrong)) * 100) : 0
      addPoints(Math.max(1, Math.floor(score / 5)), 'math', score, accuracy).then(cd => setCelebration(cd))
      if (score >= 50) window.dispatchEvent(new CustomEvent('brain-confetti'))
      window.dispatchEvent(new CustomEvent('brain-toast', { detail: { message: `+${Math.max(1, Math.floor(score / 5))} ׳ ׳§׳•׳“׳•׳×!`, type: 'xp' } }))
    }
  }, [phase, celebration, score, correct, wrong, addPoints])

  const accuracy = correct + wrong > 0 ? Math.round((correct / (correct + wrong)) * 100) : 0

  return (
    <div className="game-ui-container">
      <div className="game-ui-header">
        <h2>׳—׳™׳©׳•׳‘ ׳׳”׳™׳¨</h2>
        <p>׳₪׳×׳•׳¨ ׳›׳׳” ׳©׳™׳•׳×׳¨ ׳×׳¨׳’׳™׳׳™׳ ׳‘-30 ׳©׳ ׳™׳•׳×</p>
      </div>

      <div className="game-ui-stats">
        <div className="game-ui-stat">
          <div className="label">׳ ׳§׳•׳“׳•׳×</div>
          <div className="value primary">{score}</div>
        </div>
        <div className="game-ui-stat">
          <div className="label">׳–׳׳</div>
          <div className={timeLeft <= 5 ? 'value danger' : 'value'}>{timeLeft}s</div>
        </div>
        <div className="game-ui-stat">
          <div className="label">׳©׳׳‘</div>
          <div className="value accent">{level}</div>
        </div>
        <div className="game-ui-stat">
          <div className="label">׳¨׳¦׳£</div>
          <div className={streak >= 3 ? 'value success' : 'value'}>{streak}נ”¥</div>
        </div>
        <div className="game-ui-stat">
          <div className="label">׳©׳™׳</div>
          <div className="value warning">{highScore}</div>
        </div>
      </div>

      {phase === 'idle' && (
        <>
        <BrainTip />
        <button className="restart-btn" onClick={startGame} style={{ fontSize: 18, padding: '16px 48px' }}>
          ׳”׳×׳—׳ ׳׳©׳—׳§
        </button>
        </>
      )}

      {phase === 'over' && (
        <div className="game-ui-result" style={{ width: '100%', position: 'relative' }}>
          <SynapseSpark active={phase === 'over'} />
          <div className="big-score">{score}<span> ׳ ׳§׳•׳“׳•׳×</span></div>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
            <BrainRegionBadge gameId="math" />
          </div>

          <BrainPathwayUnlock gameId="math" score={score} show={phase === 'over'} />

          {celebration && (
            <div style={{display:'flex',gap:10,flexWrap:'wrap',justifyContent:'center',marginBottom:20}}>
              <div style={{background:'linear-gradient(135deg,rgba(99,102,241,0.15),rgba(168,85,247,0.15))',border:'1px solid rgba(99,102,241,0.3)',borderRadius:14,padding:'8px 16px',fontSize:14,fontWeight:700,color:'var(--primary)'}}>
                +{celebration.xpGained} XP
              </div>
              <div style={{background:'linear-gradient(135deg,rgba(255,107,53,0.15),rgba(255,152,0,0.15))',border:'1px solid rgba(255,152,0,0.3)',borderRadius:14,padding:'8px 16px',fontSize:14,fontWeight:700,color:'#ffc107'}}>
                {celebration.streak >= 2 ? `${celebration.streak} ׳™׳׳™׳ ׳‘׳¨׳¦׳£ נ”¥` : '׳™׳•׳ 1 נ”¥'}
              </div>
              {celebration.leveledUp && (
                <div style={{background:'linear-gradient(135deg,rgba(57,255,20,0.15),rgba(34,211,238,0.15))',border:'1px solid rgba(57,255,20,0.4)',borderRadius:14,padding:'8px 16px',fontSize:14,fontWeight:800,color:'var(--success)',animation:'highScorePop 0.6s ease'}}>
                  נ†™ ׳¨׳׳” ׳—׳“׳©׳”! {celebration.newLevel}
                </div>
              )}
            </div>
          )}

          {celebration?.achievementsEarned?.length > 0 && (
            <div style={{marginBottom:20,animation:'fadeInUp 0.5s ease'}}>
              <div style={{fontSize:13,color:'var(--text-secondary)',marginBottom:8,fontWeight:600}}>׳”׳™׳©׳’׳™׳ ׳—׳“׳©׳™׳:</div>
              <div style={{display:'flex',gap:8,flexWrap:'wrap',justifyContent:'center'}}>
                {celebration.achievementsEarned.map(a=>(
                  <div key={a.id} style={{background:'linear-gradient(135deg,rgba(255,204,0,0.12),rgba(255,152,0,0.12))',border:'1px solid rgba(255,204,0,0.35)',borderRadius:14,padding:'10px 16px',display:'flex',alignItems:'center',gap:8,fontSize:14,fontWeight:700,color:'#ffc107'}}>
                    <span style={{fontSize:20}}>{a.icon}</span>
                    <span>{a.title}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="game-ui-result-stats">
            <div className="game-ui-result-card">
              <div className="label">׳“׳™׳•׳§</div>
              <div className="value">{accuracy}%</div>
            </div>
            <div className="game-ui-result-card">
              <div className="label">׳ ׳›׳•׳ ׳•׳×</div>
              <div className="value">{correct}</div>
            </div>
            <div className="game-ui-result-card">
              <div className="label">׳˜׳¢׳•׳™׳•׳×</div>
              <div className="value">{wrong}</div>
            </div>
            <div className="game-ui-result-card">
              <div className="label">׳©׳™׳</div>
              <div className="value">{highScore}</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginTop: 20 }}>
            <ShareResult game="׳—׳™׳©׳•׳‘ ׳׳”׳™׳¨" score={score} accuracy={accuracy} level={celebration?.newLevel || level} />
            <button className="restart-btn" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
          </div>
          <div style={{ textAlign: 'center', marginTop: 12, fontSize: 12, color: 'var(--text-muted)' }}>
            ׳׳—׳¥ <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Space</kbd> ׳׳• <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Enter</kbd> ׳›׳“׳™ ׳׳©׳—׳§ ׳©׳•׳‘
          </div>
        </div>
      )}

      {phase === 'playing' && problem && (
        <div style={{ textAlign: 'center', width: '100%' }}>
          <div
            dir="ltr"
            className={`game-ui-problem ${feedback === 'correct' ? 'correct' : feedback === 'wrong' ? 'wrong' : ''}`}
            style={{ direction: 'ltr' }}
          >
            {problem.text}
          </div>

          <input
            ref={inputRef}
            dir="ltr"
            type="number"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="׳×׳©׳•׳‘׳”..."
            className={`game-ui-input ${feedback === 'correct' ? 'correct' : feedback === 'wrong' ? 'wrong' : ''}`}
            style={{ direction: 'ltr' }}
          />

          <div style={{ marginTop: 16 }}>
            <button
              className="restart-btn"
              onClick={submitAnswer}
              style={{ fontSize: 16, padding: '12px 32px' }}
            >
              ׳©׳׳— (Enter)
            </button>
          </div>
        </div>
      )}

      {/* BRAIN SCIENCE SECTION */}
      <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳׳×׳׳˜׳™׳§׳”</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳—׳™׳©׳•׳‘ ׳׳”׳™׳¨ ׳׳׳׳ ׳‘׳׳•׳—</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳׳×׳׳˜׳™׳§׳” ׳”׳™׳ ׳׳ "׳׳¡׳₪׳¨׳™׳" ג€” ׳”׳™׳ ׳©׳₪׳” ׳©׳₪׳•׳×׳—׳” ׳¢׳ ׳™׳“׳™ ׳”׳׳•׳—, ׳•׳”׳׳•׳— ׳™׳›׳•׳ ׳׳”׳©׳×׳₪׳¨ ׳‘׳”</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { title: 'Intraparietal Sulcus', desc: 'IPS ג€” ׳”׳§׳׳˜ ׳”׳₪׳¨׳™׳׳˜׳׳™ ׳”׳₪׳ ׳™׳׳™ ג€” ׳”׳•׳ "׳׳—׳©׳‘׳•׳ ׳”׳׳•׳—". ׳₪׳¢׳™׳ ׳‘׳›׳ ׳₪׳¢׳•׳׳” ׳—׳©׳‘׳•׳ ׳™׳×: ׳—׳™׳‘׳•׳¨, ׳—׳™׳¡׳•׳¨, ׳”׳©׳•׳•׳׳”.', icon: 'נ§®' },
            { title: 'Approximate Number', desc: '׳”׳׳•׳— ׳׳¦׳•׳™׳“ ׳‘"׳—׳•׳© ׳׳¡׳₪׳¨׳™" (ANS) ׳׳׳™׳“׳”. ׳×׳™׳ ׳•׳§׳•׳× ׳‘׳ ׳™ 6 ׳—׳•׳“׳©׳™׳ ׳™׳›׳•׳׳™׳ ׳׳”׳‘׳—׳™׳ ׳‘׳™׳ 8 ׳-16 ׳ ׳§׳•׳“׳•׳×. ׳–׳” ׳׳‘׳•׳׳•׳¦׳™׳•׳ ׳™.', icon: 'נ‘¶' },
            { title: 'Symbolic Math', desc: '׳׳¡׳₪׳¨׳™׳ ׳›׳×׳•׳‘׳™׳ ("3", "7") ׳”׳ ׳¡׳׳׳™׳ ׳©׳”׳׳•׳— ׳׳•׳׳“ ׳׳§׳©׳¨ ׳׳›׳׳•׳™׳•׳×. ׳׳™׳׳•׳“ ׳¡׳׳׳™ = ׳₪׳™׳×׳•׳— ׳§׳•׳¨׳˜׳§׳¡ ׳₪׳¨׳”-׳₪׳¨׳•׳ ׳˜׳׳™.', icon: 'נ”¢' },
            { title: 'Working Memory Load', desc: '׳—׳™׳©׳•׳‘ ׳‘׳¨׳׳© ׳“׳•׳¨׳© ׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳” ג€” "׳׳©׳׳•׳¨" ׳׳¡׳₪׳¨׳™׳ ׳×׳•׳ ׳›׳“׳™ ׳—׳™׳©׳•׳‘. ׳׳™׳׳•׳ ׳׳©׳₪׳¨ ׳׳× ׳”׳§׳™׳‘׳•׳׳×.', icon: 'נ’¾' },
            { title: 'Fluency and Speed', desc: '׳׳”׳™׳¨׳•׳× ׳—׳™׳©׳•׳‘ = fluency. ׳›׳©׳—׳™׳©׳•׳‘ ׳”׳•׳₪׳ "׳׳•׳˜׳•׳׳˜׳™" ג€” ׳”׳׳•׳— ׳׳©׳—׳¨׳¨ ׳׳©׳׳‘׳™׳ ׳׳‘׳¢׳™׳•׳× ׳׳•׳¨׳›׳‘׳•׳× ׳™׳•׳×׳¨.', icon: 'ג¡' },
            { title: 'Math Anxiety', desc: '׳—׳¨׳“׳” ׳׳׳×׳׳˜׳™׳§׳” ׳׳₪׳¢׳™׳׳” ׳׳× ׳”׳׳׳™׳’׳“׳׳” ׳•׳׳₪׳¨׳™׳¢׳” ׳-PFC. "׳׳ ׳™ ׳׳ ׳˜׳•׳‘ ׳‘׳׳×׳׳˜׳™׳§׳”" = prophecy self-fulfilling. ׳׳™׳׳•׳ ׳¢׳•׳–׳¨.', icon: 'נ˜°' },
            { title: 'Dopamine and Math', desc: '׳₪׳×׳¨׳•׳ ׳ ׳›׳•׳ ׳׳©׳—׳¨׳¨ ׳“׳•׳₪׳׳™׳. ׳”׳׳•׳— "׳׳×׳’׳׳" ׳¢׳ ׳”׳¦׳׳—׳” ׳—׳©׳‘׳•׳ ׳™׳× ג€” ׳’׳ ׳׳ ׳”׳™׳ "׳§׳˜׳ ׳”". ׳–׳” ׳׳—׳–׳§ ׳׳× ׳”׳¨׳¦׳•׳ ׳׳₪׳×׳•׳¨.', icon: 'נ¯' },
            { title: 'Neuroplasticity in Math', desc: '׳™׳׳“׳™׳ ׳©׳׳×׳׳׳ ׳™׳ ׳‘׳—׳©׳‘׳•׳ ׳׳¨׳׳™׳ ׳¢׳•׳‘׳™ ׳§׳•׳¨׳˜׳§׳¡ ׳₪׳¨׳™׳׳˜׳׳™ ׳’׳“׳•׳ ׳™׳•׳×׳¨. ׳”׳׳•׳— ׳₪׳™׳–׳™׳× ׳׳©׳×׳ ׳” ׳׳”׳׳×׳׳˜׳™׳§׳”.', icon: 'נ§¬' },
            { title: 'Mental Calculation', desc: '׳—׳™׳©׳•׳‘ ׳׳ ׳˜׳׳™ ׳׳₪׳¢׳™׳ ׳׳× ׳׳•׳×׳ ׳׳–׳•׳¨׳™׳ ׳›׳׳• ׳—׳™׳©׳•׳‘ ׳‘׳›׳×׳‘ ג€” ׳׳‘׳ ׳¢׳ ׳™׳•׳×׳¨ ׳¢׳•׳׳¡ ׳¢׳ ׳–׳™׳›׳¨׳•׳ ׳”׳¢׳‘׳•׳“׳”. ׳׳™׳׳•׳ ׳›׳₪׳•׳.', icon: 'נ§ ' },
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

export default QuickMathGame
