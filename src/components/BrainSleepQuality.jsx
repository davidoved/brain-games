import { useState } from 'react'

function getData() {
  try {
    return JSON.parse(localStorage.getItem('brain_sleep_q') || '{}')
  } catch {
    return {}
  }
}

function saveData(d) {
  localStorage.setItem('brain_sleep_q', JSON.stringify(d))
}

function BrainSleepQuality() {
  const [data, setData] = useState(() => getData())

  const today = new Date().toISOString().split('T')[0]
  const current = data[today] || { score: 0, factors: [] }

  const FACTORS = [
    { key: 'duration', label: '7-9 ׳©׳¢׳•׳× ׳©׳™׳ ׳”', emoji: 'נ˜´' },
    { key: 'continuity', label: '׳׳ ׳”׳×׳¢׳•׳¨׳¨׳×׳™', emoji: 'נ™' },
    { key: 'refresh', label: '׳§׳™׳׳” ׳¨׳¢׳ ׳ ׳”', emoji: 'ג˜€ן¸' },
    { key: 'screen', label: '׳‘׳׳™ ׳׳¡׳ ׳׳₪׳ ׳™ ׳©׳™׳ ׳”', emoji: 'נ“µ' },
    { key: 'caffeine', label: '׳‘׳׳™ ׳§׳₪׳׳™׳ ׳׳—׳¨׳™ 14:00', emoji: 'ג˜•' },
  ]

  const toggleFactor = (key) => {
    const nextFactors = current.factors.includes(key)
      ? current.factors.filter(f => f !== key)
      : [...current.factors, key]
    const nextData = { ...data, [today]: { ...current, factors: nextFactors, score: nextFactors.length } }
    setData(nextData)
    saveData(nextData)
  }

  const score = current.score
  const total = FACTORS.length
  const pct = Math.round((score / total) * 100)

  let status = '׳©׳™׳ ׳” ׳׳¦׳•׳™׳ ׳×'
  let statusColor = '#00c853'
  if (pct < 40) { status = '׳©׳™׳ ׳” ׳“׳׳”'; statusColor = '#f44336' }
  else if (pct < 70) { status = '׳©׳™׳ ׳” ׳¡׳‘׳™׳¨׳”'; statusColor = '#ffc107' }

  const entries = Object.entries(data)
    .filter(([d]) => d !== today)
    .sort((a, b) => b[0].localeCompare(a[0]))
    .slice(0, 5)

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div style={{ fontSize: 14, fontWeight: 700 }}>׳׳™׳›׳•׳× ׳©׳™׳ ׳” ג€” {today}</div>
        <div style={{ fontSize: 12, color: statusColor, fontWeight: 700 }}>{status}</div>
      </div>

      <div style={{
        width: 60, height: 60, borderRadius: '50%',
        margin: '0 auto 12px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        border: `3px solid ${statusColor}40`,
        background: `${statusColor}10`,
        fontSize: 18, fontWeight: 800, color: statusColor,
      }}>
        {score}/{total}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 12 }}>
        {FACTORS.map(f => {
          const active = current.factors.includes(f.key)
          return (
            <button
              key={f.key}
              onClick={() => toggleFactor(f.key)}
              style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '8px 12px',
                borderRadius: 10,
                border: `1px solid ${active ? 'rgba(0,200,83,0.3)' : 'rgba(255,255,255,0.1)'}`,
                fontFamily: 'inherit',
                cursor: 'pointer',
                background: active ? 'rgba(0,200,83,0.08)' : 'rgba(255,255,255,0.02)',
                color: active ? '#00c853' : 'var(--text-secondary)',
                fontSize: 13,
                outline: 'none',
                textAlign: 'right',
                direction: 'rtl',
              }}
            >
              <span>{active ? 'ג“' : 'ג—‹'}</span>
              <span style={{ flex: 1 }}>{f.label}</span>
              <span>{f.emoji}</span>
            </button>
          )
        })}
      </div>

      {entries.length > 0 && (
        <div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>׳”׳™׳¡׳˜׳•׳¨׳™׳”:</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {entries.map(([date, d]) => {
              const p = Math.round((d.score / total) * 100)
              let c = '#f44336'
              if (p >= 70) c = '#00c853'
              else if (p >= 40) c = '#ffc107'
              return (
                <div key={date} style={{ fontSize: 11, padding: '3px 8px', borderRadius: 6, background: `${c}15`, color: c }}>
                  {date.slice(5)}: {d.score}/{total}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export default BrainSleepQuality
