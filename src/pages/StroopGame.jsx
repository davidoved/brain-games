import { useState, useCallback, useEffect, useRef } from 'react'
import { useUser } from '../context/UserContext'
import { useKeyboardRestart } from '../hooks/useEffects'
import ShareResult from '../components/ShareResult'
import BrainTip from '../components/BrainTip'

const WORDS = ['׳׳“׳•׳', '׳›׳—׳•׳', '׳™׳¨׳•׳§', '׳¦׳”׳•׳‘', '׳¡׳’׳•׳']
const COLORS = [
  { name: '׳׳“׳•׳', hex: '#ef4444', glow: 'rgba(239,68,68,0.4)' },
  { name: '׳›׳—׳•׳', hex: '#3b82f6', glow: 'rgba(59,130,246,0.4)' },
  { name: '׳™׳¨׳•׳§', hex: '#22c55e', glow: 'rgba(34,197,94,0.4)' },
  { name: '׳¦׳”׳•׳‘', hex: '#eab308', glow: 'rgba(234,179,8,0.4)' },
  { name: '׳¡׳’׳•׳', hex: '#a855f7', glow: 'rgba(168,85,247,0.4)' },
]

function generateTrial() {
  const word = WORDS[Math.floor(Math.random() * WORDS.length)]
  const color = COLORS[Math.floor(Math.random() * COLORS.length)]
  return { word, color }
}

