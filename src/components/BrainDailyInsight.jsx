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

function getTodayStr() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const DOMAIN_MAP = {
  speed: ['math', 'typing', 'reflex', 'speedMatch'],
  memory: ['memory', 'sequence', 'gridRecall', 'numberMemory', 'nback'],
  attention: ['stroop', 'colorMatch', 'focusGrid', 'oddOneOut'],
  logic: ['pattern', 'wordScramble', 'chimp'],
  accuracy: ['aim', 'typing', 'colorMatch'],
}

const INSIGHTS = {
  speed: { emoji: 'ג¡', title: '׳”׳׳•׳— ׳©׳׳ ׳¨׳¢׳‘ ׳׳׳”׳™׳¨׳•׳×!', text: '׳”׳™׳•׳ ׳©׳™׳—׳§׳× ׳”׳¨׳‘׳” ׳׳©׳—׳§׳™ ׳׳”׳™׳¨׳•׳×. ׳”׳׳•׳— ׳©׳׳ ׳ ׳׳¦׳ ׳‘׳׳¦׳‘ "׳—׳¥" ג€” ׳׳—׳₪׳© ׳׳×׳’׳¨׳™׳ ׳׳”׳™׳¨׳™׳ ׳•׳×׳’׳•׳‘׳•׳× ׳׳™׳™׳“׳™׳•׳×.' },
  memory: { emoji: 'נ§ ', title: '׳”׳–׳™׳›׳¨׳•׳ ׳©׳׳ ׳₪׳•׳¢׳ ׳©׳¢׳•׳× ׳ ׳•׳¡׳₪׳•׳×!', text: '׳”׳™׳•׳ ׳©׳™׳—׳§׳× ׳”׳¨׳‘׳” ׳׳©׳—׳§׳™ ׳–׳™׳›׳¨׳•׳. ׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳©׳׳ ׳₪׳¢׳™׳ ׳‘׳׳™׳•׳—׳“ ג€” ׳×׳׳©׳™׳ ׳›׳›׳”!' },
  attention: { emoji: 'נ‘ן¸', title: '׳”׳§׳©׳‘ ׳©׳׳ ׳—׳“ ׳›׳×׳¢׳¨!', text: '׳”׳™׳•׳ ׳©׳™׳—׳§׳× ׳”׳¨׳‘׳” ׳׳©׳—׳§׳™ ׳§׳©׳‘. ׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳§׳“׳׳™ ׳©׳׳ ׳¢׳•׳‘׳“ ׳§׳©׳” ג€” ׳׳×׳” ׳‘׳¨׳™׳›׳•׳– ׳׳¢׳•׳׳”!' },
  logic: { emoji: 'נ§©', title: '׳”׳׳•׳’׳™׳§׳” ׳©׳׳ ׳‘׳•׳¢׳¨׳×!', text: '׳”׳™׳•׳ ׳©׳™׳—׳§׳× ׳”׳¨׳‘׳” ׳׳©׳—׳§׳™ ׳׳•׳’׳™׳§׳”. ׳”׳׳•׳— ׳©׳׳ ׳׳—׳₪׳© ׳×׳‘׳ ׳™׳•׳× ׳•׳§׳©׳¨׳™׳ ג€” ׳—׳©׳™׳‘׳” ׳׳•׳₪׳©׳˜׳× ׳‘׳₪׳¡׳’׳”!' },
  accuracy: { emoji: 'נ¯', title: '׳”׳“׳™׳•׳§ ׳©׳׳ ׳׳•׳©׳׳!', text: '׳”׳™׳•׳ ׳©׳™׳—׳§׳× ׳”׳¨׳‘׳” ׳׳©׳—׳§׳™ ׳“׳™׳•׳§. ׳”׳×׳™׳׳•׳ ׳‘׳™׳ ׳”׳™׳“׳™׳™׳ ׳׳¢׳™׳ ׳™׳™׳ ׳׳©׳×׳₪׳¨!' },
  balanced: { emoji: 'נ', title: '׳׳™׳–׳•׳ ׳׳•׳—׳™ ׳׳¢׳•׳׳”!', text: '׳”׳™׳•׳ ׳©׳™׳—׳§׳× ׳׳’׳•׳•׳ ׳׳©׳—׳§׳™׳ ׳׳›׳ ׳”׳×׳—׳•׳׳™׳. ׳”׳׳•׳— ׳©׳׳ ׳׳§׳‘׳ ׳׳™׳׳•׳ ׳׳׳•׳–׳ ג€” ׳–׳• ׳”׳“׳¨׳ ׳”׳˜׳•׳‘׳” ׳‘׳™׳•׳×׳¨!' },
  first: { emoji: 'נ‰', title: '׳”׳™׳•׳ ׳”׳¨׳׳©׳•׳ ׳©׳׳!', text: '׳‘׳¨׳•׳ ׳”׳‘׳! ׳›׳ ׳׳©׳—׳§ ׳©׳×׳©׳—׳§ ׳™׳—׳–׳§ ׳׳× ׳”׳׳•׳— ׳©׳׳. ׳”׳×׳—׳ ׳¢׳ ׳׳©׳—׳§ ׳©׳׳•׳©׳ ׳׳•׳×׳.' },
  rest: { emoji: 'נ˜´', title: '׳”׳׳•׳— ׳©׳׳ ׳¦׳¨׳™׳ ׳׳ ׳•׳—׳”', text: '׳׳ ׳©׳™׳—׳§׳× ׳”׳™׳•׳. ׳–׳” ׳‘׳¡׳“׳¨ ׳’׳׳•׳¨! ׳”׳׳•׳— ׳¦׳¨׳™׳ ׳׳ ׳•׳—׳” ׳›׳“׳™ ׳׳©׳׳•׳¨ ׳¢׳ ׳‘׳™׳¦׳•׳¢׳™׳. ׳—׳–׳•׳¨ ׳׳—׳¨!' },
  comeback: { emoji: 'נ”¥', title: '׳—׳–׳¨׳× ׳—׳–׳§!', text: '׳©׳™׳—׳§׳× ׳™׳•׳×׳¨ ׳”׳™׳•׳ ׳׳”׳™׳•׳ ׳”׳§׳•׳“׳! ׳”׳׳•׳— ׳©׳׳ ׳׳×׳—׳׳ ג€” ׳›׳›׳ ׳©׳׳×׳” ׳׳×׳׳׳ ׳™׳•׳×׳¨, ׳”׳‘׳™׳¦׳•׳¢׳™׳ ׳׳©׳×׳₪׳¨׳™׳.' },
}

