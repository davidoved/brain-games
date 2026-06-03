import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import BrainRegionBadge from './BrainRegionBadge'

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

function getScoreHistory() {
  try {
    return JSON.parse(localStorage.getItem('score_history') || '[]')
  } catch {
    return []
  }
}

const GAMES = [
  { id: 'math', name: '׳—׳™׳©׳•׳‘ ׳׳”׳™׳¨', path: '/games/math', icon: 'נ§®', desc: '׳—׳™׳–׳•׳§ ׳—׳©׳™׳‘׳” ׳׳•׳’׳™׳× ׳•׳׳”׳™׳¨׳•׳×' },
  { id: 'memory', name: '׳–׳™׳›׳¨׳•׳ ׳–׳•׳’׳•׳×', path: '/games/memory', icon: 'נƒ', desc: '׳—׳™׳–׳•׳§ ׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳•׳–׳™׳›׳¨׳•׳' },
  { id: 'typing', name: '׳”׳§׳׳“׳” ׳׳”׳™׳¨׳”', path: '/games/typing', icon: 'ג¨ן¸', desc: '׳©׳™׳₪׳•׳¨ ׳×׳™׳׳•׳ ׳¢׳™׳-׳™׳“' },
  { id: 'stroop', name: '׳׳‘׳—׳ ׳¡׳˜׳¨׳•׳₪', path: '/games/stroop', icon: 'נ¨', desc: '׳—׳™׳–׳•׳§ ׳¢׳™׳›׳•׳‘ ׳×׳’׳•׳‘׳”' },
  { id: 'aim', name: '׳׳™׳׳•׳ ׳׳˜׳¨׳”', path: '/games/aim', icon: 'נ¯', desc: '׳©׳™׳₪׳•׳¨ ׳–׳׳ ׳×׳’׳•׳‘׳”' },
  { id: 'sequence', name: '׳¡׳“׳¨׳•׳× ׳׳¡׳₪׳¨׳™׳', path: '/games/sequence', icon: 'נ”¢', desc: '׳—׳™׳–׳•׳§ ׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”' },
  { id: 'nback', name: 'N-Back', path: '/games/nback', icon: 'נ”„', desc: '׳׳×׳’׳¨ ׳§׳©׳‘ ׳¢׳‘׳•׳“׳”' },
  { id: 'pattern', name: '׳×׳‘׳ ׳™׳•׳×', path: '/games/pattern', icon: 'נ§©', desc: '׳—׳™׳–׳•׳§ ׳—׳©׳™׳‘׳” ׳׳¨׳—׳‘׳™׳×' },
]

function GameOfTheDay() {
  const scores = useMemo(() => getHighScores(), [])
  const history = useMemo(() => getScoreHistory(), [])

  const recommendation = useMemo(() => {
    // Find least played game or lowest score domain
    const plays = {}
    history.forEach(h => { plays[h.game] = (plays[h.game] || 0) + 1 })

    // Calculate domain scores
    const domains = {
      speed: ['math', 'typing', 'reflex', 'speedMatch'],
      memory: ['memory', 'sequence', 'gridRecall', 'numberMemory', 'nback'],
      attention: ['stroop', 'colorMatch', 'focusGrid', 'oddOneOut'],
      logic: ['pattern', 'wordScramble', 'chimp'],
    }

    const domainAvg = {}
    Object.entries(domains).forEach(([d, games]) => {
      const vals = games.map(g => scores[g] || 0)
      domainAvg[d] = vals.reduce((a, b) => a + b, 0) / Math.max(vals.length, 1)
    })

    const weakestDomain = Object.entries(domainAvg).sort((a, b) => a[1] - b[1])[0]?.[0]

    // Find a game from weakest domain that wasn't played today
    const today = new Date().toISOString().split('T')[0]
    const todayGames = new Set(history.filter(h => h.date === today).map(h => h.game))

    const candidates = GAMES.filter(g => {
      if (todayGames.has(g.id)) return false
      for (const [d, games] of Object.entries(domains)) {
        if (d === weakestDomain && games.includes(g.id)) return true
      }
      return false
    })

    if (candidates.length > 0) {
      return { game: candidates[Math.floor(Math.random() * candidates.length)], reason: `׳”׳×׳—׳•׳ ׳”׳—׳׳© ׳‘׳™׳•׳×׳¨ ׳©׳׳ ׳”׳•׳ ${weakestDomain} ג€” ׳–׳” ׳”׳׳©׳—׳§ ׳”׳׳•׳©׳׳ ׳׳”׳™׳•׳!` }
    }

    // Fallback: least played
    const leastPlayed = GAMES.reduce((min, g) => (plays[g.id] || 0) < (plays[min.id] || 0) ? g : min, GAMES[0])
    return { game: leastPlayed, reason: '׳׳ ׳©׳™׳—׳§׳× ׳׳× ׳”׳׳©׳—׳§ ׳”׳–׳” ׳”׳¨׳‘׳” ג€” ׳–׳• ׳”׳–׳“׳׳ ׳•׳× ׳׳¦׳•׳™׳ ׳×!' }
  }, [scores, history])

  const g = recommendation.game

  return (
    <div className="glass-premium" style={{
      padding: '24px 28px',
      borderRadius: 20,
      border: '1px solid rgba(46, 196, 182,0.15)',
      background: 'linear-gradient(135deg, rgba(46, 196, 182,0.05), rgba(168,85,247,0.05))',
      display: 'flex',
      alignItems: 'center',
      gap: 20,
      flexWrap: 'wrap',
    }}>
      <div style={{
        width: 70,
        height: 70,
        borderRadius: 18,
        background: 'linear-gradient(135deg, var(--primary), var(--accent))',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 36,
        flexShrink: 0,
      }}>
        {g.icon}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 700, marginBottom: 4 }}>נ¯ ׳”׳׳׳¦׳× ׳”׳™׳•׳</div>
        <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 4 }}>{g.name}</div>
        <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 8 }}>{g.desc}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <BrainRegionBadge gameId={g.id} size="small" showSkill={false} />
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{recommendation.reason}</span>
        </div>
      </div>
      <Link to={g.path} className="restart-btn" style={{
        textDecoration: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        flexShrink: 0,
      }}>
        ׳©׳—׳§ ׳¢׳›׳©׳™׳• ג
      </Link>
    </div>
  )
}

export default GameOfTheDay
