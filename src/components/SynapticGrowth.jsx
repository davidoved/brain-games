import { useMemo } from 'react'

function getScoreHistory() {
  try {
    return JSON.parse(localStorage.getItem('score_history') || '[]')
  } catch {
    return []
  }
}

function SynapticGrowth() {
  const history = useMemo(() => getScoreHistory(), [])

  const connections = useMemo(() => {
    // Count connections per day (each game = ~500 new synapses)
    const byDate = {}
    history.forEach(h => {
      byDate[h.date] = (byDate[h.date] || 0) + 500 + Math.floor(h.score * 2)
    })
    const sorted = Object.entries(byDate).sort((a, b) => a[0].localeCompare(b[0])).slice(-14)
    return sorted
  }, [history])

  const total = history.reduce((sum, h) => sum + 500 + Math.floor(h.score * 2), 0)

  if (connections.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-muted)', fontSize: 13 }}>
        נ§¬ ׳›׳ ׳׳©׳—׳§ ׳™׳•׳¦׳¨ ׳¡׳™׳ ׳₪׳¡׳•׳× ׳—׳“׳©׳•׳× ׳‘׳׳•׳— ׳©׳׳. ׳”׳×׳—׳ ׳׳©׳—׳§!
      </div>
    )
  }

  const maxVal = Math.max(...connections.map(c => c[1]), 1)
  const w = 600
  const h = 160
  const pad = 30
  const graphW = w - pad * 2
  const graphH = h - pad * 2

  const points = connections.map((c, i) => {
    const x = pad + (i / (connections.length - 1 || 1)) * graphW
    const y = pad + graphH - (c[1] / maxVal) * graphH
    return `${x},${y}`
  }).join(' ')

  const areaPoints = `${pad},${pad + graphH} ${points} ${pad + graphW},${pad + graphH}`

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginBottom: 20, flexWrap: 'wrap' }}>
        <div className="glass-premium" style={{ padding: '10px 18px', borderRadius: 12, textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>׳¡׳™׳ ׳₪׳¡׳•׳× ׳©׳ ׳•׳¦׳¨׳•</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--primary)' }}>{total.toLocaleString()}</div>
        </div>
        <div className="glass-premium" style={{ padding: '10px 18px', borderRadius: 12, textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>׳‘׳׳׳•׳¦׳¢ ׳׳׳©׳—׳§</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--accent)' }}>{history.length > 0 ? Math.round(total / history.length).toLocaleString() : 0}</div>
        </div>
      </div>

      <div style={{ width: '100%', overflowX: 'auto' }}>
        <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', minWidth: 280, height: h }}>
          <defs>
            <linearGradient id="synGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(46, 196, 182,0.25)" />
              <stop offset="100%" stopColor="rgba(46, 196, 182,0)" />
            </linearGradient>
          </defs>
          <polygon points={areaPoints} fill="url(#synGrad)" />
          <polyline
            points={points}
            fill="none"
            stroke="var(--primary)"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {connections.map((c, i) => {
            const x = pad + (i / (connections.length - 1 || 1)) * graphW
            const y = pad + graphH - (c[1] / maxVal) * graphH
            return (
              <circle key={i} cx={x} cy={y} r={3} fill="var(--primary)">
                <title>{`${c[0]}: ${c[1].toLocaleString()} ׳¡׳™׳ ׳₪׳¡׳•׳×`}</title>
              </circle>
            )
          })}
        </svg>
      </div>
    </div>
  )
}

export default SynapticGrowth
