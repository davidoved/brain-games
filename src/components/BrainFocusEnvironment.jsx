import { useState } from 'react'

const FACTORS = [
  {
    id: 'light',
    name: '׳×׳׳•׳¨׳”',
    emoji: 'נ’¡',
    color: '#ffc107',
    tips: [
      { label: '׳׳•׳¨ ׳™׳•׳ ׳˜׳‘׳¢׳™', desc: '׳”׳›׳™ ׳˜׳•׳‘ ג€” ׳¢׳‘׳•׳“ ׳׳™׳“ ׳—׳׳•׳', score: 3 },
      { label: '׳׳•׳¨ ׳—׳ (2700K)', desc: '׳˜׳•׳‘ ׳׳¢׳¨׳‘, ׳₪׳—׳•׳× ׳׳‘׳•׳§׳¨', score: 2 },
      { label: '׳׳•׳¨ ׳§׳¨ (5000K)', desc: '׳׳¢׳•׳¨׳¨ ׳׳× ׳”׳׳•׳— ׳‘׳‘׳•׳§׳¨', score: 2 },
      { label: '׳×׳׳•׳¨׳” ׳—׳׳©׳”', desc: '׳׳¢׳™׳™׳₪׳× ׳׳× ׳”׳¢׳™׳ ׳™׳™׳ ׳•׳׳•׳¨׳™׳“׳” ׳¨׳™׳›׳•׳–', score: 1 },
      { label: '׳׳¡׳ ׳‘׳׳™׳׳”', desc: '׳׳׳˜׳•׳ ׳™׳ ׳ ׳₪׳’׳¢ ג€” ׳”׳©׳×׳׳© ׳‘-F.lux', score: 0 },
    ],
  },
  {
    id: 'noise',
    name: '׳¨׳¢׳©',
    emoji: 'נ”‡',
    color: '#2ec4b6',
    tips: [
      { label: '׳©׳§׳˜ ׳׳•׳—׳׳˜', desc: '׳׳•׳©׳׳ ׳׳׳©׳™׳׳•׳× ׳׳•׳¨׳›׳‘׳•׳×', score: 3 },
      { label: '׳¨׳¢׳© ׳׳‘׳', desc: '׳׳¡׳×׳™׳¨ ׳׳₪׳¨׳™׳¢׳™׳ ג€” ׳׳•׳׳׳¥ ׳׳׳•׳“', score: 3 },
      { label: '׳׳•׳–׳™׳§׳” ׳׳׳ ׳׳™׳׳™׳', desc: 'Lo-fi ׳׳• ׳§׳׳׳¡׳™׳× ג€” ׳׳¢׳•׳׳”', score: 2 },
      { label: '׳׳•׳–׳™׳§׳” ׳¢׳ ׳׳™׳׳™׳', desc: '׳׳₪׳¨׳™׳¢׳” ׳׳׳©׳™׳׳•׳× ׳׳©׳•׳ ׳™׳•׳×', score: 1 },
      { label: '׳¨׳¢׳© ׳¡׳‘׳™׳‘׳×׳™', desc: '׳׳₪׳¦׳ ׳§׳©׳‘ ג€” ׳”׳©׳×׳׳© ׳‘׳׳•׳–׳ ׳™׳•׳×', score: 0 },
    ],
  },
  {
    id: 'temp',
    name: '׳˜׳׳₪\'',
    emoji: 'נ¡ן¸',
    color: '#00c853',
    tips: [
      { label: '18-22ֲ°C', desc: '׳˜׳•׳•׳— ׳”׳׳•׳₪׳˜׳™׳׳׳™ ׳׳¨׳™׳›׳•׳–', score: 3 },
      { label: '16-18ֲ°C', desc: '׳§׳¦׳× ׳§׳¨, ׳׳‘׳ ׳׳¢׳•׳¨׳¨', score: 2 },
      { label: '22-24ֲ°C', desc: '׳ ׳¢׳™׳, ׳׳‘׳ ׳¢׳׳•׳ ׳׳”׳¢׳™׳™׳£', score: 2 },
      { label: '׳₪׳—׳•׳× ׳-16ֲ°C', desc: '׳§׳₪׳•׳ ג€” ׳”׳׳•׳— ׳׳×׳¨׳›׳– ׳‘׳—׳•׳', score: 1 },
      { label: '׳™׳•׳×׳¨ ׳-24ֲ°C', desc: '׳—׳•׳ ׳׳¢׳™׳™׳£ ׳׳× ׳”׳׳•׳—', score: 0 },
    ],
  },
  {
    id: 'posture',
    name: '׳™׳•׳©׳‘',
    emoji: 'נ×‘',
    color: '#a855f7',
    tips: [
      { label: '׳™׳©׳™׳‘׳” ׳–׳§׳•׳₪׳”', desc: '׳׳§׳¡׳™׳׳•׳ ׳–׳¨׳™׳׳× ׳“׳ ׳׳׳•׳—', score: 3 },
      { label: '׳¢׳׳™׳“׳” (standing desk)', desc: '׳׳¢׳•׳¨׳¨׳× ׳•׳׳•׳ ׳¢׳× ׳¢׳™׳™׳₪׳•׳×', score: 3 },
      { label: '׳׳›׳×׳‘׳” ׳ ׳׳•׳›׳”', desc: '׳¦׳•׳•׳׳¨ ׳›׳₪׳•׳£ ג€” ׳₪׳•׳’׳¢ ׳‘׳–׳¨׳™׳׳”', score: 1 },
      { label: '׳©׳›׳™׳‘׳”', desc: '׳׳•׳— ׳‘"׳׳¦׳‘ ׳—׳™׳¡׳›׳•׳"', score: 0 },
      { label: '׳׳™׳˜׳”', desc: '׳”׳׳•׳— ׳׳§׳©׳¨ ׳׳™׳˜׳” ׳׳©׳™׳ ׳”', score: 0 },
    ],
  },
]

