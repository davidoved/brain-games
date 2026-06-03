import { useState } from 'react'

export default function BrainWorkingMemoryCapacity() {
  const [items, setItems] = useState(4)

  const capacity = () => {
    if (items <= 3) return { level: '׳§׳', desc: '׳¨׳•׳‘ ׳”׳׳ ׳©׳™׳ ׳׳¡׳×׳“׳¨׳™׳', color: '#10b981' }
    if (items <= 5) return { level: '׳׳•׳₪׳˜׳™׳׳׳™', desc: '4ֲ±1 ג€” ׳”׳׳’׳‘׳׳” ׳”׳˜׳‘׳¢׳™׳×', color: '#2ec4b6' }
    if (items <= 7) return { level: '׳§׳©׳”', desc: '׳“׳•׳¨׳© ׳׳¡׳˜׳¨׳˜׳’׳™׳•׳×', color: '#f59e0b' }
    return { level: '׳‘׳׳×׳™ ׳׳₪׳©׳¨׳™', desc: '׳”׳׳•׳— ׳׳×׳§׳©׳” ׳׳׳•׳“', color: '#ef4444' }
  }

  const c = capacity()

  return (
    <div className="glass-premium" style={{ padding: 24, borderRadius: 20 }}>
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>נ“¦</div>
        <h3 style={{ fontSize: 18, fontWeight: 700 }}>׳§׳™׳‘׳•׳׳× ׳–׳™׳›׳¨׳•׳ ׳”׳¢׳‘׳•׳“׳”</h3>
        <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>4ֲ±1 ג€” ׳”׳׳’׳‘׳׳” ׳”׳׳•׳›׳—׳×</p>
      </div>
      <div style={{ marginBottom: 16, textAlign: 'center' }}>
        <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>׳₪׳¨׳™׳˜׳™׳: </span>
        <input type="range" min={1} max={10} value={items} onChange={e => setItems(Number(e.target.value))} style={{ width: 140 }} />
        <span style={{ fontSize: 14, marginRight: 8 }}>{items}</span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginBottom: 16, flexWrap: 'wrap' }}>
        {Array.from({ length: items }, (_, i) => (
          <div key={i} style={{
            width: 36, height: 36, borderRadius: 8,
            background: i < 5 ? 'var(--primary)' : '#ef4444',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', fontSize: 14, fontWeight: 700
          }}>{i + 1}</div>
        ))}
      </div>
      <div className="glass-premium" style={{ padding: 12, borderRadius: 10, background: `${c.color}08`, border: `1px solid ${c.color}30`, textAlign: 'center' }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: c.color, marginBottom: 4 }}>{c.level}</div>
        <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{c.desc}</div>
      </div>
    </div>
  )
}
