import { useState } from 'react'

export default function BrainSocialFacilitation() {
  const [people, setPeople] = useState(1)

  const performance = () => {
    if (people <= 2) return 60 + people * 10
    if (people <= 5) return 80 - (people - 2) * 5
    return 65 - (people - 5) * 3
  }

  const label = () => {
    if (people <= 2) return 'נ‘¥ ׳”׳¢׳¦׳׳” ׳—׳‘׳¨׳×׳™׳× ג€” ׳‘׳™׳¦׳•׳¢׳™׳ ׳¢׳•׳׳™׳'
    if (people <= 5) return 'נ˜° ׳¢׳•׳׳¡ ׳§׳”׳ ג€” ׳‘׳™׳¦׳•׳¢׳™׳ ׳™׳•׳¨׳“׳™׳'
    return 'נ˜µ ׳©׳™׳×׳•׳§ ׳§׳”׳ ג€” ׳‘׳™׳¦׳•׳¢׳™׳ ׳ ׳׳•׳›׳™׳'
  }

  return (
    <div className="glass-premium" style={{ padding: 24, borderRadius: 20 }}>
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>נ‘¥</div>
        <h3 style={{ fontSize: 18, fontWeight: 700 }}>׳”׳©׳₪׳¢׳” ׳—׳‘׳¨׳×׳™׳×</h3>
      </div>
      <div style={{ marginBottom: 16, textAlign: 'center' }}>
        <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>׳׳¡׳₪׳¨ ׳׳ ׳©׳™׳: </span>
        <input type="range" min={1} max={10} value={people} onChange={e => setPeople(Number(e.target.value))} style={{ width: 140 }} />
        <span style={{ fontSize: 14, marginRight: 8 }}>{people}</span>
      </div>
      <div style={{ height: 8, borderRadius: 4, background: 'var(--border)', overflow: 'hidden', marginBottom: 12 }}>
        <div style={{ height: '100%', width: `${performance()}%`, background: people <= 2 ? '#10b981' : people <= 5 ? '#f59e0b' : '#ef4444', borderRadius: 4, transition: 'width 0.3s' }} />
      </div>
      <div style={{ fontSize: 24, fontWeight: 800, color: people <= 2 ? '#10b981' : people <= 5 ? '#f59e0b' : '#ef4444', textAlign: 'center', marginBottom: 8 }}>{performance()}%</div>
      <div style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center' }}>{label()}</div>
    </div>
  )
}
