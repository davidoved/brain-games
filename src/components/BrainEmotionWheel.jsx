import { useState } from 'react'

const EMOTIONS = [
  { name: '׳©׳׳—׳”', emoji: 'נ˜', color: '#ffc107', desc: '׳¨׳’׳© ׳—׳™׳•׳‘׳™ ג€” ׳׳₪׳¢׳™׳ ׳׳× ׳׳¢׳¨׳›׳× ׳”׳“׳•׳₪׳׳™׳' },
  { name: '׳¢׳¦׳‘', emoji: 'נ˜¢', color: '#2196f3', desc: '׳׳•׳×׳” ׳©׳׳׳ ׳• ׳׳•׳׳“׳™׳ ׳•׳׳×׳₪׳×׳—׳™׳' },
  { name: '׳›׳¢׳¡', emoji: 'נ˜ ', color: '#f44336', desc: '׳׳¢׳¨׳›׳× "׳”׳™׳׳—׳ ׳׳• ׳‘׳¨׳—" ג€” ׳׳“׳¨׳ ׳׳™׳' },
  { name: '׳₪׳—׳“', emoji: 'נ˜¨', color: '#9c27b0', desc: '׳”׳׳׳™׳’׳“׳׳” ׳׳–׳”׳” ׳׳™׳•׳ ׳×׳•׳ 12ms' },
  { name: '׳”׳₪׳×׳¢׳”', emoji: 'נ˜²', color: '#ff9800', desc: '׳׳¢׳•׳¨׳¨׳× ׳¡׳§׳¨׳ ׳•׳× ׳•׳׳׳™׳“׳” ׳—׳“׳©׳”' },
  { name: '׳’׳•׳¢׳', emoji: 'נ₪¢', color: '#8bc34a', desc: '׳׳’׳ ׳¢׳׳™׳ ׳• ׳׳¨׳¢׳׳ ׳™׳ ג€” ׳׳™׳ ׳¡׳˜׳™׳ ׳§׳˜ ׳‘׳¡׳™׳¡׳™' },
  { name: '׳‘׳•׳©׳”', emoji: 'נ˜³', color: '#e91e63', desc: '׳¨׳’׳© ׳—׳‘׳¨׳×׳™ ג€” ׳׳—׳–׳§ ׳§׳©׳¨׳™׳ ׳‘׳™׳-׳׳™׳©׳™׳™׳' },
  { name: '׳’׳׳•׳•׳”', emoji: 'נ˜', color: '#00bcd4', desc: '׳׳¢׳•׳“׳“׳× ׳”׳×׳ ׳”׳’׳•׳× ׳—׳™׳•׳‘׳™׳× ׳—׳•׳–׳¨׳×' },
]

function BrainEmotionWheel() {
  const [selected, setSelected] = useState(null)
  const [daily, setDaily] = useState(() => {
    try { return localStorage.getItem('brain_emotion_daily') || '' } catch { return '' }
  })
  const today = new Date().toISOString().split('T')[0]

  const pick = (name) => {
    setSelected(name)
    localStorage.setItem('brain_emotion_daily', name)
    setDaily(name)
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
        <div style={{ fontSize: 14, fontWeight: 700 }}>׳’׳׳’׳ ׳¨׳’׳©׳•׳×</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>׳‘׳—׳¨ ׳׳× ׳”׳¨׳’׳© ׳©׳׳ ׳”׳™׳•׳</div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 8,
        marginBottom: 14,
      }}>
        {EMOTIONS.map(e => (
          <button
            key={e.name}
            onClick={() => pick(e.name)}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
              padding: '10px 4px',
              borderRadius: 10,
              border: `1px solid ${daily === e.name ? e.color + '60' : 'rgba(255,255,255,0.08)'}`,
              fontFamily: 'inherit',
              cursor: 'pointer',
              background: daily === e.name ? e.color + '15' : 'rgba(255,255,255,0.02)',
              outline: 'none',
            }}
          >
            <span style={{ fontSize: 20 }}>{e.emoji}</span>
            <span style={{ fontSize: 10, color: daily === e.name ? e.color : 'var(--text-muted)', fontWeight: daily === e.name ? 700 : 400 }}>{e.name}</span>
          </button>
        ))}
      </div>

      {selected && (
        <div style={{
          padding: '12px 14px',
          borderRadius: 12,
          border: `1px solid ${EMOTIONS.find(e => e.name === selected).color}30`,
          background: `${EMOTIONS.find(e => e.name === selected).color}08`,
          marginBottom: 8,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <span style={{ fontSize: 20 }}>{EMOTIONS.find(e => e.name === selected).emoji}</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: EMOTIONS.find(e => e.name === selected).color }}>
              {selected}
            </span>
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            {EMOTIONS.find(e => e.name === selected).desc}
          </div>
        </div>
      )}

      {!selected && (
        <div style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', padding: '6px 0' }}>
          ׳׳—׳¥ ׳¢׳ ׳¨׳’׳© ׳›׳“׳™ ׳׳¨׳׳•׳× ׳׳” ׳”׳׳•׳— ׳¢׳•׳©׳” ׳¢׳ ׳–׳”.
        </div>
      )}
    </div>
  )
}

export default BrainEmotionWheel
