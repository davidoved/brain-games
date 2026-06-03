import { useState, useCallback } from 'react'

const HABITS = [
  { id: 'water', label: '׳©׳×׳™׳™׳” ג€” 8 ׳›׳•׳¡׳•׳×', icon: 'נ’§', brain: '73% ׳׳”׳׳•׳— ׳”׳•׳ ׳׳™׳. ׳”׳×׳™׳™׳‘׳©׳•׳× ׳©׳ 2% ׳₪׳•׳’׳¢׳× ׳‘׳¨׳™׳›׳•׳–.' },
  { id: 'sleep', label: '׳©׳™׳ ׳” ג€” 7-9 ׳©׳¢׳•׳×', icon: 'נ˜´', brain: '׳©׳™׳ ׳” ׳׳ ׳§׳” ׳¨׳¢׳׳™׳ ׳׳”׳׳•׳— (glymphatic system) ׳•׳׳—׳–׳§׳× ׳–׳™׳›׳¨׳•׳.' },
  { id: 'exercise', label: '׳׳™׳׳•׳ ג€” 30 ׳“׳§׳•׳×', icon: 'נƒ', brain: '׳׳™׳׳•׳ ׳׳’׳‘׳™׳¨ BDNF ׳₪׳™ 2 ג€” ׳—׳׳‘׳•׳ ׳©׳™׳•׳¦׳¨ ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳—׳“׳©׳™׳.' },
  { id: 'meditation', label: '׳׳“׳™׳˜׳¦׳™׳” ג€” 10 ׳“׳§׳•׳×', icon: 'נ§˜', brain: '׳׳“׳™׳˜׳¦׳™׳” ׳׳¢׳‘׳” ׳׳× ׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳§׳“׳׳™ ׳•׳׳₪׳—׳™׳×׳” ׳§׳•׳¨׳˜׳™׳–׳•׳.' },
  { id: 'read', label: '׳§׳¨׳™׳׳” ג€” 20 ׳“׳§׳•׳×', icon: 'נ“–', brain: '׳§׳¨׳™׳׳” ׳׳₪׳¢׳™׳׳” ׳׳–׳•׳¨׳™׳ ׳׳¨׳•׳‘׳™׳ ג€” ׳©׳₪׳”, ׳“׳׳™׳•׳, ׳¨׳’׳©, ׳–׳™׳›׳¨׳•׳.' },
  { id: 'social', label: '׳—׳‘׳¨׳•׳× ג€” 30 ׳“׳§׳•׳×', icon: 'נ‘¥', brain: '׳׳™׳ ׳˜׳¨׳׳§׳¦׳™׳” ׳—׳‘׳¨׳×׳™׳× ׳׳—׳–׳§׳× ׳׳× ׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳•׳׳•׳ ׳¢׳× ׳“׳׳ ׳¦׳™׳”.' },
]

function getTodayStr() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function BrainHabitTracker() {
  const [checked, setChecked] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('brain_habits') || '{}')
      return saved[getTodayStr()] || {}
    } catch {
      return {}
    }
  })

  const toggle = useCallback((id) => {
    setChecked(prev => {
      const next = { ...prev, [id]: !prev[id] }
      const today = getTodayStr()
      const all = JSON.parse(localStorage.getItem('brain_habits') || '{}')
      all[today] = next
      localStorage.setItem('brain_habits', JSON.stringify(all))
      return next
    })
  }, [])

  const completed = Object.values(checked).filter(Boolean).length
  const total = HABITS.length
  const pct = Math.round((completed / total) * 100)

  return (
    <div>
      <div className="habit-header">
        <div>
          <div className="habit-title">׳”׳¨׳’׳׳™׳ ׳™׳•׳׳™׳™׳ ׳׳׳•׳— ׳‘׳¨׳™׳</div>
          <div className="habit-subtitle">{completed}/{total} ׳”׳•׳©׳׳׳• ׳”׳™׳•׳</div>
        </div>
        <div
          className="habit-ring"
          style={{ background: `conic-gradient(from -90deg, var(--primary) ${pct * 3.6}deg, rgba(255,255,255,0.06) 0deg)` }}
        >
          <div className="habit-ring-inner">
            {pct}%
          </div>
        </div>
      </div>

      <div className="habit-list">
        {HABITS.map(h => {
          const isChecked = !!checked[h.id]
          return (
            <button
              key={h.id}
              onClick={() => toggle(h.id)}
              className={`habit-item ${isChecked ? 'checked' : ''}`}
            >
              <div className="habit-checkbox">
                {isChecked && <span className="habit-checkmark">ג“</span>}
              </div>
              <div className="habit-text">
                <div className="habit-label-text">
                  {h.icon} {h.label}
                </div>
                {isChecked && (
                  <div className="habit-brain-fact">
                    {h.brain}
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

export default BrainHabitTracker
