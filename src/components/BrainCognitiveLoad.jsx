import { useMemo } from 'react'

function getScoreHistory() {
  try {
    return JSON.parse(localStorage.getItem('score_history') || '[]')
  } catch {
    return []
  }
}

function getTodayStr() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function BrainCognitiveLoad() {
  const history = useMemo(() => getScoreHistory(), [])
  const today = getTodayStr()

  const load = useMemo(() => {
    const todayGames = history.filter(h => h.date === today)
    const totalScore = todayGames.reduce((s, h) => s + h.score, 0)
    const uniqueGames = new Set(todayGames.map(h => h.game)).size
    const avgScore = todayGames.length > 0 ? totalScore / todayGames.length : 0

    // Load formula: games * uniqueness * avg difficulty
    const rawLoad = todayGames.length * (1 + uniqueGames * 0.3) * (avgScore / 100 + 0.5)
    const normalized = Math.min(100, Math.round(rawLoad * 8))

    return {
      value: normalized,
      games: todayGames.length,
      unique: uniqueGames,
      avg: Math.round(avgScore),
    }
  }, [history, today])

  const status = load.value >= 80 ? {
    label: '׳¢׳•׳׳¡ ׳׳•׳—׳™ ׳’׳‘׳•׳”',
    color: '#ff4081',
    emoji: 'נ˜µ',
    desc: '׳”׳׳•׳— ׳©׳׳ ׳¢׳•׳‘׳“ ׳§׳©׳” ׳”׳™׳•׳! ׳ ׳¡׳” ׳׳ ׳•׳— ג€” ׳׳ ׳•׳—׳” ׳×׳¢׳–׳•׳¨ ׳׳§׳׳™׳˜׳” ׳˜׳•׳‘׳” ׳™׳•׳×׳¨ ׳׳—׳¨.',
  } : load.value >= 50 ? {
    label: '׳¢׳•׳׳¡ ׳׳•׳—׳™ ׳‘׳™׳ ׳•׳ ׳™',
    color: '#ffc107',
    emoji: 'נ₪”',
    desc: '׳׳™׳׳•׳ ׳˜׳•׳‘! ׳”׳׳•׳— ׳₪׳¢׳™׳ ׳׳‘׳ ׳׳ ׳׳¢׳׳•׳¡. ׳×׳׳©׳™׳ ׳‘׳׳’׳•׳•׳ ׳׳©׳—׳§׳™׳.',
  } : load.value >= 20 ? {
    label: '׳¢׳•׳׳¡ ׳׳•׳—׳™ ׳§׳',
    color: 'var(--primary)',
    emoji: 'נ’¡',
    desc: '׳׳×׳” ׳‘׳×׳—׳™׳׳× ׳”׳“׳¨׳! ׳™׳© ׳׳§׳•׳ ׳׳”׳¨׳‘׳” ׳¢׳•׳“ ׳׳©׳—׳§׳™׳. ׳”׳׳•׳— ׳©׳׳ ׳¨׳¢׳‘ ׳׳׳×׳’׳¨׳™׳.',
  } : {
    label: '׳׳™׳ ׳¢׳•׳׳¡ ׳׳•׳—׳™',
    color: '#00c853',
    emoji: 'נ˜',
    desc: '׳”׳׳•׳— ׳©׳׳ ׳׳ ׳•׳— ׳•׳׳•׳›׳! ׳–׳” ׳”׳–׳׳ ׳”׳׳•׳©׳׳ ׳׳׳×׳’׳¨׳™׳ ׳—׳“׳©׳™׳.',
  }

  return (
    <div className="glass-premium" style={{ padding: '20px 24px', borderRadius: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
        <div style={{ fontSize: 32 }}>{status.emoji}</div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: status.color }}>{status.label}</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{load.value}% ׳¢׳•׳׳¡ ֲ· {load.games} ׳׳©׳—׳§׳™׳</div>
        </div>
      </div>

      <div style={{ height: 8, borderRadius: 999, background: 'rgba(255,255,255,0.06)', overflow: 'hidden', marginBottom: 10 }}>
        <div style={{
          width: `${load.value}%`,
          height: '100%',
          borderRadius: 999,
          background: `linear-gradient(90deg, ${status.color}, ${status.color}80)`,
          transition: 'width 1s ease',
        }} />
      </div>

      <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        {status.desc}
      </div>
    </div>
  )
}

export default BrainCognitiveLoad
