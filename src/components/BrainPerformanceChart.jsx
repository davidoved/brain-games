import { useMemo } from 'react'

export default function BrainPerformanceChart() {
  const data = useMemo(() => {
    try {
      const raw = JSON.parse(localStorage.getItem('score_history') || '[]')
      const byDate = {}
      for (const entry of raw.slice(-30)) {
        byDate[entry.date] = (byDate[entry.date] || 0) + entry.score
      }
      const sorted = Object.entries(byDate).sort((a, b) => a[0].localeCompare(b[0])).slice(-14)
      return sorted
    } catch { return [] }
  }, [])

  if (data.length < 2) {
    return (
      <div className="glass-premium" style={{ padding: 32, borderRadius: 20, textAlign: 'center', color: 'var(--text-secondary)' }}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>נ“</div>
        <p>׳©׳—׳§ ׳›׳׳” ׳׳©׳—׳§׳™׳ ׳›׳“׳™ ׳׳¨׳׳•׳× ׳׳× ׳’׳¨׳£ ׳”׳”׳×׳§׳“׳׳•׳× ׳©׳׳</p>
      </div>
    )
  }

  const maxScore = Math.max(...data.map(d => d[1]), 1)
  const width = 600
  const height = 160
  const pad = 24
  const chartW = width - pad * 2
  const chartH = height - pad * 2
  const points = data.map((_, i) => ({
    x: pad + (i / (data.length - 1)) * chartW,
    y: pad + chartH - (data[i][1] / maxScore) * chartH,
  }))

  let path = `M ${points[0].x} ${points[0].y}`
  for (let i = 1; i < points.length; i++) path += ` L ${points[i].x} ${points[i].y}`

  const areaPath = path + ` L ${points.at(-1).x} ${pad + chartH} L ${points[0].x} ${pad + chartH} Z`

  return (
    <div className="glass-premium" style={{ padding: 24, borderRadius: 20, maxWidth: 640, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h3 style={{ fontSize: 16, fontWeight: 800 }}>נ“ˆ ׳׳’׳׳× ׳‘׳™׳¦׳•׳¢׳™׳</h3>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>14 ׳™׳׳™׳ ׳׳—׳¨׳•׳ ׳™׳</div>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: 'auto' }}>
        <defs>
          <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(46, 196, 182,0.3)" />
            <stop offset="100%" stopColor="rgba(46, 196, 182,0)" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill="url(#chartGrad)" />
        <path d={path} fill="none" stroke="#2ec4b6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="4" fill="#2ec4b6" stroke="#fff" strokeWidth="2" />
        ))}
        {points.map((p, i) => (
          <text key={`t${i}`} x={p.x} y={p.y - 10} textAnchor="middle" fill="var(--text-secondary)" fontSize="10">{data[i][1]}</text>
        ))}
      </svg>
    </div>
  )
}
