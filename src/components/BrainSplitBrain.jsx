import { useState } from 'react'

export default function BrainSplitBrain() {
  const [side, setSide] = useState('left')

  const info = {
    left: { name: '׳—׳¦׳™׳™׳” ׳©׳׳׳׳™׳×', sees: '׳”׳׳¡׳ ׳”׳™׳׳ ׳™', can: '׳׳“׳‘׳¨׳×, ׳׳ ׳×׳—׳×', cant: '׳׳ ׳׳–׳”׳” ׳×׳׳•׳ ׳•׳× ׳׳™׳׳™׳', color: '#2ec4b6' },
    right: { name: '׳—׳¦׳™׳™׳” ׳™׳׳ ׳™׳×', sees: '׳”׳׳¡׳ ׳”׳©׳׳׳׳™', can: '׳׳–׳”׳” ׳×׳׳•׳ ׳•׳×, ׳׳¨׳’׳™׳©׳”', cant: '׳׳ ׳׳¡׳•׳’׳׳× ׳׳“׳‘׳¨', color: '#a855f7' },
  }

  const s = info[side]

  return (
    <div className="glass-premium" style={{ padding: 24, borderRadius: 20 }}>
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>נ§ </div>
        <h3 style={{ fontSize: 18, fontWeight: 700 }}>׳׳•׳— ׳׳₪׳•׳¦׳</h3>
        <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>׳—׳™׳×׳•׳ ׳§׳•׳¨׳₪׳•׳¡ ׳§׳׳•׳–׳•׳ ג€” 2 ׳׳•׳—׳•׳× ׳‘׳׳—׳“</p>
      </div>
      <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginBottom: 16 }}>
        <button onClick={() => setSide('left')} style={{
          padding: '6px 12px', borderRadius: 20,
          border: `1px solid ${side === 'left' ? s.color : 'var(--border)'}`,
          background: side === 'left' ? `${s.color}15` : 'var(--surface)',
          color: side === 'left' ? s.color : 'var(--text)', fontSize: 12, cursor: 'pointer'
        }}>׳—׳¦׳™׳™׳” ׳©׳׳׳׳™׳×</button>
        <button onClick={() => setSide('right')} style={{
          padding: '6px 12px', borderRadius: 20,
          border: `1px solid ${side === 'right' ? s.color : 'var(--border)'}`,
          background: side === 'right' ? `${s.color}15` : 'var(--surface)',
          color: side === 'right' ? s.color : 'var(--text)', fontSize: 12, cursor: 'pointer'
        }}>׳—׳¦׳™׳™׳” ׳™׳׳ ׳™׳×</button>
      </div>
      <div className="glass-premium" style={{ padding: 16, borderRadius: 12, background: `${s.color}08`, border: `1px solid ${s.color}30`, textAlign: 'center' }}>
        <div style={{ fontSize: 16, fontWeight: 800, color: s.color, marginBottom: 8 }}>{s.name}</div>
        <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 4 }}><strong>׳¨׳•׳׳”:</strong> {s.sees}</div>
        <div style={{ fontSize: 13, color: '#10b981', marginBottom: 4 }}><strong>׳™׳›׳•׳׳”:</strong> {s.can}</div>
        <div style={{ fontSize: 13, color: '#ef4444' }}><strong>׳׳ ׳™׳›׳•׳׳”:</strong> {s.cant}</div>
      </div>
    </div>
  )
}
