import { useState } from 'react'

export default function BrainPredictiveCoding() {
  const [surprise, setSurprise] = useState(50)

  const predictionError = () => {
    return surprise
  }

  const learning = () => {
    if (surprise < 20) return '׳©׳’׳¨׳” ג€” ׳”׳׳•׳— ׳׳ ׳׳•׳׳“'
    if (surprise < 60) return '׳׳׳™׳“׳” ׳׳•׳₪׳˜׳™׳׳׳™׳×'
    return '׳¢׳•׳׳¡ ג€” ׳”׳׳•׳— ׳׳×׳¢׳׳'
  }

  return (
    <div className="glass-premium" style={{ padding: 24, borderRadius: 20 }}>
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>נ”®</div>
        <h3 style={{ fontSize: 18, fontWeight: 700 }}>׳§׳™׳“׳•׳“ ׳—׳–׳•׳™</h3>
        <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>׳”׳׳•׳— ׳—׳•׳–׳” ג€” ׳•׳׳×׳§׳ ׳˜׳¢׳•׳™׳•׳×</p>
      </div>
      <div style={{ marginBottom: 16, textAlign: 'center' }}>
        <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>׳”׳₪׳×׳¢׳”: </span>
        <input type="range" min={0} max={100} value={surprise} onChange={e => setSurprise(Number(e.target.value))} style={{ width: 140 }} />
        <span style={{ fontSize: 14, marginRight: 8 }}>{surprise}%</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <div style={{ flex: 1, textAlign: 'center', padding: 12, borderRadius: 10, background: 'var(--surface)', border: '1px solid var(--border)' }}>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>׳—׳™׳–׳•׳™</div>
          <div style={{ fontSize: 20 }}>נ§ </div>
          <div style={{ fontSize: 12 }}>׳”׳׳•׳— ׳׳ ׳—׳©</div>
        </div>
        <div style={{ fontSize: 20 }}>vs</div>
        <div style={{ flex: 1, textAlign: 'center', padding: 12, borderRadius: 10, background: `${surprise > 50 ? '#ef4444' : '#10b981'}15`, border: `1px solid ${surprise > 50 ? '#ef4444' : '#10b981'}40` }}>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>׳׳¦׳™׳׳•׳×</div>
          <div style={{ fontSize: 20 }}>נ‘ן¸</div>
          <div style={{ fontSize: 12 }}>{surprise > 50 ? '׳©׳•׳ ׳”!' : '׳׳×׳׳™׳!'}</div>
        </div>
      </div>
      <div style={{ fontSize: 14, textAlign: 'center', color: surprise < 20 ? 'var(--text-muted)' : surprise < 60 ? '#10b981' : '#ef4444', fontWeight: 700 }}>
        {learning()}
      </div>
    </div>
  )
}
