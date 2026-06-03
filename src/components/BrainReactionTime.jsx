import { useState, useCallback, useRef, useEffect } from 'react'

function BrainReactionTime() {
  const [phase, setPhase] = useState('idle') // idle, wait, ready, result
  const [results, setResults] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('brain_reaction_times') || '[]')
    } catch {
      return []
    }
  })
  const [lastResult, setLastResult] = useState(null)
  const startTimeRef = useRef(0)
  const timerRef = useRef(null)
  const areaRef = useRef(null)

  const avg = results.length > 0
    ? Math.round(results.reduce((a, b) => a + b, 0) / results.length)
    : 0

  const best = results.length > 0 ? Math.min(...results) : 0

  const start = useCallback(() => {
    setPhase('wait')
    const delay = 1000 + Math.random() * 3000
    timerRef.current = setTimeout(() => {
      setPhase('ready')
      startTimeRef.current = Date.now()
    }, delay)
  }, [])

  const click = useCallback(() => {
    if (phase === 'wait') {
      // Clicked too early
      clearTimeout(timerRef.current)
      setPhase('idle')
      setLastResult({ tooEarly: true })
    } else if (phase === 'ready') {
      const ms = Date.now() - startTimeRef.current
      const newResults = [...results.slice(-9), ms]
      setResults(newResults)
      localStorage.setItem('brain_reaction_times', JSON.stringify(newResults))
      setLastResult({ ms })
      setPhase('result')
    } else if (phase === 'result' || phase === 'idle') {
      start()
    }
  }, [phase, results, start])

  const reset = useCallback(() => {
    setResults([])
    localStorage.removeItem('brain_reaction_times')
    setLastResult(null)
    setPhase('idle')
  }, [])

  useEffect(() => {
    return () => clearTimeout(timerRef.current)
  }, [])

  const getRating = (ms) => {
    if (ms < 200) return { label: '׳׳‘׳¨׳™׳§! ג¡', color: '#00c853' }
    if (ms < 250) return { label: '׳׳¦׳•׳™׳! נ’×', color: 'var(--primary)' }
    if (ms < 300) return { label: '׳˜׳•׳‘ נ‘', color: '#ffc107' }
    if (ms < 400) return { label: '׳‘׳™׳ ׳•׳ ׳™', color: '#ff6b35' }
    return { label: '׳¦׳¨׳™׳ ׳׳™׳׳•׳ נ¢', color: '#ff4081' }
  }

  const areaColors = {
    idle: { bg: 'rgba(255,255,255,0.03)', text: 'var(--text)', border: 'rgba(255,255,255,0.08)' },
    wait: { bg: 'rgba(255,193,7,0.08)', text: '#ffc107', border: 'rgba(255,193,7,0.3)' },
    ready: { bg: 'rgba(0,200,83,0.15)', text: '#00c853', border: 'rgba(0,200,83,0.5)' },
    result: { bg: 'rgba(46, 196, 182,0.06)', text: 'var(--primary)', border: 'rgba(46, 196, 182,0.3)' },
  }

  const style = areaColors[phase]

  return (
    <div>
      <button
        ref={areaRef}
        onClick={click}
        onMouseDown={e => e.preventDefault()}
        style={{
          width: '100%',
          minHeight: 160,
          borderRadius: 16,
          border: `2px dashed ${style.border}`,
          background: style.bg,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          fontFamily: 'inherit',
          outline: 'none',
          transition: 'all 0.15s ease',
          padding: 20,
        }}
      >
        {phase === 'idle' && (
          <>
            <div style={{ fontSize: 36, marginBottom: 8 }}>נ‘†</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: style.text }}>׳׳—׳¥ ׳›׳©׳”׳׳–׳•׳¨ ׳™׳”׳™׳” ׳™׳¨׳•׳§</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>׳‘׳“׳•׳§ ׳׳× ׳–׳׳ ׳”׳×׳’׳•׳‘׳” ׳©׳׳</div>
          </>
        )}
        {phase === 'wait' && (
          <>
            <div style={{ fontSize: 14, fontWeight: 700, color: style.text }}>׳—׳›׳” ׳׳׳•׳¨ ׳™׳¨׳•׳§...</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>׳׳ ׳×׳׳—׳¥ ׳¢׳“׳™׳™׳!</div>
          </>
        )}
        {phase === 'ready' && (
          <>
            <div style={{ fontSize: 14, fontWeight: 800, color: style.text }}>׳׳—׳¥ ׳¢׳›׳©׳™׳•!</div>
          </>
        )}
        {phase === 'result' && lastResult && !lastResult.tooEarly && (
          <>
            <div style={{ fontSize: 32, fontWeight: 800, color: getRating(lastResult.ms).color }}>
              {lastResult.ms}ms
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: getRating(lastResult.ms).color, marginTop: 4 }}>
              {getRating(lastResult.ms).label}
            </div>
          </>
        )}
        {phase === 'result' && lastResult?.tooEarly && (
          <>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#ff4081' }}>׳™׳•׳×׳¨ ׳׳“׳™ ׳׳”׳¨! נ˜…</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>׳—׳›׳” ׳׳™׳¨׳•׳§ ׳•׳׳– ׳׳—׳¥</div>
          </>
        )}
      </button>

      {results.length > 0 && (
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 14, flexWrap: 'wrap' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>׳׳׳•׳¦׳¢</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--primary)' }}>{avg}ms</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>׳©׳™׳</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#00c853' }}>{best}ms</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>׳ ׳™׳¡׳™׳•׳ ׳•׳×</div>
            <div style={{ fontSize: 18, fontWeight: 800 }}>{results.length}</div>
          </div>
          <button
            onClick={reset}
            style={{
              padding: '4px 10px',
              borderRadius: 8,
              border: 'none',
              background: 'rgba(255,255,255,0.06)',
              color: 'var(--text-muted)',
              fontSize: 11,
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            ׳׳₪׳¡
          </button>
        </div>
      )}

      {results.length >= 5 && (
        <div style={{
          display: 'flex',
          gap: 4,
          justifyContent: 'center',
          marginTop: 10,
          height: 30,
          alignItems: 'flex-end',
        }}>
          {results.map((r, i) => (
            <div key={i} style={{
              width: 8,
              height: `${Math.max(4, Math.min(100, (400 - r) / 4))}%`,
              borderRadius: 4,
              background: r === best ? '#00c853' : 'var(--primary)',
              opacity: 0.7,
            }} />
          ))}
        </div>
      )}
    </div>
  )
}

export default BrainReactionTime
