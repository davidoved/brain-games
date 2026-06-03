import { useState } from 'react'

const REGIONS = [
  {
    id: 'frontal',
    name: '׳§׳•׳¨׳˜׳§׳¡ ׳§׳“׳׳™',
    emoji: 'נ®',
    color: '#2ec4b6',
    funcs: ['׳§׳‘׳׳× ׳”׳—׳׳˜׳•׳×', '׳×׳›׳ ׳•׳', '׳‘׳§׳¨׳” ׳¨׳’׳©׳™׳×', '׳“׳™׳‘׳•׳¨'],
    games: ['׳׳©׳—׳§׳™ ׳׳¡׳˜׳¨׳˜׳’׳™׳”', '׳—׳©׳™׳‘׳” ׳׳•׳₪׳©׳˜׳×'],
    fact: '׳–׳” ׳”׳׳–׳•׳¨ ׳”׳׳—׳¨׳•׳ ׳©׳”׳×׳₪׳×׳— ׳‘׳׳‘׳•׳׳•׳¦׳™׳” ג€” ׳׳—׳¨׳׳™ ׳¢׳ ׳׳” ׳©׳¢׳•׳©׳” ׳׳•׳×׳ ׳• "׳‘׳ ׳™ ׳׳“׳".',
  },
  {
    id: 'parietal',
    name: '׳§׳•׳¨׳˜׳§׳¡ ׳§׳•׳“׳§׳•׳“׳™',
    emoji: 'נ—÷ן¸',
    color: '#a855f7',
    funcs: ['׳×׳₪׳™׳¡׳” ׳׳¨׳—׳‘׳™׳×', '׳×׳™׳׳•׳ ׳™׳“-׳¢׳™׳', '׳©׳₪׳”', '׳—׳™׳©׳•׳‘'],
    games: ['׳׳¦׳™׳׳× ׳“׳¨׳', '׳—׳™׳“׳•׳× ׳׳¨׳—׳‘׳™׳•׳×'],
    fact: '׳₪׳¦׳™׳¢׳” ׳›׳׳ ׳™׳›׳•׳׳” ׳׳’׳¨׳•׳ ׳׳׳“׳ ׳׳ ׳׳”׳›׳™׳¨ ׳׳× ׳”׳’׳•׳£ ׳©׳׳• ׳¢׳¦׳׳•!',
  },
  {
    id: 'temporal',
    name: '׳§׳•׳¨׳˜׳§׳¡ ׳¨׳§׳×׳™',
    emoji: 'נ§',
    color: '#00c853',
    funcs: ['׳©׳׳™׳¢׳”', '׳–׳™׳›׳¨׳•׳', '׳–׳™׳”׳•׳™ ׳₪׳ ׳™׳', '׳©׳₪׳”'],
    games: ['׳–׳™׳›׳¨׳•׳ ׳¦׳׳™׳׳™׳', '׳–׳™׳”׳•׳™ ׳₪׳ ׳™׳'],
    fact: '׳”׳׳׳™׳’׳“׳׳”, ׳©׳׳—׳¨׳׳™׳× ׳¢׳ ׳₪׳—׳“, ׳ ׳׳¦׳׳× ׳›׳׳. ׳–׳™׳›׳¨׳•׳ ׳˜׳¨׳׳•׳׳˜׳™ ׳׳×׳׳—׳¡׳ ׳›׳׳.',
  },
  {
    id: 'occipital',
    name: '׳§׳•׳¨׳˜׳§׳¡ ׳¢׳•׳¨׳₪׳™',
    emoji: 'נ‘ן¸',
    color: '#ffc107',
    funcs: ['׳¨׳׳™׳™׳”', '׳¢׳™׳‘׳•׳“ ׳¦׳‘׳¢', '׳–׳™׳”׳•׳™ ׳×׳ ׳•׳¢׳”', '׳§׳¨׳™׳׳”'],
    games: ['׳×׳¨׳’׳™׳׳™ ׳¨׳׳™׳™׳”', '׳–׳™׳”׳•׳™ ׳¦׳‘׳¢׳™׳'],
    fact: '30% ׳׳”׳׳•׳— ׳¢׳•׳¡׳§ ׳‘׳¨׳׳™׳™׳”! ׳׳ ׳–׳” ׳”׳™׳” ׳—׳‘׳¨, ׳–׳” ׳”׳™׳” ׳”׳—׳‘׳¨ ׳©׳×׳׳™׳“ ׳׳¡׳×׳›׳.',
  },
]

function BrainCortexExplorer() {
  const [selected, setSelected] = useState(REGIONS[0])

  return (
    <div>
      <div style={{ display: 'flex', gap: 6, marginBottom: 12, overflowX: 'auto' }}>
        {REGIONS.map(r => (
          <button
            key={r.id}
            onClick={() => setSelected(r)}
            style={{
              padding: '6px 10px',
              borderRadius: 10,
              border: `1px solid ${selected.id === r.id ? r.color + '40' : 'rgba(255,255,255,0.1)'}`,
              fontFamily: 'inherit',
              cursor: 'pointer',
              background: selected.id === r.id ? r.color + '10' : 'rgba(255,255,255,0.03)',
              color: selected.id === r.id ? r.color : 'var(--text-muted)',
              fontSize: 11,
              fontWeight: selected.id === r.id ? 700 : 400,
              outline: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            {r.emoji} {r.name}
          </button>
        ))}
      </div>

      <div style={{
        padding: '16px 18px',
        borderRadius: 14,
        border: `1px solid ${selected.color}30`,
        background: `${selected.color}06`,
        marginBottom: 10,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <span style={{ fontSize: 24 }}>{selected.emoji}</span>
          <span style={{ fontSize: 16, fontWeight: 800, color: selected.color }}>{selected.name}</span>
        </div>

        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>׳×׳₪׳§׳™׳“׳™׳:</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
          {selected.funcs.map(f => (
            <span key={f} style={{ fontSize: 12, padding: '3px 8px', borderRadius: 8, background: `${selected.color}15`, color: selected.color }}>{f}</span>
          ))}
        </div>

        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>׳׳©׳—׳§׳™׳ ׳©׳׳₪׳×׳—׳™׳:</div>
        <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 10 }}>
          {selected.games.join(' ֲ· ')}
        </div>

        <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, padding: '8px 10px', borderRadius: 8, background: 'rgba(255,255,255,0.04)' }}>
          נ’¡ {selected.fact}
        </div>
      </div>
    </div>
  )
}

export default BrainCortexExplorer
