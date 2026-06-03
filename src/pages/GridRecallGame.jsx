import { useState, useCallback, useEffect, useRef } from 'react'
import { useUser } from '../context/UserContext'
import { useKeyboardRestart } from '../hooks/useEffects'
import ShareResult from '../components/ShareResult'
import BrainTip from '../components/BrainTip'

function GridRecallGame() {
  const { addPoints } = useUser()
  const [phase, setPhase] = useState('idle')
  const [level, setLevel] = useState(1)
  const [gridSize, setGridSize] = useState(9)
  const [highlighted, setHighlighted] = useState([])
  const [selected, setSelected] = useState([])
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(() => Number.parseInt(localStorage.getItem('gridRecallHighScore')) || 0)
  const timeoutsRef = useRef([])

  useEffect(() => {
    return () => timeoutsRef.current.forEach(clearTimeout)
  }, [])

  const startGame = useCallback(() => {
    setLevel(1)
    setScore(0)
    setGridSize(9)
    startLevel(1, 9)
  }, [])
  useKeyboardRestart(startGame, phase)

  const startLevel = useCallback((lvl, size) => {
    setPhase('watch')
    setSelected([])
    const count = Math.min(2 + Math.floor(lvl / 2), 8)
    const cells = []
    while (cells.length < count) {
      const c = Math.floor(Math.random() * size)
      if (!cells.includes(c)) cells.push(c)
    }
    setHighlighted(cells)
    const t = setTimeout(() => {
      setHighlighted([])
      setPhase('play')
    }, 1000 + lvl * 300)
    timeoutsRef.current.push(t)
  }, [])

  const handleCellClick = useCallback((cell) => {
    if (phase !== 'play') return
    if (selected.includes(cell)) return
    const newSelected = [...selected, cell]
    setSelected(newSelected)
  }, [phase, selected])

  useEffect(() => {
    if (phase !== 'play' || selected.length === 0) return
    const needed = highlighted.length
    if (selected.length >= needed) {
      const correct = selected.filter(s => highlighted.includes(s)).length
      if (correct === needed && selected.length === needed) {
        const pts = level * 50
        const newScore = score + pts
        setScore(newScore)
        setPhase('correct')
        const t = setTimeout(() => {
          const nextLevel = level + 1
          const newSize = nextLevel >= 5 ? 16 : 9
          setLevel(nextLevel)
          setGridSize(newSize)
          startLevel(nextLevel, newSize)
        }, 600)
        timeoutsRef.current.push(t)
      } else {
        setPhase('over')
        const pts = Math.max(1, Math.floor(score / 5))
        addPoints(pts, 'gridRecall', score)
        if (score >= 30) window.dispatchEvent(new CustomEvent('brain-confetti'))
        window.dispatchEvent(new CustomEvent('brain-toast', { detail: { message: `+${pts} ׳ ׳§׳•׳“׳•׳×!`, type: 'xp' } }))
        if (score > highScore) {
          setHighScore(score)
          localStorage.setItem('gridRecallHighScore', score.toString())
        }
      }
    }
  }, [phase, selected, highlighted, level, score, highScore, startLevel, addPoints])

  const cols = gridSize === 16 ? 4 : 3

  return (
    <>
    <div className="game-ui-container">
      <div className="game-ui-header">
        <h2>׳–׳™׳›׳¨׳•׳ ׳¨׳©׳×</h2>
        <p>׳–׳›׳•׳¨ ׳׳™׳׳• ׳×׳׳™׳ ׳”׳‘׳”׳™׳§׳• ׳•׳”׳—׳–׳¨ ׳¢׳׳™׳”׳</p>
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

      {phase === 'over' && (
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <p style={{ fontSize: 36, fontWeight: 800, color: 'var(--primary)', marginBottom: 8 }}>׳ ׳’׳׳¨!</p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 8 }}>׳”׳’׳¢׳× ׳׳©׳׳‘ {level} | {score} ׳ ׳§׳•׳“׳•׳×</p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>׳©׳™׳: {highScore}</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
            <ShareResult game="׳–׳™׳›׳¨׳•׳ ׳¨׳©׳×" score={score} />
            <button className="restart-btn" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
          </div>
          <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-muted)' }}>
            ׳׳—׳¥ <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Space</kbd> ׳׳• <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Enter</kbd> ׳›׳“׳™ ׳׳©׳—׳§ ׳©׳•׳‘
          </div>
        </div>
      )}

      {(phase === 'watch' || phase === 'play' || phase === 'correct') && (
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 10, maxWidth: 360, width: '100%' }}>
          {Array.from({ length: gridSize }).map((_, i) => {
            const isHighlighted = highlighted.includes(i)
            const isSelected = selected.includes(i)
            return (
              <button
                key={`cell-${i}`}
                type="button"
                onClick={() => handleCellClick(i)}
                disabled={phase !== 'play'}
                style={{
                  aspectRatio: '1',
                  borderRadius: 12,
                  border: '2px solid var(--border)',
                  background: isHighlighted ? 'linear-gradient(135deg, var(--secondary), var(--accent))' : isSelected ? 'var(--surface-solid)' : 'var(--surface)',
                  cursor: phase === 'play' ? 'pointer' : 'default',
                  transition: 'all 0.2s',
                  outline: 'none',
                  padding: 0,
                  boxShadow: isHighlighted ? '0 0 20px rgba(0,184,212,0.4)' : 'none',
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
        <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳–׳™׳›׳¨׳•׳ ׳¨׳©׳× ׳׳׳׳ ׳‘׳׳•׳—</h3>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳–׳›׳™׳¨׳× ׳׳™׳§׳•׳׳™׳ ׳‘׳¨׳©׳× ׳“׳•׳¨׳©׳× ׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™, ׳§׳©׳‘ ׳—׳–׳•׳×׳™, ׳•׳™׳›׳•׳׳× ׳¡׳¨׳™׳§׳” ג€” ׳©׳׳•׳© ׳׳¢׳¨׳›׳•׳× ׳‘׳׳•׳—</p>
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

export default GridRecallGame
