import { useMemo } from 'react'

function getScoreHistory() {
  try {
    return JSON.parse(localStorage.getItem('score_history') || '[]')
  } catch {
    return []
  }
}

function getWeekStart(dateStr) {
  const d = new Date(dateStr)
  const day = d.getDay()
  const diff = d.getDate() - day + (day === 0 ? -6 : 1)
  return new Date(d.setDate(diff)).toISOString().split('T')[0]
}

function BrainTrendIndicator() {
  const history = useMemo(() => getScoreHistory(), [])

  const trend = useMemo(() => {
    const byWeek = {}
    history.forEach(h => {
      const week = getWeekStart(h.date)
      byWeek[week] = (byWeek[week] || 0) + h.score
    })
    const weeks = Object.entries(byWeek).sort((a, b) => a[0].localeCompare(b[0]))
    if (weeks.length < 2) return { direction: 'neutral', pct: 0, weeks: [] }

    const lastTwo = weeks.slice(-2)
    const current = lastTwo[1][1]
    const prev = lastTwo[0][1]
    const pct = prev === 0 ? 100 : Math.round(((current - prev) / prev) * 100)

    return {
      direction: pct > 5 ? 'up' : pct < -5 ? 'down' : 'neutral',
      pct: Math.abs(pct),
      current,
      prev,
      weeks,
    }
  }, [history])

  if (trend.weeks.length < 2) {
    return (
      <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-muted)', fontSize: 13 }}>
        נ“ ׳©׳—׳§ ׳›׳׳” ׳©׳‘׳•׳¢׳•׳× ׳›׳“׳™ ׳׳¨׳׳•׳× ׳׳’׳׳•׳×!
      </div>
    )
  }

  const config = {
    up: { emoji: 'נ“ˆ', color: '#00c853', label: '׳©׳™׳₪׳•׳¨', bg: 'rgba(0,200,83,0.08)', border: 'rgba(0,200,83,0.2)' },
    down: { emoji: 'נ“‰', color: '#ff4081', label: '׳”׳™׳“׳¨׳“׳¨׳•׳×', bg: 'rgba(255,64,129,0.08)', border: 'rgba(255,64,129,0.2)' },
    neutral: { emoji: 'ג¡ן¸', color: 'var(--text-muted)', label: '׳™׳¦׳™׳‘', bg: 'rgba(255,255,255,0.03)', border: 'rgba(255,255,255,0.08)' },
  }[trend.direction]

  return (
    <div className="glass-premium" style={{
      padding: '20px 24px',
      borderRadius: 16,
      background: config.bg,
      border: `1px solid ${config.border}`,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ fontSize: 32 }}>{config.emoji}</div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: config.color }}>
              {trend.pct}% {config.label}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>׳‘׳©׳‘׳•׳¢ ׳”׳׳—׳¨׳•׳</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 16, textAlign: 'center' }}>
          <div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>׳©׳‘׳•׳¢ ׳§׳•׳“׳</div>
            <div style={{ fontSize: 16, fontWeight: 700 }}>{trend.prev}</div>
          </div>
          <div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>׳©׳‘׳•׳¢ ׳׳—׳¨׳•׳</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: config.color }}>{trend.current}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BrainTrendIndicator
