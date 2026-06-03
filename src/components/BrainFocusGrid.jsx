import { useState, useCallback } from 'react'

function BrainFocusGrid() {
  const [phase, setPhase] = useState('idle')
  const [level, setLevel] = useState(3)
  const [target, setTarget] = useState(null)
  const [found, setFound] = useState(0)
  const [misses, setMisses] = useState(0)
  const [grid, setGrid] = useState([])

  const startLevel = useCallback(() => {
    const size = level + 2
    const cells = Array.from({ length: size * size }, (_, i) => i)
    const targetCell = cells[Math.floor(Math.random() * cells.length)]
    setTarget(targetCell)
    setFound(0)
    setMisses(0)
    setGrid(cells)
    setPhase('show')
    setTimeout(() => setPhase('find'), 800 + level * 200)
  }, [level])

  const clickCell = (idx) => {
    if (phase !== 'find') return
    if (idx === target) {
      setFound(1)
      setPhase('correct')
      setTimeout(() => {
        setLevel(l => l + 1)
        startLevel()
      }, 600)
    } else {
      setMisses(m => m + 1)
      if (misses >= 2) {
        setPhase('wrong')
      }
    }
  }

  const reset = () => {
    setPhase('idle')
    setLevel(3)
    setFound(0)
    setMisses(0)
  }

  const size = level + 2

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div style={{ fontSize: 14, fontWeight: 700 }}>׳¨׳©׳× ׳¨׳™׳›׳•׳–</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>׳¨׳׳” {level}</div>
      </div>

      {phase === 'idle' && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 14 }}>
            ׳–׳›׳•׳¨ ׳׳™׳₪׳” ׳”׳׳•׳× ׳”׳•׳₪׳™׳¢׳”, ׳•׳׳¦׳ ׳׳•׳×׳” ׳›׳©׳”׳¨׳©׳× ׳×׳×׳”׳₪׳.
          </div>
          <button onClick={startLevel} className="restart-btn" style={{ fontSize: 13 }}>׳”׳×׳—׳</button>
        </div>
      )}

      {phase === 'show' && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 10 }}>׳–׳›׳•׳¨ ׳׳× ׳”׳׳™׳§׳•׳:</div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${size}, 1fr)`,
            gap: 6,
            maxWidth: 220,
            margin: '0 auto',
          }}>
            {grid.map(i => (
              <div key={i} style={{
                aspectRatio: '1',
                borderRadius: 8,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: i === target ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                border: `1px solid ${i === target ? 'var(--primary)' : 'rgba(255,255,255,0.08)'}`,
                fontSize: 14, fontWeight: 700,
                color: i === target ? '#000' : 'transparent',
              }}>
                {i === target ? 'ג¦' : ''}
              </div>
            ))}
          </div>
        </div>
      )}

      {phase === 'find' && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 10 }}>׳׳™׳₪׳” ׳”׳™׳” ׳”׳¡׳™׳׳? ({3 - misses} ׳ ׳™׳¡׳™׳•׳ ׳•׳× ׳ ׳•׳×׳¨׳•)</div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${size}, 1fr)`,
            gap: 6,
            maxWidth: 220,
            margin: '0 auto',
          }}>
            {grid.map(i => (
              <button
                key={i}
                onClick={() => clickCell(i)}
                style={{
                  aspectRatio: '1',
                  borderRadius: 8,
                  border: '1px solid rgba(255,255,255,0.1)',
                  background: 'rgba(255,255,255,0.03)',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  outline: 'none',
                }}
              />
            ))}
          </div>
        </div>
      )}

      {phase === 'correct' && (
        <div style={{ textAlign: 'center', padding: '10px 0' }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>ג…</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#00c853', marginBottom: 6 }}>׳ ׳›׳•׳!</div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>׳¨׳׳” {level + 1} ג</div>
        </div>
      )}

      {phase === 'wrong' && (
        <div style={{ textAlign: 'center', padding: '10px 0' }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>ג</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#f44336', marginBottom: 6 }}>׳˜׳¢׳•׳× ג€” 3 ׳˜׳¢׳•׳™׳•׳×</div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>׳”׳’׳¢׳× ׳׳¨׳׳” {level}</div>
          <button onClick={reset} className="restart-btn" style={{ fontSize: 13 }}>׳”׳×׳—׳ ׳׳—׳“׳©</button>
        </div>
      )}
    </div>
  )
}

export default BrainFocusGrid
