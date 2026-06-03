import { useState } from 'react'

const STYLES = {
  visual: {
    name: '׳•׳™׳–׳•׳׳׳™ נ‘ן¸',
    color: '#2ec4b6',
    desc: '׳׳×׳” ׳׳•׳׳“ ׳”׳›׳™ ׳˜׳•׳‘ ׳“׳¨׳ ׳×׳׳•׳ ׳•׳×, ׳׳₪׳•׳×, ׳•׳“׳™׳׳’׳¨׳׳•׳×. ׳”׳׳•׳— ׳©׳׳ ׳׳¢׳‘׳“ ׳׳™׳“׳¢ ׳•׳™׳–׳•׳׳׳™ ׳‘׳׳”׳™׳¨׳•׳×.',
    tips: ['׳”׳©׳×׳׳© ׳‘׳¦׳‘׳¢׳™׳ ׳•׳¡׳™׳׳ ׳™׳', '׳¦׳•׳¨ ׳׳₪׳•׳× ׳׳•׳©׳’׳™׳', '׳¦׳₪׳” ׳‘׳¡׳¨׳˜׳•׳ ׳™ ׳”׳¡׳‘׳¨', '׳“׳׳™׳™׳ ׳׳× ׳”׳—׳•׳׳¨'],
    games: '׳׳©׳—׳§׳™ ׳–׳™׳›׳¨׳•׳ ׳•׳™׳–׳•׳׳׳™, ׳׳¨׳׳•׳ ׳–׳™׳›׳¨׳•׳, ׳׳₪׳•׳× ׳—׳•׳',
  },
  auditory: {
    name: '׳©׳׳™׳¢׳×׳™ נ‘‚',
    color: '#a855f7',
    desc: '׳׳×׳” ׳׳•׳׳“ ׳”׳›׳™ ׳˜׳•׳‘ ׳“׳¨׳ ׳©׳׳™׳¢׳” ג€” ׳”׳¨׳¦׳׳•׳×, ׳₪׳•׳“׳§׳׳¡׳˜׳™׳, ׳©׳™׳¨׳”. ׳”׳׳•׳— ׳©׳׳ ׳׳¢׳‘׳“ ׳¦׳׳™׳׳™׳ ׳‘׳׳”׳™׳¨׳•׳×.',
    tips: ['׳”׳§׳׳˜ ׳׳× ׳¢׳¦׳׳', '׳“׳‘׳¨ ׳‘׳§׳•׳ ׳¨׳', '׳”׳׳–׳ ׳׳₪׳•׳“׳§׳׳¡׳˜׳™׳', '׳”׳©׳×׳׳© ׳‘׳¨׳׳–׳™׳ ׳§׳•׳׳™׳™׳'],
    games: '׳׳©׳—׳§׳™ ׳¨׳¦׳£, ׳–׳™׳›׳¨׳•׳ ׳׳™׳׳•׳׳™, N-Back ׳׳•׳“׳™׳˜׳•׳¨׳™',
  },
  kinesthetic: {
    name: '׳×׳ ׳•׳¢׳×׳™ נ₪²',
    color: '#00c853',
    desc: '׳׳×׳” ׳׳•׳׳“ ׳”׳›׳™ ׳˜׳•׳‘ ׳“׳¨׳ ׳׳’׳¢, ׳×׳ ׳•׳¢׳”, ׳•׳₪׳¢׳•׳׳”. ׳”׳׳•׳— ׳©׳׳ ׳–׳•׳›׳¨ ׳׳” ׳©׳”׳’׳•׳£ ׳¢׳•׳©׳”.',
    tips: ['׳›׳×׳•׳‘ ׳‘׳™׳“', '׳”׳¨׳ ׳“׳’׳׳™׳', '׳׳ ׳×׳•׳ ׳›׳“׳™ ׳׳׳™׳“׳”', '׳×׳¨׳’׳ ׳׳•׳ ׳׳—׳¨׳™׳'],
    games: '׳׳©׳—׳§׳™ ׳”׳§׳׳“׳”, ׳›׳•׳•׳ ׳× ׳¢׳›׳‘׳¨, ׳׳©׳™׳׳•׳× ׳›׳₪׳•׳׳•׳×',
  },
  logical: {
    name: '׳׳•׳’׳™ נ§®',
    color: '#ffc107',
    desc: '׳׳×׳” ׳׳•׳׳“ ׳”׳›׳™ ׳˜׳•׳‘ ׳“׳¨׳ ׳—׳•׳§׳™׳, ׳“׳₪׳•׳¡׳™׳, ׳•׳¡׳™׳‘׳”-׳×׳•׳¦׳׳”. ׳”׳׳•׳— ׳©׳׳ ׳׳•׳”׳‘ ׳¡׳“׳¨ ׳•׳׳•׳’׳™׳§׳”.',
    tips: ['׳׳¦׳ ׳“׳₪׳•׳¡׳™׳', '׳‘׳ ׳” ׳˜׳‘׳׳׳•׳×', '׳—׳׳§ ׳׳׳©׳™׳׳•׳× ׳§׳˜׳ ׳•׳×', '׳”׳¡׳‘׳¨ ׳׳¢׳¦׳׳'],
    games: '׳—׳™׳©׳•׳‘׳™׳, ׳–׳™׳”׳•׳™ ׳“׳₪׳•׳¡׳™׳, ׳₪׳×׳¨׳•׳ ׳‘׳¢׳™׳•׳×',
  },
}

function BrainLearningStyle() {
  const [selected, setSelected] = useState(null)
  const style = selected ? STYLES[selected] : null

  return (
    <div>
      {!selected && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {Object.entries(STYLES).map(([key, s]) => (
            <button
              key={key}
              onClick={() => setSelected(key)}
              style={{
                padding: '16px 12px',
                borderRadius: 14,
                border: `1px solid ${s.color}25`,
                fontFamily: 'inherit',
                cursor: 'pointer',
                textAlign: 'center',
                background: `${s.color}08`,
                color: s.color,
                fontSize: 14,
                fontWeight: 700,
                outline: 'none',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = `${s.color}15` }}
              onMouseLeave={e => { e.currentTarget.style.background = `${s.color}08` }}
            >
              <div style={{ fontSize: 28, marginBottom: 6 }}>{s.name.split(' ').pop()}</div>
              <div>{s.name.split(' ')[0]}</div>
            </button>
          ))}
        </div>
      )}

      {selected && style && (
        <div className="glass-premium" style={{ padding: '20px 24px', borderRadius: 16, border: `1px solid ${style.color}30`, background: `${style.color}06` }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: style.color }}>{style.name}</div>
            <button onClick={() => setSelected(null)} className="restart-btn" style={{ fontSize: 11, padding: '4px 10px', background: 'rgba(255,255,255,0.05)' }}>
              ג† ׳—׳–׳¨׳”
            </button>
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 14, lineHeight: 1.6 }}>{style.desc}</div>

          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6, fontWeight: 700 }}>׳˜׳™׳₪׳™׳ ׳׳׳™׳“׳”:</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {style.tips.map((tip, i) => (
                <span key={i} style={{ fontSize: 12, padding: '4px 10px', borderRadius: 8, background: `${style.color}15`, color: style.color }}>
                  {tip}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4, fontWeight: 700 }}>׳׳©׳—׳§׳™׳ ׳׳•׳׳׳¦׳™׳:</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{style.games}</div>
          </div>
        </div>
      )}
    </div>
  )
}

export default BrainLearningStyle
