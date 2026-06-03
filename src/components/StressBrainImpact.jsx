import { useState } from 'react'

const STRESS_LEVELS = [
  {
    level: '׳ ׳׳•׳',
    cortisol: '׳‘׳¡׳™׳¡׳™',
    brain: 'ג… ׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳₪׳¢׳™׳ ג€” ׳–׳™׳›׳¨׳•׳ ׳•׳׳׳™׳“׳” ׳‘׳׳™׳˜׳‘׳',
    pfc: 'ג… ׳§׳•׳¨׳˜׳§׳¡ ׳§׳“׳׳™ ׳©׳§׳˜ ג€” ׳§׳‘׳׳× ׳”׳—׳׳˜׳•׳× ׳׳™׳˜׳‘׳™׳×',
    amygdala: 'ג… ׳׳ ׳’׳ ׳•׳ ׳”׳₪׳—׳“ ׳׳׳•׳–׳ ג€” ׳¨׳™׳׳§׳˜׳™׳‘׳™׳•׳× ׳ ׳׳•׳›׳”',
    color: '#00c853',
    tip: '׳©׳׳•׳¨ ׳¢׳ ׳¨׳•׳˜׳™׳ ׳× ׳׳™׳׳•׳ ׳§׳‘׳•׳¢׳” ׳›׳“׳™ ׳׳©׳׳•׳¨ ׳¢׳ ׳¨׳׳•׳× ׳§׳•׳¨׳˜׳™׳–׳•׳ ׳׳׳•׳–׳ ׳•׳×.',
  },
  {
    level: '׳‘׳™׳ ׳•׳ ׳™',
    cortisol: '׳׳•׳’׳‘׳',
    brain: 'ג ן¸ ׳–׳™׳›׳¨׳•׳ ׳׳˜׳•׳•׳— ׳§׳¦׳¨ ׳׳×׳—׳™׳ ׳׳”׳™׳₪׳’׳¢',
    pfc: 'ג ן¸ ׳§׳©׳” ׳™׳•׳×׳¨ ׳׳¨׳›׳– ׳•׳׳§׳‘׳ ׳”׳—׳׳˜׳•׳×',
    amygdala: 'ג ן¸ ׳¨׳’׳™׳©׳•׳× ׳׳’׳™׳¨׳•׳™׳™׳ ׳’׳‘׳•׳”׳” ׳™׳•׳×׳¨',
    color: '#ffc107',
    tip: '׳”׳₪׳¡׳§׳•׳× ׳׳“׳™׳˜׳¦׳™׳” ׳©׳ 5 ׳“׳§׳•׳× ׳•׳׳™׳׳•׳ ׳§׳ ׳™׳›׳•׳׳™׳ ׳׳”׳•׳¨׳™׳“ ׳׳× ׳”׳§׳•׳¨׳˜׳™׳–׳•׳ ׳‘-25%.',
  },
  {
    level: '׳’׳‘׳•׳”',
    cortisol: '׳׳•׳’׳‘׳¨ ׳׳׳•׳“',
    brain: 'ג ׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳׳×׳›׳•׳•׳¥ ג€” ׳–׳™׳›׳¨׳•׳ ׳ ׳₪׳’׳¢ ׳׳©׳׳¢׳•׳×׳™׳×',
    pfc: 'ג "׳׳•׳— ׳§׳•׳₪׳" ג€” ׳§׳•׳©׳™ ׳—׳׳•׳¨ ׳‘׳—׳©׳™׳‘׳” ׳׳•׳’׳™׳×',
    amygdala: 'ג ׳׳¦׳‘ ׳§׳¨׳‘ ׳׳• ׳‘׳¨׳™׳—׳” ג€” ׳׳ ׳׳¡׳•׳’׳ ׳׳”׳×׳׳§׳“',
    color: '#ff4081',
    tip: '׳׳“׳™׳˜׳¦׳™׳”, ׳ ׳©׳™׳׳•׳× ׳¢׳׳•׳§׳•׳×, ׳•׳©׳™׳ ׳” ׳©׳ 8 ׳©׳¢׳•׳× ׳”׳›׳¨׳—׳™׳™׳ ׳׳”׳×׳׳•׳©׳©׳•׳×.',
  },
]

function StressBrainImpact() {
  const [level, setLevel] = useState(1)
  const data = STRESS_LEVELS[level]

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16, justifyContent: 'center' }}>
        {STRESS_LEVELS.map((s, i) => (
          <button
            key={s.level}
            onClick={() => setLevel(i)}
            style={{
              padding: '10px 20px',
              borderRadius: 14,
              fontFamily: 'inherit',
              fontSize: 14,
              fontWeight: 700,
              cursor: 'pointer',
              background: i === level ? s.color + '20' : 'rgba(255,255,255,0.05)',
              color: i === level ? s.color : 'var(--text-secondary)',
              border: `1px solid ${i === level ? s.color + '50' : 'rgba(255,255,255,0.08)'}`,
              outline: 'none',
              transition: 'all 0.2s ease',
            }}
          >
            {s.level}
          </button>
        ))}
      </div>

      <div className="glass-premium" style={{ padding: '20px 24px', borderRadius: 16, borderTop: `3px solid ${data.color}` }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: data.color, marginBottom: 12, textAlign: 'center' }}>
          ׳¨׳׳× ׳§׳•׳¨׳˜׳™׳–׳•׳: {data.cortisol}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ fontSize: 13, lineHeight: 1.6, color: 'var(--text-secondary)' }}>{data.brain}</div>
          <div style={{ fontSize: 13, lineHeight: 1.6, color: 'var(--text-secondary)' }}>{data.pfc}</div>
          <div style={{ fontSize: 13, lineHeight: 1.6, color: 'var(--text-secondary)' }}>{data.amygdala}</div>
        </div>
        <div style={{
          marginTop: 14,
          padding: '10px 14px',
          background: `${data.color}10`,
          borderRadius: 12,
          border: `1px solid ${data.color}25`,
          fontSize: 12,
          color: data.color,
          fontWeight: 600,
          lineHeight: 1.5,
        }}>
          נ’¡ {data.tip}
        </div>
      </div>
    </div>
  )
}

export default StressBrainImpact
