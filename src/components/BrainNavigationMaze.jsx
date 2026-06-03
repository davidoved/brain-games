import { useState, useEffect, useCallback } from 'react'

const SIZE = 5

function generateMaze(size) {
  const grid = Array.from({ length: size }, () => Array(size).fill(0))
  const walls = new Set()
  for (let i = 0; i < size * 2; i++) {
    const r = Math.floor(Math.random() * size)
    const c = Math.floor(Math.random() * size)
    if (!(r === 0 && c === 0) && !(r === size - 1 && c === size - 1)) {
      walls.add(`${r},${c}`)
      grid[r][c] = 1
    }
  }
  return grid
}

export default function BrainNavigationMaze() {
  const [grid, setGrid] = useState(() => generateMaze(SIZE))
  const [pos, setPos] = useState({ r: 0, c: 0 })
  const [moves, setMoves] = useState(0)
  const [won, setWon] = useState(false)
  const [time, setTime] = useState(0)

  useEffect(() => {
    if (won) return
    const t = setInterval(() => setTime(v => v + 1), 1000)
    return () => clearInterval(t)
  }, [won])

  const move = useCallback((dr, dc) => {
    if (won) return
    setPos(p => {
      const nr = p.r + dr
      const nc = p.c + dc
      if (nr < 0 || nr >= SIZE || nc < 0 || nc >= SIZE) return p
      if (grid[nr][nc] === 1) return p
      setMoves(m => m + 1)
      if (nr === SIZE - 1 && nc === SIZE - 1) setWon(true)
      return { r: nr, c: nc }
    })
  }, [grid, won])

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'ArrowUp') move(-1, 0)
      if (e.key === 'ArrowDown') move(1, 0)
      if (e.key === 'ArrowLeft') move(0, -1)
      if (e.key === 'ArrowRight') move(0, 1)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [move])

  const reset = () => {
    const g = generateMaze(SIZE)
    setGrid(g)
    setPos({ r: 0, c: 0 })
    setMoves(0)
    setWon(false)
    setTime(0)
  }

  return (
    <div className="glass-premium" style={{ padding: 24, borderRadius: 20, textAlign: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>ג±ן¸ {time}s</span>
        <span style={{ fontSize: 13, color: 'var(--primary)', fontWeight: 700 }}>׳¦׳¢׳“׳™׳: {moves}</span>
      </div>
      <div style={{ display: 'inline-grid', gridTemplateColumns: `repeat(${SIZE}, 44px)`, gap: 4, marginBottom: 16 }}>
        {grid.map((row, r) =>
          row.map((cell, c) => {
            const isPlayer = pos.r === r && pos.c === c
            const isGoal = r === SIZE - 1 && c === SIZE - 1
            const isWall = cell === 1
            let bg = 'rgba(255,255,255,0.05)'
            if (isWall) bg = 'rgba(239,68,68,0.2)'
            if (isPlayer) bg = 'var(--primary)'
            if (isGoal && !isPlayer) bg = 'rgba(16,185,129,0.3)'
            return (
              <div
                key={`${r}-${c}`}
                style={{
                  width: 44, height: 44, borderRadius: 8, background: bg,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 18, border: '1px solid var(--border)'
                }}
              >
                {isPlayer ? 'נ§ ' : isGoal ? 'נ' : ''}
              </div>
            )
          })
        )}
      </div>
      {won && (
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 28, marginBottom: 8 }}>נ‰</div>
          <p style={{ fontSize: 16, fontWeight: 700 }}>׳”׳’׳¢׳× ׳׳™׳¢׳“ ׳‘-{moves} ׳¦׳¢׳“׳™׳!</p>
        </div>
      )}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 48px)', gap: 6, justifyContent: 'center', marginBottom: 12 }}>
        <div />
        <button className="hero-cta btn-sm" style={{ padding: 8, fontSize: 18 }} onClick={() => move(-1, 0)}>ג¬†ן¸</button>
        <div />
        <button className="hero-cta btn-sm" style={{ padding: 8, fontSize: 18 }} onClick={() => move(0, -1)}>ג¬…ן¸</button>
        <button className="hero-cta btn-sm" style={{ padding: 8, fontSize: 18 }} onClick={() => move(1, 0)}>ג¬‡ן¸</button>
        <button className="hero-cta btn-sm" style={{ padding: 8, fontSize: 18 }} onClick={() => move(0, 1)}>ג¡ן¸</button>
      </div>
      <button className="hero-cta-secondary btn-sm" onClick={reset}>׳׳‘׳•׳ ׳—׳“׳©</button>
    </div>
  )
}
