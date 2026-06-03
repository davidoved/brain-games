import { useEffect, useRef } from 'react'

const REGIONS = [
  { name: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', label: '׳–׳™׳›׳¨׳•׳', color: '#6366f1', angle: -90 },
  { name: '׳§. ׳₪׳¨׳”-׳₪׳¨׳•׳ ׳˜׳׳™', label: '׳‘׳§׳¨׳”', color: '#06b6d4', angle: -30 },
  { name: '׳§. ׳¨׳׳©׳™ ׳¢׳¦׳‘׳™׳', label: '׳¨׳׳™׳™׳”', color: '#10b981', angle: 30 },
  { name: '׳׳¢׳¨׳›׳× ׳”׳§׳©׳‘', label: '׳§׳©׳‘', color: '#f59e0b', angle: 90 },
  { name: '׳¦׳¨׳•׳¨ ׳׳•׳—׳™', label: '׳׳•׳˜׳•׳¨׳™׳§׳”', color: '#ec4899', angle: 150 },
  { name: '׳׳׳™׳’׳“׳׳”', label: '׳¨׳’׳©', color: '#8b5cf6', angle: 210 },
]

/* Compute training levels from localStorage mini game high scores */
function getTrainingLevels() {
  const miniHs = JSON.parse(localStorage.getItem('mini_hs') || '{}')
  const gameCounts = JSON.parse(localStorage.getItem('da_game_counts') || '{}')

  // Map game IDs to brain regions based on skill keywords
  const levels = REGIONS.map(() => 0)
  const counts = REGIONS.map(() => 0)

  const regionSkills = [
    ['׳–׳™׳›׳¨׳•׳', 'memory', 'nback', 'digits', 'grid', 'chimp'],
    ['׳©׳׳™׳˜׳”', 'stroop', 'color', 'odd', 'focus', ' executive'],
    ['׳¢׳™׳‘׳•׳“ ׳•׳™׳–׳•׳׳׳™', 'reaction', 'aim', 'speed', 'pattern', 'color'],
    ['׳×׳©׳•׳׳× ׳׳‘', 'schulte', 'focus', 'chimp', 'attention'],
    ['׳׳׳™׳“׳” ׳׳•׳˜׳•׳¨׳™׳×', 'typing', 'sequence', 'math', 'word'],
    ['׳¨׳’׳•׳׳¦׳™׳”', 'stress', 'emotional', 'mood'],
  ]

  Object.entries({ ...miniHs, ...gameCounts }).forEach(([key, val]) => {
    const k = key.toLowerCase()
    regionSkills.forEach((skills, idx) => {
      if (skills.some(s => k.includes(s.toLowerCase()))) {
        levels[idx] += typeof val === 'number' ? val : 1
        counts[idx]++
      }
    })
  })

  // Normalize to 0-100
  const max = Math.max(...levels, 1)
  return levels.map((v, i) => Math.min(100, Math.round((v / max) * 100) + (counts[i] > 0 ? 10 : 0)))
}

function BrainRadar() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const dpr = window.devicePixelRatio || 1
    const size = 360
    canvas.width = size * dpr
    canvas.height = size * dpr
    ctx.scale(dpr, dpr)

    const cx = size / 2
    const cy = size / 2
    const radius = 130
    const levels = getTrainingLevels()

    // Background rings
    for (let i = 1; i <= 5; i++) {
      ctx.beginPath()
      ctx.arc(cx, cy, (radius / 5) * i, 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(255,255,255,${0.03 * i})`
      ctx.lineWidth = 0.5
      ctx.stroke()
    }

    // Axis lines
    REGIONS.forEach((r, i) => {
      const angle = (r.angle * Math.PI) / 180
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.lineTo(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius)
      ctx.strokeStyle = 'rgba(255,255,255,0.06)'
      ctx.lineWidth = 0.5
      ctx.stroke()

      // Labels
      const lx = cx + Math.cos(angle) * (radius + 28)
      const ly = cy + Math.sin(angle) * (radius + 28)
      ctx.font = '600 11px Heebo, sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillStyle = r.color
      ctx.fillText(r.label, lx, ly)

      ctx.font = '500 9px Heebo, sans-serif'
      ctx.fillStyle = 'rgba(255,255,255,0.3)'
      ctx.fillText(r.name, lx, ly + 14)
    })

    // Data polygon
    ctx.beginPath()
    levels.forEach((level, i) => {
      const angle = (REGIONS[i].angle * Math.PI) / 180
      const dist = (radius * level) / 100
      const x = cx + Math.cos(angle) * dist
      const y = cy + Math.sin(angle) * dist
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    })
    ctx.closePath()
    ctx.fillStyle = 'rgba(46, 196, 182, 0.08)'
    ctx.fill()
    ctx.strokeStyle = 'rgba(46, 196, 182, 0.4)'
    ctx.lineWidth = 1.5
    ctx.stroke()

    // Data points with glow
    levels.forEach((level, i) => {
      const angle = (REGIONS[i].angle * Math.PI) / 180
      const dist = (radius * level) / 100
      const x = cx + Math.cos(angle) * dist
      const y = cy + Math.sin(angle) * dist

      // Glow
      ctx.beginPath()
      ctx.arc(x, y, 8, 0, Math.PI * 2)
      ctx.fillStyle = `${REGIONS[i].color}20`
      ctx.fill()

      // Dot
      ctx.beginPath()
      ctx.arc(x, y, 4, 0, Math.PI * 2)
      ctx.fillStyle = REGIONS[i].color
      ctx.fill()
    })

    // Center glow
    ctx.beginPath()
    ctx.arc(cx, cy, 20, 0, Math.PI * 2)
    ctx.fillStyle = 'rgba(46, 196, 182, 0.05)'
    ctx.fill()

  }, [])

  return (
    <div style={{ textAlign: 'center' }}>
      <canvas
        ref={canvasRef}
        style={{ width: 360, height: 360, maxWidth: '100%' }}
      />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center', marginTop: 16 }}>
        {REGIONS.map(r => (
          <div key={r.name} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: r.color }} />
            <span style={{ color: 'var(--text-muted)' }}>{r.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default BrainRadar
