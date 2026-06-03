import { useEffect, useRef, useState } from 'react'
import { useAudio } from '../hooks/useAudio'
import BrainTip from '../components/BrainTip'

const WORDS = ['׳׳•׳—', '׳—׳©׳™׳‘׳”', '׳–׳™׳›׳¨׳•׳', '׳§׳©׳‘', '׳¨׳™׳›׳•׳–', '׳׳׳™׳“׳”', '׳™׳¦׳™׳¨׳×׳™׳•׳×', '׳׳•׳’׳™׳§׳”', '׳׳”׳™׳¨׳•׳×', '׳×׳₪׳™׳¡׳”', '׳©׳׳™׳˜׳”', '׳¢׳™׳‘׳•׳“', '׳×׳©׳•׳׳×', '׳§׳•׳’׳ ׳™׳¦׳™׳”', '׳ ׳•׳™׳¨׳•׳']
const SIZE = 10

function createGrid(size, wordList) {
  const grid = Array.from({ length: size }, () => Array(size).fill(''))
  const placed = []
  const dirs = [[1,0],[0,1],[1,1],[-1,1]]
  for (const word of wordList) {
    let attempts = 50
    while (attempts-- > 0) {
      const dx = dirs[Math.floor(Math.random() * dirs.length)][0]
      const dy = dirs[Math.floor(Math.random() * dirs.length)][1]
      const x0 = Math.floor(Math.random() * size)
      const y0 = Math.floor(Math.random() * size)
      let ok = true
      for (let i = 0; i < word.length; i++) {
        const x = x0 + i * dx, y = y0 + i * dy
        if (x < 0 || x >= size || y < 0 || y >= size || (grid[y][x] && grid[y][x] !== word[i])) { ok = false; break }
      }
      if (ok) {
        for (let i = 0; i < word.length; i++) {
          const x = x0 + i * dx, y = y0 + i * dy
          grid[y][x] = word[i]
        }
        placed.push(word)
        break
      }
    }
  }
  const aleph = '׳'.charCodeAt(0)
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (!grid[y][x]) grid[y][x] = String.fromCharCode(aleph + Math.floor(Math.random() * 22))
    }
  }
  return { grid, placed }
}

