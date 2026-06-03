import { useState, useCallback, useEffect, useRef } from 'react'
import { useUser } from '../context/UserContext'
import { useKeyboardRestart } from '../hooks/useEffects'
import ShareResult from '../components/ShareResult'
import BrainTip from '../components/BrainTip'

function AimTrainerGame() {
  const { addPoints } = useUser()
  const [phase, setPhase] = useState('idle')
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(30)
  const [hits, setHits] = useState(0)
  const [misses, setMisses] = useState(0)
  const [target, setTarget] = useState(null)
  const [highScore, setHighScore] = useState(() => Number.parseInt(localStorage.getItem('aimHighScore')) || 0)
  const timerRef = useRef(null)
  const containerRef = useRef(null)
  const timeoutsRef = useRef([])

  const spawnTarget = useCallback(() => {
    const container = containerRef.current
    if (!container) return
    const rect = container.getBoundingClientRect()
    const size = Math.max(40, 80 - hits * 2)
    const x = Math.random() * (rect.width - size - 20) + 10
    const y = Math.random() * (rect.height - size - 20) + 10
    setTarget({ x, y, size, id: Date.now() })
  }, [hits])

  const startGame = useCallback(() => {
    setPhase('playing')
    setScore(0)
    setTimeLeft(30)
    setHits(0)
    setMisses(0)
    setTarget(null)
    const t = setTimeout(() => spawnTarget(), 500)
    timeoutsRef.current.push(t)

    timerRef.current = setInterval(() => {
      if (document.hidden) return
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current)
          setPhase('over')
          const pts = Math.max(1, Math.floor(score / 5))
          addPoints(pts, 'aim', score)
          if (score >= 20) window.dispatchEvent(new CustomEvent('brain-confetti'))
          window.dispatchEvent(new CustomEvent('brain-toast', { detail: { message: `+${pts} ׳ ׳§׳•׳“׳•׳×!`, type: 'xp' } }))
          if (score > highScore) {
            setHighScore(score)
            localStorage.setItem('aimHighScore', score.toString())
          }
          return 0
        }
        return t - 1
      })
    }, 1000)
  }, [spawnTarget, addPoints, score, highScore])
  useKeyboardRestart(startGame, phase)

  const handleHit = useCallback(() => {
    if (phase !== 'playing') return
    const timeBonus = Math.max(1, 20 - hits)
    const pts = 15 + timeBonus
    setScore(s => s + pts)
    setHits(h => h + 1)
    setTarget(null)
    const t = setTimeout(() => spawnTarget(), 300 + Math.random() * 400)
    timeoutsRef.current.push(t)
  }, [phase, hits, spawnTarget])

  const handleMiss = useCallback((e) => {
    if (phase !== 'playing') return
    if (e.target === containerRef.current) {
      setMisses(m => m + 1)
      setScore(s => Math.max(0, s - 5))
    }
  }, [phase])

  useEffect(() => {
    return () => {
      clearInterval(timerRef.current)
      timeoutsRef.current.forEach(clearTimeout)
    }
  }, [])

  return (
    <div className="game-ui-container">
      <div className="game-ui-header">
        <h2>׳׳™׳׳•׳ ׳׳™׳§׳•׳“</h2>
        <p>׳׳—׳¥ ׳¢׳ ׳”׳׳˜׳¨׳•׳× ׳‘׳׳”׳™׳¨׳•׳× ג€” ׳”׳ ׳׳×׳›׳•׳•׳¦׳•׳× ׳›׳›׳ ׳©׳׳×׳§׳“׳׳™׳</p>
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
          <p style={{ fontSize: 11, color: 'var(--text-secondary)' }}>׳₪׳’׳™׳¢׳•׳×</p>
          <p style={{ fontSize: 22, fontWeight: 700 }}>{hits}</p>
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
          <p style={{ color: 'var(--text-secondary)', marginBottom: 8 }}>׳₪׳’׳™׳¢׳•׳×: {hits} | ׳”׳—׳˜׳׳•׳×: {misses}</p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>׳©׳™׳: {highScore}</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
            <ShareResult game="׳׳™׳׳•׳ ׳׳™׳§׳•׳“" score={score} />
            <button className="restart-btn" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
          </div>
          <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-muted)' }}>
            ׳׳—׳¥ <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Space</kbd> ׳׳• <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Enter</kbd> ׳›׳“׳™ ׳׳©׳—׳§ ׳©׳•׳‘
          </div>
        </div>
      )}

      {phase === 'playing' && (
        <div
          ref={containerRef}
          onClick={handleMiss}
          style={{
            position: 'relative',
            width: 'min(500px, 90vw)',
            height: 300,
            background: 'var(--surface)',
            borderRadius: 20,
            border: '2px solid var(--border)',
            overflow: 'hidden',
            cursor: 'crosshair',
          }}
        >
          {target && (
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); handleHit() }}
              style={{
                position: 'absolute',
                left: target.x,
                top: target.y,
                width: target.size,
                height: target.size,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--primary), var(--primary-dark))',
                border: '3px solid white',
                cursor: 'pointer',
                boxShadow: '0 0 20px rgba(255,107,53,0.5)',
                outline: 'none',
                padding: 0,
              }}
            />
          )}
        </div>
      )}

      {/* BRAIN SCIENCE SECTION */}
      <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳׳™׳§׳•׳“</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳׳™׳׳•׳ ׳׳™׳§׳•׳“ ׳׳׳׳ ׳‘׳׳•׳—</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳׳—׳™׳¦׳” ׳¢׳ ׳׳˜׳¨׳” ׳ ׳¢׳” ׳“׳•׳¨׳©׳× ׳—׳™׳‘׳•׳¨ ׳׳•׳©׳׳ ׳‘׳™׳ ׳¨׳׳™׳™׳”, ׳—׳™׳©׳•׳‘ ׳׳¨׳—׳‘׳™, ׳•׳×׳™׳׳•׳ ׳׳•׳˜׳•׳¨׳™</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { title: 'Hand-Eye Coordination', desc: '׳׳¡׳׳•׳ sensorimotor = ׳׳•׳— ׳§׳˜׳ (cerebellum) + ׳§׳•׳¨׳˜׳§׳¡ ׳׳•׳˜׳•׳¨׳™. ׳×׳™׳׳•׳ ׳‘׳™׳ ׳¨׳׳™׳™׳” ׳׳™׳“ = ׳׳™׳•׳׳ ׳•׳× ׳‘׳¡׳™׳¡׳™׳×.', icon: 'נ₪' },
            { title: 'Saccadic Eye Movement', desc: '׳×׳ ׳•׳¢׳•׳× ׳¢׳™׳ ׳™׳™׳ ׳׳”׳™׳¨׳•׳× (saccades) ׳׳›׳•׳•׳ ׳•׳× ׳׳׳˜׳¨׳”. 3-5 saccades ׳‘׳©׳ ׳™׳™׳”. ׳׳™׳׳•׳ ׳׳©׳₪׳¨ ׳“׳™׳•׳§.', icon: 'נ‘ן¸' },
            { title: 'Cerebellum', desc: '׳”׳׳•׳— ׳”׳§׳˜׳ ׳׳—׳¨׳׳™ ׳¢׳ ׳×׳™׳׳•׳ ׳×׳ ׳•׳¢׳”, ׳×׳–׳׳•׳, ׳•׳“׳™׳•׳§. ׳”׳•׳ "׳׳›׳™׳™׳" ׳׳× ׳”׳×׳ ׳•׳¢׳” ׳‘׳–׳׳ ׳׳׳×.', icon: 'נ§ ' },
            { title: 'Spatial Processing', desc: '׳”׳§׳׳™׳₪׳” ׳”׳₪׳¨׳™׳׳˜׳׳™׳× ׳׳—׳©׳‘׳× ׳׳¨׳—׳§, ׳–׳•׳•׳™׳×, ׳•׳׳”׳™׳¨׳•׳×. ׳—׳™׳©׳•׳‘ ׳׳¨׳—׳‘׳™ = ׳׳™׳•׳׳ ׳•׳× ׳׳‘׳•׳׳•׳¦׳™׳•׳ ׳™׳×.', icon: 'נ“' },
            { title: 'Reaction + Precision', desc: '׳׳ ׳¨׳§ ׳׳”׳™׳¨׳•׳× ג€” ׳’׳ ׳“׳™׳•׳§. ׳”׳׳¦׳‘׳¢ ׳¦׳¨׳™׳›׳” "׳׳ ׳—׳•׳×" ׳¢׳ ׳”׳׳˜׳¨׳”. Fine motor control = PFC + cerebellum.', icon: 'נ¯' },
            { title: 'Gaming Skills Transfer', desc: '׳©׳—׳§׳ ׳™ FPS ׳׳§׳¦׳•׳¢׳™׳™׳ ׳׳¨׳׳™׳ ׳–׳׳ ׳™ ׳×׳’׳•׳‘׳” ׳•׳“׳™׳•׳§ ׳¢׳“׳™׳₪׳™׳. ׳׳™׳׳•׳ ׳׳©׳—׳§׳™ ׳׳©׳₪׳¨ ׳׳™׳•׳׳ ׳•׳™׳•׳× ׳׳•׳˜׳•׳¨׳™׳•׳× ׳׳•׳¨׳›׳‘׳•׳×.', icon: 'נ®' },
            { title: 'Parietal Eye Fields', desc: 'PEF (Parietal Eye Fields) ׳׳›׳•׳•׳ ׳™׳ ׳×׳ ׳•׳¢׳•׳× ׳¢׳™׳ ׳™׳™׳ ׳׳׳˜׳¨׳•׳× ׳—׳“׳©׳•׳×. ׳׳™׳׳•׳ ׳׳©׳₪׳¨ ׳׳× ׳”׳׳”׳™׳¨׳•׳× ׳©׳‘׳” ׳”׳¢׳™׳ "׳ ׳¦׳׳“׳×" ׳׳׳˜׳¨׳”.', icon: 'נ‘€' },
            { title: 'Motor Cortex Plasticity', desc: '׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳׳•׳˜׳•׳¨׳™ ׳׳׳¨׳’׳ ׳׳—׳“׳© ׳׳× ׳¢׳¦׳׳• ׳׳₪׳™ ׳©׳™׳׳•׳©. ׳׳™׳׳•׳ aim ׳׳©׳₪׳™׳¢ ׳¢׳ ׳”׳׳–׳•׳¨ ׳”׳™׳™׳¦׳•׳’׳™ ׳©׳ ׳”׳™׳“ ׳‘׳׳•׳—.', icon: 'נ§¬' },
            { title: 'Dopamine Reward', desc: '׳׳—׳™׳¦׳” ׳׳“׳•׳™׳§׳× ׳׳©׳—׳¨׳¨׳× ׳“׳•׳₪׳׳™׳. ׳”׳׳•׳— "׳׳×׳’׳׳" ׳¢׳ ׳“׳™׳•׳§ ׳•׳׳—׳–׳§ ׳׳× ׳”׳׳¡׳׳•׳׳™׳ ׳©׳¢׳‘׳“׳•. ׳–׳” learning by reward.', icon: 'נ¯' },
            { title: 'Peripheral to Central', desc: '׳”׳׳•׳— ׳׳©׳×׳׳© ׳‘׳¨׳׳™׳™׳” ׳”׳™׳§׳₪׳™׳× ׳›׳“׳™ "׳׳—׳₪׳©" ׳׳× ׳”׳׳˜׳¨׳” ׳”׳‘׳׳”, ׳•׳‘׳¨׳׳™׳™׳” ׳׳¨׳›׳–׳™׳× ׳›׳“׳™ "׳׳›׳•׳•׳". ׳׳™׳׳•׳ ׳׳©׳₪׳¨ ׳׳× ׳”׳׳¢׳‘׳¨ ׳‘׳™׳ ׳”׳.', icon: 'נ‘ן¸ג€נ—¨ן¸' },
            { title: 'Anticipation', desc: '׳©׳—׳§׳ ׳™׳ ׳׳ ׳•׳¡׳™׳ "׳׳ ׳‘׳׳™׳" ׳”׳™׳›׳ ׳×׳•׳₪׳™׳¢ ׳”׳׳˜׳¨׳” ׳”׳‘׳׳”. ׳–׳” ׳©׳™׳׳•׳© ׳‘-cerebellum ׳׳—׳™׳–׳•׳™ ׳×׳ ׳•׳¢׳” ג€” ׳™׳›׳•׳׳× ׳׳“׳”׳™׳׳” ׳©׳ ׳”׳׳•׳—.', icon: 'נ”®' },
            { title: 'Fatigue and Focus', desc: '׳¨׳™׳›׳•׳– ׳׳׳•׳¨׳ ׳–׳׳ ׳“׳•׳¨׳© ׳ ׳•׳¨׳׳“׳¨׳ ׳׳™׳. ׳׳™׳׳•׳ ׳׳©׳₪׳¨ ׳׳× ׳”-endurance ׳©׳ ׳¨׳©׳× ׳”׳§׳©׳‘ ג€” ׳›׳׳• ׳¨׳™׳¦׳” ׳׳׳•׳—.', icon: 'נ”¥' },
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

export default AimTrainerGame
