import { useState } from 'react'

export default function BrainCaffeineTracker() {
  const [mg, setMg] = useState(() => { try { return Number(localStorage.getItem('da_caffeine_mg')) || 0 } catch { return 0 } })
  const [count, setCount] = useState(() => { try { return Number(localStorage.getItem('da_caffeine_count')) || 0 } catch { return 0 } })

  const add = (amount) => {
    const nextMg = mg + amount
    const nextCount = count + 1
    setMg(nextMg)
    setCount(nextCount)
    try {
      localStorage.setItem('da_caffeine_mg', String(nextMg))
      localStorage.setItem('da_caffeine_count', String(nextCount))
    } catch {}
  }

  const reset = () => {
    setMg(0)
    setCount(0)
    try {
      localStorage.setItem('da_caffeine_mg', '0')
      localStorage.setItem('da_caffeine_count', '0')
    } catch {}
  }

  const limit = 400
  const pct = Math.min((mg / limit) * 100, 100)
  const status = mg < 200 ? '׳‘׳˜׳•׳— ג…' : mg < 400 ? '׳‘׳™׳ ׳•׳ ׳™ ג ן¸' : '׳’׳‘׳•׳” נ¨'

  return (
    <div className="glass-premium" style={{ padding: 20, borderRadius: 20, textAlign: 'center', maxWidth: 340, margin: '0 auto' }}>
      <h3 style={{ fontSize: 15, fontWeight: 800, marginBottom: 8 }}>ג˜• ׳׳¢׳§׳‘ ׳§׳₪׳׳™׳</h3>
      <div style={{ fontSize: 28, fontWeight: 800, marginBottom: 4 }}>{mg} <span style={{ fontSize: 14 }}>׳"׳’</span></div>
      <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 8 }}>{count} ׳׳©׳§׳׳•׳× | {status}</div>
      <div style={{ width: '100%', height: 10, borderRadius: 5, background: 'var(--border)', marginBottom: 12, overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', borderRadius: 5, background: mg >= 400 ? '#FF5252' : mg >= 200 ? '#FFA726' : '#42A5F5', transition: 'width 0.3s' }} />
      </div>
      <div style={{ display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 12 }}>
        <button className="glass" style={{ padding: '4px 10px', borderRadius: 8, fontSize: 11, cursor: 'pointer' }} onClick={() => add(80)}>׳×׳” (80׳"׳’)</button>
        <button className="glass" style={{ padding: '4px 10px', borderRadius: 8, fontSize: 11, cursor: 'pointer' }} onClick={() => add(95)}>׳׳¡׳₪׳¨׳¡׳• (95׳"׳’)</button>
        <button className="glass" style={{ padding: '4px 10px', borderRadius: 8, fontSize: 11, cursor: 'pointer' }} onClick={() => add(150)}>׳§׳₪׳” (150׳"׳’)</button>
        <button className="glass" style={{ padding: '4px 10px', borderRadius: 8, fontSize: 11, cursor: 'pointer' }} onClick={() => add(40)}>׳§׳•׳׳” (40׳"׳’)</button>
      </div>
      <button className="hero-cta" style={{ padding: '6px 14px', fontSize: 12, background: '#FF5252' }} onClick={reset}>׳׳₪׳¡ ׳”׳™׳•׳</button>
    </div>
  )
}
