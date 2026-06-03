import { useState, useRef } from 'react'

function BrainMirrorTracing() {
  const [phase, setPhase] = useState('idle')
  const [score, setScore] = useState(0)
  const [misses, setMisses] = useState(0)
  const [targetPos, setTargetPos] = useState({ x: 50, y: 50 })
  const [path, setPath] = useState([])
  const containerRef = useRef(null)
  const totalTargets = 8

  const start = () => {
    setPhase('playing')
    setScore(0)
    setMisses(0)
    setPath([])
    moveTarget()
  }

  const moveTarget = () => {
    setTargetPos({
      x: 20 + Math.random() * 60,
      y: 20 + Math.random() * 60,
    })
  }

  const handleClick = (e) => {
    if (phase !== 'playing') return
    const rect = containerRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    const dist = Math.sqrt((x - targetPos.x) ** 2 + (y - targetPos.y) ** 2)

    if (dist < 15) {
      const nextScore = score + 1
      setScore(nextScore)
      setPath(prev => [...prev, { x, y, hit: true }])
      if (nextScore >= totalTargets) {
        setPhase('done')
      } else {
        moveTarget()
      }
    } else {
      setMisses(m => m + 1)
      setPath(prev => [...prev, { x, y, hit: false }])
      if (misses >= 4) {
        setPhase('done')
      }
    }
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
        <div style={{ fontSize: 14, fontWeight: 700 }}>׳׳¢׳§׳‘ ׳׳¨׳׳”</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{score}/{totalTargets} ֲ· ׳˜׳¢׳•׳™׳•׳×: {misses}/5</div>
      </div>

      {phase === 'idle' && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>
            ׳׳—׳¥ ׳¢׳ ׳”׳׳˜׳¨׳”. ׳”׳׳˜׳¨׳” ׳–׳–׳” ג€” ׳¢׳§׳•׳‘ ׳׳—׳¨׳™׳” ׳‘׳׳”׳™׳¨׳•׳×!
          </div>
          <button onClick={start} className="restart-btn" style={{ fontSize: 12 }}>׳”׳×׳—׳</button>
        </div>
      )}

      {phase === 'playing' && (
        <div
          ref={containerRef}
          onClick={handleClick}
          style={{
            position: 'relative',
            width: '100%',
            height: 160,
            borderRadius: 12,
            border: '1px solid rgba(255,255,255,0.1)',
            background: 'rgba(255,255,255,0.02)',
            cursor: 'crosshair',
            overflow: 'hidden',
          }}
        >
          <div style={{
            position: 'absolute',
            left: `${targetPos.x}%`,
            top: `${targetPos.y}%`,
            transform: 'translate(-50%, -50%)',
            width: 28, height: 28,
            borderRadius: '50%',
            background: 'var(--primary)',
            boxShadow: '0 0 12px var(--primary)40',
            animation: 'pulse 1s ease infinite',
          }} />
          {path.map((p, i) => (
            <div key={`dot-${i}`} style={{
              position: 'absolute',
              left: `${p.x}%`,
              top: `${p.y}%`,
              transform: 'translate(-50%, -50%)',
              width: 6, height: 6,
              borderRadius: '50%',
              background: p.hit ? '#00c853' : '#f44336',
              opacity: 0.6,
            }} />
          ))}
        </div>
      )}

      {phase === 'done' && (
        <div style={{ textAlign: 'center', padding: '10px 0' }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>נ¯</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: score >= totalTargets ? '#00c853' : '#ffc107', marginBottom: 6 }}>
            {score >= totalTargets ? '׳”׳©׳׳׳×!' : `${score}/${totalTargets}`}
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>
            {score >= totalTargets ? '׳×׳™׳׳•׳ ׳™׳“-׳¢׳™׳ ׳׳¢׳•׳׳”!' : '׳ ׳¡׳” ׳©׳•׳‘ ג€” ׳×׳™׳׳•׳ ׳™׳“-׳¢׳™׳ ׳“׳•׳¨׳© ׳×׳¨׳’׳•׳.'}
          </div>
          <button onClick={start} className="restart-btn" style={{ fontSize: 12 }}>׳©׳—׳§ ׳©׳•׳‘</button>
        </div>
      )}
    </div>
  )
}

export default BrainMirrorTracing
