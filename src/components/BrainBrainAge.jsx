import { useState, useRef } from 'react'

function BrainBrainAge() {
  const [phase, setPhase] = useState('idle')
  const [rtSum, setRtSum] = useState(0)
  const [rtCount, setRtCount] = useState(0)
  const [showGreen, setShowGreen] = useState(false)
  const [startTime, setStartTime] = useState(0)
  const [tooEarly, setTooEarly] = useState(false)
  const timerRef = useRef(null)

  const startTrial = () => {
    setPhase('wait')
    setShowGreen(false)
    setTooEarly(false)
    const delay = 1000 + Math.random() * 3000
    timerRef.current = setTimeout(() => {
      setShowGreen(true)
      setStartTime(Date.now())
      setPhase('go')
    }, delay)
  }

  const handleClick = () => {
    if (phase === 'wait') {
      clearTimeout(timerRef.current)
      setTooEarly(true)
      setPhase('early')
      return
    }
    if (phase !== 'go' || !showGreen) return
    const rt = Date.now() - startTime
    const newSum = rtSum + rt
    const newCount = rtCount + 1
    setRtSum(newSum)
    setRtCount(newCount)
    setShowGreen(false)
    setPhase('result')

    if (newCount >= 5) {
      setPhase('done')
    }
  }

  const reset = () => {
    setPhase('idle')
    setRtSum(0)
    setRtCount(0)
    setShowGreen(false)
    setTooEarly(false)
    clearTimeout(timerRef.current)
  }

  const avgRT = rtCount > 0 ? Math.round(rtSum / rtCount) : 0
  const brainAge = avgRT > 0
    ? Math.max(18, Math.min(80, Math.round(20 + (avgRT - 180) * 0.2)))
    : 0

  let ageColor = '#00c853'
  if (brainAge > 30) ageColor = '#ffc107'
  if (brainAge > 50) ageColor = '#f44336'

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>׳’׳™׳ ׳”׳׳•׳— ׳©׳׳</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            {rtCount > 0 ? `${rtCount}/5 ׳ ׳™׳¡׳™׳•׳ ׳•׳×` : '׳‘׳“׳•׳§ ׳׳× ׳–׳׳ ׳”׳×׳’׳•׳‘׳” ׳©׳׳'}
          </div>
        </div>
        <div style={{ fontSize: 20 }}>נ‚</div>
      </div>

      {phase === 'idle' && (
        <div style={{ textAlign: 'center', padding: '10px 0' }}>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 14 }}>
            ׳׳—׳¥ ׳›׳©׳”׳¨׳™׳‘׳•׳¢ ׳”׳•׳₪׳ ׳׳™׳¨׳•׳§. ׳›׳›׳ ׳©׳×׳’׳™׳‘ ׳׳”׳¨ ׳™׳•׳×׳¨, ׳”׳׳•׳— ׳©׳׳ "׳¦׳¢׳™׳¨" ׳™׳•׳×׳¨.
          </div>
          <button onClick={startTrial} className="restart-btn" style={{ fontSize: 13 }}>׳”׳×׳—׳ ׳‘׳“׳™׳§׳”</button>
        </div>
      )}

      {(phase === 'wait' || phase === 'go') && (
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={handleClick}
            style={{
              width: 120, height: 120, borderRadius: 16,
              background: showGreen ? '#00c853' : '#f44336',
              border: 'none',
              cursor: 'pointer',
              fontSize: 14, fontWeight: 700, color: '#fff',
              fontFamily: 'inherit',
              transition: 'background 0.1s ease',
              marginBottom: 12,
            }}
          >
            {showGreen ? '׳׳—׳¥!' : '׳”׳׳×׳...'}
          </button>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            {showGreen ? '׳™׳¨׳•׳§! ׳׳—׳¥ ׳¢׳›׳©׳™׳•!' : '׳׳ ׳×׳׳—׳¥ ׳¢׳“׳™׳™׳'}
          </div>
        </div>
      )}

      {phase === 'early' && (
        <div style={{ textAlign: 'center', padding: '10px 0' }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#f44336', marginBottom: 8 }}>׳׳•׳§׳“׳ ׳׳“׳™!</div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>׳”׳׳×׳ ׳¢׳“ ׳©׳”׳¨׳™׳‘׳•׳¢ ׳”׳•׳₪׳ ׳׳™׳¨׳•׳§.</div>
          <button onClick={startTrial} className="restart-btn" style={{ fontSize: 13 }}>׳ ׳¡׳” ׳©׳•׳‘</button>
        </div>
      )}

      {phase === 'result' && (
        <div style={{ textAlign: 'center', padding: '10px 0' }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--primary)', marginBottom: 4 }}>{avgRT}ms</div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>׳׳׳•׳¦׳¢: {avgRT}ms ֲ· ׳ ׳™׳¡׳™׳•׳ {rtCount}/5</div>
          <button onClick={startTrial} className="restart-btn" style={{ fontSize: 13 }}>׳”׳‘׳ ג</button>
        </div>
      )}

      {phase === 'done' && (
        <div style={{ textAlign: 'center', padding: '10px 0' }}>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 4 }}>׳’׳™׳ ׳”׳׳•׳— ׳”׳׳©׳•׳¢׳¨:</div>
          <div style={{ fontSize: 36, fontWeight: 800, color: ageColor, marginBottom: 4 }}>{brainAge}</div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 8 }}>
            ׳׳׳•׳¦׳¢ ׳–׳׳ ׳×׳’׳•׳‘׳”: {avgRT}ms ֲ· {brainAge <= 25 ? '׳׳¦׳•׳™׳!' : brainAge <= 40 ? '׳׳ ׳¨׳¢' : '׳׳₪׳©׳¨ ׳׳©׳₪׳¨'}
          </div>
          <button onClick={reset} className="restart-btn" style={{ fontSize: 13 }}>׳‘׳“׳•׳§ ׳©׳•׳‘</button>
        </div>
      )}
    </div>
  )
}

export default BrainBrainAge
