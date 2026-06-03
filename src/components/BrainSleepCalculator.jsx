import { useState } from 'react'

export default function BrainSleepCalculator() {
  const [bedTime, setBedTime] = useState('23:00')
  const [wakeTime, setWakeTime] = useState('07:00')

  const parse = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m }
  const formatMin = (m) => { const h = Math.floor(m / 60); const min = m % 60; return `${h}׳© ${min}׳“` }

  const bed = parse(bedTime)
  const wake = parse(wakeTime)
  const duration = wake > bed ? wake - bed : wake + 1440 - bed
  const cycles = Math.floor(duration / 90)
  const rem = duration % 90
  const quality = duration >= 420 && duration <= 540 ? '׳׳¢׳•׳׳”' : duration >= 360 ? '׳˜׳•׳‘׳”' : duration >= 300 ? '׳¡׳‘׳™׳¨׳”' : '׳‘׳¢׳™׳™׳×׳™׳×'
  const qualityColor = quality === '׳׳¢׳•׳׳”' ? '#00C853' : quality === '׳˜׳•׳‘׳”' ? '#2ec4b6' : quality === '׳¡׳‘׳™׳¨׳”' ? '#FFD700' : '#FF4081'

  return (
    <div className="glass-premium" style={{ padding: 24, borderRadius: 20, maxWidth: 400, margin: '0 auto' }}>
      <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 16, textAlign: 'center' }}>נ˜´ ׳׳—׳©׳‘׳•׳ ׳©׳™׳ ׳”</h3>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginBottom: 16 }}>
        <div>
          <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>׳©׳¢׳× ׳©׳™׳ ׳”</label>
          <input type="time" value={bedTime} onChange={e => setBedTime(e.target.value)} style={{ padding: 8, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', fontSize: 14 }} />
        </div>
        <div>
          <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>׳©׳¢׳× ׳”׳×׳¢׳•׳¨׳¨׳•׳×</label>
          <input type="time" value={wakeTime} onChange={e => setWakeTime(e.target.value)} style={{ padding: 8, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', fontSize: 14 }} />
        </div>
      </div>
      <div style={{ background: 'var(--surface)', padding: 16, borderRadius: 12, textAlign: 'center', border: '1px solid var(--border)' }}>
        <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 4 }}>׳׳©׳ ׳©׳™׳ ׳”</div>
        <div style={{ fontSize: 24, fontWeight: 800 }}>{formatMin(duration)}</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{cycles} ׳׳—׳–׳•׳¨׳™ ׳©׳™׳ ׳” ({rem}׳“ remainder)</div>
        <div style={{ marginTop: 8, padding: '4px 12px', borderRadius: 8, display: 'inline-block', fontSize: 13, fontWeight: 700, background: `${qualityColor}20`, color: qualityColor }}>
          ׳׳™׳›׳•׳×: {quality}
        </div>
      </div>
      {quality === '׳‘׳¢׳™׳™׳×׳™׳×' && (
        <p style={{ fontSize: 12, color: '#FF4081', marginTop: 8, textAlign: 'center' }}>ג ן¸ ׳©׳™׳ ׳” ׳§׳¦׳¨׳” ׳׳“׳™ ׳׳©׳₪׳™׳¢׳” ׳¢׳ ׳”׳–׳™׳›׳¨׳•׳ ׳•׳§׳©׳‘.</p>
      )}
    </div>
  )
}
