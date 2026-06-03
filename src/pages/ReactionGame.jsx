import { useState, useRef, useCallback, useEffect } from 'react'
import { useUser } from '../context/UserContext'
import ShareResult from '../components/ShareResult'
import BrainTip from '../components/BrainTip'

const PHASE = {
  READY: 'ready',
  WAITING: 'waiting',
  GO: 'go',
  RESULT: 'result',
  TOO_EARLY: 'too_early',
}

function ReactionGame() {
  const { addPoints } = useUser()
  const [phase, setPhase] = useState(PHASE.READY)
  const [time, setTime] = useState(0)
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('reactionHistory')
    return saved ? JSON.parse(saved) : []
  })
  const [round, setRound] = useState(0)
  const timerRef = useRef(null)
  const startTimeRef = useRef(0)

  const startRound = useCallback(() => {
    setPhase(PHASE.WAITING)
    setTime(0)
    const delay = 1500 + Math.random() * 2500
    timerRef.current = setTimeout(() => {
      setPhase(PHASE.GO)
      startTimeRef.current = performance.now()
    }, delay)
  }, [])

  const handleClick = useCallback(() => {
    if (phase === PHASE.READY) {
      startRound()
    } else if (phase === PHASE.WAITING) {
      clearTimeout(timerRef.current)
      setPhase(PHASE.TOO_EARLY)
    } else if (phase === PHASE.GO) {
      const reaction = Math.round(performance.now() - startTimeRef.current)
      setTime(reaction)
      const newHistory = [...history, reaction]
      if (newHistory.length > 10) newHistory.shift()
      setHistory(newHistory)
      localStorage.setItem('reactionHistory', JSON.stringify(newHistory))
      setRound(r => r + 1)
      setPhase(PHASE.RESULT)
    } else if (phase === PHASE.RESULT || phase === PHASE.TOO_EARLY) {
      if (round >= 4) {
        const avg = history.length > 0 ? history.reduce((a, b) => a + b, 0) / history.length : 0
        addPoints(Math.max(1, Math.floor(50 / Math.max(avg, 1))), 'reaction', Math.round(avg))
        setPhase(PHASE.READY)
        setRound(0)
      } else {
        startRound()
      }
    }
  }, [phase, history, round, startRound])

  useEffect(() => {
    return () => clearTimeout(timerRef.current)
  }, [])

  const avg = history.length > 0 ? Math.round(history.reduce((a, b) => a + b, 0) / history.length) : 0
  const best = history.length > 0 ? Math.min(...history) : 0

  const getBg = () => {
    switch (phase) {
      case PHASE.READY: return 'linear-gradient(135deg, #1e293b, #0f172a)'
      case PHASE.WAITING: return 'linear-gradient(135deg, #b91c1c, #7f1d1d)'
      case PHASE.GO: return 'linear-gradient(135deg, #15803d, #14532d)'
      case PHASE.RESULT: return 'linear-gradient(135deg, #1e293b, #0f172a)'
      case PHASE.TOO_EARLY: return 'linear-gradient(135deg, #7c2d12, #451a03)'
    }
  }

  const getMessage = () => {
    switch (phase) {
      case PHASE.READY: return '׳׳—׳¥ ׳›׳“׳™ ׳׳”׳×׳—׳™׳'
      case PHASE.WAITING: return '׳—׳›׳” ׳׳™׳¨׳•׳§...'
      case PHASE.GO: return '׳׳—׳¥ ׳¢׳›׳©׳™׳•!'
      case PHASE.RESULT: return `${time}ms`
      case PHASE.TOO_EARLY: return '׳׳•׳§׳“׳ ׳׳“׳™!'
    }
  }

  return (
    <>
    <div className="game-ui-container">
      <div className="game-ui-header">
        <h2>׳׳”׳™׳¨׳•׳× ׳×׳’׳•׳‘׳”</h2>
        <p>׳¡׳‘׳‘ {Math.min(round + 1, 5)} ׳׳×׳•׳ 5</p>
      </div>

      {phase === PHASE.READY && <BrainTip />}

      <button
        onClick={handleClick}
        className="game-ui-reaction-zone"
        style={{
          background: getBg(),
          border: `2px solid ${phase === PHASE.GO ? 'rgba(0,200,83,0.5)' : 'var(--border)'}`,
          boxShadow: phase === PHASE.GO ? '0 0 60px rgba(0,200,83,0.3)' : 'var(--shadow-lg)',
          transform: phase === PHASE.GO ? 'scale(1.02)' : 'scale(1)',
        }}
      >
        <span className="reaction-text">{getMessage()}</span>
        {phase === PHASE.RESULT && (
          <span style={{ fontSize: 16, opacity: 0.8 }}>
            {time < 200 ? '׳׳“׳”׳™׳!' : time < 300 ? '׳׳”׳™׳¨!' : time < 400 ? '׳˜׳•׳‘' : '׳×׳¨׳’׳ ׳¢׳•׳“'}
          </span>
        )}
        {phase === PHASE.TOO_EARLY && (
          <span style={{ fontSize: 16, opacity: 0.8 }}>׳׳—׳¥ ׳©׳•׳‘ ׳›׳“׳™ ׳׳ ׳¡׳•׳×</span>
        )}
      </button>

      {history.length > 0 && (
        <div className="game-ui-stats" style={{ marginTop: 40 }}>
          <div className="game-ui-stat">
            <div className="label">׳׳׳•׳¦׳¢</div>
            <div className="value primary">{avg}ms</div>
          </div>
          <div className="game-ui-stat">
            <div className="label">׳©׳™׳</div>
            <div className="value success">{best}ms</div>
          </div>
          <div className="game-ui-stat">
            <div className="label">׳ ׳¡׳™׳•׳ ׳•׳×</div>
            <div className="value accent">{history.length}</div>
          </div>
        </div>
      )}

      {phase === PHASE.RESULT && (
        <div style={{ marginTop: 24, textAlign: 'center' }}>
          <ShareResult game="׳׳”׳™׳¨׳•׳× ׳×׳’׳•׳‘׳”" score={time} accuracy={time < 300 ? 95 : time < 400 ? 80 : 60} />
        </div>
      )}

      {history.length > 0 && (
        <div style={{ marginTop: 24, display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
          {history.map((t, i) => (
            <div
              key={i}
              style={{
                padding: '8px 16px',
                borderRadius: 12,
                background: t === best ? 'rgba(0,200,83,0.15)' : 'var(--surface)',
                border: `1px solid ${t === best ? 'rgba(0,200,83,0.3)' : 'var(--border)'}`,
                fontSize: 14,
                fontWeight: 600,
                color: t === best ? '#69f0ae' : 'var(--text)',
              }}
            >
              {t}ms
            </div>
          ))}
        </div>
      )}
    </div>

    {/* BRAIN SCIENCE SECTION */}
    <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳׳”׳™׳¨׳•׳×</div>
        <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳׳”׳™׳¨׳•׳× ׳×׳’׳•׳‘׳” ׳׳׳׳ ׳× ׳‘׳׳•׳—</h3>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳–׳׳ ׳×׳’׳•׳‘׳” ׳׳”׳™׳¨ ׳“׳•׳¨׳© ׳×׳§׳©׳•׳¨׳× ׳—׳©׳׳׳™׳× ׳׳”׳™׳¨׳” ׳‘׳™׳ ׳”׳¢׳™׳ ׳׳׳•׳— ׳׳™׳“ ג€” ׳׳¡׳׳•׳ ׳©׳ ׳—׳¦׳™ ׳©׳ ׳™׳”</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
        {[
          { title: 'Visual Pathway', desc: '׳”׳׳•׳× ׳¢׳•׳‘׳¨ ׳׳¨׳©׳×׳™׳× ג†’ ׳×׳׳׳•׳¡ ג†’ ׳§׳׳™׳₪׳× ׳¨׳׳™׳™׳” ׳¨׳׳©׳•׳ ׳™׳× (V1) ג†’ ׳§׳•׳¨׳˜׳§׳¡ ׳׳•׳˜׳•׳¨׳™ ג†’ ׳©׳¨׳™׳¨. ׳”׳׳¡׳׳•׳ ׳›׳•׳׳• ~150-200ms.', icon: 'ג¡' },
          { title: 'Myelination', desc: '׳¡׳™׳‘׳™ ׳”׳¢׳¦׳‘ ׳׳¢׳•׳˜׳₪׳™׳ ׳‘׳׳™׳׳׳™׳ ג€” ׳©׳›׳‘׳× ׳©׳•׳׳ ׳©׳׳׳™׳¦׳” ׳׳× ׳”׳׳•׳× ׳₪׳™ 100. ׳׳™׳׳•׳ ׳׳’׳‘׳™׳¨ ׳׳™׳׳׳™׳ ׳¦׳™׳” ׳•׳׳§׳¦׳¨ ׳–׳׳ ׳×׳’׳•׳‘׳”.', icon: 'נ§¬' },
          { title: 'Reflex vs Reaction', desc: '׳¨׳₪׳׳§׳¡ (׳“׳•׳¨׳¡׳ ׳¨oot) = 50ms ג€” ׳׳ ׳¢׳•׳‘׳¨ ׳‘׳׳•׳—. ׳×׳’׳•׳‘׳” ׳׳•׳“׳¢׳× = 200ms ג€” ׳¢׳•׳‘׳¨׳× ׳‘׳§׳•׳¨׳˜׳§׳¡. ׳”׳׳©׳—׳§ ׳׳׳׳ ׳׳× ׳”׳×׳’׳•׳‘׳” ׳”׳׳•׳“׳¢׳×.', icon: 'נ§ ' },
          { title: 'Attention Networks', desc: '׳¨׳©׳×׳•׳× ׳”׳§׳©׳‘ (frontoparietal) ׳§׳•׳‘׳¢׳•׳× ׳›׳׳” ׳׳”׳¨ ׳׳ ׳• ׳׳–׳”׳™׳ ׳’׳™׳¨׳•׳™. ׳¨׳©׳× alert = ׳׳•׳›׳ ׳•׳×; orienting = ׳›׳™׳•׳•׳ ׳•׳; executive = ׳‘׳§׳¨׳”.', icon: 'נ¯' },
          { title: 'Dopamine & Speed', desc: '׳“׳•׳₪׳׳™׳ ׳׳¢׳•׳¨׳¨ ׳׳× ׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳׳•׳˜׳•׳¨׳™ ׳•׳׳׳™׳¥ ׳×׳’׳•׳‘׳•׳×. ׳׳ ׳©׳™׳ ׳¢׳ ׳¨׳׳•׳× ׳“׳•׳₪׳׳™׳ ׳’׳‘׳•׳”׳•׳× ׳׳’׳™׳‘׳™׳ ׳׳”׳¨ ׳™׳•׳×׳¨ ג€” ׳׳‘׳ ׳’׳ ׳¢׳©׳•׳™׳™׳ ׳׳˜׳¢׳•׳×.', icon: 'נ’¨' },
          { title: 'Training Effect', desc: '׳׳™׳׳•׳ ׳§׳‘׳•׳¢ ׳©׳ 2 ׳©׳‘׳•׳¢׳•׳× ׳׳§׳¦׳¨ ׳–׳׳ ׳×׳’׳•׳‘׳” ׳‘-10-15%. ׳”׳׳•׳— "׳׳׳׳“" ׳׳× ׳”׳׳¡׳׳•׳׳™׳ ׳׳”׳™׳•׳× ׳׳”׳™׳¨׳™׳ ׳™׳•׳×׳¨ ג€” ׳›׳׳• ׳›׳‘׳™׳© ׳׳”׳™׳¨.', icon: 'נן¸' },
        ].map((item) => (
          <div key={item.title} className="glass-premium hover-lift" style={{ padding: 16, borderRadius: 14, textAlign: 'right' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <span style={{ fontSize: 20 }}>{item.icon}</span>
              <h4 style={{ fontSize: 14, fontWeight: 700, margin: 0 }}>{item.title}</h4>
            </div>
            <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
    </>
  )
}

export default ReactionGame