export default function WordSearchGame() {
  const { play } = useAudio()
  const [phase, setPhase] = useState('idle')
  const [grid, setGrid] = useState([])
  const [targetWords, setTargetWords] = useState([])
  const [found, setFound] = useState([])
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(120)
  const timerRef = useRef(null)
  const selRef = useRef([])
  const [selected, setSelected] = useState([])

  const startGame = () => {
    const picked = [...WORDS].sort(() => Math.random() - 0.5).slice(0, 6)
    const { grid: g } = createGrid(SIZE, picked)
    setGrid(g)
    setTargetWords(picked)
    setFound([])
    setScore(0)
    setTimeLeft(120)
    setSelected([])
    selRef.current = []
    setPhase('playing')
    timerRef.current = setInterval(() => {
      setTimeLeft(t => { if (t <= 1) { clearInterval(timerRef.current); setPhase('done'); return 0 } return t - 1 })
    }, 1000)
  }

  const clickCell = (x, y) => {
    if (phase !== 'playing') return
    const idx = selRef.current.findIndex(s => s.x === x && s.y === y)
    let next
    if (idx >= 0) {
      next = selRef.current.filter((_, i) => i !== idx)
    } else {
      next = [...selRef.current, { x, y, ch: grid[y][x] }]
    }
    selRef.current = next
    setSelected(next)
    const word = next.map(s => s.ch).join('')
    const rev = [...word].reverse().join('')
    if (targetWords.includes(word) && !found.includes(word)) {
      play('pop')
      setFound(f => [...f, word])
      setScore(s => s + 20)
      selRef.current = []
      setSelected([])
    } else if (targetWords.includes(rev) && !found.includes(rev)) {
      play('pop')
      setFound(f => [...f, rev])
      setScore(s => s + 20)
      selRef.current = []
      setSelected([])
    }
  }

  useEffect(() => {
    if (found.length === targetWords.length && targetWords.length > 0) {
      clearInterval(timerRef.current)
      setPhase('done')
    }
  }, [found, targetWords])

  useEffect(() => { return () => clearInterval(timerRef.current) }, [])

  return (
    <div className="game-page">
      <div className="game-container" style={{ maxWidth: 520, margin: '0 auto', padding: '120px 20px 60px', textAlign: 'center' }}>
        <h1 className="game-title" style={{ fontSize: 'clamp(26px, 5vw, 38px)', fontWeight: 800, marginBottom: 8 }}>נ” ׳—׳™׳₪׳•׳© ׳׳™׳׳™׳</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>׳׳¦׳ ׳׳× ׳›׳ ׳”׳׳™׳׳™׳ ׳”׳׳•׳¡׳×׳¨׳•׳× ׳‘׳¨׳©׳×.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳ ׳§׳•׳“׳•׳×: {score}</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>ג³ {timeLeft}s</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳ ׳׳¦׳׳•: {found.length}/{targetWords.length}</div>
        </div>
        {phase === 'idle' && (
          <>
            <BrainTip />
            <button className="hero-cta" onClick={startGame}>׳”׳×׳—׳</button>
          </>
        )}
        {phase === 'playing' && (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${SIZE}, 1fr)`, gap: 4, maxWidth: 380, margin: '0 auto 16px' }}>
              {grid.map((row, y) => row.map((ch, x) => {
                const isSel = selected.some(s => s.x === x && s.y === y)
                return (
                  <button key={`${x}-${y}`} onClick={() => clickCell(x, y)} style={{
                    aspectRatio: '1', borderRadius: 6, border: '1px solid var(--border)',
                    background: isSel ? 'var(--primary)' : 'var(--surface-elevated)',
                    color: isSel ? '#fff' : 'var(--text)', fontSize: 16, fontWeight: 700,
                    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>{ch}</button>
                )
              }))}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
              {targetWords.map(w => (
                <span key={w} style={{ padding: '4px 10px', borderRadius: 8, fontSize: 13, fontWeight: 700,
                  background: found.includes(w) ? '#69F0AE' : 'var(--surface-elevated)',
                  color: found.includes(w) ? '#000' : 'var(--text)', textDecoration: found.includes(w) ? 'line-through' : 'none',
                }}>{w}</span>
              ))}
            </div>
          </>
        )}
        {phase === 'done' && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>{found.length === targetWords.length ? 'נ‰ ׳׳¦׳׳× ׳”׳›׳!' : 'ג° ׳”׳–׳׳ ׳ ׳’׳׳¨'}</h2>
            <p style={{ fontSize: 18, marginBottom: 16 }}>׳ ׳§׳•׳“׳•׳×: {score} | ׳ ׳׳¦׳׳•: {found.length}/{targetWords.length}</p>
            <button className="hero-cta" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
          </div>
        )}
      </div>

      {/* BRAIN SCIENCE SECTION */}
      <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳—׳™׳₪׳•׳©</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳—׳™׳₪׳•׳© ׳׳™׳׳™׳ ׳׳׳׳ ׳‘׳׳•׳—</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳—׳™׳₪׳•׳© ׳׳™׳׳™׳ ׳‘׳¨׳©׳× ׳“׳•׳¨׳© ׳¢׳™׳‘׳•׳“ ׳•׳™׳–׳•׳׳׳™, ׳–׳™׳”׳•׳™ ׳“׳₪׳•׳¡׳™׳, ׳•׳§׳©׳‘ ׳׳‘׳•׳§׳¨ ג€” ׳©׳׳•׳© ׳׳¢׳¨׳›׳•׳× ׳‘׳׳•׳—</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { title: 'Visual Search', desc: '׳”׳׳•׳— "׳¡׳•׳¨׳§" ׳׳× ׳”׳¨׳©׳× ׳׳׳™׳׳™׳. ׳™׳© ׳©׳ ׳™ ׳׳¡׳׳•׳׳™׳: pop-out (׳׳•׳˜׳•׳׳˜׳™) ׳•׳—׳™׳₪׳•׳© ׳׳›׳•׳•׳ (PFC).', icon: 'נ”' },
            { title: 'Pattern Recognition', desc: '׳–׳™׳”׳•׳™ ׳׳•׳×׳™׳•׳× ׳‘׳¨׳¦׳£ = pattern recognition. ׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳¨׳׳™׳™׳×׳™ ׳׳–׳”׳” ׳¦׳•׳¨׳•׳× (׳׳•׳×׳™׳•׳×) ׳‘׳׳§׳‘׳™׳.', icon: 'נ‘ן¸' },
            { title: 'Orthographic Processing', desc: '׳”׳׳•׳— ׳׳–׳”׳” ׳׳™׳׳™׳ ׳©׳׳׳•׳× ׳›"׳¦׳•׳¨׳•׳×" ג€” ׳׳ ׳׳•׳×׳™׳•׳× ׳‘׳•׳“׳“׳•׳×. VWFA = ׳׳–׳•׳¨ ׳¦׳•׳¨׳•׳× ׳׳™׳׳™׳ ׳‘׳׳•׳— ׳”׳§׳˜׳.', icon: 'גן¸' },
            { title: 'Spatial Attention', desc: '׳—׳™׳₪׳•׳© ׳‘׳¨׳©׳× ׳“׳•׳¨׳© ׳§׳©׳‘ ׳׳¨׳—׳‘׳™. ׳”׳§׳׳™׳₪׳” ׳”׳₪׳¨׳™׳׳˜׳׳™׳× ׳׳›׳•׳•׳ ׳× ׳׳× ׳”׳¢׳™׳ ׳™׳™׳ ׳•׳”׳§׳©׳‘ ׳׳׳™׳§׳•׳׳™׳ ׳¨׳׳•׳•׳ ׳˜׳™׳™׳.', icon: 'נ¯' },
            { title: 'Lexical Access', desc: '׳›׳©׳׳•׳¦׳׳™׳ ׳׳™׳׳” ג€” ׳”׳׳•׳— "׳©׳•׳׳£" ׳׳•׳×׳” ׳׳”׳׳§׳¡׳™׳§׳•׳ ׳”׳׳ ׳˜׳׳™. ׳×׳¨׳’׳•׳ ׳׳©׳₪׳¨ ׳׳× ׳”׳׳”׳™׳¨׳•׳× ׳©׳‘׳” ׳”׳׳•׳— ׳©׳•׳׳£ ׳׳™׳׳™׳.', icon: 'נ“–' },
            { title: 'Dopamine Reward', desc: '׳›׳ ׳׳™׳׳” ׳©׳ ׳׳¦׳׳× ׳׳©׳—׳¨׳¨׳× ׳“׳•׳₪׳׳™׳. ׳”׳׳•׳— "׳׳×׳’׳׳" ׳¢׳ ׳”׳¦׳׳—׳” ׳•׳׳—׳–׳§ ׳׳× ׳”׳¨׳¦׳•׳ ׳׳”׳׳©׳™׳ ׳׳—׳₪׳©.', icon: 'נ’' },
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
