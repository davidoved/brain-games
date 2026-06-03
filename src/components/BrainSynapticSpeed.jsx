import { useState, useRef } from 'react'

function BrainSynapticSpeed() {
  const [phase, setPhase] = useState('idle')
  const [rtList, setRtList] = useState([])
  const [showTarget, setShowTarget] = useState(false)
  const [startTime, setStartTime] = useState(0)
  const [tooEarly, setTooEarly] = useState(false)
  const timerRef = useRef(null)
  const [bestRT, setBestRT] = useState(() => {
    try { return Number.parseInt(localStorage.getItem('brain_syn_best') || '999') } catch { return 999 }
  })

  const startTrial = () => {
    setPhase('wait')
    setShowTarget(false)
    setTooEarly(false)
    const delay = 500 + Math.random() * 2000
    timerRef.current = setTimeout(() => {
      setShowTarget(true)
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
    if (phase !== 'go') return
    const rt = Date.now() - startTime
    const next = [...rtList, rt]
    setRtList(next)
    setShowTarget(false)
    setPhase('result')

    const newBest = Math.min(...next)
    if (newBest < bestRT) {
      setBestRT(newBest)
      localStorage.setItem('brain_syn_best', String(newBest))
    }

    if (next.length >= 5) {
      setPhase('done')
    }
  }

  const reset = () => {
    setPhase('idle')
    setRtList([])
    setShowTarget(false)
    setTooEarly(false)
    clearTimeout(timerRef.current)
  }

  const avgRT = rtList.length > 0 ? Math.round(rtList.reduce((a, b) => a + b, 0) / rtList.length) : 0

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div style={{ fontSize: 14, fontWeight: 700 }}>׳׳”׳™׳¨׳•׳× ׳¡׳™׳ ׳₪׳˜׳™׳×</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>׳©׳™׳: {bestRT < 999 ? bestRT + 'ms' : 'ג€”'}</div>
      </div>

      {phase === 'idle' && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 14 }}>
            ׳‘׳“׳•׳§ ׳׳× ׳׳”׳™׳¨׳•׳× ׳”׳×׳’׳•׳‘׳” ׳”׳¡׳™׳ ׳₪׳˜׳™׳× ׳©׳׳. 5 ׳ ׳™׳¡׳™׳•׳ ׳•׳×.
          </div>
          <button onClick={startTrial} className="restart-btn" style={{ fontSize: 13 }}>׳”׳×׳—׳</button>
        </div>
      )}

      {(phase === 'wait' || phase === 'go') && (
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={handleClick}
            style={{
              width: 100, height: 100, borderRadius: '50%',
              background: showTarget ? '#00c853' : '#1a1a2e',
              border: `3px solid ${showTarget ? '#00c853' : 'rgba(255,255,255,0.1)'}`,
              cursor: 'pointer',
              color: showTarget ? '#fff' : 'var(--text-muted)',
              fontSize: 14, fontWeight: 700,
              fontFamily: 'inherit',
              marginBottom: 10,
            }}
          >
            {showTarget ? '׳׳—׳¥!' : '׳”׳׳×׳'}
          </button>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            {showTarget ? '׳™׳¨׳•׳§ = ׳׳—׳¥!' : '׳׳ ׳×׳׳—׳¥ ׳¢׳“׳™׳™׳'}
          </div>
        </div>
      )}

      {phase === 'early' && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#f44336', marginBottom: 6 }}>׳׳•׳§׳“׳ ׳׳“׳™!</div>
          <button onClick={startTrial} className="restart-btn" style={{ fontSize: 12 }}>׳ ׳¡׳” ׳©׳•׳‘</button>
        </div>
      )}

      {phase === 'result' && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--primary)', marginBottom: 4 }}>
            {rtList[rtList.length - 1]}ms
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 10 }}>
            ׳ ׳™׳¡׳™׳•׳ {rtList.length}/5 ֲ· ׳׳׳•׳¦׳¢: {avgRT}ms
          </div>
          <button onClick={startTrial} className="restart-btn" style={{ fontSize: 12 }}>׳”׳‘׳ ג</button>
        </div>
      )}

      {phase === 'done' && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--primary)', marginBottom: 4 }}>׳׳׳•׳¦׳¢: {avgRT}ms</div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 10 }}>
            ׳©׳™׳: {Math.min(...rtList)}ms ֲ· ׳׳™׳˜׳™: {Math.max(...rtList)}ms
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 12 }}>
            {avgRT < 200 ? '׳¡׳™׳ ׳₪׳¡׳•׳× ׳‘׳¨׳§ ׳׳”׳™׳¨!' : avgRT < 300 ? '׳׳”׳™׳¨ ׳׳׳•׳“' : avgRT < 400 ? '׳‘׳¡׳“׳¨' : '׳׳₪׳©׳¨ ׳׳©׳₪׳¨'}
          </div>
          <button onClick={reset} className="restart-btn" style={{ fontSize: 12 }}>׳”׳×׳—׳ ׳׳—׳“׳©</button>
        </div>
      )}
    </div>
  )
}

export default BrainSynapticSpeed
