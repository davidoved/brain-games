import { useEffect, useRef, useState } from 'react'
import { useAudio } from '../hooks/useAudio'
import BrainTip from '../components/BrainTip'

export default function ReactionTimeGame() {
  const { play } = useAudio()
  const [phase, setPhase] = useState('idle')
  const [times, setTimes] = useState([])
  const [best, setBest] = useState(() => { try { return Number(localStorage.getItem('da_reaction_best')) || 0 } catch { return 0 } })
  const [current, setCurrent] = useState(0)
  const timerRef = useRef(null)
  const startRef = useRef(0)

  const startRound = () => {
    setPhase('wait')
    const delay = 1500 + Math.random() * 3000
    timerRef.current = setTimeout(() => {
      startRef.current = performance.now()
      setPhase('go')
      play('click')
    }, delay)
  }

  const startGame = () => {
    setTimes([])
    setCurrent(0)
    startRound()
  }

  const click = () => {
    if (phase === 'wait') {
      clearTimeout(timerRef.current)
      setPhase('tooSoon')
      play('error')
    } else if (phase === 'go') {
      const t = Math.round(performance.now() - startRef.current)
      setCurrent(t)
      setTimes(prev => {
        const next = [...prev, t]
        if (next.length >= 5) {
          setPhase('done')
          const avg = Math.round(next.reduce((a, b) => a + b, 0) / next.length)
          if (avg < best || best === 0) {
            setBest(avg)
            try { localStorage.setItem('da_reaction_best', String(avg)) } catch {}
          }
        } else {
          setPhase('result')
        }
        return next
      })
    } else if (phase === 'tooSoon' || phase === 'result') {
      startRound()
    }
  }

  useEffect(() => { return () => clearTimeout(timerRef.current) }, [])

  const avg = times.length > 0 ? Math.round(times.reduce((a, b) => a + b, 0) / times.length) : 0
  const getRank = (ms) => {
    if (ms < 180) return '׳׳׳™׳˜׳” נ†'
    if (ms < 250) return '׳׳”׳™׳¨ ג¡'
    if (ms < 350) return '׳˜׳•׳‘ נ‘'
    return '׳‘׳™׳ ׳•׳ ׳™ נ˜'
  }

  return (
    <div className="game-page">
      <div className="game-container" style={{ maxWidth: 500, margin: '0 auto', padding: '120px 20px 60px', textAlign: 'center' }}>
        <h1 className="game-title" style={{ fontSize: 'clamp(26px, 5vw, 38px)', fontWeight: 800, marginBottom: 8 }}>ג¡ ׳–׳׳ ׳×׳’׳•׳‘׳”</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>׳׳—׳¥ ׳‘׳¨׳’׳¢ ׳©׳”׳׳¡׳ ׳”׳•׳₪׳ ׳׳™׳¨׳•׳§. 5 ׳¡׳™׳‘׳•׳‘׳™׳.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳¡׳™׳‘׳•׳‘: {times.length + (phase !== 'idle' && phase !== 'done' ? 1 : 0)}/5</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳׳׳•׳¦׳¢: {avg}ms</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳©׳™׳: {best > 0 ? best + 'ms' : 'ג€”'}</div>
        </div>

        {phase === 'idle' && (
          <>
            <BrainTip />
            <button className="hero-cta" onClick={startGame}>׳”׳×׳—׳</button>
          </>
        )}

        {(phase === 'wait' || phase === 'go') && (
          <button
            onClick={click}
            style={{
              width: '100%', maxWidth: 360, aspectRatio: '1.5', borderRadius: 20, border: 'none',
              background: phase === 'go' ? '#69F0AE' : '#FF5252', color: '#fff',
              fontSize: 24, fontWeight: 800, cursor: 'pointer',
              transition: 'background 0.1s',
            }}
          >
            {phase === 'wait' ? '׳—׳›׳” ׳׳™׳¨׳•׳§...' : '׳׳—׳¥!'}
          </button>
        )}

        {phase === 'tooSoon' && (
          <div>
            <div style={{ fontSize: 20, color: '#FF5252', fontWeight: 800, marginBottom: 12 }}>׳׳•׳§׳“׳ ׳׳“׳™!</div>
            <button className="hero-cta" onClick={click}>׳ ׳¡׳” ׳©׳•׳‘</button>
          </div>
        )}

        {phase === 'result' && (
          <div>
            <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--primary)' }}>{current}ms</div>
            <div style={{ fontSize: 14, marginBottom: 12 }}>{getRank(current)}</div>
            <button className="hero-cta" onClick={click}>׳¡׳™׳‘׳•׳‘ ׳”׳‘׳</button>
          </div>
        )}

        {phase === 'done' && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>נ ׳¡׳™׳™׳׳×!</h2>
            <div style={{ fontSize: 14, marginBottom: 4 }}>׳׳׳•׳¦׳¢: {avg}ms | ׳©׳™׳: {best > 0 ? best + 'ms' : 'ג€”'}</div>
            <div style={{ fontSize: 20, fontWeight: 800, margin: '12px 0', color: 'var(--primary)' }}>{getRank(avg)}</div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 16 }}>
              {times.map((t, i) => (
                <div key={i} className="glass" style={{ padding: '6px 10px', borderRadius: 8, fontSize: 12, fontWeight: 700 }}>
                  {t}ms
                </div>
              ))}
            </div>
            <button className="hero-cta" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
          </div>
        )}
      </div>

      {/* BRAIN SCIENCE SECTION */}
      <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳׳”׳™׳¨׳•׳×</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳”׳׳©׳—׳§ ׳”׳–׳” ׳׳׳׳ ׳‘׳׳•׳—</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳׳”׳™׳¨׳•׳× ׳×׳’׳•׳‘׳” ׳”׳™׳ ׳׳ ׳¨׳§ "׳¨׳₪׳׳§׳¡" ג€” ׳”׳™׳ ׳×׳•׳¦׳׳” ׳©׳ ׳׳¡׳׳•׳׳™׳ ׳ ׳•׳™׳¨׳•׳׳•׳’׳™׳™׳ ׳׳•׳¨׳›׳‘׳™׳</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { title: '׳׳¡׳׳•׳ ׳•׳™׳–׳•׳׳׳™-׳׳•׳˜׳•׳¨׳™', desc: '׳¢׳™׳ ג†’ ׳¢׳¦׳‘ ׳”׳¨׳׳™׳™׳” ג†’ ׳×׳׳׳•׳¡ ג†’ ׳§׳•׳¨׳˜׳§׳¡ ׳¨׳׳™׳™׳×׳™ ג†’ ׳§׳•׳¨׳˜׳§׳¡ ׳׳•׳˜׳•׳¨׳™ ג†’ ׳¢׳¦׳‘ ׳׳•׳˜׳•׳¨׳™ ג†’ ׳™׳“. ׳–׳׳ ׳׳™׳ ׳™׳׳׳™: 150ms.', icon: 'ג¡' },
            { title: 'Myelination', desc: '׳׳™׳׳׳™׳ = ׳©׳›׳‘׳× ׳©׳•׳׳ ׳©׳׳‘׳•׳“׳“׳× ׳¡׳™׳‘׳™ ׳¢׳¦׳‘. ׳™׳•׳×׳¨ ׳׳™׳׳׳™׳ = ׳׳•׳×׳•׳× ׳׳”׳™׳¨׳™׳ ׳™׳•׳×׳¨. ׳׳™׳׳•׳ ׳׳©׳₪׳¨ ׳׳™׳׳׳™׳ ׳¦׳™׳”.', icon: 'נ§¬' },
            { title: '׳§׳•׳¨׳˜׳§׳¡ ׳§׳“׳-׳׳¦׳—׳™', desc: '׳”-PFC ׳׳›׳™׳ ׳׳× ׳”׳×׳’׳•׳‘׳” ׳׳¨׳׳©. ׳›׳›׳ ׳©׳׳×׳” ׳׳×׳׳׳ ג€” ׳›׳ ׳”-PFC "׳׳ ׳‘׳" ׳˜׳•׳‘ ׳™׳•׳×׳¨ ׳•׳׳§׳¦׳¨ ׳–׳׳.', icon: 'נ§ ' },
            { title: '׳’׳׳™ ׳׳•׳—', desc: '׳×׳’׳•׳‘׳” ׳׳”׳™׳¨׳” ׳“׳•׳¨׳©׳× ׳’׳׳™ ׳’׳׳ (30-100Hz). ׳’׳׳ = ׳¢׳™׳‘׳•׳“ ׳׳¨׳•׳›׳–. ׳׳“׳™׳˜׳¦׳™׳” ׳׳’׳‘׳™׳¨׳” ׳’׳׳.', icon: 'נ“' },
            { title: '׳’׳™׳ ׳•׳×׳’׳•׳‘׳”', desc: '׳–׳׳ ׳×׳’׳•׳‘׳” ׳׳×׳׳¨׳ ׳¢׳ ׳”׳’׳™׳ ׳‘-0.5-1ms ׳‘׳©׳ ׳”. ׳׳‘׳ ׳׳™׳׳•׳ ׳™׳›׳•׳ ׳׳”׳₪׳—׳™׳× ׳‘-20-30ms ׳‘׳›׳ ׳’׳™׳.', icon: 'נ‘´' },
            { title: '׳×׳¨׳•׳₪׳•׳× ׳•׳×׳’׳•׳‘׳”', desc: '׳§׳₪׳׳™׳ ׳׳©׳₪׳¨ ׳×׳’׳•׳‘׳” ׳‘-10-20ms. ׳׳׳›׳•׳”׳•׳ ׳׳—׳׳™׳© ׳‘-30-50ms. ׳©׳™׳ ׳” = ׳—׳©׳•׳‘׳” ׳‘׳™׳•׳×׳¨.', icon: 'ג˜•' },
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
    </div>
  )
}
