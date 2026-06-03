import { useState, useCallback, useEffect, useRef } from 'react'
import { useUser } from '../context/UserContext'
import { useKeyboardRestart } from '../hooks/useEffects'
import ShareResult from '../components/ShareResult'
import BrainTip from '../components/BrainTip'

const COLORS = [
  { name: '׳׳“׳•׳', hex: '#ef4444' },
  { name: '׳›׳—׳•׳', hex: '#3b82f6' },
  { name: '׳™׳¨׳•׳§', hex: '#22c55e' },
  { name: '׳¦׳”׳•׳‘', hex: '#eab308' },
]

function ReflexChallengeGame() {
  const { addPoints } = useUser()
  const [phase, setPhase] = useState('idle')
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(30)
  const [round, setRound] = useState(0)
  const [current, setCurrent] = useState(null)
  const [targetColor, setTargetColor] = useState(null)
  const [highScore, setHighScore] = useState(() => Number.parseInt(localStorage.getItem('reflexHighScore')) || 0)
  const timerRef = useRef(null)
  const timeoutsRef = useRef([])
  const TOTAL_ROUNDS = 25

  const nextRound = useCallback(() => {
    const color = COLORS[Math.floor(Math.random() * COLORS.length)]
    const target = COLORS[Math.floor(Math.random() * COLORS.length)]
    setCurrent(color)
    setTargetColor(target)
  }, [])

  const startGame = useCallback(() => {
    setPhase('playing')
    setScore(0)
    setTimeLeft(30)
    setRound(0)
    nextRound()

    timerRef.current = setInterval(() => {
      if (document.hidden) return
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current)
          return 0
        }
        return t - 1
      })
    }, 1000)
  }, [nextRound])
  useKeyboardRestart(startGame, phase)

  useEffect(() => {
    if (timeLeft === 0 && phase === 'playing') {
      clearInterval(timerRef.current)
      setPhase('over')
      const pts = Math.max(10, score)
      addPoints(pts, 'reflex', score)
      if (score >= 50) window.dispatchEvent(new CustomEvent('brain-confetti'))
      window.dispatchEvent(new CustomEvent('brain-toast', { detail: { message: `+${pts} ׳ ׳§׳•׳“׳•׳×!`, type: 'xp' } }))
      if (score > highScore) {
        setHighScore(score)
        localStorage.setItem('reflexHighScore', score.toString())
      }
    }
  }, [timeLeft, phase, score, highScore, addPoints])

  const handleAnswer = useCallback((isSame) => {
    if (phase !== 'playing' || !current || !targetColor) return
    const actualSame = current.name === targetColor.name
    const correct = isSame === actualSame

    if (correct) {
      setScore(s => s + 15)
    } else {
      setScore(s => Math.max(0, s - 10))
    }

    const newRound = round + 1
    setRound(newRound)

    if (newRound >= TOTAL_ROUNDS) {
      clearInterval(timerRef.current)
      const pts = Math.max(1, Math.floor((correct ? score + 15 : score) / 5))
      addPoints(pts, 'reflex', correct ? score + 15 : score)
      setPhase('over')
      if (pts >= 10) window.dispatchEvent(new CustomEvent('brain-confetti'))
      window.dispatchEvent(new CustomEvent('brain-toast', { detail: { message: `+${pts} ׳ ׳§׳•׳“׳•׳×!`, type: 'xp' } }))
    } else {
      nextRound()
    }
  }, [phase, current, targetColor, round, score, nextRound, addPoints])

  return (
    <div className="game-ui-container">
      <div className="game-ui-header">
        <h2>׳׳×׳’׳¨ ׳”׳¨׳₪׳׳§׳¡׳™׳</h2>
        <p>׳”׳׳ ׳”׳¦׳‘׳¢ ׳”׳ ׳•׳›׳—׳™ ׳–׳”׳” ׳׳¦׳‘׳¢ ׳”׳׳˜׳¨׳”?</p>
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
          <button className="restart-btn" onClick={startGame} style={{ fontSize: 18, padding: '16px 48px' }}>׳”׳×׳—׳ ׳׳©׳—׳§</button>
        </>
      )}

      {phase === 'over' && (
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 36, fontWeight: 800, color: 'var(--primary)', marginBottom: 8 }}>{score} ׳ ׳§׳•׳“׳•׳×</p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>׳©׳™׳: {highScore}</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
            <ShareResult game="׳׳×׳’׳¨ ׳¨׳₪׳׳§׳¡׳™׳" score={score} />
            <button className="restart-btn" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
          </div>
          <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-muted)' }}>
            ׳׳—׳¥ <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Space</kbd> ׳׳• <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Enter</kbd> ׳›׳“׳™ ׳׳©׳—׳§ ׳©׳•׳‘
          </div>
        </div>
      )}

      {phase === 'playing' && current && targetColor && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ marginBottom: 16 }}>
            <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳׳˜׳¨׳”: </span>
            <span style={{ fontSize: 24, fontWeight: 700, color: targetColor.hex }}>{targetColor.name}</span>
          </div>
          <div
            style={{
              width: 120,
              height: 120,
              borderRadius: 20,
              background: current.hex,
              margin: '0 auto 32px',
              boxShadow: `0 0 40px ${current.hex}66`,
            }}
          />
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
            <button className="restart-btn" onClick={() => handleAnswer(false)} style={{ fontSize: 18, padding: '14px 36px', background: 'linear-gradient(135deg, #FF4081, #F8BBD0)' }}>׳©׳•׳ ׳”</button>
            <button className="restart-btn" onClick={() => handleAnswer(true)} style={{ fontSize: 18, padding: '14px 36px' }}>׳–׳”׳” ג“</button>
          </div>
          <p style={{ color: 'var(--text-secondary)', marginTop: 16, fontSize: 14 }}>{round + 1} / {TOTAL_ROUNDS}</p>
        </div>
      )}

      {/* BRAIN SCIENCE SECTION */}
      <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳¨׳₪׳׳§׳¡׳™׳</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳׳×׳’׳¨ ׳”׳¨׳₪׳׳§׳¡׳™׳ ׳׳׳׳ ׳‘׳׳•׳—</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳–׳™׳”׳•׳™ ׳¦׳‘׳¢׳™׳ ׳׳”׳™׳¨ ׳“׳•׳¨׳© ׳¢׳™׳‘׳•׳“ ׳•׳™׳–׳•׳׳׳™, ׳”׳©׳•׳•׳׳”, ׳•׳×׳’׳•׳‘׳” ׳׳•׳˜׳•׳¨׳™׳× ג€” ׳”׳›׳ ׳‘׳–׳׳ ׳§׳¦׳¨</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { title: 'Visual Cortex Speed', desc: '׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳¨׳׳™׳™׳×׳™ ׳׳¢׳‘׳“ ׳¦׳‘׳¢׳™׳ ׳‘-50-100ms. V4 ׳׳–׳”׳” ׳¦׳‘׳¢ ג€” MT ׳׳–׳”׳” ׳©׳™׳ ׳•׳™. ׳׳”׳™׳¨׳•׳× = ׳׳™׳׳•׳.', icon: 'נ‘ן¸' },
            { title: 'Simple Reaction Time', desc: '׳–׳׳ ׳×׳’׳•׳‘׳” ׳₪׳©׳•׳˜ = 200-250ms. 150ms = ׳׳×׳׳˜׳™. 300ms+ = ׳¦׳¨׳™׳ ׳׳™׳׳•׳. ׳”׳׳•׳— ׳™׳›׳•׳ ׳׳”׳©׳×׳₪׳¨ ׳‘-20%.', icon: 'ג±ן¸' },
            { title: 'Myelinated Axons', desc: '׳¡׳™׳‘׳™ ׳¢׳¦׳‘ ׳׳׳•׳׳™׳ ׳™׳ ׳׳¢׳‘׳™׳¨׳™׳ ׳׳•׳×׳•׳× ׳‘-120 ׳׳˜׳¨/׳©׳ ׳™׳™׳”. ׳׳™׳׳•׳ ׳׳’׳‘׳™׳¨ ׳׳™׳׳׳™׳ ׳¦׳™׳” ׳•׳׳׳™׳¥ ׳×׳’׳•׳‘׳•׳×.', icon: 'נ”‹' },
            { title: ' attention Network', desc: '׳¨׳©׳× ׳”׳§׳©׳‘ (frontoparietal) ׳׳›׳•׳•׳ ׳× ׳׳× ׳”׳׳‘׳˜ ׳׳¦׳‘׳¢ ׳”׳ ׳›׳•׳. ׳׳™׳׳•׳ ׳׳©׳₪׳¨ ׳׳× ׳׳”׳™׳¨׳•׳× ׳”׳§׳™׳©׳•׳¨ ׳”׳•׳•׳™׳–׳•׳׳׳™-׳׳•׳˜׳•׳¨׳™.', icon: 'נ¯' },
            { title: 'Color Memory', desc: '׳”׳׳•׳— "׳–׳•׳›׳¨" ׳׳× ׳”׳¦׳‘׳¢ ׳”׳§׳•׳“׳ ׳•׳׳©׳•׳•׳” ׳׳•׳×׳• ׳׳ ׳•׳›׳—׳™. ׳–׳” ׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳” ׳•׳™׳–׳•׳׳׳™ ג€” ׳׳׳•׳׳ ׳‘׳׳©׳—׳§.', icon: 'נ’¾' },
            { title: 'Reflex vs Decision', desc: '׳¨׳₪׳׳§׳¡ = spinal cord (50ms). ׳”׳—׳׳˜׳” = cortex (200ms). ׳”׳׳©׳—׳§ ׳׳׳׳ ׳׳× ׳©׳ ׳™׳”׳ ג€” ׳׳”׳™׳¨׳•׳× ׳•׳“׳™׳•׳§.', icon: 'ג¡' },
            { title: 'Peripheral Vision', desc: '׳¨׳׳™׳™׳” ׳”׳™׳§׳₪׳™׳× ׳׳–׳”׳” ׳¦׳‘׳¢׳™׳ ׳׳‘׳ ׳׳ ׳₪׳¨׳˜׳™׳. ׳”׳׳©׳—׳§ ׳׳׳׳ ׳׳× ׳”׳™׳›׳•׳׳× ׳׳¢׳‘׳“ ׳¦׳‘׳¢ ׳‘׳׳”׳™׳¨׳•׳× ג€” ׳’׳ ׳‘׳׳¨׳›׳– ׳”׳¨׳׳™׳™׳”.', icon: 'נ‘ן¸ג€נ—¨ן¸' },
            { title: 'Urgency and Stress', desc: '׳׳—׳¥ ׳–׳׳ ׳׳’׳‘׳™׳¨ ׳ ׳•׳¨׳׳“׳¨׳ ׳׳™׳ ג€” ׳׳׳™׳¥ ׳”׳—׳׳˜׳•׳× ׳׳ ׳׳₪׳—׳™׳× ׳“׳™׳•׳§. ׳”׳׳•׳— ׳׳•׳׳“ "׳׳ ׳”׳" ׳׳× ׳”׳׳—׳¥.', icon: 'נ”¥' },
            { title: 'Practice Effect', desc: '׳׳™׳׳•׳ ׳™׳•׳׳™ ׳©׳ 10 ׳“׳§׳•׳× ׳׳©׳₪׳¨ ׳–׳׳ ׳×׳’׳•׳‘׳” ׳‘-15% ׳×׳•׳ ׳©׳‘׳•׳¢. "Practice makes faster" ג€” ׳’׳ ׳‘׳׳•׳—.', icon: 'נ“ˆ' },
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

export default ReflexChallengeGame
