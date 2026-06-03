import { useState } from 'react'

export default function BrainPygmalionEffect() {
  const [expectation, setExpectation] = useState(50)

  const performance = () => {
    return Math.min(100, 20 + expectation * 0.8)
  }

  return (
    <div className="glass-premium" style={{ padding: 24, borderRadius: 20 }}>
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>ג­</div>
        <h3 style={{ fontSize: 18, fontWeight: 700 }}>׳׳₪׳§׳˜ ׳₪׳™׳’׳׳׳™׳•׳</h3>
        <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>׳¦׳™׳₪׳™׳•׳× ׳׳©׳₪׳™׳¢׳•׳× ׳¢׳ ׳‘׳™׳¦׳•׳¢׳™׳</p>
      </div>
      <div style={{ marginBottom: 16, textAlign: 'center' }}>
        <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>׳¨׳׳× ׳¦׳™׳₪׳™׳™׳”: </span>
        <input type="range" min={0} max={100} value={expectation} onChange={e => setExpectation(Number(e.target.value))} style={{ width: 140 }} />
        <span style={{ fontSize: 14, marginRight: 8 }}>{expectation}%</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
        <div style={{ textAlign: 'center', flex: 1 }}>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>׳¦׳™׳₪׳™׳™׳”</div>
          <div style={{ height: 8, borderRadius: 4, background: 'var(--border)', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${expectation}%`, background: '#a855f7', borderRadius: 4 }} />
          </div>
        </div>
        <div style={{ fontSize: 20 }}>ג†’</div>
        <div style={{ textAlign: 'center', flex: 1 }}>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>׳‘׳™׳¦׳•׳¢</div>
          <div style={{ height: 8, borderRadius: 4, background: 'var(--border)', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${performance()}%`, background: '#10b981', borderRadius: 4 }} />
          </div>
        </div>
      </div>
      <div style={{ fontSize: 24, fontWeight: 800, color: '#10b981', textAlign: 'center' }}>{performance()}%</div>
      <div style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', marginTop: 8 }}>
        ׳›׳›׳ ׳©׳”׳¦׳™׳₪׳™׳•׳× ׳’׳‘׳•׳”׳•׳× ׳™׳•׳×׳¨ ג€” ׳”׳‘׳™׳¦׳•׳¢׳™׳ ׳¢׳•׳׳™׳
      </div>
    </div>
  )
}
