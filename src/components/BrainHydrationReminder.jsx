import { useEffect, useState } from 'react'

export default function BrainHydrationReminder() {
  const [glasses, setGlasses] = useState(() => { try { return Number(localStorage.getItem('da_water_today')) || 0 } catch { return 0 } })
  const [lastReset, setLastReset] = useState(() => { try { return localStorage.getItem('da_water_date') || '' } catch { return '' } })

  useEffect(() => {
    const today = new Date().toDateString()
    if (lastReset !== today) { setGlasses(0); setLastReset(today); try { localStorage.setItem('da_water_date', today) } catch {} }
  }, [lastReset])

  const add = () => {
    const next = glasses + 1
    setGlasses(next)
    try { localStorage.setItem('da_water_today', String(next)) } catch {}
  }

  const goal = 8
  const pct = Math.min((glasses / goal) * 100, 100)

  return (
    <div className="glass-premium" style={{ padding: 20, borderRadius: 20, textAlign: 'center', maxWidth: 340, margin: '0 auto' }}>
      <h3 style={{ fontSize: 15, fontWeight: 800, marginBottom: 8 }}>נ’§ ׳׳¢׳§׳‘ ׳©׳×׳™׳™׳”</h3>
      <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>
        {glasses} / {goal} ׳›׳•׳¡׳•׳× ׳”׳™׳•׳
      </div>
      <div style={{ width: '100%', height: 10, borderRadius: 5, background: 'var(--border)', marginBottom: 16, overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', borderRadius: 5, background: '#42A5F5', transition: 'width 0.3s' }} />
      </div>
      <div style={{ display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 12 }}>
        {Array.from({ length: Math.min(glasses, 12) }).map((_, i) => (
          <span key={i} style={{ fontSize: 20 }}>נ’§</span>
        ))}
      </div>
      <button className="hero-cta" style={{ padding: '8px 18px', fontSize: 13 }} onClick={add}>
        + ׳›׳•׳¡ ׳׳™׳
      </button>
    </div>
  )
}
