import { useMemo } from 'react'

function getHighScores() {
  try {
    return JSON.parse(localStorage.getItem('brain_high_scores') || '{}')
  } catch {
    return {}
  }
}

const AVERAGES = {
  math: 80, typing: 35, stroop: 20, memory: 120,
  pattern: 25, sequence: 15, nback: 18, aim: 20,
  colorMatch: 22, wordScramble: 30, reflex: 20,
  speedMatch: 28, focusGrid: 12, gridRecall: 15,
  oddOneOut: 20, chimp: 10, numberMemory: 7,
}

const GAME_NAMES = {
  math: '׳—׳™׳©׳•׳‘ ׳׳”׳™׳¨', typing: '׳”׳§׳׳“׳”', stroop: '׳¡׳˜׳¨׳•׳₪', memory: '׳–׳™׳›׳¨׳•׳',
  pattern: '׳×׳‘׳ ׳™׳•׳×', sequence: '׳¡׳“׳¨׳•׳×', nback: 'N-Back', aim: '׳׳˜׳¨׳”',
  colorMatch: '׳¦׳‘׳¢׳™׳', wordScramble: '׳׳ ׳’׳¨׳׳•׳×', reflex: '׳¨׳₪׳׳§׳¡',
  speedMatch: '׳׳”׳™׳¨׳•׳×', focusGrid: '׳¨׳™׳›׳•׳–', gridRecall: '׳–׳™׳›׳¨׳•׳ ׳¨׳©׳×',
  oddOneOut: '׳”׳©׳•׳ ׳”', chimp: '׳׳‘׳—׳ ׳©׳™׳׳₪׳ ׳–׳”', numberMemory: '׳–׳™׳›׳¨׳•׳ ׳׳¡׳₪׳¨׳™׳',
}

function BrainComparison() {
  const scores = useMemo(() => getHighScores(), [])

  const comparisons = useMemo(() => {
    return Object.entries(scores)
      .map(([game, score]) => {
        const avg = AVERAGES[game] || 50
        const pct = Math.round((score / avg) * 100)
        return {
          game,
          name: GAME_NAMES[game] || game,
          score,
          avg,
          pct,
          above: score >= avg,
        }
      })
      .sort((a, b) => b.pct - a.pct)
      .slice(0, 5)
  }, [scores])

  if (comparisons.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-muted)', fontSize: 13 }}>
        נ® ׳©׳—׳§ ׳׳©׳—׳§׳™׳ ׳›׳“׳™ ׳׳”׳©׳•׳•׳× ׳׳× ׳¢׳¦׳׳ ׳׳׳׳•׳¦׳¢!
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {comparisons.map(c => (
        <div
          key={c.game}
          className="glass-premium"
          style={{
            padding: '12px 16px',
            borderRadius: 14,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <div style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            background: c.above ? 'rgba(46, 196, 182,0.1)' : 'rgba(255,193,7,0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 16,
            flexShrink: 0,
          }}>
            {c.above ? 'נ†' : 'נ“ˆ'}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
              <div style={{ fontSize: 13, fontWeight: 700 }}>{c.name}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: c.above ? '#00c853' : '#ffc107' }}>
                {c.pct}% ׳׳”׳׳׳•׳¦׳¢
              </div>
            </div>
            <div style={{ height: 6, borderRadius: 999, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
              <div style={{
                width: `${Math.min(100, c.pct)}%`,
                height: '100%',
                borderRadius: 999,
                background: c.above
                  ? 'linear-gradient(90deg, #00c853, #2ec4b6)'
                  : 'linear-gradient(90deg, #ffc107, #ff6b35)',
                transition: 'width 1s ease',
              }} />
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 3 }}>
              {c.score} vs ׳׳׳•׳¦׳¢ {c.avg}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default BrainComparison
