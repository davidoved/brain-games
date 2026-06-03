import { useState } from 'react'

export default function BrainHemisphericSpecialization() {
  const [side, setSide] = useState('left')

  const info = {
    left: {
      name: '׳—׳¦׳™׳™׳” ׳©׳׳׳׳™׳×',
      skills: ['׳©׳₪׳” (׳“׳™׳‘׳•׳¨, ׳”׳‘׳ ׳”)', '׳׳•׳’׳™׳§׳” ׳•׳¡׳™׳‘׳×׳™׳•׳×', '׳׳ ׳׳™׳–׳” ג€” ׳₪׳™׳¨׳•׳§ ׳׳₪׳¨׳˜׳™׳', '׳׳×׳׳˜׳™׳§׳” ׳•׳—׳™׳©׳•׳‘', '׳›׳×׳™׳‘׳” ׳•׳§׳¨׳™׳׳”'],
      style: '׳׳™׳׳•׳׳™, ׳׳•׳₪׳©׳˜, ׳¨׳¦׳™׳£',
      color: '#2ec4b6'
    },
    right: {
      name: '׳—׳¦׳™׳™׳” ׳™׳׳ ׳™׳×',
      skills: ['׳׳¨׳—׳‘ ׳•׳ ׳™׳•׳•׳˜', '׳–׳™׳”׳•׳™ ׳₪׳ ׳™׳', '׳׳™׳ ׳˜׳•׳׳™׳¦׳™׳” ׳•׳”׳•׳׳™׳–׳', '׳׳•׳–׳™׳§׳” ׳•׳§׳¦׳‘', '׳”׳‘׳¢׳•׳× ׳•׳©׳₪׳× ׳’׳•׳£'],
      style: '׳—׳–׳•׳×׳™, ׳§׳•׳ ׳§׳¨׳˜׳™, ׳¡׳™׳׳•׳׳˜׳ ׳™',
      color: '#a855f7'
    },
  }

  const s = info[side]

  return (
    <div className="glass-premium" style={{ padding: 24, borderRadius: 20 }}>
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>נ§ </div>
        <h3 style={{ fontSize: 18, fontWeight: 700 }}>׳”׳×׳׳—׳•׳× ׳—׳¦׳׳™׳•׳×</h3>
        <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>׳©׳׳׳ vs. ׳™׳׳™׳ ג€” ׳׳ ׳׳™׳×׳•׳¡!</p>
      </div>
      <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginBottom: 16 }}>
        <button onClick={() => setSide('left')} style={{
          padding: '6px 12px', borderRadius: 20,
          border: `1px solid ${side === 'left' ? s.color : 'var(--border)'}`,
          background: side === 'left' ? `${s.color}15` : 'var(--surface)',
          color: side === 'left' ? s.color : 'var(--text)', fontSize: 12, cursor: 'pointer'
        }}>׳©׳׳׳׳™׳×</button>
        <button onClick={() => setSide('right')} style={{
          padding: '6px 12px', borderRadius: 20,
          border: `1px solid ${side === 'right' ? s.color : 'var(--border)'}`,
          background: side === 'right' ? `${s.color}15` : 'var(--surface)',
          color: side === 'right' ? s.color : 'var(--text)', fontSize: 12, cursor: 'pointer'
        }}>׳™׳׳ ׳™׳×</button>
      </div>
      <div className="glass-premium" style={{ padding: 16, borderRadius: 12, background: `${s.color}08`, border: `1px solid ${s.color}30` }}>
        <div style={{ fontSize: 16, fontWeight: 800, color: s.color, marginBottom: 8, textAlign: 'center' }}>{s.name}</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 10, textAlign: 'center' }}>׳¡׳’׳ ׳•׳: {s.style}</div>
        <div style={{ display: 'grid', gap: 4 }}>
          {s.skills.map((skill, i) => (
            <div key={i} style={{ fontSize: 13, color: 'var(--text-secondary)', padding: '4px 8px', background: 'var(--surface)', borderRadius: 6 }}>{skill}</div>
          ))}
        </div>
      </div>
    </div>
  )
}
