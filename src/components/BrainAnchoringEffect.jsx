import { useState } from 'react'

export default function BrainAnchoringEffect() {
  const [anchor, setAnchor] = useState(1000)
  const [guess, setGuess] = useState('')
  const [show, setShow] = useState(false)

  const submit = () => {
    setShow(true)
  }

  return (
    <div className="glass-premium" style={{ padding: 24, borderRadius: 20, textAlign: 'center' }}>
      <div style={{ fontSize: 32, marginBottom: 12 }}>ג“</div>
      <h3 style={{ fontSize: 18, fontWeight: 700 }}>׳׳₪׳§׳˜ ׳”׳¢׳•׳’׳</h3>
      <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 16 }}>׳”׳׳¡׳₪׳¨ ׳”׳¨׳׳©׳•׳ "׳¢׳•׳’׳" ׳׳× ׳”׳©׳™׳₪׳•׳˜ ׳©׳׳</p>
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 8 }}>׳”׳¢׳•׳’׳: {anchor} ג‚×</div>
        <input type="range" min={100} max={5000} step={100} value={anchor} onChange={e => setAnchor(Number(e.target.value))} style={{ width: 200 }} />
      </div>
      {!show ? (
        <>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 12 }}>׳‘׳׳™׳–׳” ׳׳—׳™׳¨ ׳”׳™׳™׳× ׳§׳•׳ ׳” ׳׳•׳¦׳¨ ׳–׳”?</p>
          <input type="number" value={guess} onChange={e => setGuess(e.target.value)} placeholder="׳”׳›׳ ׳¡ ׳׳—׳™׳¨" style={{
            padding: '8px 12px', borderRadius: 8, border: '1px solid var(--border)',
            background: 'var(--bg)', color: 'var(--text)', fontSize: 14, width: 120, marginBottom: 12, textAlign: 'center'
          }} />
          <br />
          <button className="hero-cta btn-sm" onClick={submit}>׳©׳׳—</button>
        </>
      ) : (
        <>
          <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--primary)', marginBottom: 8 }}>׳”׳׳—׳™׳¨ ׳©׳׳: {guess} ג‚×</div>
          <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 12 }}>׳”׳¢׳•׳’׳ ׳”׳©׳₪׳™׳¢ ׳¢׳׳™׳!</div>
          <button className="hero-cta btn-sm" onClick={() => { setShow(false); setGuess(''); }}>׳ ׳¡׳” ׳¢׳ ׳¢׳•׳’׳ ׳׳—׳¨</button>
        </>
      )}
    </div>
  )
}
