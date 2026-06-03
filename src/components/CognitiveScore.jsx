import { useMemo } from 'react'

function getHighScores() {
  try {
    return JSON.parse(localStorage.getItem('brain_high_scores') || '{}')
  } catch {
    return {}
  }
}

const MAX_SCORES = {
  math: 200, typing: 80, stroop: 45, memory: 300,
  pattern: 50, sequence: 30, nback: 40, aim: 35,
  colorMatch: 40, wordScramble: 60, reflex: 35,
  speedMatch: 50, focusGrid: 25, gridRecall: 30,
  oddOneOut: 40, chimp: 20, numberMemory: 15,
}

const DOMAIN_GAMES = {
  speed: ['math', 'typing', 'reflex', 'speedMatch'],
  memory: ['memory', 'sequence', 'gridRecall', 'numberMemory', 'nback'],
  attention: ['stroop', 'colorMatch', 'focusGrid', 'oddOneOut'],
  logic: ['pattern', 'wordScramble', 'chimp'],
  accuracy: ['aim', 'typing', 'colorMatch'],
}

function CognitiveScore() {
  const scores = useMemo(() => getHighScores(), [])

  const domains = useMemo(() => {
    const result = {}
    Object.entries(DOMAIN_GAMES).forEach(([domain, games]) => {
      let total = 0
      let count = 0
      games.forEach(g => {
        const s = scores[g] || 0
        const max = MAX_SCORES[g] || 100
        total += Math.min(100, (s / max) * 100)
        count++
      })
      result[domain] = count > 0 ? Math.round(total / count) : 0
    })
    return result
  }, [scores])

  const overall = useMemo(() => {
    const vals = Object.values(domains)
    return vals.length > 0 ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0
  }, [domains])

  const domainLabels = {
    speed: { label: '׳׳”׳™׳¨׳•׳×', icon: 'ג¡', color: '#2ec4b6' },
    memory: { label: '׳–׳™׳›׳¨׳•׳', icon: 'נ§ ', color: '#a855f7' },
    attention: { label: '׳§׳©׳‘', icon: 'נ¯', color: '#ff4081' },
    logic: { label: '׳׳•׳’׳™׳§׳”', icon: 'נ§©', color: '#7c4dff' },
    accuracy: { label: '׳“׳™׳•׳§', icon: 'נ¯', color: '#00c853' },
  }

  const iqEstimate = 80 + Math.round((overall / 100) * 40)

  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <div style={{
          width: 140,
          height: 140,
          borderRadius: '50%',
          margin: '0 auto 16px',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <svg viewBox="0 0 140 140" style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}>
            <circle cx="70" cy="70" r="60" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10" />
            <circle
              cx="70" cy="70" r="60"
              fill="none"
              stroke="url(#iqGrad)"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${overall * 3.77} ${377 - overall * 3.77}`}
              style={{ transition: 'stroke-dasharray 1.5s ease' }}
            />
            <defs>
              <linearGradient id="iqGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="var(--primary)" />
                <stop offset="100%" stopColor="var(--accent)" />
              </linearGradient>
            </defs>
          </svg>
          <div style={{ textAlign: 'center', zIndex: 1 }}>
            <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--primary)' }}>{iqEstimate}</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>׳¦׳™׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: 10 }}>
        {Object.entries(domains).map(([key, val]) => {
          const info = domainLabels[key]
          return (
            <div key={key} className="glass-premium" style={{ padding: '14px 10px', borderRadius: 14, textAlign: 'center' }}>
              <div style={{ fontSize: 20, marginBottom: 4 }}>{info.icon}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>{info.label}</div>
              <div style={{
                fontSize: 22,
                fontWeight: 800,
                color: val >= 70 ? info.color : val >= 40 ? 'var(--text-secondary)' : 'var(--text-muted)',
              }}>
                {val}
              </div>
              <div style={{
                height: 4,
                borderRadius: 999,
                background: 'rgba(255,255,255,0.06)',
                marginTop: 8,
                overflow: 'hidden',
              }}>
                <div style={{
                  width: `${val}%`,
                  height: '100%',
                  borderRadius: 999,
                  background: `linear-gradient(90deg, ${info.color}, ${info.color}88)`,
                  transition: 'width 1.2s ease',
                }} />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default CognitiveScore
