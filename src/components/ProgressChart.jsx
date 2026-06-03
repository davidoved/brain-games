import { useMemo } from 'react'

function getScoreHistory() {
  try {
    return JSON.parse(localStorage.getItem('score_history') || '[]')
  } catch {
    return []
  }
}

function ProgressChart({ gameId, height = 180 }) {
  const history = useMemo(() => {
    const all = getScoreHistory()
    return gameId ? all.filter(h => h.game === gameId).slice(-20) : all.slice(-30)
  }, [gameId])

  if (history.length < 2) {
    return (
      <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-muted)', fontSize: 13 }}>
        נ® ׳©׳—׳§ ׳¢׳•׳“ ׳›׳“׳™ ׳׳¨׳׳•׳× ׳×׳¨׳©׳™׳ ׳”׳×׳§׳“׳׳•׳×
      </div>
    )
  }

  const scores = history.map(h => h.score)
  const maxScore = Math.max(...scores, 1)
  const minScore = Math.min(...scores)
  const range = Math.max(maxScore - minScore, 1)
  const w = 600
  const pad = 30
  const graphW = w - pad * 2
  const graphH = height - pad * 2

  const points = history.map((h, i) => {
    const x = pad + (i / (history.length - 1)) * graphW
    const y = pad + graphH - ((h.score - minScore) / range) * graphH
    return `${x},${y}`
  }).join(' ')

  const areaPoints = `${pad},${pad + graphH} ${points} ${pad + graphW},${pad + graphH}`

  return (
    <div style={{ width: '100%', overflowX: 'auto' }}>
      <svg viewBox={`0 0 ${w} ${height}`} style={{ width: '100%', minWidth: 320, height }}>
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(46, 196, 182,0.2)" />
            <stop offset="100%" stopColor="rgba(46, 196, 182,0)" />
          </linearGradient>
        </defs>

        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map(p => (
          <line
            key={p}
            x1={pad}
            y1={pad + graphH * p}
            x2={pad + graphW}
            y2={pad + graphH * p}
            stroke="rgba(255,255,255,0.05)"
            strokeWidth={1}
          />
        ))}

        {/* Area */}
        <polygon points={areaPoints} fill="url(#areaGrad)" />

        {/* Line */}
        <polyline
          points={points}
          fill="none"
          stroke="var(--primary)"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Dots */}
        {history.map((h, i) => {
          const x = pad + (i / (history.length - 1)) * graphW
          const y = pad + graphH - ((h.score - minScore) / range) * graphH
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={3}
              fill="var(--primary)"
              stroke="var(--bg)"
              strokeWidth={2}
            >
              <title>{`${h.game || '׳׳©׳—׳§'}: ${h.score} ׳ ׳§׳•׳“׳•׳×`}</title>
            </circle>
          )
        })}
      </svg>
    </div>
  )
}

export default ProgressChart
