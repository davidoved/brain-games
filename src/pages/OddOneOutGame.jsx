import { useState, useCallback, useEffect, useRef } from 'react'
import { useUser } from '../context/UserContext'
import { useKeyboardRestart } from '../hooks/useEffects'
import ShareResult from '../components/ShareResult'
import BrainTip from '../components/BrainTip'

function generateGrid(level) {
  const size = Math.min(6, 3 + Math.floor(level / 3))
  const total = size * size
  const oddIndex = Math.floor(Math.random() * total)
  const baseHue = Math.floor(Math.random() * 360)
  const diff = Math.max(10, 40 - level * 2)
  return { size, oddIndex, baseHue, diff }
}

function OddOneOutGame() {
  const { addPoints } = useUser()
  const [phase, setPhase] = useState('idle')
  const [grid, setGrid] = useState(null)
  const [level, setLevel] = useState(1)
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(30)
  const [highScore, setHighScore] = useState(() => Number.parseInt(localStorage.getItem('oddOneOutHighScore')) || 0)
  const timerRef = useRef(null)

  const startGame = useCallback(() => {
    setLevel(1)
    setScore(0)
    setTimeLeft(30)
    setGrid(generateGrid(1))
    setPhase('playing')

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
      setPhase('over')
      const pts = Math.max(1, Math.floor(score / 5))
      addPoints(pts, 'oddOneOut', score)
      if (score >= 30) window.dispatchEvent(new CustomEvent('brain-confetti'))
      window.dispatchEvent(new CustomEvent('brain-toast', { detail: { message: `+${pts} ׳ ׳§׳•׳“׳•׳×!`, type: 'xp' } }))
      if (score > highScore) {
        setHighScore(score)
        localStorage.setItem('oddOneOutHighScore', score.toString())
      }
    }
  }, [timeLeft, phase, score, highScore, addPoints])

  const handleClick = (index) => {
    if (phase !== 'playing' || !grid) return
    if (index === grid.oddIndex) {
      const pts = Math.max(5, 50 - level * 3)
      const newScore = score + pts
      setScore(newScore)
      const nextLevel = level + 1
      setLevel(nextLevel)
      setGrid(generateGrid(nextLevel))
    } else {
      setScore(s => Math.max(0, s - 10))
    }
  }

  const getColor = (index) => {
    if (!grid) return '#333'
    const isOdd = index === grid.oddIndex
    return `hsl(${grid.baseHue + (isOdd ? grid.diff : 0)}, 70%, 50%)`
  }

  return (
    <>
    <div className="game-ui-container">
      <div className="game-ui-header">
        <h2>׳׳¦׳ ׳׳× ׳”׳©׳•׳ ׳”</h2>
        <p>׳׳¦׳ ׳׳× ׳”׳¨׳™׳‘׳•׳¢ ׳‘׳¦׳‘׳¢ ׳©׳•׳ ׳” ׳׳›׳ ׳”׳©׳׳¨ ג€” ׳”׳”׳‘׳“׳ ׳”׳•׳׳ ׳•׳§׳˜׳</p>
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
            <ShareResult game="׳׳¦׳ ׳׳× ׳”׳©׳•׳ ׳”" score={score} />
            <button className="restart-btn" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
          </div>
          <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-muted)' }}>
            ׳׳—׳¥ <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Space</kbd> ׳׳• <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Enter</kbd> ׳›׳“׳™ ׳׳©׳—׳§ ׳©׳•׳‘
          </div>
        </div>
      )}

      {phase === 'playing' && grid && (
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${grid.size}, 1fr)`, gap: 6, maxWidth: 400, width: '100%' }}>
          {Array.from({ length: grid.size * grid.size }).map((_, i) => (
            <button
              key={`odd-${i}`}
              type="button"
              onClick={() => handleClick(i)}
              style={{
                aspectRatio: '1',
                borderRadius: 8,
                border: 'none',
                background: getColor(i),
                cursor: 'pointer',
                outline: 'none',
                padding: 0,
                transition: 'transform 0.1s',
              }}
            />
          ))}
        </div>
      )}
    </div>

    {/* BRAIN SCIENCE SECTION */}
    <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳–׳™׳”׳•׳™</div>
        <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳׳¦׳™׳׳× ׳”׳©׳•׳ ׳” ׳׳׳׳ ׳× ׳‘׳׳•׳—</h3>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳–׳™׳”׳•׳™ ׳”׳‘׳“׳׳™׳ ׳“׳§׳™׳ ׳‘׳¦׳‘׳¢ ׳“׳•׳¨׳© ׳¢׳™׳‘׳•׳“ ׳•׳™׳–׳•׳׳׳™ ׳׳“׳•׳™׳§ ג€” ׳”׳׳•׳— ׳׳•׳׳“ ׳׳”׳‘׳—׳™׳ ׳‘׳ ׳•׳׳ ׳¡׳™׳</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
        {[
          { title: 'Color Discrimination', desc: '׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳¨׳׳™׳™׳×׳™ (V4) ׳׳›׳™׳ ׳×׳׳™׳ ׳©׳׳’׳™׳‘׳™׳ ׳׳¦׳‘׳¢׳™׳ ׳¡׳₪׳¦׳™׳₪׳™׳™׳. ׳׳™׳׳•׳ ׳׳©׳₪׳¨ ׳׳× ׳”׳¨׳–׳•׳׳•׳¦׳™׳” ׳©׳ ׳–׳™׳”׳•׳™ ׳¦׳‘׳¢.', icon: 'נ¨' },
          { title: 'Just Noticeable Difference', desc: 'JND = ׳”׳”׳‘׳“׳ ׳”׳§׳˜׳ ׳‘׳™׳•׳×׳¨ ׳©׳׳ ׳—׳ ׳• ׳™׳›׳•׳׳™׳ ׳׳”׳‘׳—׳™׳ ׳‘׳•. ׳׳™׳׳•׳ ׳׳§׳˜׳™׳ ׳׳× ׳”-JSD ג€” ׳”׳׳•׳— ׳ ׳¢׳©׳” ׳¨׳’׳™׳© ׳™׳•׳×׳¨.', icon: 'נ“' },
          { title: 'Visual Cortex', desc: '׳”׳׳•׳— ׳׳¢׳‘׳“ ׳¦׳‘׳¢׳™׳ ׳‘׳§׳•׳ ׳•׳¡׳™׳ (cones) ׳‘׳¨׳©׳×׳™׳×, ׳•׳׳– ׳‘-V1ג†’V2ג†’V4. ׳›׳ ׳©׳׳‘ ׳׳¢׳׳™׳§ ׳׳× ׳”׳“׳™׳•׳§.', icon: 'נ‘ן¸' },
          { title: 'Pop-Out Effect', desc: '׳›׳©׳”׳”׳‘׳“׳ ׳’׳“׳•׳ ג€” ׳”׳׳•׳— "׳׳¨׳’׳™׳©" ׳׳•׳×׳• ׳׳™׳“ (pop-out). ׳›׳©׳”׳•׳ ׳§׳˜׳ ג€” ׳¦׳¨׳™׳ ׳—׳™׳₪׳•׳© ׳׳›׳•׳•׳. ׳©׳ ׳™ ׳׳¡׳׳•׳׳™׳ ׳©׳•׳ ׳™׳.', icon: 'נ’¥' },
          { title: 'Perceptual Learning', desc: '׳׳™׳׳•׳ ׳׳©׳₪׳¨ ׳׳× ׳”"׳¨׳–׳•׳׳•׳¦׳™׳”" ׳”׳₪׳¨׳¦׳₪׳˜׳•׳׳׳™׳×. ׳”׳׳•׳— "׳׳›׳™׳™׳" ׳׳× ׳¢׳¦׳׳• ׳׳’׳™׳¨׳•׳™ ׳¡׳₪׳¦׳™׳₪׳™ ג€” ׳–׳” perceptual learning.', icon: 'נ”¬' },
          { title: 'Attention Focus', desc: '׳—׳™׳₪׳•׳© ׳”׳©׳•׳ ׳” ׳“׳•׳¨׳© ׳§׳©׳‘ ׳׳‘׳•׳§׳¨. ׳¨׳©׳× ׳”-frontoparietal ׳¢׳•׳‘׳“׳× ׳§׳©׳” ׳›׳“׳™ "׳׳¡׳ ׳" ׳׳× ׳”׳¨׳¢׳© ׳•׳׳׳¦׳•׳ ׳׳× ׳”׳™׳¢׳“.', icon: 'נ¯' },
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

export default OddOneOutGame
