import { useState, useCallback, useEffect, useRef } from 'react'
import { useUser } from '../context/UserContext'
import { useKeyboardRestart } from '../hooks/useEffects'
import ShareResult from '../components/ShareResult'
import BrainTip from '../components/BrainTip'

const GRID = 9

function PatternGame() {
  const { addPoints } = useUser()
  const [phase, setPhase] = useState('idle')
  const [pattern, setPattern] = useState([])
  const [playerIndex, setPlayerIndex] = useState(0)
  const [level, setLevel] = useState(1)
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(() => Number.parseInt(localStorage.getItem('patternHighScore')) || 0)
  const [activeCell, setActiveCell] = useState(null)
  const [showing, setShowing] = useState(false)
  const timeoutsRef = useRef([])
  const mountedRef = useRef(true)

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      timeoutsRef.current.forEach(clearTimeout)
      timeoutsRef.current = []
    }
  }, [])

  const safeSet = useCallback((fn) => {
    if (mountedRef.current) fn()
  }, [])

  const showPattern = useCallback(async (seq) => {
    safeSet(() => setShowing(true))
    for (let i = 0; i < seq.length; i++) {
      if (!mountedRef.current) return
      safeSet(() => setActiveCell(seq[i]))
      await new Promise(r => {
        const t = setTimeout(r, 400)
        timeoutsRef.current.push(t)
      })
      safeSet(() => setActiveCell(null))
      await new Promise(r => {
        const t = setTimeout(r, 200)
        timeoutsRef.current.push(t)
      })
    }
    if (!mountedRef.current) return
    safeSet(() => setShowing(false))
    safeSet(() => setPlayerIndex(0))
  }, [safeSet])

  const startGame = useCallback(() => {
    const newPattern = [Math.floor(Math.random() * GRID)]
    setPattern(newPattern)
    setLevel(1)
    setScore(0)
    setPhase('watch')
    const t = setTimeout(() => showPattern(newPattern), 600)
    timeoutsRef.current.push(t)
  }, [showPattern])
  useKeyboardRestart(startGame, phase)

  const handleCellClick = useCallback((cellIndex) => {
    if (phase !== 'play' || showing) return

    safeSet(() => setActiveCell(cellIndex))
    const t = setTimeout(() => safeSet(() => setActiveCell(null)), 200)
    timeoutsRef.current.push(t)

    if (cellIndex === pattern[playerIndex]) {
      if (playerIndex + 1 === pattern.length) {
        const newScore = score + level * 50
        setScore(newScore)
        if (newScore > highScore) {
          setHighScore(newScore)
          localStorage.setItem('patternHighScore', newScore.toString())
        }
        const nextPattern = [...pattern, Math.floor(Math.random() * GRID)]
        setPattern(nextPattern)
        setLevel(l => l + 1)
        setPhase('watch')
        const t2 = setTimeout(() => showPattern(nextPattern), 600)
        timeoutsRef.current.push(t2)
      } else {
        setPlayerIndex(i => i + 1)
      }
    } else {
      const pts = Math.max(1, Math.floor(score / 5))
      addPoints(pts, 'pattern', score)
      setPhase('gameover')
      if (score >= 20) window.dispatchEvent(new CustomEvent('brain-confetti'))
      window.dispatchEvent(new CustomEvent('brain-toast', { detail: { message: `+${pts} ׳ ׳§׳•׳“׳•׳×!`, type: 'xp' } }))
    }
  }, [phase, showing, pattern, playerIndex, score, level, highScore, showPattern, safeSet])

  return (
    <>
    <div className="game-ui-container">
      <div className="game-ui-header">
        <h2>׳–׳™׳›׳¨׳•׳ ׳×׳‘׳ ׳™׳•׳×</h2>
        <p>׳–׳›׳•׳¨ ׳׳× ׳”׳¨׳¦׳£ ׳•׳”׳—׳–׳¨ ׳¢׳׳™׳• ג€” ׳›׳ ׳©׳׳‘ ׳׳•׳¡׳™׳£ ׳ ׳§׳•׳“׳”</p>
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

      {phase === 'gameover' && (
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <p style={{ fontSize: 36, fontWeight: 800, color: 'var(--primary)', marginBottom: 8 }}>׳ ׳’׳׳¨!</p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 8 }}>׳”׳’׳¢׳× ׳׳©׳׳‘ {level} | {score} ׳ ׳§׳•׳“׳•׳×</p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>׳©׳™׳: {highScore}</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
            <ShareResult game="׳“׳₪׳•׳¡׳™׳" score={score} />
            <button className="restart-btn" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
          </div>
          <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-muted)' }}>
            ׳׳—׳¥ <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Space</kbd> ׳׳• <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Enter</kbd> ׳›׳“׳™ ׳׳©׳—׳§ ׳©׳•׳‘
          </div>
        </div>
      )}

      {(phase === 'watch' || phase === 'play' || phase === 'gameover') && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 12,
            maxWidth: 360,
            width: '100%',
          }}
        >
          {Array.from({ length: GRID }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleCellClick(i)}
              disabled={phase !== 'play' || showing}
              style={{
                aspectRatio: '1',
                borderRadius: 16,
                border: '2px solid var(--border)',
                background: activeCell === i
                  ? 'linear-gradient(135deg, var(--secondary), var(--accent))'
                  : 'var(--surface)',
                cursor: phase === 'play' && !showing ? 'pointer' : 'default',
                transition: 'all 0.15s ease',
                outline: 'none',
                padding: 0,
                boxShadow: activeCell === i ? '0 0 30px rgba(0,184,212,0.4)' : 'none',
              }}
            />
          ))}
        </div>
      )}
    </div>

    {/* BRAIN SCIENCE SECTION */}
    <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳×׳‘׳ ׳™׳×</div>
        <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳–׳™׳›׳¨׳•׳ ׳×׳‘׳ ׳™׳•׳× ׳׳׳׳ ׳‘׳׳•׳—</h3>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳–׳›׳™׳¨׳× ׳¨׳¦׳£ ׳—׳–׳•׳×׳™-׳׳¨׳—׳‘׳™ ׳“׳•׳¨׳©׳× ׳–׳™׳›׳¨׳•׳ ׳¡׳“׳¨׳×׳™, ׳§׳©׳‘, ׳•׳×׳™׳׳•׳ ׳—׳–׳•׳×׳™-׳׳•׳˜׳•׳¨׳™</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
        {[
          { title: 'Serial Order Memory', desc: '׳”׳׳•׳— ׳©׳•׳׳¨ ׳׳ ׳¨׳§ "׳׳”" ׳׳׳ ׳’׳ "׳‘׳׳™׳–׳” ׳¡׳“׳¨". ׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ + PFC ׳¢׳•׳‘׳“׳™׳ ׳‘׳™׳—׳“ ׳›׳“׳™ ׳׳§׳•׳“׳“ ׳¨׳¦׳₪׳™׳ ׳—׳–׳•׳×׳™׳™׳.', icon: 'נ“' },
          { title: 'Visual Cortex', desc: '׳›׳ ׳×׳ ׳׳•׳₪׳¢׳ ׳‘׳§׳•׳¨׳˜׳§׳¡ ׳”׳¨׳׳™׳™׳×׳™ (V1-V2). ׳”׳׳•׳— ׳׳•׳׳“ ׳׳§׳©׳¨ ׳׳™׳§׳•׳׳™׳ ׳¢׳ ׳¡׳“׳¨ ג€” ׳™׳¦׳™׳¨׳× "׳׳₪׳× ׳–׳׳-׳׳¨׳—׳‘".', icon: 'נ‘ן¸' },
          { title: 'Chunking', desc: '׳©׳—׳§׳ ׳™׳ ׳׳ ׳•׳¡׳™׳ "׳׳§׳‘׳¦׳™׳" ׳¨׳¦׳₪׳™׳ ג€” 1-2-3 ׳”׳•׳₪׳ ׳"׳׳׳¢׳׳” ׳•׳׳– ׳׳׳˜׳”". Chunking ׳׳›׳₪׳™׳ ׳׳× ׳§׳™׳‘׳•׳׳× ׳”׳–׳™׳›׳¨׳•׳ ׳-7 ׳-20+.', icon: 'נ§©' },
          { title: 'Motor Sequence', desc: '׳׳—׳™׳¦׳•׳× ׳—׳•׳–׳¨׳•׳× ׳™׳•׳¦׳¨׳•׳× "׳×׳•׳›׳ ׳™׳× ׳׳•׳˜׳•׳¨׳™׳×" ׳‘-basal ganglia. ׳”׳׳•׳— ׳׳•׳׳“ ׳׳‘׳¦׳¢ ׳׳•׳˜׳•׳׳˜׳™׳× ג€” ׳›׳׳• "׳ ׳”׳™׳’׳”" ׳¢׳ ׳׳•׳˜׳•׳׳˜.', icon: 'ג™ן¸' },
          { title: 'Cognitive Load', desc: '׳›׳›׳ ׳©׳”׳¨׳¦׳£ ׳׳¨׳•׳ ׳™׳•׳×׳¨ ג€” ׳›׳ ׳”-PFC ׳¢׳•׳‘׳“ ׳§׳©׳” ׳™׳•׳×׳¨. ׳׳™׳׳•׳ ׳׳’׳‘׳™׳¨ ׳׳× ׳”׳§׳™׳‘׳•׳׳× ׳©׳ ׳–׳™׳›׳¨׳•׳ ׳”׳¢׳‘׳•׳“׳” ג€” ׳›׳׳• ׳׳©׳§׳•׳׳•׳× ׳׳׳•׳—.', icon: 'נ§ ' },
          { title: 'Dopamine Reward', desc: '׳›׳ ׳×׳©׳•׳‘׳” ׳ ׳›׳•׳ ׳” ׳׳©׳—׳¨׳¨׳× ׳“׳•׳₪׳׳™׳. ׳¨׳¦׳£ ׳©׳ ׳”׳¦׳׳—׳•׳× = ׳¨׳¦׳£ ׳“׳•׳₪׳׳™׳ = ׳—׳™׳–׳•׳§ ׳”׳׳•׳˜׳™׳‘׳¦׳™׳” ׳׳”׳׳©׳™׳.', icon: 'נ¯' },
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

export default PatternGame
