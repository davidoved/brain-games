import { useEffect, useState } from 'react'

export default function BrainEnergyLevel() {
  const [level, setLevel] = useState(80)
  const [tip, setTip] = useState('')

  const tips = {
    high: ['׳”׳׳•׳— ׳©׳׳ ׳‘׳§׳¦׳‘! ׳–׳” ׳”׳–׳׳ ׳׳׳×׳’׳¨׳™׳ ׳§׳©׳™׳.', '׳¨׳׳” ׳’׳‘׳•׳”׳” ג€” ׳ ׳¦׳ ׳׳× ׳–׳” ׳׳׳©׳™׳׳•׳× ׳׳•׳¨׳›׳‘׳•׳×.', '׳§׳©׳‘ ׳׳׳! ׳¢׳›׳©׳™׳• ׳–׳” ׳”׳–׳׳ ׳׳׳׳™׳“׳” ׳—׳“׳©׳”.'],
    mid: ['׳§׳— ׳ ׳©׳™׳׳” ׳§׳¦׳¨׳” ׳©׳ 2 ׳“׳§׳•׳× ׳׳¨׳¢׳ ׳•׳.', '׳©׳×׳” ׳׳™׳ ג€” ׳”׳”׳™׳“׳¨׳¦׳™׳” ׳׳©׳₪׳™׳¢׳” ׳™׳©׳™׳¨׳•׳× ׳¢׳ ׳”׳§׳©׳‘.', '׳ ׳¡׳” ׳×׳¨׳’׳™׳ ׳ ׳©׳™׳׳” ׳׳¨׳›׳– ׳׳—׳™׳“׳•׳© ׳”׳׳ ׳¨׳’׳™׳”.'],
    low: ['׳”׳₪׳¡׳§׳” ׳©׳ 5 ׳“׳§׳•׳× ׳×׳¢׳©׳” ׳₪׳׳׳™׳.', '׳”׳׳•׳— ׳¦׳¨׳™׳ ׳׳ ׳•׳—׳” ג€” ׳׳ ׳×׳×׳¢׳׳ ׳׳”׳¡׳™׳׳ ׳™׳.', '׳©׳™׳ ׳” ׳§׳¦׳¨׳” ׳©׳ 10 ׳“׳§׳•׳× (power nap) ׳™׳›׳•׳׳” ׳׳”׳¦׳™׳.'],
  }

  useEffect(() => {
    const hour = new Date().getHours()
    if (hour >= 6 && hour < 12) setLevel(90)
    else if (hour >= 12 && hour < 15) setLevel(70)
    else if (hour >= 15 && hour < 18) setLevel(60)
    else if (hour >= 18 && hour < 22) setLevel(75)
    else setLevel(40)
  }, [])

  useEffect(() => {
    const arr = level >= 80 ? tips.high : level >= 50 ? tips.mid : tips.low
    setTip(arr[Math.floor(Math.random() * arr.length)])
  }, [level])

  const color = level >= 80 ? '#69F0AE' : level >= 50 ? '#FFD740' : '#FF5252'

  return (
    <div className="glass-premium" style={{ padding: 20, borderRadius: 20, textAlign: 'center', maxWidth: 340, margin: '0 auto' }}>
      <h3 style={{ fontSize: 15, fontWeight: 800, marginBottom: 12 }}>ג¡ ׳¨׳׳× ׳׳ ׳¨׳’׳™׳” ׳׳•׳—׳™׳×</h3>
      <div style={{ position: 'relative', width: 120, height: 120, margin: '0 auto 12px' }}>
        <svg viewBox="0 0 120 120" width="120" height="120">
          <circle cx="60" cy="60" r="50" fill="none" stroke="var(--border)" strokeWidth="10" />
          <circle cx="60" cy="60" r="50" fill="none" stroke={color} strokeWidth="10"
            strokeDasharray={`${2 * Math.PI * 50}`}
            strokeDashoffset={`${2 * Math.PI * 50 * (1 - level / 100)}`}
            strokeLinecap="round"
            style={{ transform: 'rotate(-90deg)', transformOrigin: 'center', transition: 'stroke-dashoffset 0.6s' }}
          />
        </svg>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontSize: 28, fontWeight: 800 }}>{level}%</div>
      </div>
      <p style={{ fontSize: 13, lineHeight: 1.5, color: 'var(--text-secondary)' }}>{tip}</p>
      <div style={{ display: 'flex', gap: 6, marginTop: 12, justifyContent: 'center' }}>
        {[40, 60, 80].map(v => (
          <button key={v} className="glass" style={{ padding: '4px 10px', borderRadius: 8, fontSize: 11, fontWeight: 700, cursor: 'pointer' }} onClick={() => setLevel(v)}>
            {v}%
          </button>
        ))}
      </div>
    </div>
  )
}
