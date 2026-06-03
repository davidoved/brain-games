import { useState, useCallback, useEffect, useRef } from 'react'
import { useUser } from '../context/UserContext'
import { useKeyboardRestart } from '../hooks/useEffects'
import ShareResult from '../components/ShareResult'
import BrainTip from '../components/BrainTip'

const SHAPES = ['נ”´', 'נ”µ', 'נ¢', 'נ¡']

function SpeedMatchGame() {
  const { addPoints } = useUser()
  const [phase, setPhase] = useState('idle')
  const [prevCard, setPrevCard] = useState(null)
  const [currCard, setCurrCard] = useState(null)
  const [score, setScore] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [wrong, setWrong] = useState(0)
  const [round, setRound] = useState(0)
  const [timeLeft, setTimeLeft] = useState(30)
  const [highScore, setHighScore] = useState(() => Number.parseInt(localStorage.getItem('speedMatchHighScore')) || 0)
  const timerRef = useRef(null)

  const TOTAL_ROUNDS = 25

  const nextCard = useCallback(() => {
    const card = Math.floor(Math.random() * SHAPES.length)
    setPrevCard(currCard)
    setCurrCard(card)
  }, [currCard])

  const startGame = useCallback(() => {
    const first = Math.floor(Math.random() * SHAPES.length)
    setPrevCard(first)
    setCurrCard(first)
    setPhase('playing')
    setScore(0)
    setCorrect(0)
    setWrong(0)
    setRound(0)
    setTimeLeft(30)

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
  }, [])
  useKeyboardRestart(startGame, phase)

  useEffect(() => {
    if (timeLeft === 0 && phase === 'playing') {
      clearInterval(timerRef.current)
      setPhase('over')
      const pts = Math.max(10, score)
      addPoints(pts, 'speedMatch', score)
      if (score >= 50) window.dispatchEvent(new CustomEvent('brain-confetti'))
      window.dispatchEvent(new CustomEvent('brain-toast', { detail: { message: `+${pts} ׳ ׳§׳•׳“׳•׳×!`, type: 'xp' } }))
      if (score > highScore) {
        setHighScore(score)
        localStorage.setItem('speedMatchHighScore', score.toString())
      }
    }
  }, [timeLeft, phase, score, highScore, addPoints])

  const handleAnswer = useCallback((isSame) => {
    if (phase !== 'playing' || prevCard === null || currCard === null) return
    const actualSame = prevCard === currCard
    const right = isSame === actualSame

    if (right) {
      setScore(s => s + 20)
      setCorrect(c => c + 1)
    } else {
      setScore(s => Math.max(0, s - 10))
      setWrong(w => w + 1)
    }

    const newRound = round + 1
    setRound(newRound)

    if (newRound >= TOTAL_ROUNDS) {
      clearInterval(timerRef.current)
      const pts = Math.max(1, Math.floor((right ? score + 20 : score) / 5))
      addPoints(pts, 'speedMatch', right ? score + 20 : score)
      setPhase('over')
      if (pts >= 10) window.dispatchEvent(new CustomEvent('brain-confetti'))
      window.dispatchEvent(new CustomEvent('brain-toast', { detail: { message: `+${pts} ׳ ׳§׳•׳“׳•׳×!`, type: 'xp' } }))
    } else {
      nextCard()
    }
  }, [phase, prevCard, currCard, round, score, nextCard, addPoints])

  return (
    <div className="game-ui-container">
      <div className="game-ui-header">
        <h2>׳”׳×׳׳׳” ׳׳”׳™׳¨׳”</h2>
        <p>׳”׳׳ ׳”׳¦׳•׳¨׳” ׳”׳ ׳•׳›׳—׳™׳× ׳–׳”׳” ׳׳§׳•׳“׳׳×?</p>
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
          <p style={{ color: 'var(--text-secondary)', marginBottom: 8 }}>׳“׳™׳•׳§: {correct + wrong > 0 ? Math.round((correct / (correct + wrong)) * 100) : 0}%</p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>׳©׳™׳: {highScore}</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
            <ShareResult game="׳”׳×׳׳׳” ׳׳”׳™׳¨׳”" score={score} />
            <button className="restart-btn" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
          </div>
          <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-muted)' }}>
            ׳׳—׳¥ <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Space</kbd> ׳׳• <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Enter</kbd> ׳›׳“׳™ ׳׳©׳—׳§ ׳©׳•׳‘
          </div>
        </div>
      )}

      {phase === 'playing' && currCard !== null && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 80, marginBottom: 32, minHeight: 100 }}>
            {SHAPES[currCard]}
          </div>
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
          <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳׳”׳™׳¨׳•׳×</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳”׳×׳׳׳” ׳׳”׳™׳¨׳” ׳׳׳׳ ׳× ׳‘׳׳•׳—</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳”׳—׳׳˜׳•׳× ׳׳”׳™׳¨׳•׳× ׳“׳•׳¨׳©׳•׳× ׳¢׳™׳‘׳•׳“ ׳•׳™׳–׳•׳׳׳™, ׳”׳©׳•׳•׳׳”, ׳•׳×׳’׳•׳‘׳” ׳׳•׳˜׳•׳¨׳™׳× ג€” ׳”׳›׳ ׳×׳•׳ ׳©׳‘׳¨׳™׳¨ ׳©׳ ׳™׳™׳”</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { title: 'Perceptual Decision', desc: '׳”׳׳•׳— ׳׳§׳‘׳ ׳”׳—׳׳˜׳•׳× ׳×׳₪׳™׳¡׳×׳™׳•׳× ג€” ׳׳ ׳¨׳§ "׳׳¨׳׳•׳×" ׳׳׳ "׳׳”׳—׳׳™׳˜" ׳׳” ׳¨׳•׳׳™׳. ׳–׳” ׳¢׳™׳‘׳•׳“ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ ׳₪׳¢׳™׳.', icon: 'נ‘ן¸' },
            { title: 'Drift Diffusion', desc: '׳׳•׳“׳ Drift Diffusion: ׳”׳׳•׳— "׳׳¦׳‘׳™׳¢" ׳׳׳˜ ׳׳›׳™׳•׳•׳ ׳”׳×׳©׳•׳‘׳” ׳”׳ ׳›׳•׳ ׳”. ׳™׳•׳×׳¨ ׳׳™׳“׳¢ = ׳”׳—׳׳˜׳” ׳׳”׳™׳¨׳” ׳™׳•׳×׳¨.', icon: 'נ“' },
            { title: 'Speed-Accuracy Tradeoff', desc: '׳׳”׳™׳¨׳•׳× ׳׳•׳ ׳“׳™׳•׳§ ג€” tradeoff ׳‘׳™׳•׳׳•׳’׳™. ׳”׳׳•׳— ׳™׳›׳•׳ ׳׳”׳™׳•׳× ׳׳”׳™׳¨ ׳׳• ׳׳“׳•׳™׳§, ׳׳ ׳×׳׳™׳“ ׳©׳ ׳™׳”׳. ׳׳™׳׳•׳ ׳׳©׳₪׳¨ ׳׳× ׳©׳ ׳™׳”׳.', icon: 'ג–ן¸' },
            { title: 'Response Inhibition', desc: '׳›׳©׳”׳×׳©׳•׳‘׳” ׳”׳™׳ "׳©׳•׳ ׳”" ג€” ׳”׳׳•׳— ׳¦׳¨׳™׳ "׳׳¢׳¦׳•׳¨" ׳׳× ׳”׳¨׳₪׳׳§׳¡ ׳”׳¨׳׳©׳•׳ ׳™ ׳•"׳׳׳—׳•׳¥" ׳¢׳ ׳”׳›׳₪׳×׳•׳¨ ׳”׳ ׳›׳•׳. Inhibitory control.', icon: 'נ›‘' },
            { title: 'Basal Ganglia', desc: '׳”-basal ganglia ׳׳‘׳¦׳¢׳•׳× ׳׳× ׳”׳”׳—׳׳˜׳” "׳׳¢׳©׳•׳×" ׳׳• "׳׳ ׳׳¢׳©׳•׳×". ׳”׳ "׳©׳¢׳¨" ׳׳₪׳¢׳•׳׳”. ׳׳™׳׳•׳ ׳׳©׳₪׳¨ ׳׳× ׳׳”׳™׳¨׳•׳× ׳”׳©׳¢׳¨.', icon: 'נ§ ' },
            { title: '׳’׳׳™ ׳׳•׳— ׳•׳×׳’׳•׳‘׳”', desc: '׳”׳—׳׳˜׳” ׳׳”׳™׳¨׳” ׳׳׳•׳•׳” ׳‘׳’׳׳™ LRP (lateralized readiness potential) ג€” ׳’׳ ׳׳•׳—׳™ ׳©׳׳•׳₪׳™׳¢ 100ms ׳׳₪׳ ׳™ ׳×׳’׳•׳‘׳”. ׳”׳׳•׳— "׳׳×׳›׳•׳ ׳".', icon: 'ג¡' },
            { title: 'Frontal Eye Fields', desc: '׳׳–׳•׳¨׳™ FEF ׳‘׳׳•׳— ׳”׳§׳“׳׳™ ׳׳›׳•׳•׳ ׳™׳ ׳׳× ׳”׳׳‘׳˜ ׳•׳׳× ׳×׳©׳•׳׳× ׳”׳׳‘ ׳”׳—׳–׳•׳×׳™׳×. ׳׳™׳׳•׳ ׳׳©׳₪׳¨ ׳׳× ׳׳”׳™׳¨׳•׳× ׳”׳¡׳§׳ ׳™׳ ׳’ ׳”׳•׳•׳™׳–׳•׳׳׳™.', icon: 'נ‘€' },
            { title: 'Parietal Cortex', desc: '׳§׳׳™׳₪׳× ׳”׳₪׳¨׳™׳׳˜׳׳™׳× ׳׳©׳׳‘׳× ׳׳™׳“׳¢ ׳—׳–׳•׳×׳™ ׳•׳׳•׳˜׳•׳¨׳™ ג€” "׳׳” ׳¨׳׳™׳×׳™ + ׳׳” ׳׳¢׳©׳•׳×". ׳§׳¨׳™׳˜׳™ ׳׳׳©׳™׳׳•׳× ׳”׳×׳׳׳” ׳׳”׳™׳¨׳”.', icon: 'נ¯' },
            { title: 'Myelination and Speed', desc: '׳¡׳™׳‘׳™ ׳¢׳¦׳‘ ׳׳׳•׳׳™׳ ׳™׳ ׳׳¢׳‘׳™׳¨׳™׳ ׳׳•׳×׳•׳× ׳₪׳™ 100 ׳™׳•׳×׳¨ ׳׳”׳¨. ׳׳™׳׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ ׳׳’׳‘׳™׳¨ ׳׳™׳׳׳™׳ ׳¦׳™׳” ׳•׳׳׳™׳¥ ׳×׳’׳•׳‘׳•׳×.', icon: 'נ”‹' },
            { title: 'Neuroplasticity in Speed', desc: '׳׳™׳׳•׳ ׳׳”׳™׳¨׳•׳× ׳׳©׳ ׳” ׳׳× ׳”׳׳•׳— ג€” ׳׳—׳–׳§ ׳׳× ׳”׳§׳©׳¨׳™׳ ׳‘׳™׳ ׳§׳׳™׳₪׳× ׳”׳¨׳׳™׳™׳” ׳׳‘׳–׳ ׳’׳ ׳’׳׳™׳”. "׳׳” ׳©׳׳•׳׳׳ ׳ ׳¢׳©׳” ׳׳”׳™׳¨".', icon: 'נ§¬' },
            { title: 'Attentional Blink', desc: '׳׳—׳¨׳™ ׳’׳™׳¨׳•׳™ ׳׳₪׳×׳™׳¢, ׳”׳׳•׳— "׳׳₪׳¡׳₪׳¡" ׳’׳™׳¨׳•׳™׳™׳ ׳ ׳•׳¡׳₪׳™׳ ׳-200-500ms. ׳׳™׳׳•׳ ׳׳§׳¦׳¨ ׳׳× ׳”-blink ׳•׳׳©׳₪׳¨ ׳¨׳™׳‘׳•׳™ ׳׳©׳™׳׳•׳×.', icon: 'נ‘ן¸ג€נ—¨ן¸' },
            { title: 'Urgency Signal', desc: '׳›׳©׳”׳–׳׳ ׳ ׳“׳—׳§, ׳”׳׳•׳— ׳׳©׳—׳¨׳¨ ׳ ׳•׳¨׳׳“׳¨׳ ׳׳™׳ ׳©׳׳׳™׳¥ ׳”׳—׳׳˜׳•׳× ׳׳ ׳׳₪׳—׳™׳× ׳“׳™׳•׳§. ׳׳—׳¥ ׳–׳׳ = tradeoff ׳‘׳™׳•׳׳•׳’׳™ ׳׳׳™׳×׳™.', icon: 'ג±ן¸' },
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

export default SpeedMatchGame
