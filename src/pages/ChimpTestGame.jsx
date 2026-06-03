import { useState, useCallback, useRef } from 'react'
import { useUser } from '../context/UserContext'
import { useKeyboardRestart } from '../hooks/useEffects'
import ShareResult from '../components/ShareResult'
import BrainTip from '../components/BrainTip'

function ChimpTestGame() {
  const { addPoints } = useUser()
  const [phase, setPhase] = useState('idle')
  const [numbers, setNumbers] = useState([])
  const [visible, setVisible] = useState(true)
  const [level, setLevel] = useState(1)
  const [score, setScore] = useState(0)
  const [nextNum, setNextNum] = useState(1)
  const [highScore, setHighScore] = useState(() => Number.parseInt(localStorage.getItem('chimpHighScore')) || 0)
  const timeoutsRef = useRef([])

  const startLevel = useCallback((lvl) => {
    const count = 3 + lvl
    const cells = []
    while (cells.length < count) {
      const pos = Math.floor(Math.random() * 25)
      if (!cells.some(c => c.pos === pos)) {
        cells.push({ pos, val: cells.length + 1 })
      }
    }
    setNumbers(cells)
    setVisible(true)
    setNextNum(1)
    setPhase('watch')

    const t = setTimeout(() => {
      setVisible(false)
      setPhase('play')
    }, 1000 + lvl * 200)
    timeoutsRef.current.push(t)
  }, [])

  const startGame = useCallback(() => {
    setLevel(1)
    setScore(0)
    startLevel(1)
  }, [startLevel])
  useKeyboardRestart(startGame, phase)

  const handleCellClick = useCallback((val) => {
    if (phase !== 'play') return
    if (val !== nextNum) {
      setPhase('over')
      const pts = Math.max(1, Math.floor(score / 5))
      addPoints(pts, 'chimp', score)
      if (score >= 100) window.dispatchEvent(new CustomEvent('brain-confetti'))
      window.dispatchEvent(new CustomEvent('brain-toast', { detail: { message: `+${pts} ׳ ׳§׳•׳“׳•׳×!`, type: 'xp' } }))
      if (score > highScore) {
        setHighScore(score)
        localStorage.setItem('chimpHighScore', score.toString())
      }
      return
    }
    if (val === numbers.length) {
      const pts = level * 50
      const newScore = score + pts
      setScore(newScore)
      const nextLevel = level + 1
      setLevel(nextLevel)
      setPhase('watch')
      const t = setTimeout(() => startLevel(nextLevel), 500)
      timeoutsRef.current.push(t)
    } else {
      setNextNum(val + 1)
    }
  }, [phase, nextNum, numbers, level, score, highScore, startLevel, addPoints])

  return (
    <>
    <div className="game-ui-container">
      <div className="game-ui-header">
        <h2>׳׳‘׳—׳ ׳”׳©׳™׳׳₪׳ ׳–׳”</h2>
        <p>׳–׳›׳•׳¨ ׳׳× ׳”׳׳™׳§׳•׳׳™׳ ׳©׳ ׳”׳׳¡׳₪׳¨׳™׳ ׳•׳׳—׳¥ ׳¢׳׳™׳”׳ ׳‘׳¡׳“׳¨ ׳¢׳•׳׳”</p>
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
          <button className="restart-btn" onClick={startGame} style={{ fontSize: 18, padding: '16px 48px' }}>׳”׳×׳—׳ ׳׳©׳—׳§</button>
        </>
      )}

      {phase === 'over' && (
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <p style={{ fontSize: 36, fontWeight: 800, color: 'var(--primary)', marginBottom: 8 }}>׳ ׳’׳׳¨!</p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 8 }}>׳”׳’׳¢׳× ׳׳©׳׳‘ {level} | {score} ׳ ׳§׳•׳“׳•׳×</p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>׳©׳™׳: {highScore}</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
            <ShareResult game="׳׳‘׳—׳ ׳”׳©׳™׳׳₪׳ ׳–׳”" score={score} />
            <button className="restart-btn" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
          </div>
          <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-muted)' }}>
            ׳׳—׳¥ <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Space</kbd> ׳׳• <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Enter</kbd> ׳›׳“׳™ ׳׳©׳—׳§ ׳©׳•׳‘
          </div>
        </div>
      )}

      {(phase === 'watch' || phase === 'play') && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10, maxWidth: 380, width: '100%' }}>
          {Array.from({ length: 25 }).map((_, i) => {
            const cell = numbers.find(n => n.pos === i)
            const showVal = visible || (cell && cell.val < nextNum)
            return (
              <button
                key={`chimp-${i}`}
                type="button"
                onClick={() => cell && handleCellClick(cell.val)}
                disabled={!cell || phase === 'watch'}
                style={{
                  aspectRatio: '1',
                  borderRadius: 10,
                  border: '2px solid var(--border)',
                  background: cell ? (showVal ? 'var(--surface-solid)' : 'var(--surface)') : 'transparent',
                  cursor: cell && phase === 'play' ? 'pointer' : 'default',
                  fontSize: 20,
                  fontWeight: 700,
                  color: 'var(--text)',
                  outline: 'none',
                  padding: 0,
                }}
              >
                {cell && showVal ? cell.val : ''}
              </button>
            )
          })}
        </div>
      )}
    </div>

    {/* BRAIN SCIENCE SECTION */}
    <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳©׳™׳׳₪׳ ׳–׳”</div>
        <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳׳‘׳—׳ ׳”׳©׳™׳׳₪׳ ׳–׳” ׳׳׳׳ ׳‘׳׳•׳—</h3>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳–׳›׳™׳¨׳× ׳¡׳“׳¨ ׳׳¡׳₪׳¨׳™׳ ׳•׳—׳™׳₪׳•׳© ׳—׳–׳•׳×׳™ ׳“׳•׳¨׳©׳™׳ ׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™, ׳§׳©׳‘ ׳—׳–׳•׳×׳™, ׳•׳×׳™׳׳•׳ ׳׳¡׳₪׳¨׳™-׳׳¨׳—׳‘׳™</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
        {[
          { title: 'Spatial Working Memory', desc: '׳”׳׳•׳— ׳©׳•׳׳¨ ׳׳× ׳”׳׳™׳§׳•׳ ׳©׳ ׳›׳ ׳׳¡׳₪׳¨ ׳‘"׳׳₪׳× ׳׳¨׳—׳‘" ׳₪׳ ׳™׳׳™׳×. ׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ + PFC ׳¢׳•׳‘׳“׳™׳ ׳‘׳™׳—׳“ ׳׳©׳׳™׳¨׳× ׳¡׳“׳¨ ׳•׳׳™׳§׳•׳.', icon: 'נ—÷ן¸' },
          { title: 'Visual Search', desc: '׳”׳׳•׳— "׳¡׳•׳¨׳§" ׳׳× ׳”׳׳•׳— ׳׳׳¡׳₪׳¨ ׳”׳‘׳. ׳׳”׳™׳¨׳•׳× ׳”׳¡׳¨׳™׳§׳” ׳×׳׳•׳™׳” ׳‘׳›׳׳•׳× ׳”׳׳™׳“׳¢ ג€” ׳—׳•׳§׳™ Fitts ׳•-Hick.', icon: 'נ‘ן¸' },
          { title: 'Inhibition', desc: '׳›׳©׳”׳׳¡׳₪׳¨׳™׳ ׳ ׳¢׳׳׳™׳ ג€” ׳”׳׳•׳— ׳¦׳¨׳™׳ ׳׳“׳›׳ ׳׳× ׳”׳¨׳¦׳•׳ "׳׳—׳₪׳©" ׳•׳׳–׳›׳•׳¨ ׳׳× ׳”׳¡׳“׳¨ ׳׳”׳–׳™׳›׳¨׳•׳. Inhibitory control.', icon: 'נ›‘' },
          { title: 'Serial Memory', desc: '׳”׳׳•׳— ׳©׳•׳׳¨ ׳׳ ׳¨׳§ "׳׳™׳₪׳”" ׳׳׳ ׳’׳ "׳‘׳׳™׳–׳” ׳¡׳“׳¨". ׳–׳” serial order memory ג€” ׳׳—׳“ ׳”׳™׳¡׳•׳“׳•׳× ׳©׳ ׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”.', icon: 'נ“' },
          { title: 'Chimp vs Human', desc: '׳©׳™׳׳₪׳ ׳–׳•׳× ׳׳¡׳×׳™׳™׳¢׳•׳× ׳‘-eidetic memory (׳–׳™׳›׳¨׳•׳ ׳¦׳™׳׳•׳׳™) ׳׳–׳׳ ׳§׳¦׳¨. ׳‘׳ ׳™ ׳׳“׳ ׳׳©׳×׳׳©׳™׳ ׳‘-strategy. ׳©׳×׳™ ׳’׳™׳©׳•׳× ג€” ׳©׳×׳™׳™׳”׳ ׳׳¢׳ ׳™׳™׳ ׳•׳×.', icon: 'נµ' },
          { title: 'PFC Load', desc: '׳›׳›׳ ׳©׳™׳© ׳™׳•׳×׳¨ ׳׳¡׳₪׳¨׳™׳ ג€” ׳›׳ ׳”-PFC ׳¢׳•׳‘׳“ ׳§׳©׳” ׳™׳•׳×׳¨. ׳׳™׳׳•׳ ׳׳©׳₪׳¨ ׳׳× ׳”׳§׳™׳‘׳•׳׳× ׳©׳ ׳–׳™׳›׳¨׳•׳ ׳”׳¢׳‘׳•׳“׳” ׳”׳׳¨׳—׳‘׳™.', icon: 'נ§ ' },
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

export default ChimpTestGame
