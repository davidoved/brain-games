import { useState } from 'react'

const LEVELS = [
  {
    name: '׳“׳˜׳•׳§׳¡ ׳§׳',
    emoji: 'נ¿',
    color: '#00c853',
    duration: '1 ׳©׳¢׳”',
    rules: [
      '׳‘׳׳™ ׳˜׳׳₪׳•׳ ׳ ׳™׳™׳“',
      '׳‘׳׳™ ׳¨׳©׳×׳•׳× ׳—׳‘׳¨׳×׳™׳•׳×',
      '׳‘׳׳™ ׳—׳“׳©׳•׳×',
    ],
    reward: '׳“׳•׳₪׳׳™׳ ׳׳×׳׳–׳ ג€” ׳”׳׳•׳— ׳׳¨׳’׳™׳© ׳¨׳’׳•׳¢ ׳™׳•׳×׳¨.',
  },
  {
    name: '׳“׳˜׳•׳§׳¡ ׳‘׳™׳ ׳•׳ ׳™',
    emoji: 'נ§˜',
    color: '#2ec4b6',
    duration: '3 ׳©׳¢׳•׳×',
    rules: [
      '׳‘׳׳™ ׳׳¡׳ ׳‘׳›׳׳',
      '׳‘׳׳™ ׳׳•׳–׳™׳§׳” ׳¢׳ ׳׳™׳׳™׳',
      '׳‘׳׳™ ׳©׳™׳—׳•׳× ׳˜׳׳₪׳•׳',
      '׳¨׳§ ׳§׳¨׳™׳׳” / ׳›׳×׳™׳‘׳” / ׳”׳׳™׳›׳”',
    ],
    reward: '׳”׳׳•׳— ׳׳×׳—׳™׳ ׳׳™׳¦׳•׳¨ ׳“׳•׳₪׳׳™׳ ׳׳“׳‘׳¨׳™׳ ׳₪׳©׳•׳˜׳™׳.',
  },
  {
    name: '׳“׳˜׳•׳§׳¡ ׳׳׳',
    emoji: 'נ”¥',
    color: '#ffc107',
    duration: '24 ׳©׳¢׳•׳×',
    rules: [
      '׳‘׳׳™ ׳׳¡׳ ׳‘׳›׳׳',
      '׳‘׳׳™ ׳׳•׳›׳ ׳׳¢׳•׳‘׳“ / ׳¡׳•׳›׳¨',
      '׳‘׳׳™ ׳§׳₪׳׳™׳',
      '׳¨׳§ ׳₪׳¢׳™׳׳•׳× ׳’׳•׳₪׳ ׳™׳×, ׳׳“׳™׳˜׳¦׳™׳”, ׳©׳™׳—׳•׳×',
    ],
    reward: '׳”׳׳•׳— ׳׳×׳׳₪׳¡ ג€” ׳›׳ ׳“׳‘׳¨ ׳§׳˜׳ ׳ ׳”׳™׳” ׳׳¨׳’׳©.',
  },
]

function BrainDopamineDetox() {
  const [active, setActive] = useState(0)
  const [timer, setTimer] = useState(0)
  const [running, setRunning] = useState(false)

  const level = LEVELS[active]

  const start = () => {
    if (running) {
      setRunning(false)
      return
    }
    setRunning(true)
    setTimer(0)
  }

  return (
    <div>
      <div style={{ display: 'flex', gap: 6, marginBottom: 14 }}>
        {LEVELS.map((l, i) => (
          <button
            key={l.name}
            onClick={() => { setActive(i); setRunning(false); setTimer(0) }}
            style={{
              flex: 1,
              padding: '8px 6px',
              borderRadius: 10,
              border: `1px solid ${active === i ? l.color + '40' : 'rgba(255,255,255,0.1)'}`,
              fontFamily: 'inherit',
              cursor: 'pointer',
              textAlign: 'center',
              background: active === i ? `${l.color}10` : 'rgba(255,255,255,0.03)',
              color: active === i ? l.color : 'var(--text-muted)',
              fontSize: 11,
              fontWeight: active === i ? 700 : 400,
              outline: 'none',
            }}
          >
            <div style={{ fontSize: 16, marginBottom: 2 }}>{l.emoji}</div>
            <div>{l.name}</div>
          </button>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginBottom: 12 }}>
        <div style={{ fontSize: 28, marginBottom: 4 }}>{level.emoji}</div>
        <div style={{ fontSize: 16, fontWeight: 800, color: level.color }}>{level.name}</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>׳׳©׳: {level.duration}</div>
      </div>

      <div style={{ marginBottom: 10 }}>
        {level.rules.map((rule, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', fontSize: 13, color: 'var(--text-secondary)' }}>
            <span style={{ color: level.color }}>ג•</span>
            <span>{rule}</span>
          </div>
        ))}
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: `${level.color}08`, border: `1px solid ${level.color}20`, marginBottom: 12 }}>
        <div style={{ fontSize: 12, color: level.color }}>נ {level.reward}</div>
      </div>

      <button
        onClick={start}
        className="restart-btn"
        style={{
          width: '100%',
          background: running ? 'rgba(255,255,255,0.08)' : `${level.color}20`,
          color: running ? 'var(--text)' : level.color,
        }}
      >
        {running ? '׳¢׳¦׳•׳¨' : `׳”׳×׳—׳ ׳“׳˜׳•׳§׳¡ ${level.name}`}
      </button>
    </div>
  )
}

export default BrainDopamineDetox
