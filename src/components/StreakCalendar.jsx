import { useMemo } from 'react'

function getTrainingDays() {
  try {
    const raw = localStorage.getItem('training_days')
    if (!raw) return new Set()
    return new Set(JSON.parse(raw))
  } catch {
    return new Set()
  }
}

function getToday() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function getLast52Weeks() {
  const weeks = []
  const today = new Date()
  const start = new Date(today)
  start.setDate(today.getDate() - 364)
  start.setHours(0, 0, 0, 0)

  for (let i = 0; i < 7; i++) {
    const dayStart = new Date(start)
    dayStart.setDate(start.getDate() + i)
    const days = []
    for (let w = 0; w < 52; w++) {
      const cellDate = new Date(dayStart)
      cellDate.setDate(dayStart.getDate() + w * 7)
      if (cellDate > today) {
        days.push(null)
      } else {
        const key = `${cellDate.getFullYear()}-${String(cellDate.getMonth() + 1).padStart(2, '0')}-${String(cellDate.getDate()).padStart(2, '0')}`
        days.push(key)
      }
    }
    weeks.push(days)
  }
  return weeks
}

const LEVELS = [
  'rgba(255,255,255,0.03)',
  'rgba(46, 196, 182,0.25)',
  'rgba(46, 196, 182,0.45)',
  'rgba(46, 196, 182,0.65)',
  'rgba(46, 196, 182,0.9)',
]

function StreakCalendar() {
  const trainingDays = useMemo(() => getTrainingDays(), [])
  const today = getToday()
  const weeks = useMemo(() => getLast52Weeks(), [])
  const dayLabels = ['׳', '׳‘', '׳’', '׳“', '׳”', '׳•', '׳©']

  const currentStreak = useMemo(() => {
    let streak = 0
    const d = new Date()
    while (true) {
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
      if (trainingDays.has(key)) {
        streak++
        d.setDate(d.getDate() - 1)
      } else break
    }
    return streak
  }, [trainingDays])

  const totalDays = trainingDays.size

  function getLevel(dateKey) {
    if (!dateKey || !trainingDays.has(dateKey)) return 0
    // Simple: all trained days are level 3, today is level 4
    if (dateKey === today) return 4
    return 3
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 20, flexWrap: 'wrap' }}>
        <div className="glass-premium" style={{ padding: '10px 18px', borderRadius: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 20 }}>נ”¥</span>
          <div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>׳¨׳¦׳£ ׳ ׳•׳›׳—׳™</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#ffc107' }}>{currentStreak} ׳™׳׳™׳</div>
          </div>
        </div>
        <div className="glass-premium" style={{ padding: '10px 18px', borderRadius: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 20 }}>נ“…</span>
          <div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>׳¡׳”"׳› ׳™׳׳™ ׳׳™׳׳•׳</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--primary)' }}>{totalDays}</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 4, overflowX: 'auto', paddingBottom: 8 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 18 }}>
          {dayLabels.map((l, i) => (
            <div key={i} style={{ fontSize: 10, color: 'var(--text-muted)', height: 12, width: 14, textAlign: 'center', lineHeight: '12px' }}>{l}</div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 3 }}>
          {weeks[0].map((_, colIdx) => (
            <div key={colIdx} style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              {weeks.map((week, rowIdx) => {
                const dateKey = week[colIdx]
                const level = getLevel(dateKey)
                return (
                  <div
                    key={rowIdx}
                    title={dateKey || ''}
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: 3,
                      background: LEVELS[level],
                      transition: 'background 0.3s ease',
                      cursor: dateKey ? 'pointer' : 'default',
                      border: dateKey === today ? '1px solid var(--primary)' : '1px solid transparent',
                    }}
                  />
                )
              })}
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 12, justifyContent: 'flex-end' }}>
        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>׳₪׳—׳•׳×</span>
        {LEVELS.map((c, i) => (
          <div key={i} style={{ width: 12, height: 12, borderRadius: 3, background: c }} />
        ))}
        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>׳™׳•׳×׳¨</span>
      </div>
    </div>
  )
}

export default StreakCalendar
