import { useState } from 'react'

export default function BrainPlaceboEffect() {
  const [taken, setTaken] = useState(false)
  const [effect, setEffect] = useState(0)

  const take = () => {
    setTaken(true)
    let val = 0
    const interval = setInterval(() => {
      val += 2
      setEffect(val)
      if (val >= 60) clearInterval(interval)
    }, 50)
  }

  return (
    <div className="glass-premium" style={{ padding: 24, borderRadius: 20, textAlign: 'center' }}>
      <div style={{ fontSize: 32, marginBottom: 12 }}>נ’</div>
      <h3 style={{ fontSize: 18, fontWeight: 700 }}>׳׳₪׳§׳˜ ׳₪׳׳¦׳‘׳•</h3>
      <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 16 }}>׳”׳׳•׳— ׳™׳›׳•׳ ׳׳¨׳₪׳ ׳׳× ׳¢׳¦׳׳•</p>
      {!taken ? (
        <button className="hero-cta btn-sm" onClick={take}>׳§׳— "׳›׳“׳•׳¨" ׳₪׳׳¦׳‘׳•</button>
      ) : (
        <>
          <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 12 }}>נ§  ׳”׳׳•׳— ׳׳׳׳™׳ ג†’ ׳”׳’׳•׳£ ׳׳’׳™׳‘</div>
          <div style={{ height: 8, borderRadius: 4, background: 'var(--border)', overflow: 'hidden', marginBottom: 12 }}>
            <div style={{ height: '100%', width: `${effect}%`, background: '#10b981', borderRadius: 4, transition: 'width 0.05s' }} />
          </div>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#10b981' }}>{effect}% ׳©׳™׳₪׳•׳¨ ׳׳“׳•׳׳”</div>
          <button className="hero-cta btn-sm" style={{ marginTop: 12 }} onClick={() => { setTaken(false); setEffect(0); }}>׳ ׳¡׳” ׳©׳•׳‘</button>
        </>
      )}
    </div>
  )
}
