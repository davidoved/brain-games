import { useState, useEffect, useMemo } from 'react'

function getTodayStr() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function getData() {
  try {
    return JSON.parse(localStorage.getItem('brain_screentime') || '{}')
  } catch {
    return {}
  }
}

function BrainScreenTime() {
  const [data, setData] = useState(() => getData())
  const today = getTodayStr()
  const todayMin = data[today] || 0

  const pct = Math.min((todayMin / 180) * 100, 100)
  let status
  if (todayMin <= 120) status = { label: '׳׳¢׳•׳׳”', color: '#00c853' }
  else if (todayMin <= 180) status = { label: '׳‘׳¡׳“׳¨', color: '#ffc107' }
  else status = { label: '׳™׳•׳×׳¨ ׳׳“׳™', color: '#ff4081' }

  const addMinutes = (m) => {
    const next = { ...data, [today]: (data[today] || 0) + m }
    setData(next)
    localStorage.setItem('brain_screentime', JSON.stringify(next))
  }

  const reset = () => {
    const next = { ...data, [today]: 0 }
    setData(next)
    localStorage.setItem('brain_screentime', JSON.stringify(next))
  }

  useEffect(() => {
    let start = Date.now()
    const id = setInterval(() => {
      const elapsed = Math.floor((Date.now() - start) / 60000)
      if (elapsed > 0) {
        const next = { ...data, [today]: (todayMin) + elapsed }
        setData(next)
        start = Date.now()
      }
    }, 60000)
    return () => clearInterval(id)
  }, [data, today, todayMin])

  const tips = useMemo(() => {
    if (todayMin <= 60) return '׳¢׳“׳™׳™׳ ׳‘׳˜׳•׳•׳— ׳‘׳¨׳™׳ ג€” ׳”׳׳•׳— ׳©׳׳ ׳©׳׳—.'
    if (todayMin <= 120) return '20 ׳“׳§׳•׳× ׳׳¡׳ ׳‘׳›׳ ׳₪׳¢׳, ׳•׳׳– 20 ׳©׳ ׳™׳•׳× ׳׳‘׳˜ ׳׳׳¨׳—׳§.'
    if (todayMin <= 180) return '׳׳׳—׳©׳‘ ׳ ׳™׳™׳“: ׳›׳ 60 ׳“׳§׳•׳× ג€” ׳×׳¨׳’׳™׳ ׳¢׳™׳ ׳™׳™׳. ׳׳׳•׳‘׳™׳™׳: ׳‘׳׳™׳׳” ׳׳•׳₪׳—׳× ׳׳׳˜׳•׳ ׳™׳ ׳‘-70%.'
    return '׳™׳•׳×׳¨ ׳׳“׳™ ׳–׳׳ ׳׳¡׳! ׳”׳׳•׳— ׳©׳׳ ׳¦׳¨׳™׳ ׳”׳₪׳¡׳§׳”. ׳¦׳ ׳׳”׳׳™׳›׳” ׳§׳¦׳¨׳”.'
  }, [todayMin])

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>׳–׳׳ ׳׳¡׳ ׳™׳•׳׳™</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{Math.floor(todayMin / 60)}:{String(todayMin % 60).padStart(2, '0')} ׳©׳¢׳•׳× ֲ· {status.label}</div>
        </div>
        <div style={{ width: 44, height: 44, borderRadius: '50%', border: `2px solid ${status.color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>
          נ“±
        </div>
      </div>

      <div style={{ height: 8, borderRadius: 999, background: 'rgba(255,255,255,0.06)', marginBottom: 10, overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', borderRadius: 999, background: status.color, transition: 'width 0.3s ease' }} />
      </div>

      <div style={{ fontSize: 12, color: status.color, marginBottom: 12, lineHeight: 1.5 }}>{tips}</div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
        <button onClick={() => addMinutes(30)} className="restart-btn" style={{ fontSize: 12, padding: '6px 12px' }}>+ 30 ׳“׳§׳•׳×</button>
        <button onClick={() => addMinutes(60)} className="restart-btn" style={{ fontSize: 12, padding: '6px 12px' }}>+ 60 ׳“׳§׳•׳×</button>
        <button onClick={reset} className="restart-btn" style={{ fontSize: 12, padding: '6px 12px', background: 'var(--surface)', color: 'var(--text)' }}>׳׳™׳₪׳•׳¡</button>
      </div>
    </div>
  )
}

export default BrainScreenTime