function StroopGame() {
  const { addPoints } = useUser()
  const [phase, setPhase] = useState('idle')
  const [trial, setTrial] = useState(null)
  const [score, setScore] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [wrong, setWrong] = useState(0)
  const [round, setRound] = useState(0)
  const [timeLeft, setTimeLeft] = useState(45)
  const [highScore, setHighScore] = useState(() => Number.parseInt(localStorage.getItem('stroopHighScore')) || 0)
  const [feedback, setFeedback] = useState(null)
  const timerRef = useRef(null)
  const startTimeRef = useRef(0)
  const totalTimeRef = useRef(0)
  const timeoutsRef = useRef([])
  const mountedRef = useRef(true)

  const TOTAL_ROUNDS = 20

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      clearInterval(timerRef.current)
      timeoutsRef.current.forEach(clearTimeout)
      timeoutsRef.current = []
    }
  }, [])

  const nextTrial = useCallback(() => {
    const t = generateTrial()
    setTrial(t)
    setFeedback(null)
    startTimeRef.current = performance.now()
  }, [])

  const startGame = useCallback(() => {
    setPhase('playing')
    setScore(0)
    setCorrect(0)
    setWrong(0)
    setRound(0)
    setTimeLeft(45)
    totalTimeRef.current = 0
    nextTrial()

    timerRef.current = setInterval(() => {
      if (document.hidden) return
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current)
          const pts = Math.max(1, Math.floor(score / 5))
          addPoints(pts, 'stroop', score)
          setPhase('over')
          if (score >= 30) window.dispatchEvent(new CustomEvent('brain-confetti'))
          window.dispatchEvent(new CustomEvent('brain-toast', { detail: { message: `+${pts} ׳ ׳§׳•׳“׳•׳×!`, type: 'xp' } }))
          return 0
        }
        return t - 1
      })
    }, 1000)
  }, [nextTrial])
  useKeyboardRestart(startGame, phase)

  const handleAnswer = useCallback((colorName) => {
    if (phase !== 'playing' || !trial) return

    const reactionTime = performance.now() - startTimeRef.current
    totalTimeRef.current += reactionTime

    const isCorrect = colorName === trial.color.name
    if (isCorrect) {
      const timeBonus = reactionTime < 800 ? 5 : reactionTime < 1200 ? 3 : 1
      const newScore = score + 10 + timeBonus
      setScore(newScore)
      setCorrect(c => c + 1)
      setFeedback('correct')
      if (newScore > highScore) {
        setHighScore(newScore)
        localStorage.setItem('stroopHighScore', newScore.toString())
      }
    } else {
      setWrong(w => w + 1)
      setFeedback('wrong')
    }

    const newRound = round + 1
    setRound(newRound)

    if (newRound >= TOTAL_ROUNDS) {
      clearInterval(timerRef.current)
      const pts = Math.max(1, Math.floor(newScore / 5))
      addPoints(pts, 'stroop', newScore)
      setPhase('over')
      if (newScore >= 30) window.dispatchEvent(new CustomEvent('brain-confetti'))
      window.dispatchEvent(new CustomEvent('brain-toast', { detail: { message: `+${pts} ׳ ׳§׳•׳“׳•׳×!`, type: 'xp' } }))
    } else {
      const t = setTimeout(() => {
        if (mountedRef.current) nextTrial()
      }, isCorrect ? 400 : 800)
      timeoutsRef.current.push(t)
    }
  }, [phase, trial, round, score, highScore, nextTrial])

  const accuracy = correct + wrong > 0 ? Math.round((correct / (correct + wrong)) * 100) : 0
  const avgTime = correct + wrong > 0 ? Math.round(totalTimeRef.current / (correct + wrong)) : 0

  return (
    <div className="game-ui-container">
      <div className="game-ui-header">
        <h2>׳׳‘׳—׳ ׳¡׳˜׳¨׳•׳₪</h2>
        <p>׳–׳”׳” ׳׳× ׳¦׳‘׳¢ ׳”׳˜׳§׳¡׳˜, ׳׳ ׳׳× ׳”׳׳™׳׳” ׳¢׳¦׳׳”</p>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 32, flexWrap: 'wrap', justifyContent: 'center' }}>
        <div style={{ background: 'var(--surface)', padding: '12px 20px', borderRadius: 14, border: '1px solid var(--border)' }}>
          <p style={{ fontSize: 11, color: 'var(--text-secondary)' }}>׳ ׳§׳•׳“׳•׳×</p>
          <p style={{ fontSize: 22, fontWeight: 700, color: 'var(--primary)' }}>{score}</p>
        </div>
        <div style={{ background: 'var(--surface)', padding: '12px 20px', borderRadius: 14, border: '1px solid var(--border)' }}>
          <p style={{ fontSize: 11, color: 'var(--text-secondary)' }}>׳¡׳‘׳‘</p>
          <p style={{ fontSize: 22, fontWeight: 700, color: 'var(--text)' }}>{round}/{TOTAL_ROUNDS}</p>
        </div>
        <div style={{ background: 'var(--surface)', padding: '12px 20px', borderRadius: 14, border: '1px solid var(--border)' }}>
          <p style={{ fontSize: 11, color: 'var(--text-secondary)' }}>׳–׳׳</p>
          <p style={{ fontSize: 22, fontWeight: 700, color: timeLeft <= 5 ? '#ff8a80' : 'var(--text)' }}>{timeLeft}s</p>
        </div>
        <div style={{ background: 'var(--surface)', padding: '12px 20px', borderRadius: 14, border: '1px solid var(--border)' }}>
          <p style={{ fontSize: 11, color: 'var(--text-secondary)' }}>׳©׳™׳</p>
          <p style={{ fontSize: 22, fontWeight: 700, color: 'var(--warning)' }}>{highScore}</p>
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
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 36, fontWeight: 800, color: 'var(--primary)', marginBottom: 8 }}>{score} ׳ ׳§׳•׳“׳•׳×</p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 4 }}>׳“׳™׳•׳§: {accuracy}% | ׳׳׳•׳¦׳¢: {avgTime}ms</p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>׳©׳™׳: {highScore}</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
            <ShareResult game="׳׳‘׳—׳ ׳¡׳˜׳¨׳•׳₪" score={score} accuracy={accuracy} />
            <button className="restart-btn" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
          </div>
          <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-muted)' }}>
            ׳׳—׳¥ <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Space</kbd> ׳׳• <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Enter</kbd> ׳›׳“׳™ ׳׳©׳—׳§ ׳©׳•׳‘
          </div>
        </div>
      )}

      {phase === 'playing' && trial && (
        <div style={{ textAlign: 'center', width: '100%', maxWidth: 500 }}>
          <div
            style={{
              fontSize: 56,
              fontWeight: 800,
              marginBottom: 32,
              color: feedback === 'correct' ? '#69f0ae' : feedback === 'wrong' ? '#ff8a80' : trial.color.hex,
              textShadow: feedback === 'correct' ? '0 0 30px rgba(0,200,83,0.3)' : feedback === 'wrong' ? '0 0 30px rgba(244,67,54,0.3)' : `0 0 30px ${trial.color.glow}`,
              minHeight: 80,
              transition: 'all 0.2s',
              direction: 'rtl',
            }}
          >
            {trial.word}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: 12, maxWidth: 500, margin: '0 auto' }}>
            {COLORS.map(c => (
              <button
                key={c.name}
                onClick={() => handleAnswer(c.name)}
                disabled={feedback !== null}
                style={{
                  padding: '14px 20px',
                  borderRadius: 14,
                  outline: 'none',
                  cursor: feedback !== null ? 'default' : 'pointer',
                  background: `${c.hex}25`,
                  color: c.hex,
                  fontFamily: 'inherit',
                  fontSize: 16,
                  fontWeight: 700,
                  border: `2px solid ${c.hex}50`,
                  transition: 'all 0.2s',
                  opacity: feedback !== null ? 0.5 : 1,
                }}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* BRAIN SCIENCE SECTION */}
      <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳׳₪׳§׳˜</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳׳₪׳§׳˜ ׳¡׳˜׳¨׳•׳₪ ׳׳׳׳“ ׳¢׳ ׳”׳׳•׳—</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳”׳׳₪׳§׳˜ ׳©׳’׳™׳׳” ׳’'׳•׳ ׳¨׳™׳“׳׳™ ׳¡׳˜׳¨׳•׳₪ ׳‘-1935 ׳”׳•׳ ׳׳—׳“ ׳׳”׳ ׳™׳¡׳•׳™׳™׳ ׳”׳׳©׳₪׳™׳¢׳™׳ ׳‘׳™׳•׳×׳¨ ׳‘׳ ׳•׳™׳¨׳•׳₪׳¡׳™׳›׳•׳׳•׳’׳™׳”</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { title: '׳§׳•׳ ׳₪׳׳™׳§׳˜ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™', desc: '׳”׳׳•׳— "׳§׳•׳¨׳" ׳׳™׳׳” ׳‘׳׳•׳₪׳ ׳׳•׳˜׳•׳׳˜׳™ (׳¨׳©׳× ventral pathway). ׳¦׳‘׳¢ ׳“׳•׳¨׳© ׳¢׳™׳‘׳•׳“ ׳׳›׳•׳•׳ (dorsal pathway). ׳©׳×׳™ ׳¨׳©׳×׳•׳× = ׳§׳•׳ ׳₪׳׳™׳§׳˜.', icon: 'ג”ן¸' },
            { title: 'Anterior Cingulate', desc: '׳”-ACC ׳׳–׳”׳” ׳§׳•׳ ׳₪׳׳™׳§׳˜׳™׳. ׳›׳©׳”׳׳™׳׳” ׳•׳¦׳‘׳¢ ׳׳×׳ ׳’׳©׳™׳ ג€” ׳”-ACC "׳׳“׳׳™׳§ ׳׳•׳¨׳•׳×". ׳׳™׳׳•׳ ׳׳©׳₪׳¨ ׳׳× ׳׳”׳™׳¨׳•׳× ׳”-ACC.', icon: 'נ§ ' },
            { title: 'Inhibitory Control', desc: '׳”-PFC ׳׳“׳›׳ ׳׳× ׳”׳×׳’׳•׳‘׳” ׳”׳׳•׳˜׳•׳׳˜׳™׳× ("׳§׳•׳¨׳" ׳׳× ׳”׳׳™׳׳”) ׳•׳׳׳׳¥ ׳׳× ׳”׳×׳’׳•׳‘׳” ׳”׳׳›׳•׳•׳ ׳× ("׳׳•׳׳¨" ׳׳× ׳”׳¦׳‘׳¢).', icon: 'נ›‘' },
            { title: 'Stroop ׳•-ADHD', desc: '׳™׳׳“׳™׳ ׳¢׳ ADHD ׳׳¨׳׳™׳ ׳׳₪׳§׳˜ ׳¡׳˜׳¨׳•׳₪ ׳—׳–׳§ ׳™׳•׳×׳¨ ג€” ׳”-PFC ׳©׳׳”׳ ׳—׳׳© ׳™׳•׳×׳¨ ׳‘׳“׳™׳›׳•׳™ ׳׳•׳˜׳•׳׳˜׳™. ׳׳™׳׳•׳ ׳¢׳•׳–׳¨.', icon: 'ג¡' },
            { title: '׳”׳×׳—׳“׳©׳•׳× ׳‘׳’׳™׳', desc: '׳׳‘׳•׳’׳¨׳™׳ ׳׳¨׳׳™׳ ׳׳₪׳§׳˜ ׳¡׳˜׳¨׳•׳₪ ׳’׳“׳•׳ ׳™׳•׳×׳¨ ג€” ׳׳‘׳ ׳׳™׳׳•׳ ׳™׳•׳׳™ ׳©׳ 10 ׳“׳§׳•׳× ׳׳©׳₪׳¨ ׳×׳•׳¦׳׳•׳× ׳‘-20% ׳×׳•׳ ׳©׳‘׳•׳¢.', icon: 'נ‘´' },
            { title: '׳¨׳₪׳•׳׳” ׳׳©׳₪׳˜׳™׳×', desc: 'Stroop ׳׳©׳׳© ׳‘׳‘׳“׳™׳§׳•׳× ׳ ׳•׳™׳¨׳•׳₪׳¡׳™׳›׳•׳׳•׳’׳™׳•׳× ׳׳–׳™׳”׳•׳™ ׳₪׳’׳™׳¢׳•׳× ׳§׳•׳¨׳˜׳™׳§׳׳™׳•׳×, ׳“׳׳ ׳¦׳™׳”, ׳•-ADHD. ׳׳‘׳—׳ ׳׳•׳‘׳™׳.', icon: 'ג–ן¸' },
            { title: 'DLPFC Activation', desc: '׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳§׳“׳׳™-׳¦׳“׳“׳™ (DLPFC) ׳׳¢׳•׳¨׳‘ ׳‘׳‘׳§׳¨׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×. ׳‘-Stroop ׳”׳•׳ ׳₪׳¢׳™׳ ׳™׳•׳×׳¨ ׳›׳©׳¦׳¨׳™׳ ׳׳“׳›׳ ׳׳× ׳”׳¨׳¦׳•׳ ׳”׳׳•׳˜׳•׳׳˜׳™.', icon: 'נ§ ' },
            { title: 'Stroop Reverse', desc: '׳‘-Stroop ׳”׳₪׳•׳ (׳׳§׳¨׳•׳ ׳׳× ׳”׳׳™׳׳”) ׳”׳”׳×׳ ׳’׳©׳•׳× ׳§׳˜׳ ׳” ׳™׳•׳×׳¨ ג€” ׳”׳׳•׳— ׳׳¢׳“׳™׳£ ׳׳§׳¨׳•׳ ׳׳™׳׳™׳ ׳׳׳©׳¨ ׳׳–׳”׳•׳× ׳¦׳‘׳¢׳™׳. ׳–׳” ׳׳¨׳׳” ׳¢׳“׳™׳₪׳•׳× ׳׳™׳׳•׳׳™׳×.', icon: 'נ”„' },
            { title: 'Stroop Emotional', desc: 'Stroop ׳¨׳’׳©׳™ ג€” ׳׳™׳׳™׳ ׳¨׳’׳©׳™׳•׳× (׳׳•׳•׳×, ׳—׳¨׳˜׳”) ׳׳¢׳›׳‘׳•׳× ׳™׳•׳×׳¨ ׳׳׳™׳׳™׳ ׳ ׳™׳™׳˜׳¨׳׳™׳•׳×. ׳”׳׳׳™׳’׳“׳׳” ׳׳₪׳¨׳™׳¢׳” ׳-PFC.', icon: 'נ’”' },
            { title: 'Neurotransmitters', desc: '׳“׳•׳₪׳׳™׳ ׳•׳ ׳•׳¨׳׳“׳¨׳ ׳׳™׳ ׳׳¢׳•׳¨׳‘׳™׳ ׳‘-Stroop. ׳™׳•׳×׳¨ ׳ ׳•׳¨׳׳“׳¨׳ ׳׳™׳ = ׳™׳•׳×׳¨ ׳¢׳™׳¨׳ ׳•׳× = ׳₪׳—׳•׳× ׳˜׳¢׳•׳™׳•׳×. Ritalin ׳׳©׳₪׳¨ ׳‘׳™׳¦׳•׳¢׳™׳ ׳‘-Stroop.', icon: 'ג—ן¸' },
            { title: 'Stroop and Meditation', desc: '׳׳“׳™׳˜׳¦׳™׳” ׳©׳ 8 ׳©׳‘׳•׳¢׳•׳× ׳׳©׳₪׳¨׳× ׳‘׳™׳¦׳•׳¢׳™ Stroop ׳‘-16%. ׳”׳׳•׳— ׳׳•׳׳“ "׳׳¢׳¦׳•׳¨" ׳˜׳•׳‘ ׳™׳•׳×׳¨ ג€” PFC ׳—׳–׳§ ׳™׳•׳×׳¨, DMN ׳©׳§׳˜ ׳™׳•׳×׳¨.', icon: 'נ§˜' },
            { title: 'Color Processing', desc: '׳¦׳‘׳¢ ׳׳¢׳•׳‘׳“ ׳‘׳׳–׳•׳¨ V4 ׳‘׳§׳׳™׳₪׳× ׳”׳¨׳׳™׳™׳” (ventral stream). ׳׳™׳׳” ׳׳¢׳•׳‘׳“׳× ׳‘׳׳–׳•׳¨׳™ ׳”׳©׳₪׳” (Wernicke, Broca). ׳©׳ ׳™ ׳׳¡׳׳•׳׳™׳ ׳©׳•׳ ׳™׳.', icon: 'נ¨' },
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

export default StroopGame
