import { useMemo } from 'react'

const TRANSMITTERS = [
  {
    id: 'dopamine',
    name: '׳“׳•׳₪׳׳™׳',
    emoji: 'נ¯',
    color: '#ff6b35',
    desc: '׳׳•׳׳™׳ ׳”׳×׳’׳׳•׳ ׳•׳”׳׳•׳˜׳™׳‘׳¦׳™׳”',
    sources: ['׳”׳©׳׳׳× ׳׳©׳™׳׳•׳×', '׳©׳‘׳™׳¨׳× ׳©׳™׳׳™׳', '׳¨׳¦׳£ ׳ ׳™׳¦׳—׳•׳ ׳•׳×'],
  },
  {
    id: 'serotonin',
    name: '׳¡׳¨׳•׳˜׳•׳ ׳™׳',
    emoji: 'נ',
    color: '#ffc107',
    desc: '׳׳¦׳‘ ׳¨׳•׳—, ׳©׳§׳˜ ׳•׳¨׳™׳›׳•׳–',
    sources: ['׳׳™׳׳•׳ ׳§׳‘׳•׳¢', '׳”׳×׳§׳“׳׳•׳× ׳׳™׳˜׳™׳×', '׳׳“׳™׳˜׳¦׳™׳”'],
  },
  {
    id: 'acetylcholine',
    name: '׳׳¦׳˜׳™׳׳›׳•׳׳™׳',
    emoji: 'ג¡',
    color: '#2ec4b6',
    desc: '׳–׳™׳›׳¨׳•׳, ׳׳׳™׳“׳” ׳•׳§׳©׳‘',
    sources: ['׳׳©׳—׳§׳™ ׳–׳™׳›׳¨׳•׳', 'N-Back', '׳¨׳¦׳£ ׳׳¨׳•׳'],
  },
  {
    id: 'gaba',
    name: 'GABA',
    emoji: 'נ§˜',
    color: '#a855f7',
    desc: '׳¨׳’׳™׳¢׳”, ׳©׳׳™׳˜׳” ׳•׳“׳™׳•׳§',
    sources: ['׳“׳™׳•׳§ ׳’׳‘׳•׳”', '׳׳—׳¥ ׳ ׳׳•׳', '׳‘׳™׳¦׳•׳¢ ׳׳‘׳•׳§׳¨'],
  },
  {
    id: 'norepinephrine',
    name: '׳ ׳•׳¨׳׳₪׳™׳ ׳₪׳¨׳™׳',
    emoji: 'נ”¥',
    color: '#ff4081',
    desc: '׳¢׳¨׳ ׳•׳×, ׳×׳’׳•׳‘׳” ׳•׳׳“׳¨׳ ׳׳™׳',
    sources: ['׳׳©׳—׳§׳™׳ ׳׳”׳™׳¨׳™׳', '׳–׳׳ ׳×׳’׳•׳‘׳”', '׳׳×׳’׳¨׳™׳'],
  },
]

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

function NeurotransmitterLevels() {
  const scores = useMemo(() => getHighScores(), [])
  const trainingDays = useMemo(() => getTrainingDays(), [])

  const levels = useMemo(() => {
    const l = {}

    // Dopamine: from breaking records and streaks
    l.dopamine = Math.min(100, (
      (Object.values(scores).reduce((a, b) => a + b, 0) / 20) +
      trainingDays.size * 2
    ))

    // Serotonin: from consistency and calm performance
    l.serotonin = Math.min(100, (
      trainingDays.size * 3 +
      (scores.memory || 0) / 5
    ))

    // Acetylcholine: from memory and learning games
    l.acetylcholine = Math.min(100, (
      ((scores.memory || 0) + (scores.nback || 0) + (scores.sequence || 0)) / 4 +
      trainingDays.size * 1.5
    ))

    // GABA: from accuracy and precision games
    l.gaba = Math.min(100, (
      ((scores.aim || 0) + (scores.colorMatch || 0) + (scores.reflex || 0)) / 3 +
      trainingDays.size
    ))

    // Norepinephrine: from speed and reaction games
    l.norepinephrine = Math.min(100, (
      ((scores.aim || 0) + (scores.reflex || 0) + (scores.speedMatch || 0) + (scores.typing || 0)) / 3 +
      trainingDays.size * 2
    ))

    return l
  }, [scores, trainingDays])

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      {TRANSMITTERS.map(t => {
        const val = Math.round(levels[t.id] || 0)
        return (
          <div
            key={t.id}
            className="glass-premium"
            style={{
              padding: '14px 18px',
              borderRadius: 14,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              borderLeft: `3px solid ${t.color}`,
            }}
          >
            <div style={{ fontSize: 28, flexShrink: 0 }}>{t.emoji}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <div style={{ fontSize: 14, fontWeight: 700 }}>{t.name}</div>
                <div style={{ fontSize: 12, color: t.color, fontWeight: 700 }}>{val}%</div>
              </div>
              <div style={{
                height: 6,
                borderRadius: 999,
                background: 'rgba(255,255,255,0.06)',
                overflow: 'hidden',
                marginBottom: 6,
              }}>
                <div style={{
                  width: `${val}%`,
                  height: '100%',
                  borderRadius: 999,
                  background: `linear-gradient(90deg, ${t.color}, ${t.color}88)`,
                  transition: 'width 1.2s ease',
                  boxShadow: `0 0 10px ${t.color}40`,
                }} />
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1.5 }}>
                {t.desc} ֲ· ׳׳•׳’׳‘׳¨ ׳¢׳ ׳™׳“׳™: {t.sources.join(', ')}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default NeurotransmitterLevels
