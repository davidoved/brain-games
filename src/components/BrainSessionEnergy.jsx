import { useState, useEffect, useMemo } from 'react'

function getScoreHistory() {
  try {
    return JSON.parse(localStorage.getItem('score_history') || '[]')
  } catch {
    return []
  }
}

function BrainSessionEnergy() {
  const [hour, setHour] = useState(new Date().getHours())
  const history = useMemo(() => getScoreHistory(), [])

  const today = new Date().toISOString().split('T')[0]
  const todayGames = history.filter(h => h.date === today).length

  const energy = useMemo(() => {
    // Base energy by time of day (circadian rhythm)
    const circadian = {
      6: 50, 7: 60, 8: 75, 9: 85, 10: 90, 11: 88,
      12: 80, 13: 70, 14: 75, 15: 85, 16: 90, 17: 85,
      18: 75, 19: 65, 20: 55, 21: 50, 22: 45, 23: 40,
      0: 35, 1: 30, 2: 25, 3: 20, 4: 25, 5: 35,
    }
    let base = circadian[hour] || 60

    // Fatigue from too many games today
    if (todayGames > 10) base -= 15
    else if (todayGames > 5) base -= 8

    // Boost from recent activity
    if (todayGames > 0 && todayGames <= 3) base += 5

    return Math.max(20, Math.min(100, base))
  }, [hour, todayGames])

  useEffect(() => {
    const id = setInterval(() => setHour(new Date().getHours()), 60000)
    return () => clearInterval(id)
  }, [])

  const status = energy >= 80 ? { label: '׳׳ ׳¨׳’׳™׳” ׳׳•׳—׳™׳× ׳׳¢׳•׳׳”!', color: '#00c853', emoji: 'ג¡', tip: '׳–׳” ׳”׳–׳׳ ׳׳׳×׳’׳¨׳™׳ ׳§׳©׳™׳ ׳•׳׳©׳‘׳™׳¨׳× ׳©׳™׳׳™׳!' }
    : energy >= 60 ? { label: '׳׳ ׳¨׳’׳™׳” ׳˜׳•׳‘׳”', color: 'var(--primary)', emoji: 'נ’×', tip: '׳׳×׳׳™׳ ׳׳׳™׳׳•׳ ׳׳׳•׳–׳ ג€” ׳©׳—׳§ ׳׳’׳•׳•׳ ׳׳©׳—׳§׳™׳.' }
    : energy >= 40 ? { label: '׳׳ ׳¨׳’׳™׳” ׳‘׳™׳ ׳•׳ ׳™׳×', color: '#ffc107', emoji: 'נ˜', tip: '׳”׳׳•׳— ׳©׳׳ ׳¢׳™׳™׳£ ׳§׳׳•׳×. ׳ ׳¡׳” ׳׳©׳—׳§׳™׳ ׳§׳׳™׳ ׳™׳•׳×׳¨ ׳׳• ׳”׳₪׳¡׳§׳” ׳§׳¦׳¨׳”.' }
    : { label: '׳׳ ׳¨׳’׳™׳” ׳ ׳׳•׳›׳”', color: '#ff4081', emoji: 'נ˜´', tip: '׳–׳”׳• ׳”׳–׳׳ ׳׳ ׳•׳—. ׳©׳™׳ ׳” ׳§׳¦׳¨׳” ׳׳• ׳׳“׳™׳˜׳¦׳™׳” ׳™׳©׳₪׳¨׳• ׳׳× ׳”׳׳ ׳¨׳’׳™׳”.' }

  return (
    <div className="glass-premium energy-card">
      <div
        className="energy-ring"
        style={{ background: `conic-gradient(from 180deg, ${status.color} ${(energy / 100) * 360}deg, rgba(255,255,255,0.05) 0deg)` }}
      >
        <div className="energy-ring-inner">
          <div className="energy-emoji">{status.emoji}</div>
          <div className="energy-percent" style={{ color: status.color }}>{energy}%</div>
        </div>
      </div>

      <div className="energy-label" style={{ color: status.color }}>{status.label}</div>
      <div className="energy-tip">
        {status.tip}
      </div>

      {todayGames > 0 && (
        <div className="energy-games">
          {todayGames} ׳׳©׳—׳§׳™׳ ׳”׳™׳•׳
        </div>
      )}
    </div>
  )
}

export default BrainSessionEnergy
