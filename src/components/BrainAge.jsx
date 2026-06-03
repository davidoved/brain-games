import { useMemo } from 'react'

function getHighScores() {
  try {
    return JSON.parse(localStorage.getItem('brain_high_scores') || '{}')
  } catch {
    return {}
  }
}

function getTrainingDays() {
  try {
    return new Set(JSON.parse(localStorage.getItem('training_days') || '[]'))
  } catch {
    return new Set()
  }
}

const GAME_WEIGHTS = {
  math: 1.2, typing: 1.0, stroop: 1.3, memory: 1.1,
  pattern: 1.0, sequence: 1.1, nback: 1.4, aim: 0.9,
  colorMatch: 1.2, wordScramble: 1.0, reflex: 1.0,
  speedMatch: 1.1, focusGrid: 1.2, gridRecall: 1.1,
  oddOneOut: 1.0, chimp: 1.3, numberMemory: 1.1,
}

const MAX_SCORES = {
  math: 200, typing: 80, stroop: 45, memory: 300,
  pattern: 50, sequence: 30, nback: 40, aim: 35,
  colorMatch: 40, wordScramble: 60, reflex: 35,
  speedMatch: 50, focusGrid: 25, gridRecall: 30,
  oddOneOut: 40, chimp: 20, numberMemory: 15,
}

function BrainAge({ userAge = 25 }) {
  const scores = useMemo(() => getHighScores(), [])
  const trainingDays = useMemo(() => getTrainingDays(), [])

  const { brainAge, confidence, status } = useMemo(() => {
    let totalWeighted = 0
    let totalWeight = 0

    Object.entries(scores).forEach(([game, score]) => {
      const max = MAX_SCORES[game] || 100
      const weight = GAME_WEIGHTS[game] || 1
      const normalized = Math.min(1, score / max)
      totalWeighted += normalized * weight
      totalWeight += weight
    })

    const avgPerformance = totalWeight > 0 ? totalWeighted / totalWeight : 0.3
    const consistencyBonus = Math.min(1, trainingDays.size / 30) * 0.15
    const finalScore = Math.min(1, avgPerformance + consistencyBonus)

    // Brain age: better performance = younger brain age
    // Range: 10 years younger to 10 years older than actual age
    const offset = Math.round((0.5 - finalScore) * 20)
    const brainAge = Math.max(10, Math.min(90, userAge - offset))

    const confidence = Math.round((avgPerformance * 0.5 + consistencyBonus * 0.5) * 100)

    let status
    if (brainAge <= userAge - 5) status = { label: '׳׳•׳— ׳¦׳¢׳™׳¨!', emoji: 'נ€', color: '#00c853' }
    else if (brainAge <= userAge) status = { label: '׳‘׳›׳•׳©׳¨ ׳˜׳•׳‘', emoji: 'נ’×', color: 'var(--primary)' }
    else if (brainAge <= userAge + 5) status = { label: '׳׳₪׳©׳¨ ׳׳©׳₪׳¨', emoji: 'נ“ˆ', color: '#ffc107' }
    else status = { label: '׳¦׳¨׳™׳ ׳׳™׳׳•׳', emoji: 'נ‹ן¸', color: '#ff4081' }

    return { brainAge, confidence, status }
  }, [scores, trainingDays, userAge])

  const diff = userAge - brainAge

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{
        width: 160,
        height: 160,
        borderRadius: '50%',
        margin: '0 auto 20px',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: `conic-gradient(from 180deg, ${status.color} ${(confidence / 100) * 360}deg, rgba(255,255,255,0.05) 0deg)`,
      }}>
        <div style={{
          width: 130,
          height: 130,
          borderRadius: '50%',
          background: 'var(--surface)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 4,
        }}>
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>׳’׳™׳ ׳׳•׳—׳™</div>
          <div style={{ fontSize: 36, fontWeight: 800, color: status.color }}>{brainAge}</div>
          <div style={{ fontSize: 24 }}>{status.emoji}</div>
        </div>
      </div>

      <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 6, color: status.color }}>
        {status.label}
      </div>

      <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>
        {diff > 0
          ? `׳”׳׳•׳— ׳©׳׳ ׳¦׳¢׳™׳¨ ׳‘-${diff} ׳©׳ ׳™׳ ׳׳’׳™׳׳ ׳”׳׳׳™׳×׳™! נ‰`
          : diff < 0
            ? `׳”׳׳•׳— ׳©׳׳ ׳׳‘׳•׳’׳¨ ׳‘-${Math.abs(diff)} ׳©׳ ׳™׳ ג€” ׳׳™׳׳•׳ ׳§׳‘׳•׳¢ ׳™׳¦׳¢׳™׳¨ ׳׳•׳×׳•`
            : '׳”׳׳•׳— ׳©׳׳ ׳×׳•׳׳ ׳‘׳“׳™׳•׳§ ׳׳× ׳’׳™׳׳'}
      </div>

      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
        ׳¨׳׳× ׳‘׳™׳˜׳—׳•׳: {confidence}% (׳׳‘׳•׳¡׳¡ ׳¢׳ {trainingDays.size} ׳™׳׳™ ׳׳™׳׳•׳)
      </div>
    </div>
  )
}

export default BrainAge
