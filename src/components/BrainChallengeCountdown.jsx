import { useEffect, useState } from 'react'

function pad(n) { return String(n).padStart(2, '0') }

function getTimeUntilMidnight() {
  const now = new Date()
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
  return Math.max(0, next - now)
}

export default function BrainChallengeCountdown() {
  const [ms, setMs] = useState(getTimeUntilMidnight())

  useEffect(() => {
    const id = setInterval(() => setMs(getTimeUntilMidnight()), 1000)
    return () => clearInterval(id)
  }, [])

  const hours = Math.floor(ms / 3600000)
  const minutes = Math.floor((ms % 3600000) / 60000)
  const seconds = Math.floor((ms % 60000) / 1000)

  return (
    <div className="glass" style={{ padding: '14px 20px', borderRadius: 16, textAlign: 'center', maxWidth: 340, margin: '0 auto' }}>
      <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 6, letterSpacing: 1 }}>ג³ ׳”׳׳×׳’׳¨ ׳”׳™׳•׳׳™ ׳׳×׳—׳“׳© ׳‘׳¢׳•׳“</div>
      <div style={{ fontSize: 28, fontWeight: 800, fontVariantNumeric: 'tabular-nums', letterSpacing: 2 }}>
        {pad(hours)}:{pad(minutes)}:{pad(seconds)}
      </div>
    </div>
  )
}
