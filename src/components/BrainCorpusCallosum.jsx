import { useState } from 'react'

export default function BrainCorpusCallosum() {
  const [active, setActive] = useState('left')

  const info = {
    left: { name: '׳—׳¦׳™׳™׳” ׳©׳׳׳׳™׳×', specialties: '׳©׳₪׳”, ׳׳•׳’׳™׳§׳”, ׳׳ ׳׳™׳˜׳™', color: '#2ec4b6' },
    right: { name: '׳—׳¦׳™׳™׳” ׳™׳׳ ׳™׳×', specialties: '׳׳¨׳—׳‘, ׳™׳¦׳™׳¨׳×׳™׳•׳×, ׳”׳•׳׳™׳¡׳˜׳™', color: '#a855f7' },
  }

  const s = info[active]

  return (
    <div className="glass-premium" style={{ padding: 24, borderRadius: 20 }}>
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>נ‰</div>
        <h3 style={{ fontSize: 18, fontWeight: 700 }}>׳§׳•׳¨׳₪׳•׳¡ ׳§׳׳•׳–׳•׳</h3>
        <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>׳”׳’׳©׳¨ ׳‘׳™׳ ׳©׳×׳™ ׳”׳—׳¦׳׳™׳•׳×</p>
      </div>
      <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginBottom: 16 }}>
        <button onClick={() => setActive('left')} style={{
          padding: '6px 12px', borderRadius: 20,
          border: `1px solid ${active === 'left' ? s.color : 'var(--border)'}`,
          background: active === 'left' ? `${s.color}15` : 'var(--surface)',
          color: active === 'left' ? s.color : 'var(--text)', fontSize: 12, cursor: 'pointer'
        }}>׳—׳¦׳™׳™׳” ׳©׳׳׳׳™׳×</button>
        <button onClick={() => setActive('right')} style={{
          padding: '6px 12px', borderRadius: 20,
          border: `1px solid ${active === 'right' ? s.color : 'var(--border)'}`,
          background: active === 'right' ? `${s.color}15` : 'var(--surface)',
          color: active === 'right' ? s.color : 'var(--text)', fontSize: 12, cursor: 'pointer'
        }}>׳—׳¦׳™׳™׳” ׳™׳׳ ׳™׳×</button>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, marginBottom: 16 }}>
        <div style={{ width: 60, height: 60, borderRadius: '50%', background: '#2ec4b620', border: '2px solid #2ec4b6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>נ§ </div>
        <div style={{ fontSize: 24, color: 'var(--primary)' }}>ג·</div>
        <div style={{ width: 60, height: 60, borderRadius: '50%', background: '#a855f720', border: '2px solid #a855f7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>נ§ </div>
      </div>
      <div className="glass-premium" style={{ padding: 16, borderRadius: 12, background: `${s.color}08`, border: `1px solid ${s.color}30`, textAlign: 'center' }}>
        <div style={{ fontSize: 16, fontWeight: 800, color: s.color, marginBottom: 6 }}>{s.name}</div>
        <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>׳׳™׳•׳—׳“׳•׳×: {s.specialties}</div>
      </div>
    </div>
  )
}
