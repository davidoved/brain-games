import { useMemo } from 'react'

function getHighScores() {
  try {
    return JSON.parse(localStorage.getItem('brain_high_scores') || '{}')
  } catch {
    return {}
  }
}

function getTrainingDays() {
  try {
    return new Set(JSON.parse(localStorage.getItem('training_days') || '[]'))
  } catch {
    return new Set()
  }
}

const DOMAINS = {
  speed: ['math', 'typing', 'reflex', 'speedMatch'],
  memory: ['memory', 'sequence', 'gridRecall', 'numberMemory', 'nback'],
  attention: ['stroop', 'colorMatch', 'focusGrid', 'oddOneOut'],
  logic: ['pattern', 'wordScramble', 'chimp'],
  accuracy: ['aim', 'typing', 'colorMatch'],
}

function BrainFlexibility() {
  const scores = useMemo(() => getHighScores(), [])
  const trainingDays = useMemo(() => getTrainingDays(), [])

  const domainScores = useMemo(() => {
    const result = {}
    Object.entries(DOMAINS).forEach(([domain, games]) => {
      let total = 0
      let count = 0
      games.forEach(g => {
        const s = scores[g] || 0
        total += s
        count++
      })
      result[domain] = count > 0 ? Math.round(total / count) : 0
    })
    return result
  }, [scores])

  const avg = Object.values(domainScores).reduce((a, b) => a + b, 0) / Object.keys(domainScores).length
  const variance = Object.values(domainScores).reduce((sum, v) => sum + Math.pow(v - avg, 2), 0) / Object.keys(domainScores).length
  const flexibility = Math.min(100, Math.round(100 - (variance / Math.max(avg, 1)) * 30) + trainingDays.size * 0.5)

  const domainLabels = {
    speed: { label: '׳׳”׳™׳¨׳•׳×', color: '#2ec4b6' },
    memory: { label: '׳–׳™׳›׳¨׳•׳', color: '#a855f7' },
    attention: { label: '׳§׳©׳‘', color: '#ff4081' },
    logic: { label: '׳׳•׳’׳™׳§׳”', color: '#7c4dff' },
    accuracy: { label: '׳“׳™׳•׳§', color: '#00c853' },
  }

  const status = flexibility >= 80 ? { label: '׳׳•׳— ׳’׳׳™׳©!', desc: '׳”׳׳•׳— ׳©׳׳ ׳׳×׳׳™׳ ׳‘׳§׳׳•׳× ׳׳׳©׳™׳׳•׳× ׳—׳“׳©׳•׳×', emoji: 'נ§˜', color: '#00c853' }
    : flexibility >= 60 ? { label: '׳’׳׳™׳©׳•׳× ׳˜׳•׳‘׳”', desc: '׳™׳© ׳׳ ׳‘׳¡׳™׳¡ ׳׳™׳×׳ ג€” ׳׳’׳•׳•׳ ׳™׳©׳₪׳¨ ׳¢׳•׳“', emoji: 'נ’×', color: 'var(--primary)' }
    : flexibility >= 40 ? { label: '׳‘׳×׳§׳“׳׳•׳×', desc: '׳×׳¨׳’׳ ׳׳’׳•׳•׳ ׳׳©׳—׳§׳™׳ ׳›׳“׳™ ׳׳©׳₪׳¨ ׳’׳׳™׳©׳•׳×', emoji: 'נ“ˆ', color: '#ffc107' }
    : { label: '׳¦׳¨׳™׳ ׳׳’׳•׳•׳', desc: '׳”׳׳•׳— ׳¦׳¨׳™׳ ׳׳×׳’׳¨׳™׳ ׳׳’׳•׳•׳ ׳™׳ ׳›׳“׳™ ׳׳”׳×׳—׳–׳§', emoji: 'נ¯', color: '#ff4081' }

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{
        width: 140,
        height: 140,
        borderRadius: '50%',
        margin: '0 auto 16px',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: `conic-gradient(from 180deg, ${status.color} ${(flexibility / 100) * 360}deg, rgba(255,255,255,0.05) 0deg)`,
      }}>
        <div style={{
          width: 120,
          height: 120,
          borderRadius: '50%',
          background: 'var(--surface)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <div style={{ fontSize: 32 }}>{status.emoji}</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: status.color }}>{flexibility}%</div>
        </div>
      </div>

      <div style={{ fontSize: 16, fontWeight: 700, color: status.color, marginBottom: 4 }}>{status.label}</div>
      <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 20 }}>{status.desc}</div>

      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
        {Object.entries(domainScores).map(([key, val]) => {
          const info = domainLabels[key]
          return (
            <div key={key} style={{
              padding: '6px 12px',
              borderRadius: 20,
              background: `${info.color}15`,
              border: `1px solid ${info.color}30`,
              fontSize: 12,
              fontWeight: 600,
              color: info.color,
            }}>
              {info.label}: {val}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default BrainFlexibility
