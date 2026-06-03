import { useMemo } from 'react'

function getScoreHistory() {
  try {
    return JSON.parse(localStorage.getItem('score_history') || '[]')
  } catch {
    return []
  }
}

function getHighScores() {
  try {
    return JSON.parse(localStorage.getItem('brain_high_scores') || '{}')
  } catch {
    return {}
  }
}

function getTrainingDays() {
  try {
    return JSON.parse(localStorage.getItem('training_days') || '[]')
  } catch {
    return []
  }
}

const ACHIEVEMENTS = [
  {
    id: 'first_game',
    title: '׳¦׳¢׳“ ׳¨׳׳©׳•׳',
    desc: '׳©׳—׳§ ׳׳× ׳”׳׳©׳—׳§ ׳”׳¨׳׳©׳•׳',
    emoji: 'נ®',
    color: '#2ec4b6',
    check: (h) => h.length >= 1,
  },
  {
    id: 'ten_games',
    title: '׳׳×׳׳׳ ׳׳×׳—׳™׳',
    desc: '׳©׳—׳§ 10 ׳׳©׳—׳§׳™׳',
    emoji: 'נ±',
    color: '#00c853',
    check: (h) => h.length >= 10,
  },
  {
    id: 'hundred_games',
    title: '׳׳•׳׳—׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™',
    desc: '׳©׳—׳§ 100 ׳׳©׳—׳§׳™׳',
    emoji: 'ג­',
    color: '#ffc107',
    check: (h) => h.length >= 100,
  },
  {
    id: 'week_streak',
    title: '׳¨׳¦׳£ ׳©׳‘׳•׳¢׳™',
    desc: '7 ׳™׳׳™ ׳׳™׳׳•׳ ׳¨׳¦׳•׳₪׳™׳',
    emoji: 'נ”¥',
    color: '#ff4081',
    check: (_, td) => td.length >= 7,
  },
  {
    id: 'month_streak',
    title: '׳¨׳¦׳£ ׳—׳•׳“׳©׳™',
    desc: '30 ׳™׳׳™ ׳׳™׳׳•׳ ׳¨׳¦׳•׳₪׳™׳',
    emoji: 'נ†',
    color: '#a855f7',
    check: (_, td) => td.length >= 30,
  },
  {
    id: 'speed_demon',
    title: '׳©׳“ ׳”׳׳”׳™׳¨׳•׳×',
    desc: '׳”׳’׳¢ ׳-200+ ׳ ׳§׳•׳“׳•׳× ׳‘׳׳©׳—׳§ ׳׳”׳™׳¨׳•׳×',
    emoji: 'ג¡',
    color: '#2ec4b6',
    check: (h) => h.some(g => ['math', 'typing', 'reflex'].includes(g.game) && g.score >= 200),
  },
  {
    id: 'memory_master',
    title: '׳׳“׳•׳ ׳”׳–׳™׳›׳¨׳•׳',
    desc: '׳”׳’׳¢ ׳-200+ ׳ ׳§׳•׳“׳•׳× ׳‘׳׳©׳—׳§ ׳–׳™׳›׳¨׳•׳',
    emoji: 'נ§ ',
    color: '#a855f7',
    check: (h) => h.some(g => ['memory', 'sequence', 'gridRecall'].includes(g.game) && g.score >= 200),
  },
  {
    id: 'all_domains',
    title: '׳׳•׳— ׳׳׳•׳–׳',
    desc: '׳©׳—׳§ ׳‘׳›׳ 5 ׳”׳×׳—׳•׳׳™׳ ׳”׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳™׳',
    emoji: 'נˆ',
    color: '#00c853',
    check: (h) => {
      const domains = new Set()
      h.forEach(g => {
        if (['math', 'typing', 'reflex'].includes(g.game)) domains.add('speed')
        if (['memory', 'sequence', 'gridRecall'].includes(g.game)) domains.add('memory')
        if (['stroop', 'colorMatch'].includes(g.game)) domains.add('attention')
        if (['pattern', 'wordScramble'].includes(g.game)) domains.add('logic')
        if (['aim', 'typing'].includes(g.game)) domains.add('accuracy')
      })
      return domains.size >= 4
    },
  },
  {
    id: 'focus_session',
    title: '׳₪׳•׳§׳•׳¡ ׳¢׳׳•׳§',
    desc: '׳”׳©׳׳ 5 ׳¡׳©׳ ׳™ ׳₪׳•׳§׳•׳¡ ׳©׳ 25 ׳“׳§׳•׳×',
    emoji: 'ג±ן¸',
    color: '#ffc107',
    check: () => {
      try {
        const s = JSON.parse(localStorage.getItem('brain_focus_sessions') || '0')
        return s >= 5
      } catch {
        return false
      }
    },
  },
  {
    id: 'high_scorer',
    title: '׳©׳™׳׳',
    desc: '׳§׳‘׳¢ ׳©׳™׳ ׳׳™׳©׳™ ׳‘-3 ׳׳©׳—׳§׳™׳ ׳©׳•׳ ׳™׳',
    emoji: 'נ¯',
    color: '#ff6b35',
    check: (h, _, hs) => Object.keys(hs).length >= 3,
  },
]

function BrainAchievementWall() {
  const history = useMemo(() => getScoreHistory(), [])
  const trainingDays = useMemo(() => getTrainingDays(), [])
  const highScores = useMemo(() => getHighScores(), [])

  const unlocked = ACHIEVEMENTS.filter(a => a.check(history, trainingDays, highScores))
  const total = ACHIEVEMENTS.length

  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--primary)' }}>
          {unlocked.length}/{total}
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>׳”׳™׳©׳’׳™׳ ׳ ׳¢׳•׳׳™׳</div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
        gap: 10,
      }}>
        {ACHIEVEMENTS.map(a => {
          const isUnlocked = a.check(history, trainingDays, highScores)
          return (
            <div
              key={a.id}
              style={{
                padding: '12px 8px',
                borderRadius: 12,
                textAlign: 'center',
                background: isUnlocked ? `${a.color}10` : 'rgba(255,255,255,0.02)',
                border: `1px solid ${isUnlocked ? a.color + '30' : 'rgba(255,255,255,0.05)'}`,
                opacity: isUnlocked ? 1 : 0.5,
                transition: 'all 0.3s ease',
              }}
            >
              <div style={{ fontSize: 28, marginBottom: 6, filter: isUnlocked ? 'none' : 'grayscale(100%)' }}>
                {a.emoji}
              </div>
              <div style={{ fontSize: 11, fontWeight: 700, color: isUnlocked ? a.color : 'var(--text-muted)', marginBottom: 2 }}>
                {a.title}
              </div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', lineHeight: 1.4 }}>
                {a.desc}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default BrainAchievementWall