function BrainDailyInsight() {
  const history = useMemo(() => getScoreHistory(), [])
  const highScores = useMemo(() => getHighScores(), [])
  const today = getTodayStr()
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]

  const insight = useMemo(() => {
    const todayGames = history.filter(h => h.date === today)
    const yesterdayGames = history.filter(h => h.date === yesterday)

    if (todayGames.length === 0) return INSIGHTS.rest
    if (history.filter(h => h.date === today).length === history.length) return INSIGHTS.first

    // Check if more than yesterday
    if (todayGames.length > yesterdayGames.length && yesterdayGames.length > 0) {
      return INSIGHTS.comeback
    }

    // Find dominant domain
    const domainCounts = {}
    todayGames.forEach(h => {
      for (const [domain, games] of Object.entries(DOMAIN_MAP)) {
        if (games.includes(h.game)) {
          domainCounts[domain] = (domainCounts[domain] || 0) + 1
        }
      }
    })

    const total = todayGames.length
    const maxDomain = Object.entries(domainCounts).sort((a, b) => b[1] - a[1])[0]

    if (maxDomain && maxDomain[1] / total >= 0.6) {
      return INSIGHTS[maxDomain[0]] || INSIGHTS.balanced
    }

    return INSIGHTS.balanced
  }, [history, today, yesterday])

  // Find best game today
  const bestToday = useMemo(() => {
    const todayGames = history.filter(h => h.date === today)
    if (todayGames.length === 0) return null
    return todayGames.reduce((best, h) => h.score > best.score ? h : best, todayGames[0])
  }, [history, today])

  const totalToday = useMemo(() => {
    return history.filter(h => h.date === today).reduce((s, h) => s + h.score, 0)
  }, [history, today])

  return (
    <div className="glass-premium" style={{
      padding: '24px 28px',
      borderRadius: 20,
      border: '1px solid rgba(46, 196, 182,0.1)',
      background: 'linear-gradient(135deg, rgba(46, 196, 182,0.04), rgba(168,85,247,0.04))',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
        <div style={{ fontSize: 40 }}>{insight.emoji}</div>
        <div>
          <div style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 700, marginBottom: 2 }}>׳×׳•׳‘׳ ׳× ׳”׳™׳•׳</div>
          <div style={{ fontSize: 16, fontWeight: 800 }}>{insight.title}</div>
        </div>
      </div>
      <div style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 16 }}>
        {insight.text}
      </div>

      {bestToday && (
        <div style={{
          display: 'flex',
          gap: 12,
          flexWrap: 'wrap',
          padding: '10px 14px',
          background: 'rgba(255,255,255,0.03)',
          borderRadius: 12,
          border: '1px solid rgba(255,255,255,0.06)',
        }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            נ† ׳׳©׳—׳§ ׳”׳™׳•׳: <strong style={{ color: 'var(--primary)' }}>{bestToday.score}</strong> ׳ ׳§׳•׳“׳•׳×
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            נ“ ׳¡׳”"׳› ׳”׳™׳•׳: <strong style={{ color: 'var(--accent)' }}>{totalToday}</strong> ׳ ׳§׳•׳“׳•׳×
          </div>
        </div>
      )}
    </div>
  )
}

export default BrainDailyInsight
