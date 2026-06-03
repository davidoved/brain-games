import { useState, useMemo } from 'react'

const VITAMINS = [
  { id: 'omega3', name: '׳׳•׳׳’׳”-3', emoji: 'נ', brain: 'DHA ׳‘׳•׳ ׳” ׳׳׳‘׳¨׳ ׳•׳× ׳¢׳¦׳‘', daily: 1, color: '#2ec4b6' },
  { id: 'b12', name: 'B12', emoji: 'נ’‰', brain: '׳—׳™׳•׳ ׳™ ׳׳™׳¦׳™׳¨׳× ׳׳™׳׳׳™׳ ג€” ׳”׳׳¢׳˜׳₪׳× ׳©׳ ׳¡׳™׳‘׳™ ׳¢׳¦׳‘', daily: 1, color: '#a855f7' },
  { id: 'magnesium', name: '׳׳’׳ ׳–׳™׳•׳', emoji: 'נ¿', brain: '׳׳¡׳™׳™׳¢ ׳‘׳§׳׳™׳˜׳× ׳—׳•׳׳¨׳™׳ ׳׳–׳™׳ ׳™׳ ׳׳׳•׳—', daily: 1, color: '#00c853' },
  { id: 'vitd', name: '׳•׳™׳˜׳׳™׳ D', emoji: 'ג˜€ן¸', brain: '׳׳’׳ ׳¢׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳•׳׳©׳₪׳¨ ׳׳¦׳‘ ׳¨׳•׳—', daily: 1, color: '#ffc107' },
  { id: 'iron', name: '׳‘׳¨׳–׳', emoji: 'נ©¸', brain: '׳—׳׳¦׳ ׳׳׳•׳— ג€” ׳—׳™׳•׳ ׳™ ׳׳¨׳™׳›׳•׳–', daily: 1, color: '#ff4081' },
  { id: 'zinc', name: '׳׳‘׳¥', emoji: 'נ”©', brain: '׳׳¢׳•׳¨׳‘ ׳‘׳™׳¦׳™׳¨׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳•׳‘׳×׳§׳©׳•׳¨׳× ׳¡׳™׳ ׳₪׳˜׳™׳×', daily: 1, color: '#7c4dff' },
]

function getTodayStr() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function getVitaminData() {
  try {
    return JSON.parse(localStorage.getItem('brain_vitamins') || '{}')
  } catch {
    return {}
  }
}

function BrainVitaminTracker() {
  const [data, setData] = useState(() => getVitaminData())
  const today = getTodayStr()
  const todayData = data[today] || {}

  const toggle = (id) => {
    const next = {
      ...data,
      [today]: { ...todayData, [id]: !todayData[id] },
    }
    setData(next)
    localStorage.setItem('brain_vitamins', JSON.stringify(next))
  }

  const completed = VITAMINS.filter(v => todayData[v.id]).length
  const pct = Math.round((completed / VITAMINS.length) * 100)

  const streak = useMemo(() => {
    const dates = Object.keys(data).sort()
    let s = 0
    for (let i = dates.length - 1; i >= 0; i--) {
      const d = dates[i]
      const dayData = data[d] || {}
      const dayCompleted = VITAMINS.filter(v => dayData[v.id]).length
      if (dayCompleted >= VITAMINS.length / 2) s++
      else break
    }
    return s
  }, [data])

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>׳•׳™׳˜׳׳™׳ ׳™׳ ׳™׳•׳׳™׳™׳</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{completed}/{VITAMINS.length} ֲ· ׳¨׳¦׳£ {streak} ׳™׳׳™׳</div>
        </div>
        <div style={{
          width: 44, height: 44, borderRadius: '50%',
          background: `conic-gradient(from -90deg, var(--primary) ${pct * 3.6}deg, rgba(255,255,255,0.06) 0deg)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: 'var(--primary)' }}>
            {pct}%
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {VITAMINS.map(v => {
          const checked = !!todayData[v.id]
          return (
            <button
              key={v.id}
              onClick={() => toggle(v.id)}
              style={{
                padding: '10px 14px',
                borderRadius: 12,
                border: `1px solid ${checked ? v.color + '30' : 'rgba(255,255,255,0.06)'}`,
                fontFamily: 'inherit',
                cursor: 'pointer',
                textAlign: 'right',
                direction: 'rtl',
                background: checked ? `${v.color}08` : 'rgba(255,255,255,0.02)',
                outline: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <div style={{
                width: 20, height: 20, borderRadius: 6,
                border: `2px solid ${checked ? v.color : 'rgba(255,255,255,0.2)'}`,
                background: checked ? v.color : 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                {checked && <span style={{ color: '#fff', fontSize: 12 }}>ג“</span>}
              </div>
              <div style={{ flex: 1, textAlign: 'right' }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: checked ? v.color : 'var(--text)' }}>
                  {v.emoji} {v.name}
                </div>
                {checked && (
                  <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 2, animation: 'fadeIn 0.2s ease' }}>
                    {v.brain}
                  </div>
                )}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default BrainVitaminTracker
