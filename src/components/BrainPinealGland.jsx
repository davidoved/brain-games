import { useState } from 'react'

export default function BrainPinealGland() {
  const [light, setLight] = useState(50)

  const melatonin = () => {
    if (light < 20) return { level: '׳’׳‘׳•׳”', state: '׳׳•׳›׳ ׳׳©׳™׳ ׳”', color: '#6366f1' }
    if (light < 60) return { level: '׳‘׳™׳ ׳•׳ ׳™', state: '׳׳¢׳‘׳¨', color: '#f59e0b' }
    return { level: '׳ ׳׳•׳', state: '׳¢׳¨׳ ׳•׳× ׳׳׳׳”', color: '#2ec4b6' }
  }

  const m = melatonin()

  return (
    <div className="glass-premium" style={{ padding: 24, borderRadius: 20 }}>
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>נ™</div>
        <h3 style={{ fontSize: 18, fontWeight: 700 }}>׳‘׳׳•׳˜׳× ׳”׳׳¦׳˜׳¨׳•׳‘׳</h3>
        <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>׳׳₪׳™׳§׳” ׳׳׳˜׳•׳ ׳™׳ ג€” ׳”׳•׳¨׳׳•׳ ׳”׳©׳™׳ ׳”</p>
      </div>
      <div style={{ marginBottom: 16, textAlign: 'center' }}>
        <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>׳׳•׳¨: </span>
        <input type="range" min={0} max={100} value={light} onChange={e => setLight(Number(e.target.value))} style={{ width: 140 }} />
        <span style={{ fontSize: 14, marginRight: 8 }}>{light}%</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 16 }}>
        <div style={{ fontSize: 32 }}>{light < 30 ? 'נ™' : light < 70 ? 'נ…' : 'ג˜€ן¸'}</div>
        <div style={{ fontSize: 24, color: 'var(--primary)' }}>ג†’</div>
        <div style={{ width: 60, height: 60, borderRadius: '50%', background: `${m.color}20`, border: `2px solid ${m.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: 20 }}>נ’₪</span>
        </div>
      </div>
      <div className="glass-premium" style={{ padding: 12, borderRadius: 10, background: `${m.color}08`, border: `1px solid ${m.color}30`, textAlign: 'center' }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: m.color, marginBottom: 4 }}>׳׳׳˜׳•׳ ׳™׳: {m.level}</div>
        <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{m.state}</div>
      </div>
    </div>
  )
}