function BrainFocusEnvironment() {
  const [active, setActive] = useState('light')
  const factor = FACTORS.find(f => f.id === active)

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 14, overflowX: 'auto', paddingBottom: 4 }}>
        {FACTORS.map(f => (
          <button
            key={f.id}
            onClick={() => setActive(f.id)}
            style={{
              padding: '8px 14px',
              borderRadius: 12,
              border: `1px solid ${active === f.id ? f.color + '40' : 'rgba(255,255,255,0.1)'}`,
              fontFamily: 'inherit',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              background: active === f.id ? `${f.color}10` : 'rgba(255,255,255,0.03)',
              color: active === f.id ? f.color : 'var(--text-muted)',
              fontSize: 13,
              fontWeight: active === f.id ? 700 : 400,
              outline: 'none',
              transition: 'all 0.2s ease',
            }}
          >
            {f.emoji} {f.name}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {factor.tips.map((tip, i) => (
          <div
            key={tip.label}
            style={{
              padding: '10px 14px',
              borderRadius: 12,
              background: tip.score >= 3 ? `${factor.color}08` : 'rgba(255,255,255,0.02)',
              border: `1px solid ${tip.score >= 3 ? factor.color + '25' : 'rgba(255,255,255,0.05)'}`,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <div style={{
              width: 28, height: 28, borderRadius: 8,
              background: tip.score >= 3 ? `${factor.color}20` : 'rgba(255,255,255,0.05)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 14, flexShrink: 0,
            }}>
              {tip.score >= 3 ? 'ג“' : tip.score >= 2 ? 'ג—' : 'ג•'}
            </div>
            <div style={{ flex: 1, textAlign: 'right', direction: 'rtl' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: tip.score >= 3 ? factor.color : 'var(--text)' }}>{tip.label}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{tip.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default BrainFocusEnvironment
