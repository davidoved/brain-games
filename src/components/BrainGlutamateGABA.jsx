import { useState } from 'react'

export default function BrainGlutamateGABA() {
  const [balance, setBalance] = useState(50)

  const info = () => {
    if (balance < 30) return { state: 'GABA ׳“׳•׳׳™׳ ׳ ׳˜׳™', desc: '׳¨׳’׳™׳¢׳”, ׳©׳™׳ ׳”, ׳”׳¨׳₪׳™׳” ג€” ׳׳•׳׳™ ׳™׳×׳¨', color: '#10b981' }
    if (balance > 70) return { state: '׳’׳׳•׳˜׳׳˜ ׳“׳•׳׳™׳ ׳ ׳˜׳™', desc: '׳׳׳™׳“׳”, ׳¢׳¨׳ ׳•׳× ג€” ׳׳•׳׳™ ׳—׳¨׳“׳”/׳₪׳¨׳›׳•׳¡׳™׳', color: '#ef4444' }
    return { state: '׳׳™׳–׳•׳ ׳׳•׳©׳׳', desc: '׳¢׳¨׳ ׳•׳× ׳‘׳¨׳™׳׳”, ׳׳׳™׳“׳” ׳׳•׳₪׳˜׳™׳׳׳™׳×, ׳¨׳’׳™׳¢׳”', color: '#2ec4b6' }
  }

  const i = info()

  return (
    <div className="glass-premium" style={{ padding: 24, borderRadius: 20 }}>
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>ג–ן¸</div>
        <h3 style={{ fontSize: 18, fontWeight: 700 }}>׳’׳׳•׳˜׳׳˜ vs. GABA</h3>
        <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>׳”׳׳¢׳•׳¨׳¨ ׳•׳”׳׳¢׳›׳‘ ׳”׳¢׳™׳§׳¨׳™׳™׳</p>
      </div>
      <div style={{ marginBottom: 16, textAlign: 'center' }}>
        <span style={{ fontSize: 13, color: '#10b981', fontWeight: 700 }}>GABA ׳¨׳’׳™׳¢׳”</span>
        <input type="range" min={0} max={100} value={balance} onChange={e => setBalance(Number(e.target.value))} style={{ width: 140, margin: '0 8px' }} />
        <span style={{ fontSize: 13, color: '#ef4444', fontWeight: 700 }}>׳’׳׳•׳˜׳׳˜ ׳¢׳¨׳ ׳•׳×</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 16 }}>
        <div style={{ textAlign: 'center', opacity: balance < 50 ? 1 : 0.3 }}>
          <div style={{ fontSize: 32 }}>נ˜</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>GABA</div>
        </div>
        <div style={{ width: 60, height: 6, borderRadius: 3, background: 'var(--border)', position: 'relative' }}>
          <div style={{ position: 'absolute', left: 0, top: 0, width: `${100 - balance}%`, height: '100%', borderRadius: 3, background: '#10b981' }} />
          <div style={{ position: 'absolute', right: 0, top: 0, width: `${balance}%`, height: '100%', borderRadius: 3, background: '#ef4444' }} />
        </div>
        <div style={{ textAlign: 'center', opacity: balance > 50 ? 1 : 0.3 }}>
          <div style={{ fontSize: 32 }}>ג¡</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>׳’׳׳•׳˜׳׳˜</div>
        </div>
      </div>
      <div className="glass-premium" style={{ padding: 12, borderRadius: 10, background: `${i.color}08`, border: `1px solid ${i.color}30`, textAlign: 'center' }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: i.color, marginBottom: 4 }}>{i.state}</div>
        <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{i.desc}</div>
      </div>
    </div>
  )
}
