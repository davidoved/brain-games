import { useState } from 'react'

export default function BrainDunningKruger() {
  const [knowledge, setKnowledge] = useState(30)

  const confidence = () => {
    if (knowledge < 20) return 80 + (20 - knowledge)
    if (knowledge < 50) return 100 - (knowledge - 20) * 1.5
    return 30 + knowledge * 0.7
  }

  const label = () => {
    if (knowledge < 20) return '׳₪׳¡׳’׳× ׳”׳‘׳¢׳¨׳•׳× ג€” ׳‘׳˜׳—׳•׳ ׳’׳‘׳•׳”, ׳™׳“׳¢ ׳׳•׳¢׳˜'
    if (knowledge < 50) return '׳¢׳׳§׳™ ׳”׳™׳™׳׳•׳© ג€” ׳”׳‘׳ ׳” ׳©׳׳™׳ ׳׳ ׳׳•׳©׳’'
    return '׳©׳™׳₪׳•׳¨ ׳”׳“׳¨׳’׳×׳™ ג€” ׳‘׳˜׳—׳•׳ ׳׳×׳׳™׳ ׳׳™׳“׳¢'
  }

  return (
    <div className="glass-premium" style={{ padding: 24, borderRadius: 20 }}>
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>נ“‰</div>
        <h3 style={{ fontSize: 18, fontWeight: 700 }}>׳׳₪׳§׳˜ ׳“׳׳ ׳™׳ ׳’-׳§׳¨׳•׳’׳¨</h3>
      </div>
      <div style={{ marginBottom: 16, textAlign: 'center' }}>
        <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>׳¨׳׳× ׳™׳“׳¢: </span>
        <input type="range" min={0} max={100} value={knowledge} onChange={e => setKnowledge(Number(e.target.value))} style={{ width: 140 }} />
        <span style={{ fontSize: 14, marginRight: 8 }}>{knowledge}%</span>
      </div>
      <div style={{ position: 'relative', height: 160, background: 'var(--surface)', borderRadius: 12, border: '1px solid var(--border)', marginBottom: 16, overflow: 'hidden' }}>
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0,90 Q15,10 30,50 Q50,90 70,45 Q85,20 100,15" fill="none" stroke="var(--primary)" strokeWidth="2" />
        </svg>
        <div style={{
          position: 'absolute', bottom: `${confidence()}%`, left: `${knowledge}%`,
          transform: 'translate(-50%, 50%)', width: 12, height: 12,
          borderRadius: '50%', background: '#ef4444', border: '2px solid white'
        }} />
      </div>
      <div style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center' }}>{label()}</div>
    </div>
  )
}
