import { useState, useCallback, useEffect, useRef } from 'react'
import { useUser } from '../context/UserContext'
import { useKeyboardRestart } from '../hooks/useEffects'
import ShareResult from '../components/ShareResult'
import BrainTip from '../components/BrainTip'

function FocusGridGame() {
  const { addPoints } = useUser()
  const [phase, setPhase] = useState('idle')
  const [level, setLevel] = useState(1)
  const [targets, setTargets] = useState([])
  const [found, setFound] = useState([])
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(30)
  const [highScore, setHighScore] = useState(() => Number.parseInt(localStorage.getItem('focusGridHighScore')) || 0)
  const timerRef = useRef(null)

  const size = Math.min(7, 4 + Math.floor(level / 3))
  const total = size * size
  const targetCount = Math.min(5, 2 + Math.floor(level / 2))

  const startLevel = useCallback((lvl) => {
    const s = Math.min(7, 4 + Math.floor(lvl / 3))
    const t = Math.min(5, 2 + Math.floor(lvl / 2))
    const cells = []
    while (cells.length < t) {
      const c = Math.floor(Math.random() * (s * s))
      if (!cells.includes(c)) cells.push(c)
    }
    setTargets(cells)
    setFound([])
    setTimeLeft(30)
    setPhase('watch')

    const timeout = setTimeout(() => {
      setPhase('play')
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
    }, 1500 + lvl * 200)
    return timeout
  }, [])

  const startGame = useCallback(() => {
    setLevel(1)
    setScore(0)
    startLevel(1)
  }, [startLevel])
  useKeyboardRestart(startGame, phase)

  useEffect(() => {
    if (timeLeft === 0 && phase === 'play') {
      clearInterval(timerRef.current)
      setPhase('over')
      const pts = Math.max(1, Math.floor(score / 5))
      addPoints(pts, 'focusGrid', score)
      if (score >= 30) window.dispatchEvent(new CustomEvent('brain-confetti'))
      window.dispatchEvent(new CustomEvent('brain-toast', { detail: { message: `+${pts} ׳ ׳§׳•׳“׳•׳×!`, type: 'xp' } }))
      if (score > highScore) {
        setHighScore(score)
        localStorage.setItem('focusGridHighScore', score.toString())
      }
    }
  }, [timeLeft, phase, score, highScore, addPoints])

  const handleClick = useCallback((cell) => {
    if (phase !== 'play') return
    if (found.includes(cell)) return

    if (targets.includes(cell)) {
      const newFound = [...found, cell]
      setFound(newFound)
      if (newFound.length === targets.length) {
        clearInterval(timerRef.current)
        const pts = level * 40
        const newScore = score + pts
        setScore(newScore)
        const nextLevel = level + 1
        setLevel(nextLevel)
        const t = setTimeout(() => startLevel(nextLevel), 400)
        timerRef.current = t
      }
    } else {
      setScore(s => Math.max(0, s - 15))
    }
  }, [phase, found, targets, level, score, startLevel])

  return (
    <>
    <div className="game-ui-container">
      <div className="game-ui-header">
        <h2>׳¨׳©׳× ׳”׳§׳©׳‘</h2>
        <p>׳–׳›׳•׳¨ ׳׳™׳׳• ׳×׳׳™׳ ׳”׳‘׳”׳™׳§׳• ׳•׳׳—׳¥ ׳¨׳§ ׳¢׳׳™׳”׳</p>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap', justifyContent: 'center' }}>
        <div style={{ background: 'var(--surface)', padding: '12px 20px', borderRadius: 14, border: '1px solid var(--border)', textAlign: 'center' }}>
          <p style={{ fontSize: 11, color: 'var(--text-secondary)' }}>׳©׳׳‘</p>
          <p style={{ fontSize: 22, fontWeight: 700, color: 'var(--primary)' }}>{level}</p>
        </div>
        <div style={{ background: 'var(--surface)', padding: '12px 20px', borderRadius: 14, border: '1px solid var(--border)', textAlign: 'center' }}>
          <p style={{ fontSize: 11, color: 'var(--text-secondary)' }}>׳ ׳™׳§׳•׳“</p>
          <p style={{ fontSize: 22, fontWeight: 700 }}>{score}</p>
        </div>
        <div style={{ background: 'var(--surface)', padding: '12px 20px', borderRadius: 14, border: '1px solid var(--border)', textAlign: 'center' }}>
          <p style={{ fontSize: 11, color: 'var(--text-secondary)' }}>׳–׳׳</p>
          <p style={{ fontSize: 22, fontWeight: 700, color: timeLeft <= 5 ? '#ff8a80' : 'var(--text)' }}>{phase === 'watch' ? 'ג€”' : `${timeLeft}s`}</p>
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
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <p style={{ fontSize: 36, fontWeight: 800, color: 'var(--primary)', marginBottom: 8 }}>׳ ׳’׳׳¨!</p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 8 }}>׳”׳’׳¢׳× ׳׳©׳׳‘ {level} | {score} ׳ ׳§׳•׳“׳•׳×</p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>׳©׳™׳: {highScore}</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
            <ShareResult game="׳¨׳©׳× ׳”׳§׳©׳‘" score={score} />
            <button className="restart-btn" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
          </div>
          <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-muted)' }}>
            ׳׳—׳¥ <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Space</kbd> ׳׳• <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Enter</kbd> ׳›׳“׳™ ׳׳©׳—׳§ ׳©׳•׳‘
          </div>
        </div>
      )}

      {(phase === 'watch' || phase === 'play') && (
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${size}, 1fr)`, gap: 8, maxWidth: 380, width: '100%' }}>
          {Array.from({ length: total }).map((_, i) => {
            const isTarget = targets.includes(i)
            const isFound = found.includes(i)
            const showHighlight = phase === 'watch' && isTarget
            return (
              <button
                key={`focus-${i}`}
                type="button"
                onClick={() => handleClick(i)}
                disabled={phase !== 'play'}
                style={{
                  aspectRatio: '1',
                  borderRadius: 10,
                  border: '2px solid var(--border)',
                  background: showHighlight ? 'linear-gradient(135deg, var(--primary), var(--accent))' : isFound ? 'var(--success)' : 'var(--surface)',
                  cursor: phase === 'play' ? 'pointer' : 'default',
                  outline: 'none',
                  padding: 0,
                  transition: 'all 0.15s',
                  opacity: isFound ? 0.5 : 1,
                }}
              />
            )
          })}
        </div>
      )}
    </div>

    {/* BRAIN SCIENCE SECTION */}
    <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳¨׳©׳×</div>
        <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳¨׳©׳× ׳”׳§׳©׳‘ ׳׳׳׳ ׳× ׳‘׳׳•׳—</h3>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳–׳›׳™׳¨׳× ׳׳™׳§׳•׳׳™׳ ׳‘׳¨׳©׳× ׳“׳•׳¨׳©׳× ׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™, ׳§׳©׳‘ ׳—׳–׳•׳×׳™, ׳•׳×׳™׳׳•׳ ׳¢׳™׳-׳™׳“</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
        {[
          { title: 'Spatial Memory', desc: '׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳©׳•׳׳¨ ׳׳™׳§׳•׳׳™׳ ׳‘׳¨׳©׳×. ׳›׳ ׳×׳ = ׳§׳•׳׳•׳¨׳“׳™׳ ׳˜׳” (x,y). ׳”׳׳•׳— ׳׳•׳׳“ "׳׳₪׳× ׳¨׳©׳×" ׳₪׳ ׳™׳׳™׳×.', icon: 'נ—÷ן¸' },
          { title: 'Visual Attention', desc: '׳”׳׳•׳— ׳¦׳¨׳™׳ ׳׳¡׳¨׳•׳§ ׳׳× ׳”׳¨׳©׳× ׳•"׳׳¡׳׳" ׳׳× ׳”׳×׳׳™׳ ׳”׳ ׳›׳•׳ ׳™׳. Dorsal attention network = ׳¡׳¨׳™׳§׳” ׳׳›׳•׳•׳ ׳×.', icon: 'נ‘ן¸' },
          { title: 'Working Memory', desc: '׳›׳›׳ ׳©׳”׳¨׳©׳× ׳’׳“׳•׳׳” ׳™׳•׳×׳¨ ג€” ׳›׳ ׳¦׳¨׳™׳ ׳׳©׳׳•׳¨ ׳™׳•׳×׳¨ ׳׳™׳§׳•׳׳™׳ ׳‘׳–׳™׳›׳¨׳•׳ ׳”׳¢׳‘׳•׳“׳”. ׳׳™׳׳•׳ ׳׳’׳‘׳™׳¨ ׳׳× ׳”׳§׳™׳‘׳•׳׳×.', icon: 'נ’¾' },
          { title: 'Serial Recall', desc: '׳”׳׳•׳— ׳©׳•׳׳¨ ׳׳ ׳¨׳§ "׳׳™׳₪׳”" ׳׳׳ ׳’׳ "׳‘׳׳™׳–׳” ׳¡׳“׳¨". ׳–׳” serial memory ג€” ׳™׳›׳•׳׳× ׳§׳¨׳™׳˜׳™׳× ׳׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™.', icon: 'נ“' },
          { title: 'PFC Activation', desc: '׳”-PFC ׳׳ ׳”׳ ׳׳× ׳”׳–׳™׳›׳¨׳•׳ ׳”׳׳¨׳—׳‘׳™. ׳›׳›׳ ׳©׳”׳¨׳©׳× ׳׳•׳¨׳›׳‘׳× ׳™׳•׳×׳¨ ג€” ׳›׳ ׳”-PFC ׳¢׳•׳‘׳“ ׳§׳©׳” ׳™׳•׳×׳¨.', icon: 'נ§ ' },
          { title: 'Chunking Grid', desc: '׳©׳—׳§׳ ׳™׳ ׳׳ ׳•׳¡׳™׳ "׳׳§׳‘׳¦׳™׳" ׳׳× ׳”׳¨׳©׳× ג€” 2x2, ׳¦׳•׳¨׳× L, ׳§׳•. Chunking ׳׳›׳₪׳™׳ ׳׳× ׳”׳§׳™׳‘׳•׳׳× ׳-7 ׳-20+.', icon: 'נ§©' },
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
    </>
  )
}

export default FocusGridGame
