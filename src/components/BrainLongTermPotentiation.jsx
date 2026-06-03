import { useState } from 'react'

export default function BrainLongTermPotentiation() {
  const [stimulus, setStimulus] = useState(0)

  const synapticStrength = () => {
    if (stimulus < 3) return stimulus * 20
    if (stimulus < 6) return 60 + (stimulus - 3) * 10
    return 90 + (stimulus - 6) * 2
  }

  return (
    <div className="glass-premium" style={{ padding: 24, borderRadius: 20 }}>
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div style={{ fontSize: 32, marginBottom: 8 }}>ג¡</div>
        <h3 style={{ fontSize: 18, fontWeight: 700 }}>LTP ג€” ׳—׳™׳–׳•׳§ ׳׳¨׳•׳ ׳˜׳•׳•׳—</h3>
        <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳©׳₪׳•׳¨׳¦׳™׳ ׳™׳—׳“ ג€” ׳ ׳©׳׳¨׳™׳ ׳׳—׳•׳‘׳¨׳™׳</p>
      </div>
      <div style={{ marginBottom: 16, textAlign: 'center' }}>
        <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>׳’׳™׳¨׳•׳™׳™׳: </span>
        <input type="range" min={0} max={10} value={stimulus} onChange={e => setStimulus(Number(e.target.value))} style={{ width: 140 }} />
        <span style={{ fontSize: 14, marginRight: 8 }}>{stimulus}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#2ec4b6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 14 }}>A</div>
          <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 4 }}>׳ ׳•׳™׳¨׳•׳ A</div>
        </div>
        <div style={{ flex: 1, position: 'relative', height: 40 }}>
          <div style={{
            position: 'absolute', top: '50%', left: 0, right: 0,
            height: Math.max(2, stimulus),
            background: `rgba(46, 196, 182,${0.3 + stimulus * 0.07})`,
            borderRadius: stimulus, transition: 'all 0.3s'
          }} />
          <div style={{ position: 'absolute', top: '30%', left: '50%', transform: 'translateX(-50%)', fontSize: 10, color: 'var(--primary)' }}>
            {synapticStrength()}%
          </div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#a855f7', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 14 }}>B</div>
          <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 4 }}>׳ ׳•׳™׳¨׳•׳ B</div>
        </div>
      </div>
      <div style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center' }}>
        {stimulus === 0 ? '׳׳™׳ ׳’׳™׳¨׳•׳™ ג€” ׳—׳™׳‘׳•׳¨ ׳—׳׳©' : stimulus < 5 ? '׳’׳™׳¨׳•׳™ ׳׳×׳’׳‘׳¨ ג€” ׳”׳—׳™׳‘׳•׳ ׳׳×׳—׳–׳§' : 'LTP ג€” ׳”׳—׳™׳‘׳•׳¨ ׳ ׳©׳׳¨ ׳׳˜׳•׳•׳— ׳׳¨׳•׳!'}
      </div>
    </div>
  )
}
