import { useState, useMemo } from 'react'

const GOAL = 8

function getTodayStr() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function getData() {
  try {
    return JSON.parse(localStorage.getItem('brain_hydration') || '{}')
  } catch {
    return {}
  }
}

function BrainHydration() {
  const [data, setData] = useState(() => getData())
  const today = getTodayStr()
  const todayCups = data[today] || 0

  const addCup = () => {
    const next = { ...data, [today]: todayCups + 1 }
    setData(next)
    localStorage.setItem('brain_hydration', JSON.stringify(next))
  }

  const removeCup = () => {
    if (todayCups <= 0) return
    const next = { ...data, [today]: todayCups - 1 }
    setData(next)
    localStorage.setItem('brain_hydration', JSON.stringify(next))
  }

  const pct = Math.min((todayCups / GOAL) * 100, 100)
  const hydrationColor = todayCups >= GOAL ? '#00c853' : todayCups >= GOAL / 2 ? '#ffc107' : '#ff4081'

  const streak = useMemo(() => {
    const dates = Object.keys(data).sort()
    let s = 0
    for (let i = dates.length - 1; i >= 0; i--) {
      if ((data[dates[i]] || 0) >= GOAL) s++
      else if (dates[i] !== today) break
    }
    return s
  }, [data, today])

  const brainEffect = todayCups >= GOAL ? '׳”׳׳•׳— ׳©׳׳ ׳׳›׳™׳ 75% ׳׳™׳ ג€” ׳”׳™׳•׳ ׳”׳•׳ ׳׳׳!' : todayCups >= GOAL / 2 ? '׳׳—׳¦׳™׳× ׳”׳“׳¨׳ ג€” ׳”׳׳•׳— ׳›׳‘׳¨ ׳׳¨׳’׳™׳© ׳׳× ׳”׳”׳‘׳“׳.' : '׳“׳”׳™׳“׳¨׳¦׳™׳” ׳§׳׳” ׳₪׳•׳’׳¢׳× ׳‘׳–׳™׳›׳¨׳•׳ ׳•׳‘׳×׳©׳•׳׳× ׳”׳׳‘. ׳©׳×׳”!'

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>׳׳¢׳§׳‘ ׳©׳×׳™׳™׳” ׳™׳•׳׳™</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{todayCups}/{GOAL} ׳›׳•׳¡׳•׳× ֲ· ׳¨׳¦׳£ {streak} ׳™׳׳™׳</div>
        </div>
        <div style={{
          width: 44, height: 44, borderRadius: '50%',
          background: `conic-gradient(from -90deg, ${hydrationColor} ${pct * 3.6}deg, rgba(255,255,255,0.06) 0deg)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>
            נ’§
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12, justifyContent: 'center' }}>
        {Array.from({ length: GOAL }).map((_, i) => (
          <div
            key={i}
            style={{
              width: 32, height: 40,
              borderRadius: '4px 4px 12px 12px',
              border: `2px solid ${i < todayCups ? hydrationColor : 'rgba(255,255,255,0.1)'}`,
              background: i < todayCups ? `${hydrationColor}20` : 'transparent',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18, transition: 'all 0.3s ease',
            }}
          >
            {i < todayCups ? 'נ’§' : ''}
          </div>
        ))}
      </div>

      <div style={{ fontSize: 12, color: hydrationColor, textAlign: 'center', marginBottom: 12, lineHeight: 1.5 }}>
        {brainEffect}
      </div>

      <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
        <button onClick={addCup} className="restart-btn" style={{ fontSize: 12, padding: '8px 16px' }}>
          + ׳›׳•׳¡ נ’§
        </button>
        <button onClick={removeCup} className="restart-btn" style={{ fontSize: 12, padding: '8px 16px', background: 'var(--surface)', color: 'var(--text)' }}>
          - ׳›׳•׳¡
        </button>
      </div>
    </div>
  )
}

export default BrainHydration
