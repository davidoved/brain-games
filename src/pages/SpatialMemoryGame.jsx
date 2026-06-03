import { useCallback, useEffect, useRef, useState } from 'react'
import { useAudio } from '../hooks/useAudio'
import BrainTip from '../components/BrainTip'

const GRID_SIZES = [3, 4, 5, 6]

export default function SpatialMemoryGame() {
  const { play } = useAudio()
  const [phase, setPhase] = useState('idle')
  const [level, setLevel] = useState(0)
  const [gridSize, setGridSize] = useState(3)
  const [targets, setTargets] = useState([])
  const [revealed, setRevealed] = useState([])
  const [found, setFound] = useState([])
  const [lives, setLives] = useState(3)
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(() => { try { return Number(localStorage.getItem('da_spatial_high')) || 0 } catch { return 0 } })
  const timerRef = useRef(null)

  const generateLevel = useCallback((lvl) => {
    const size = GRID_SIZES[Math.min(Math.floor(lvl / 2), GRID_SIZES.length - 1)]
    const count = Math.min(2 + lvl, size * size - 2)
    const all = Array.from({ length: size * size }, (_, i) => i)
    const shuffled = all.toSorted(() => Math.random() - 0.5)
    const t = shuffled.slice(0, count)
    setGridSize(size)
    setTargets(t)
    setRevealed(t)
    setFound([])
    setPhase('memorize')
    timerRef.current = setTimeout(() => {
      setRevealed([])
      setPhase('recall')
    }, 1500 + count * 300)
  }, [])

  const startGame = () => {
    play('click')
    setScore(0)
    setLives(3)
    setLevel(0)
    generateLevel(0)
  }

  useEffect(() => {
    return () => clearTimeout(timerRef.current)
  }, [])

  const clickCell = (idx) => {
    if (phase !== 'recall' || found.includes(idx) || revealed.includes(idx)) return
    if (targets.includes(idx)) {
      play('pop')
      const nextFound = [...found, idx]
      setFound(nextFound)
      setScore(s => s + 10 + level)
      if (nextFound.length === targets.length) {
        play('success')
        const nextLevel = level + 1
        setLevel(nextLevel)
        generateLevel(nextLevel)
      }
    } else {
      play('error')
      setRevealed(r => [...r, idx])
      setLives(l => {
        const next = l - 1
        if (next <= 0) {
          setPhase('gameover')
          setScore(s => { if (s > highScore) { setHighScore(s); try { localStorage.setItem('da_spatial_high', String(s)) } catch {} } return s })
        }
        return next
      })
    }
  }

  const cells = Array.from({ length: gridSize * gridSize }, (_, i) => i)

  return (
    <div className="game-page">
      <div className="game-container" style={{ maxWidth: 500, margin: '0 auto', padding: '120px 20px 60px', textAlign: 'center' }}>
        <h1 className="game-title" style={{ fontSize: 'clamp(26px, 5vw, 38px)', fontWeight: 800, marginBottom: 8 }}>נ§  ׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>׳–׳›׳•׳¨ ׳׳× ׳”׳׳™׳§׳•׳׳™׳ ג€” ׳׳—׳¥ ׳¢׳׳™׳”׳ ׳›׳©׳”׳ ׳ ׳¢׳׳׳™׳.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳ ׳§׳•׳“׳•׳×: {score}</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳©׳™׳: {highScore}</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳©׳׳‘: {level + 1}</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>ג₪ן¸ {lives}</div>
        </div>
        {phase === 'idle' && (
          <>
            <BrainTip />
            <button className="hero-cta" onClick={startGame}>׳”׳×׳—׳ ׳׳©׳—׳§</button>
          </>
        )}
        {(phase === 'memorize' || phase === 'recall') && (
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${gridSize}, 1fr)`, gap: 8, maxWidth: 360, margin: '0 auto' }}>
            {cells.map(idx => {
              const isRevealed = revealed.includes(idx) || found.includes(idx)
              const isTarget = targets.includes(idx)
              const isFound = found.includes(idx)
              const isWrong = revealed.includes(idx) && !isTarget
              let bg = 'var(--surface-elevated)'
              if (isFound) bg = 'rgba(0,200,83,0.4)'
              else if (isWrong) bg = 'rgba(255,71,87,0.4)'
              else if (isRevealed && isTarget) bg = 'var(--primary)'
              return (
                <button
                  key={idx}
                  onClick={() => clickCell(idx)}
                  disabled={phase === 'memorize'}
                  style={{
                    aspectRatio: '1', borderRadius: 12, border: '2px solid var(--border)',
                    background: bg,
                    cursor: phase === 'memorize' ? 'default' : 'pointer',
                    transition: 'background 0.3s',
                  }}
                />
              )
            })}
          </div>
        )}
        {phase === 'memorize' && <p style={{ marginTop: 16, fontSize: 14, color: 'var(--text-secondary)' }}>׳–׳›׳•׳¨ ׳׳× ׳”׳׳™׳§׳•׳׳™׳...</p>}
        {phase === 'gameover' && (
          <div style={{ marginTop: 24 }}>
            <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>נ ׳¡׳•׳£ ׳”׳׳©׳—׳§</h2>
            <p style={{ fontSize: 18, marginBottom: 16 }}>׳ ׳§׳•׳“׳•׳×: {score} | ׳©׳׳‘: {level + 1}</p>
            <button className="hero-cta" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
          </div>
        )}
      </div>

      {/* BRAIN SCIENCE SECTION */}
      <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳׳¨׳—׳‘</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™ ׳׳׳׳ ׳‘׳׳•׳—</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳–׳›׳™׳¨׳× ׳׳™׳§׳•׳׳™׳ ׳“׳•׳¨׳©׳× ׳׳× ׳׳¢׳¨׳›׳× ׳”-navigation ׳”׳׳•׳‘׳ ׳™׳× ׳‘׳׳•׳— ג€” ׳׳•׳×׳” ׳׳¢׳¨׳›׳× ׳©׳׳©׳׳©׳× ׳׳•׳×׳ ׳• ׳׳–׳›׳•׳¨ ׳׳™׳₪׳” ׳—׳ ׳™׳ ׳•</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { title: 'Place Cells', desc: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳׳›׳™׳ "׳×׳׳™ ׳׳™׳§׳•׳" (place cells) ג€” ׳›׳ ׳×׳ ׳׳›׳•׳•׳ ׳׳׳™׳§׳•׳ ׳¡׳₪׳¦׳™׳₪׳™ ׳‘׳׳¨׳—׳‘. ׳×׳’׳׳™׳× ׳–׳›׳×׳” ׳‘׳ ׳•׳‘׳!', icon: 'נ“' },
            { title: 'Grid Cells', desc: '׳”׳׳ ׳×׳•׳¨׳™׳ ׳ ׳§׳•׳¨׳˜׳§׳¡ ׳׳›׳™׳ "׳×׳׳™ ׳¨׳©׳×" ג€” ׳׳™׳₪׳•׳™ ׳׳©׳•׳©׳” ׳©׳ ׳”׳׳¨׳—׳‘. ׳›׳׳• GPS ׳‘׳™׳•׳׳•׳’׳™ ׳‘׳׳•׳—.', icon: 'נ”·' },
            { title: 'Hippocampus', desc: '׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳™׳•׳¦׳¨ "׳׳₪׳× ׳׳¨׳—׳‘" ׳₪׳ ׳™׳׳™׳×. ׳›׳ ׳׳™׳§׳•׳ = ׳§׳‘׳•׳¦׳” ׳™׳™׳—׳•׳“׳™׳× ׳©׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳©׳₪׳•׳¢׳׳™׳ ׳‘׳™׳—׳“.', icon: 'נ§ ' },
            { title: 'Spatial Memory', desc: 'Method of Loci = "׳׳¨׳׳•׳ ׳–׳™׳›׳¨׳•׳". ׳§׳©׳¨ ׳׳™׳§׳•׳׳™׳ ׳׳•׳›׳¨׳™׳ ׳׳₪׳¨׳™׳˜׳™׳ ׳—׳“׳©׳™׳. ׳˜׳›׳ ׳™׳§׳” ׳¢׳×׳™׳§׳” ג€” ׳׳‘׳•׳¡׳¡׳× ׳׳“׳¢.', icon: 'נ›ן¸' },
            { title: 'Parietal Cortex', desc: '׳”׳§׳׳™׳₪׳” ׳”׳₪׳¨׳™׳׳˜׳׳™׳× ׳׳—׳©׳‘׳× ׳׳¨׳—׳§, ׳–׳•׳•׳™׳×, ׳•׳׳™׳§׳•׳. ׳—׳™׳©׳•׳‘ ׳׳¨׳—׳‘׳™ = ׳׳—׳“ ׳”׳™׳¡׳•׳“׳•׳× ׳©׳ ׳§׳•׳’׳ ׳™׳¦׳™׳”.', icon: 'נ“' },
            { title: 'Neurogenesis', desc: '׳×׳׳™׳ ׳—׳“׳©׳™׳ ׳‘׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ (׳ ׳™׳•׳¨׳•׳’׳ ׳–׳”) ׳׳¡׳™׳™׳¢׳™׳ ׳‘׳׳׳™׳“׳× ׳׳¨׳—׳‘׳™׳ ׳—׳“׳©׳™׳. ׳׳™׳׳•׳ + ׳©׳™׳ ׳” = ׳×׳׳™׳ ׳—׳“׳©׳™׳.', icon: 'נ§¬' },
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
