import { useState, useCallback, useEffect, useRef } from 'react'
import { useUser } from '../context/UserContext'
import { useKeyboardRestart } from '../hooks/useEffects'
import ShareResult from '../components/ShareResult'
import BrainTip from '../components/BrainTip'

const WORDS = ['׳׳“׳•׳', '׳›׳—׳•׳', '׳™׳¨׳•׳§', '׳¦׳”׳•׳‘']
const COLORS = [
  { name: '׳׳“׳•׳', hex: '#ef4444' },
  { name: '׳›׳—׳•׳', hex: '#3b82f6' },
  { name: '׳™׳¨׳•׳§', hex: '#22c55e' },
  { name: '׳¦׳”׳•׳‘', hex: '#eab308' },
]

function generateTrial() {
  const word = WORDS[Math.floor(Math.random() * WORDS.length)]
  const color = COLORS[Math.floor(Math.random() * COLORS.length)]
  return { word, color }
}

function ColorMatchGame() {
  const { addPoints } = useUser()
  const [phase, setPhase] = useState('idle')
  const [trial, setTrial] = useState(null)
  const [score, setScore] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [wrong, setWrong] = useState(0)
  const [round, setRound] = useState(0)
  const [timeLeft, setTimeLeft] = useState(30)
  const [highScore, setHighScore] = useState(() => Number.parseInt(localStorage.getItem('colorMatchHighScore')) || 0)
  const [feedback, setFeedback] = useState(null)
  const timerRef = useRef(null)
  const timeoutsRef = useRef([])

  const TOTAL_ROUNDS = 20

  const nextTrial = useCallback(() => {
    setTrial(generateTrial())
    setFeedback(null)
  }, [])

  const startGame = useCallback(() => {
    setPhase('playing')
    setScore(0)
    setCorrect(0)
    setWrong(0)
    setRound(0)
    setTimeLeft(30)
    nextTrial()

    timerRef.current = setInterval(() => {
      if (document.hidden) return
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current)
          const pts = Math.max(1, Math.floor(score / 5))
          addPoints(pts, 'colorMatch', score)
          setPhase('over')
          if (score >= 30) window.dispatchEvent(new CustomEvent('brain-confetti'))
          window.dispatchEvent(new CustomEvent('brain-toast', { detail: { message: `+${pts} ׳ ׳§׳•׳“׳•׳×!`, type: 'xp' } }))
          return 0
        }
        return t - 1
      })
    }, 1000)
  }, [nextTrial, addPoints, score])
  useKeyboardRestart(startGame, phase)

  const handleAnswer = useCallback((match) => {
    if (phase !== 'playing' || !trial) return
    const isMatch = trial.word === trial.color.name
    const isCorrect = match === isMatch

    if (isCorrect) {
      const newScore = score + 15
      setScore(newScore)
      setCorrect(c => c + 1)
      setFeedback('correct')
    } else {
      setWrong(w => w + 1)
      setFeedback('wrong')
    }

    const newRound = round + 1
    setRound(newRound)

    if (newRound >= TOTAL_ROUNDS) {
      clearInterval(timerRef.current)
      const finalScore = Math.max(10, isCorrect ? score + 15 : score)
      addPoints(finalScore, 'colorMatch', isCorrect ? score + 15 : score)
      setPhase('over')
      if (finalScore >= 30) window.dispatchEvent(new CustomEvent('brain-confetti'))
      window.dispatchEvent(new CustomEvent('brain-toast', { detail: { message: `+${finalScore} ׳ ׳§׳•׳“׳•׳×!`, type: 'xp' } }))
    } else {
      const t = setTimeout(() => nextTrial(), isCorrect ? 300 : 500)
      timeoutsRef.current.push(t)
    }
  }, [phase, trial, round, score, nextTrial, addPoints])

  const accuracy = correct + wrong > 0 ? Math.round((correct / (correct + wrong)) * 100) : 0

  return (
    <div className="game-ui-container">
      <div className="game-ui-header">
        <h2>׳”׳×׳׳׳× ׳¦׳‘׳¢׳™׳</h2>
        <p>׳”׳׳ ׳”׳׳™׳׳” ׳׳×׳׳™׳׳” ׳׳¦׳‘׳¢ ׳©׳׳”? ׳›׳ ׳׳• ׳׳?</p>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap', justifyContent: 'center' }}>
        <div style={{ background: 'var(--surface)', padding: '12px 20px', borderRadius: 14, border: '1px solid var(--border)', textAlign: 'center' }}>
          <p style={{ fontSize: 11, color: 'var(--text-secondary)' }}>׳ ׳§׳•׳“׳•׳×</p>
          <p style={{ fontSize: 22, fontWeight: 700, color: 'var(--primary)' }}>{score}</p>
        </div>
        <div style={{ background: 'var(--surface)', padding: '12px 20px', borderRadius: 14, border: '1px solid var(--border)', textAlign: 'center' }}>
          <p style={{ fontSize: 11, color: 'var(--text-secondary)' }}>׳–׳׳</p>
          <p style={{ fontSize: 22, fontWeight: 700, color: timeLeft <= 5 ? '#ff8a80' : 'var(--text)' }}>{timeLeft}s</p>
        </div>
        <div style={{ background: 'var(--surface)', padding: '12px 20px', borderRadius: 14, border: '1px solid var(--border)', textAlign: 'center' }}>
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
          <p style={{ color: 'var(--text-secondary)', marginBottom: 8 }}>׳“׳™׳•׳§: {accuracy}% | ׳ ׳›׳•׳ ׳•׳×: {correct} | ׳˜׳¢׳•׳™׳•׳×: {wrong}</p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>׳©׳™׳: {highScore}</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
            <ShareResult game="׳”׳×׳׳׳× ׳¦׳‘׳¢׳™׳" score={score} accuracy={accuracy} />
            <button className="restart-btn" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
          </div>
          <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-muted)' }}>
            ׳׳—׳¥ <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Space</kbd> ׳׳• <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Enter</kbd> ׳›׳“׳™ ׳׳©׳—׳§ ׳©׳•׳‘
          </div>
        </div>
      )}

      {phase === 'playing' && trial && (
        <div style={{ textAlign: 'center' }}>
          <div
            style={{
              fontSize: 56,
              fontWeight: 800,
              marginBottom: 32,
              color: trial.color.hex,
              transition: 'color 0.2s',
              minHeight: 70,
            }}
          >
            {trial.word}
          </div>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
            <button
              className="restart-btn"
              onClick={() => handleAnswer(true)}
              style={{ fontSize: 18, padding: '14px 36px', background: 'linear-gradient(135deg, #00C853, #69F0AE)' }}
            >
              ׳›׳ ג“
            </button>
            <button
              className="restart-btn"
              onClick={() => handleAnswer(false)}
              style={{ fontSize: 18, padding: '14px 36px', background: 'linear-gradient(135deg, #FF4081, #F8BBD0)' }}
            >
              ׳׳ ג—
            </button>
          </div>
        </div>
      )}

      {/* BRAIN SCIENCE SECTION */}
      <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳”׳×׳׳׳”</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳”׳×׳׳׳× ׳¦׳‘׳¢׳™׳ ׳׳׳׳ ׳× ׳‘׳׳•׳—</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳”׳׳©׳—׳§ ׳”׳–׳” ׳׳׳׳“ ׳׳× ׳”׳׳•׳— ׳׳–׳”׳•׳× ׳“׳₪׳•׳¡׳™׳ ׳‘׳׳”׳™׳¨׳•׳× ׳•׳׳§׳‘׳ ׳”׳—׳׳˜׳•׳× ׳׳‘׳•׳¡׳¡׳•׳× ׳׳™׳“׳¢ ׳׳•׳’׳‘׳</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { title: 'Ventral Stream', desc: '׳׳¡׳׳•׳ ׳–׳™׳”׳•׳™ ׳”׳¦׳‘׳¢׳™׳ ׳‘׳׳•׳— ג€” ׳׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳¨׳׳™׳™׳×׳™ ׳”׳¨׳׳©׳•׳ ׳™ (V1) ׳׳§׳׳™׳₪׳” ׳”׳˜׳׳₪׳•׳¨׳׳™׳×. ׳–׳™׳”׳•׳™ ׳׳”׳™׳¨ = ׳—׳¡׳¨ ׳׳•׳“׳¢׳•׳×.', icon: 'נˆ' },
            { title: 'Feature Binding', desc: '׳”׳׳•׳— ׳׳—׳‘׳¨ "׳×׳›׳•׳ ׳”" (׳¦׳‘׳¢) ׳¢׳ "׳׳™׳§׳•׳" (׳”׳›׳₪׳×׳•׳¨). Binding problem = ׳׳™׳ ׳”׳׳•׳— ׳׳—׳‘׳¨ ׳×׳›׳•׳ ׳•׳× ׳©׳•׳ ׳•׳× ׳׳׳•׳‘׳™׳™׳§׳˜ ׳׳—׳“.', icon: 'נ”—' },
            { title: '׳’׳׳™ ׳׳׳₪׳', desc: '׳×׳’׳•׳‘׳” ׳׳”׳™׳¨׳” ׳“׳•׳¨׳©׳× ׳’׳׳™ ׳׳׳₪׳ (8-13Hz) ג€” ׳׳¦׳‘ ׳©׳ ׳¢׳¨׳ ׳•׳× ׳¨׳’׳•׳¢׳”. ׳׳׳₪׳ ׳’׳‘׳•׳” = ׳¢׳™׳‘׳•׳“ ׳•׳™׳–׳•׳׳׳™ ׳׳”׳™׳¨ ׳™׳•׳×׳¨.', icon: 'נ“' },
            { title: 'Feature Integration', desc: 'Anne Treisman ג€” Feature Integration Theory. ׳×׳›׳•׳ ׳•׳× ׳‘׳•׳“׳“׳•׳× (׳¦׳‘׳¢, ׳¦׳•׳¨׳”) ׳׳¢׳•׳‘׳“׳•׳× ׳‘׳׳§׳‘׳™׳; ׳׳•׳‘׳™׳™׳§׳˜ ׳©׳׳ ׳“׳•׳¨׳© ׳×׳©׳•׳׳× ׳׳‘.', icon: 'נ§©' },
            { title: '׳–׳™׳”׳•׳™ ׳“׳₪׳•׳¡׳™׳', desc: '׳”׳׳•׳— ׳׳—׳₪׳© ׳“׳₪׳•׳¡׳™׳ ׳׳•׳˜׳•׳׳˜׳™׳×. ׳›׳›׳ ׳©׳׳×׳” ׳׳©׳—׳§ ׳™׳•׳×׳¨ ג€” ׳›׳ ׳”׳׳•׳— "׳׳•׳׳“" ׳׳” ׳ ׳¨׳׳” "׳ ׳›׳•׳" ׳•׳׳” ׳׳.', icon: 'נ”' },
            { title: '׳§׳•׳’׳ ׳™׳¦׳™׳” ׳׳”׳™׳¨׳”', desc: '׳›׳ ׳¡׳™׳‘׳•׳‘ = ׳”׳—׳׳˜׳” ׳×׳•׳ ׳©׳ ׳™׳•׳×. ׳”׳׳•׳— ׳¦׳¨׳™׳ ׳׳¢׳‘׳“, ׳׳”׳—׳׳™׳˜, ׳•׳׳₪׳¢׳•׳. ׳–׳• ׳×׳¨׳’׳•׳׳× ׳׳¦׳•׳™׳ ׳× ׳׳¢׳™׳‘׳•׳“ ׳׳”׳™׳¨.', icon: 'ג¡' },
            { title: 'Color Constancy', desc: '׳”׳׳•׳— "׳׳×׳§׳" ׳¦׳‘׳¢׳™׳ ׳׳₪׳™ ׳×׳׳•׳¨׳” ג€” ׳₪׳¨׳™׳˜ ׳׳“׳•׳ ׳ ׳¨׳׳” ׳׳“׳•׳ ׳’׳ ׳‘׳׳•׳¨ ׳¦׳”׳•׳‘. ׳–׳” illusion ׳©׳ ׳”׳׳•׳— ׳©׳׳•׳¢׳™׳ ׳׳©׳•׳¨׳“.', icon: 'נ’¡' },
            { title: ' opponent Process', desc: '׳¦׳‘׳¢׳™׳ ׳׳¢׳•׳‘׳“׳™׳ ׳‘׳–׳•׳’׳•׳× ׳ ׳’׳“׳™׳™׳: ׳׳“׳•׳-׳™׳¨׳•׳§, ׳›׳—׳•׳-׳¦׳”׳•׳‘. ׳”׳׳•׳— ׳׳ ׳™׳›׳•׳ ׳׳¨׳׳•׳× "׳׳“׳•׳-׳™׳¨׳•׳§" ׳‘׳•-׳–׳׳ ׳™׳× ג€” ׳×׳™׳׳•׳¨׳™׳” ׳§׳׳׳¡׳™׳×.', icon: 'נ¨' },
            { title: 'Pop-out Effect', desc: '׳¦׳‘׳¢ ׳©׳•׳ ׳” "׳§׳•׳₪׳¥" ׳׳™׳“ ג€” pre-attentive processing. ׳”׳׳•׳— ׳׳–׳”׳” ׳׳₪׳ ׳™ ׳©׳©׳ ׳׳‘. ׳–׳” ׳™׳×׳¨׳•׳ ׳׳‘׳•׳׳•׳¦׳™׳•׳ ׳™ ׳׳–׳™׳”׳•׳™ ׳˜׳•׳¨׳₪׳™׳.', icon: 'נ‘ן¸' },
            { title: ' divided Attention', desc: '׳—׳׳•׳§׳× ׳§׳©׳‘ = ׳§׳©׳”. ׳”׳׳•׳— ׳™׳›׳•׳ ׳׳¢׳§׳•׳‘ ׳׳—׳¨׳™ 4-5 ׳׳•׳‘׳™׳™׳§׳˜׳™׳ ׳‘׳׳‘׳“. ׳”׳׳©׳—׳§ ׳׳׳׳ ׳׳× ׳”-"spotlight" ׳©׳ ׳”׳§׳©׳‘.', icon: 'נ”¦' },
            { title: 'Neuroplasticity', desc: '׳׳™׳׳•׳ ׳¦׳‘׳¢׳™׳ ׳׳©׳₪׳¨ ׳׳× ׳×׳׳™ ganglion ׳‘-retina ׳•׳׳× ׳”׳׳–׳•׳¨׳™׳ ׳”׳•׳•׳™׳–׳•׳׳׳™׳™׳ ׳‘׳§׳•׳¨׳˜׳§׳¡. "׳׳” ׳©׳׳•׳׳׳ ג€” ׳ ׳¢׳©׳” ׳׳”׳™׳¨ ׳•׳׳•׳˜׳•׳׳˜׳™".', icon: 'נ§¬' },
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

export default ColorMatchGame
