import { useEffect, useRef, useState } from 'react'
import { useAudio } from '../hooks/useAudio'
import BrainTip from '../components/BrainTip'

export default function TrailMakingGame() {
  const { play } = useAudio()
  const [phase, setPhase] = useState('idle')
  const [items, setItems] = useState([])
  const [nextTarget, setNextTarget] = useState(1)
  const [timeLeft, setTimeLeft] = useState(30)
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(() => { try { return Number(localStorage.getItem('da_trail_best')) || 0 } catch { return 0 } })
  const timerRef = useRef(null)
  const sizeRef = useRef(10)

  const generateItems = (count) => {
    const nums = Array.from({ length: count }, (_, i) => i + 1)
    const positions = []
    for (let i = 0; i < count; i++) {
      positions.push({
        x: 10 + Math.random() * 70,
        y: 10 + Math.random() * 70,
        num: nums[i],
      })
    }
    return positions
  }

  const startGame = (count = 10) => {
    sizeRef.current = count
    setItems(generateItems(count))
    setNextTarget(1)
    setScore(0)
    setTimeLeft(30)
    setPhase('playing')
    play('click')
    timerRef.current = setInterval(() => {
      setTimeLeft(t => { if (t <= 1) { clearInterval(timerRef.current); setPhase('done'); return 0 } return t - 1 })
    }, 1000)
  }

  const clickItem = (num) => {
    if (phase !== 'playing') return
    if (num === nextTarget) {
      play('pop')
      const next = nextTarget + 1
      setNextTarget(next)
      setScore(s => s + 10)
      if (next > items.length) {
        clearInterval(timerRef.current)
        setPhase('done')
        const total = score + 10
        if (total > best) {
          setBest(total)
          try { localStorage.setItem('da_trail_best', String(total)) } catch {}
        }
      }
    } else {
      play('error')
    }
  }

  useEffect(() => { return () => clearInterval(timerRef.current) }, [])

  return (
    <div className="game-page">
      <div className="game-container" style={{ maxWidth: 480, margin: '0 auto', padding: '120px 20px 60px', textAlign: 'center' }}>
        <h1 className="game-title" style={{ fontSize: 'clamp(26px, 5vw, 38px)', fontWeight: 800, marginBottom: 8 }}>נ”— ׳׳¡׳׳•׳ ׳׳¡׳₪׳¨׳™׳</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>׳׳—׳¥ ׳¢׳ ׳”׳׳¡׳₪׳¨׳™׳ ׳‘׳¡׳“׳¨ ׳¢׳•׳׳” ג€” 1, 2, 3...</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳”׳‘׳: {nextTarget}</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>ג³ {timeLeft}s</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳©׳™׳: {best || 'ג€”'}</div>
        </div>
        {phase === 'idle' && (
          <>
            <BrainTip />
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
              <button className="hero-cta" onClick={() => startGame(10)}>10 ׳׳¡׳₪׳¨׳™׳</button>
              <button className="hero-cta" style={{ opacity: 0.8 }} onClick={() => startGame(20)}>20 ׳׳¡׳₪׳¨׳™׳</button>
            </div>
          </>
        )}
        {phase === 'playing' && (
          <div style={{ position: 'relative', width: '100%', maxWidth: 400, aspectRatio: '1', margin: '0 auto', background: 'var(--surface-elevated)', borderRadius: 16, border: '2px solid var(--border)', overflow: 'hidden' }}>
            {items.map((item) => (
              <button key={item.num} onClick={() => clickItem(item.num)} style={{
                position: 'absolute', left: `${item.x}%`, top: `${item.y}%`, transform: 'translate(-50%, -50%)',
                width: 36, height: 36, borderRadius: '50%', border: '2px solid var(--border)',
                background: item.num < nextTarget ? '#69F0AE' : 'var(--surface)', color: 'var(--text)',
                fontSize: 14, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {item.num}
              </button>
            ))}
          </div>
        )}
        {phase === 'done' && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>
              {nextTarget > items.length ? 'נ‰ ׳”׳•׳©׳׳!' : 'ג° ׳”׳–׳׳ ׳ ׳’׳׳¨'}
            </h2>
            <p style={{ fontSize: 18, marginBottom: 16 }}>׳ ׳§׳•׳“׳•׳×: {score}</p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
              <button className="hero-cta" onClick={() => startGame(10)}>10 ׳׳¡׳₪׳¨׳™׳</button>
              <button className="hero-cta" style={{ opacity: 0.8 }} onClick={() => startGame(20)}>20 ׳׳¡׳₪׳¨׳™׳</button>
            </div>
          </div>
        )}
      </div>

      {/* BRAIN SCIENCE SECTION */}
      <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳׳¡׳׳•׳</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳׳¡׳׳•׳ ׳׳¡׳₪׳¨׳™׳ ׳׳׳׳ ׳‘׳׳•׳—</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳—׳™׳‘׳•׳¨ ׳׳¡׳₪׳¨׳™׳ ׳‘׳¡׳“׳¨ ׳¢׳•׳׳” ׳“׳•׳¨׳© ׳©׳™׳׳•׳‘ ׳©׳ ׳§׳©׳‘ ׳¡׳׳§׳˜׳™׳‘׳™, ׳¢׳™׳‘׳•׳“ ׳׳¡׳₪׳¨׳™ ׳•׳×׳™׳׳•׳ ׳¢׳™׳-׳™׳“ ג€” ׳›׳ ׳”׳“׳¨׳ ׳׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳₪׳¨׳™׳׳˜׳׳™ ׳-PFC</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { title: 'Trail Making Test', desc: '׳׳‘׳—׳ ׳—׳™׳‘׳•׳¨ ׳׳¡׳׳•׳ (TMT) ׳”׳•׳ ׳׳‘׳—׳ ׳§׳׳™׳ ׳™ ׳ ׳•׳™׳¨׳•׳₪׳¡׳™׳›׳•׳׳•׳’׳™ ׳׳‘׳•׳¡׳¡ ׳׳—׳§׳¨. TMT-A ׳‘׳•׳“׳§ ׳׳”׳™׳¨׳•׳× ׳¢׳™׳‘׳•׳“ ׳•׳™׳–׳•׳׳׳™-׳׳•׳˜׳•׳¨׳™; TMT-B ׳‘׳•׳“׳§ ׳’׳׳™׳©׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×.', icon: 'נ”—' },
            { title: 'Parietal Cortex', desc: '׳”׳§׳׳™׳₪׳” ׳”׳₪׳¨׳™׳׳˜׳׳™׳× ׳׳¢׳‘׳“׳× ׳׳× ׳”׳׳™׳§׳•׳ ׳”׳׳¨׳—׳‘׳™ ׳©׳ ׳›׳ ׳׳¡׳₪׳¨. ׳›׳©׳׳×׳” ׳׳—׳₪׳© ׳׳× ׳”׳׳¡׳₪׳¨ ׳”׳‘׳ ג€” ׳”׳₪׳¨׳™׳׳˜׳׳™׳× ׳׳—׳©׳‘׳× ׳׳× ׳”׳׳¨׳—׳§ ׳•׳”׳›׳™׳•׳•׳.', icon: 'נ“' },
            { title: 'Visual Search', desc: '׳”׳׳•׳— ׳׳—׳₪׳© "׳™׳¢׳“" (׳”׳׳¡׳₪׳¨ ׳”׳‘׳) ׳‘׳×׳•׳ "׳׳₪׳¨׳™׳¢׳™׳" (׳©׳׳¨ ׳”׳׳¡׳₪׳¨׳™׳). ׳–׳” ׳§׳©׳‘ ׳¡׳׳§׳˜׳™׳‘׳™ ׳‘׳׳™׳˜׳‘׳• ג€” ׳׳‘׳•׳¡׳¡ ׳¢׳ ׳׳—׳§׳¨׳™ Treisman & Gelade.', icon: 'נ‘ן¸' },
            { title: 'Motor Planning', desc: '׳×׳™׳׳•׳ ׳”׳¢׳™׳ ׳•׳”׳™׳“ ׳“׳•׳¨׳© ׳×׳›׳ ׳•׳ ׳׳•׳˜׳•׳¨׳™. ׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳§׳“׳-׳׳¦׳—׳™ (PFC) ׳׳—׳׳™׳˜ ׳׳™׳₪׳” ׳׳׳—׳•׳¥; ׳”׳׳•׳— ׳”׳§׳˜׳ (cerebellum) ׳׳×׳׳ ׳׳× ׳”׳×׳ ׳•׳¢׳”.', icon: 'נ₪' },
            { title: 'Number Sense', desc: '׳–׳™׳”׳•׳™ ׳׳¡׳₪׳¨׳™׳ ׳•׳¡׳“׳¨ ׳¢׳•׳׳” ׳“׳•׳¨׳© "׳—׳•׳© ׳׳¡׳₪׳¨׳™" ג€” ׳™׳›׳•׳׳× ׳‘׳¡׳™׳¡׳™׳× ׳©׳׳׳•׳§׳׳× ׳‘׳§׳׳™׳₪׳” ׳”׳₪׳¨׳™׳׳˜׳׳™׳×. ׳™׳׳“׳™׳ ׳׳₪׳×׳—׳™׳ ׳׳•׳×׳” ׳›׳‘׳¨ ׳‘׳’׳™׳ 5.', icon: 'נ”¢' },
            { title: 'Speed vs Accuracy', desc: '׳”׳׳©׳—׳§ ׳׳׳׳¥ trade-off ׳‘׳™׳ ׳׳”׳™׳¨׳•׳× ׳׳“׳™׳•׳§. ׳”-PFC ׳׳ ׳”׳ ׳׳× ׳”׳§׳•׳ ׳₪׳׳™׳§׳˜ ג€” ׳׳”׳¨ ׳׳“׳™ = ׳˜׳¢׳•׳™׳•׳×; ׳׳™׳˜׳™ ׳׳“׳™ = ׳–׳׳ ׳ ׳’׳׳¨.', icon: 'ג–ן¸' },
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
