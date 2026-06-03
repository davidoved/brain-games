import { useMemo } from 'react'

function getTodayStr() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function getScoreHistory() {
  try {
    return JSON.parse(localStorage.getItem('score_history') || '[]')
  } catch {
    return []
  }
}

const GAME_EMOJIS = {
  math: 'נ§®', typing: 'ג¨ן¸', stroop: 'נ¨', memory: 'נƒ',
  pattern: 'נ§©', sequence: 'נ”¢', nback: 'נ”„', aim: 'נ¯',
  colorMatch: 'נ”´', wordScramble: 'נ“', reflex: 'ג¡',
  speedMatch: 'נן¸', focusGrid: 'נ‘ן¸', gridRecall: 'נ—÷ן¸',
  oddOneOut: 'נ”', chimp: 'נµ', numberMemory: 'נ”¢',
}

function DailyBrainSummary() {
  const today = getTodayStr()
  const history = useMemo(() => getScoreHistory(), [])

  const todayPlays = useMemo(() => {
    return history.filter(h => h.date === today)
  }, [history, today])

  const totalScore = todayPlays.reduce((sum, h) => sum + h.score, 0)
  const gamesPlayed = [...new Set(todayPlays.map(h => h.game))]
  const bestGame = todayPlays.length > 0
    ? todayPlays.reduce((best, h) => h.score > best.score ? h : best, todayPlays[0])
    : null

  const domains = useMemo(() => {
    const map = {
      math: '׳—׳©׳™׳‘׳”', typing: '׳׳”׳™׳¨׳•׳×', stroop: '׳§׳©׳‘', memory: '׳–׳™׳›׳¨׳•׳',
      pattern: '׳׳•׳’׳™׳§׳”', sequence: '׳–׳™׳›׳¨׳•׳', nback: '׳§׳©׳‘ ׳¢׳‘׳•׳“׳”',
      aim: '׳×׳™׳׳•׳', colorMatch: '׳§׳©׳‘', wordScramble: '׳©׳₪׳”',
      reflex: '׳¨׳₪׳׳§׳¡', speedMatch: '׳׳”׳™׳¨׳•׳×', focusGrid: '׳§׳©׳‘',
      gridRecall: '׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™', oddOneOut: '׳¨׳׳™׳™׳”',
      chimp: '׳–׳™׳›׳¨׳•׳', numberMemory: '׳–׳™׳›׳¨׳•׳',
    }
    const counts = {}
    gamesPlayed.forEach(g => {
      const d = map[g] || '׳›׳׳׳™'
      counts[d] = (counts[d] || 0) + 1
    })
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 3)
  }, [gamesPlayed])

  if (todayPlays.length === 0) {
    return (
      <div className="glass-premium" style={{ padding: '24px 20px', borderRadius: 16, textAlign: 'center' }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>נ§ </div>
        <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>׳¢׳“׳™׳™׳ ׳׳ ׳©׳™׳—׳§׳× ׳”׳™׳•׳</div>
        <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 16 }}>
          ׳׳™׳׳•׳ ׳§׳¦׳¨ ׳©׳ 15 ׳“׳§׳•׳× ׳™׳›׳•׳ ׳׳©׳₪׳¨ ׳׳× ׳”׳‘׳™׳¦׳•׳¢׳™׳ ׳”׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳™׳ ׳©׳׳.
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
          ׳”׳׳•׳— ׳©׳׳ ׳׳—׳›׳” ׳׳׳×׳’׳¨! נ€
        </div>
      </div>
    )
  }

  return (
    <div className="glass-premium" style={{ padding: '24px 20px', borderRadius: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>׳¡׳™׳›׳•׳ ׳™׳•׳׳™</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{today}</div>
        </div>
        <div style={{ fontSize: 28 }}>נ“</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 16 }}>
        <div style={{ textAlign: 'center', padding: '10px 6px', background: 'rgba(255,255,255,0.03)', borderRadius: 12 }}>
          <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--primary)' }}>{todayPlays.length}</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>׳׳©׳—׳§׳™׳</div>
        </div>
        <div style={{ textAlign: 'center', padding: '10px 6px', background: 'rgba(255,255,255,0.03)', borderRadius: 12 }}>
          <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--accent)' }}>{totalScore}</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>׳ ׳§׳•׳“׳•׳×</div>
        </div>
        <div style={{ textAlign: 'center', padding: '10px 6px', background: 'rgba(255,255,255,0.03)', borderRadius: 12 }}>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#ffc107' }}>{gamesPlayed.length}</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>׳¡׳•׳’׳™׳</div>
        </div>
      </div>

      {bestGame && (
        <div style={{ background: 'rgba(46, 196, 182,0.06)', borderRadius: 12, padding: '10px 14px', marginBottom: 14, border: '1px solid rgba(46, 196, 182,0.1)' }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 2 }}>נ† ׳׳©׳—׳§ ׳”׳™׳•׳</div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>
            {GAME_EMOJIS[bestGame.game] || 'נ®'} {bestGame.score} ׳ ׳§׳•׳“׳•׳×
          </div>
        </div>
      )}

      {domains.length > 0 && (
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {domains.map(([domain]) => (
            <span key={domain} style={{
              fontSize: 11,
              padding: '3px 10px',
              borderRadius: 20,
              background: 'rgba(46, 196, 182,0.1)',
              color: 'var(--primary)',
              fontWeight: 600,
            }}>
              {domain}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

export default DailyBrainSummary
