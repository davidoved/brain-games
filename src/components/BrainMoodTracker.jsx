import { useState, useMemo, useCallback } from 'react'

const MOODS = [
  { value: 1, emoji: 'נ˜«', label: '׳¢׳™׳™׳£', color: '#ff4081', brain: '׳׳ ׳¨׳’׳™׳” ׳ ׳׳•׳›׳”, ׳§׳©׳” ׳׳¨׳›׳–. ׳ ׳¡׳” ׳׳©׳—׳§׳™׳ ׳§׳׳™׳ ׳׳• ׳”׳₪׳¡׳§׳”.' },
  { value: 2, emoji: 'נ˜•', label: '׳‘׳™׳ ׳•׳ ׳™', color: '#ffc107', brain: '׳¨׳™׳›׳•׳– ׳‘׳™׳ ׳•׳ ׳™. ׳׳©׳—׳§׳™ ׳§׳©׳‘ ׳™׳›׳•׳׳™׳ ׳׳¢׳–׳•׳¨ ׳׳©׳₪׳¨.' },
  { value: 3, emoji: 'נ™‚', label: '׳˜׳•׳‘', color: '#2ec4b6', brain: '׳׳¦׳‘ ׳׳ ׳˜׳׳™ ׳˜׳•׳‘. ׳׳×׳׳™׳ ׳׳׳×׳’׳¨׳™׳ ׳•׳׳׳׳™׳“׳” ׳—׳“׳©׳”.' },
  { value: 4, emoji: 'נ˜„', label: '׳׳¢׳•׳׳”', color: '#00c853', brain: '׳׳•׳— ׳‘׳׳™׳˜׳‘׳•! ׳–׳” ׳”׳–׳׳ ׳׳©׳‘׳™׳¨׳× ׳©׳™׳׳™׳ ׳•׳׳×׳’׳¨׳™׳ ׳§׳©׳™׳.' },
  { value: 5, emoji: 'נ₪©', label: '׳׳“׳”׳™׳', color: '#a855f7', brain: '׳“׳•׳₪׳׳™׳ ׳’׳‘׳•׳”, ׳׳•׳˜׳™׳‘׳¦׳™׳” ׳‘׳©׳™׳. ׳×׳ ׳¦׳ ׳׳× ׳–׳”!' },
]

function getTodayStr() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function getMoodData() {
  try {
    return JSON.parse(localStorage.getItem('brain_moods') || '{}')
  } catch {
    return {}
  }
}

function BrainMoodTracker() {
  const [selected, setSelected] = useState(() => {
    const data = getMoodData()
    return data[getTodayStr()] || null
  })

  const moodData = useMemo(() => getMoodData(), [])
  const today = getTodayStr()

  const selectMood = useCallback((val) => {
    const data = { ...getMoodData(), [today]: val }
    localStorage.setItem('brain_moods', JSON.stringify(data))
    setSelected(val)
  }, [today])

  const selectedMood = MOODS.find(m => m.value === selected)

  // Weekly average
  const weekAvg = useMemo(() => {
    const keys = Object.keys(moodData).sort().slice(-7)
    const vals = keys.map(k => moodData[k]).filter(v => v)
    if (vals.length === 0) return null
    return (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1)
  }, [moodData])

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
        {MOODS.map(m => (
          <button
            key={m.value}
            onClick={() => selectMood(m.value)}
            style={{
              padding: '10px 14px',
              borderRadius: 14,
              fontFamily: 'inherit',
              cursor: 'pointer',
              textAlign: 'center',
              background: selected === m.value ? m.color + '20' : 'rgba(255,255,255,0.03)',
              border: `1px solid ${selected === m.value ? m.color + '50' : 'rgba(255,255,255,0.06)'}`,
              outline: 'none',
              transition: 'all 0.2s ease',
              minWidth: 60,
            }}
          >
            <div style={{ fontSize: 28, marginBottom: 4 }}>{m.emoji}</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: selected === m.value ? m.color : 'var(--text-muted)' }}>
              {m.label}
            </div>
          </button>
        ))}
      </div>

      {selectedMood && (
        <div style={{
          padding: '14px 18px',
          borderRadius: 12,
          background: `${selectedMood.color}08`,
          border: `1px solid ${selectedMood.color}25`,
          animation: 'fadeIn 0.3s ease',
        }}>
          <div style={{ fontSize: 13, color: selectedMood.color, fontWeight: 700, marginBottom: 4 }}>
            ׳׳¦׳‘ ׳”׳׳•׳— ׳©׳׳: {selectedMood.label}
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            {selectedMood.brain}
          </div>
        </div>
      )}

      {weekAvg && (
        <div style={{ textAlign: 'center', marginTop: 12, fontSize: 12, color: 'var(--text-muted)' }}>
          ׳׳׳•׳¦׳¢ ׳©׳‘׳•׳¢׳™: <strong style={{ color: 'var(--primary)' }}>{weekAvg}</strong>/5
        </div>
      )}
    </div>
  )
}

export default BrainMoodTracker
