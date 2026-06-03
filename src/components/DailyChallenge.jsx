import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const CHALLENGES = [
  { id: 'schulte', name: '׳׳•׳— ׳©׳•׳׳˜׳”', desc: '׳׳¦׳ ׳׳× ׳”׳׳¡׳₪׳¨׳™׳ ׳‘׳¡׳“׳¨ ׳¢׳•׳׳” ׳›׳׳” ׳©׳™׳•׳×׳¨ ׳׳”׳¨', skill: '׳×׳©׳•׳׳× ׳׳‘', brain: '׳׳¢׳¨׳›׳× ׳”׳§׳©׳‘', color: '#f59e0b', icon: 'נ”¢', xp: 50 },
  { id: 'reaction', name: '׳׳”׳™׳¨׳•׳× ׳×׳’׳•׳‘׳”', desc: '׳׳—׳¥ ׳¢׳ ׳”׳׳¡׳ ׳‘׳¨׳’׳¢ ׳©׳”׳•׳ ׳׳©׳×׳ ׳” ׳׳™׳¨׳•׳§', skill: '׳¨׳₪׳׳§׳¡׳™׳', brain: '׳§. ׳¨׳׳©׳™ ׳¢׳¦׳‘׳™׳', color: '#10b981', icon: 'ג¡', xp: 40 },
  { id: 'math', name: '׳—׳™׳©׳•׳‘ ׳׳”׳™׳¨', desc: '׳₪׳×׳•׳¨ ׳›׳׳” ׳©׳™׳•׳×׳¨ ׳×׳¨׳’׳™׳׳™׳ ׳‘-60 ׳©׳ ׳™׳•׳×', skill: '׳—׳™׳©׳•׳‘ ׳׳ ׳˜׳׳™', brain: '׳¦׳¨׳•׳¨ ׳׳•׳—׳™', color: '#ec4899', icon: 'נ§®', xp: 60 },
  { id: 'memory', name: '׳–׳™׳›׳¨׳•׳ ׳–׳•׳’׳•׳×', desc: '׳–׳›׳•׳¨ ׳׳™׳§׳•׳׳™ ׳”׳›׳¨׳˜׳™׳¡׳™׳ ׳•׳—׳₪׳© ׳–׳•׳’׳•׳×', skill: '׳–׳™׳›׳¨׳•׳ ׳•׳™׳–׳•׳׳׳™', brain: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', color: '#6366f1', icon: 'נƒ', xp: 50 },
  { id: 'stroop', name: '׳׳‘׳—׳ ׳¡׳˜׳¨׳•׳₪', desc: '׳–׳”׳” ׳׳× ׳¦׳‘׳¢ ׳”׳˜׳§׳¡׳˜, ׳׳ ׳׳× ׳”׳׳™׳׳”', skill: '׳©׳׳™׳˜׳” ׳¢׳¦׳׳™׳×', brain: '׳§. ׳₪׳¨׳”-׳₪׳¨׳•׳ ׳˜׳׳™', color: '#06b6d4', icon: 'נ¨', xp: 45 },
  { id: 'typing', name: '׳”׳§׳׳“׳” ׳׳”׳™׳¨׳”', desc: '׳”׳§׳׳“ ׳׳× ׳”׳׳™׳׳™׳ ׳”׳׳•׳₪׳™׳¢׳•׳× ׳¢׳ ׳”׳׳¡׳', skill: '׳׳”׳™׳¨׳•׳× ׳”׳§׳׳“׳”', brain: '׳¦׳¨׳•׳¨ ׳׳•׳—׳™', color: '#ec4899', icon: 'ג¨ן¸', xp: 40 },
  { id: 'nback', name: 'N-Back', desc: '׳–׳›׳•׳¨ ׳¦׳•׳¨׳•׳× ׳׳₪׳™ ׳׳¨׳—׳§ N ׳©׳׳‘׳™׳', skill: '׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”', brain: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', color: '#6366f1', icon: 'נ”„', xp: 70 },
  { id: 'aim', name: '׳׳™׳׳•׳ ׳׳™׳§׳•׳“', desc: '׳׳—׳¥ ׳¢׳ ׳׳˜׳¨׳•׳× ׳ ׳¢׳•׳× ׳‘׳׳”׳™׳¨׳•׳×', skill: '׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳” ׳¢׳™׳-׳™׳“', brain: '׳§. ׳¨׳׳©׳™ ׳¢׳¦׳‘׳™׳', color: '#10b981', icon: 'נ¯', xp: 55 },
]

/* Pick a challenge based on day of year so it rotates daily */
function getDailyChallenge() {
  const now = new Date()
  const start = new Date(now.getFullYear(), 0, 1)
  const dayOfYear = Math.floor((now - start) / (1000 * 60 * 60 * 24))
  return CHALLENGES[dayOfYear % CHALLENGES.length]
}

function DailyChallenge() {
  const [challenge] = useState(() => getDailyChallenge())
  const [completed, setCompleted] = useState(false)

  useEffect(() => {
    const key = `da_daily_${new Date().toISOString().split('T')[0]}`
    setCompleted(localStorage.getItem(key) === challenge.id)
  }, [challenge.id])

  const handleComplete = () => {
    const key = `da_daily_${new Date().toISOString().split('T')[0]}`
    localStorage.setItem(key, challenge.id)
    setCompleted(true)
    window.dispatchEvent(new CustomEvent('brain-confetti'))
  }

  return (
    <div className="glass-premium" style={{ padding: 32, borderRadius: 24, maxWidth: 480, margin: '0 auto', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${challenge.color}, transparent)` }} />

      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 16, padding: '4px 12px', borderRadius: 20, background: `${challenge.color}15`, color: challenge.color, fontSize: 12, fontWeight: 700, border: `1px solid ${challenge.color}30` }}>
        <span style={{ animation: 'brainPulse 2s infinite' }}>נ”¥</span>
        ׳׳×׳’׳¨ ׳™׳•׳׳™
      </div>

      <div style={{ fontSize: 48, marginBottom: 12 }}>{challenge.icon}</div>
      <h3 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>{challenge.name}</h3>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 16 }}>{challenge.desc}</p>

      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 20, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 20, background: 'rgba(255,255,255,0.04)', color: 'var(--text-muted)', border: '1px solid rgba(255,255,255,0.06)' }}>{challenge.skill}</span>
        <span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 20, background: `${challenge.color}15`, color: challenge.color, border: `1px solid ${challenge.color}30` }}>נ§  {challenge.brain}</span>
        <span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 20, background: 'rgba(57,255,20,0.08)', color: '#39ff14', border: '1px solid rgba(57,255,20,0.2)' }}>+{challenge.xp} XP</span>
      </div>

      {completed ? (
        <div style={{ padding: '12px 32px', borderRadius: 9999, background: 'rgba(57,255,20,0.1)', color: '#39ff14', fontWeight: 700, border: '1px solid rgba(57,255,20,0.3)', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          ג… ׳”׳•׳©׳׳ ׳”׳™׳•׳!
        </div>
      ) : (
        <Link
          to={`/game/${challenge.id}`}
          onClick={handleComplete}
          className="hero-cta glow-pulse"
          style={{ fontSize: 16, padding: '14px 36px', display: 'inline-block' }}
        >
          ׳§׳‘׳ ׳׳× ׳”׳׳×׳’׳¨ ג
        </Link>
      )}
    </div>
  )
}

export default DailyChallenge
