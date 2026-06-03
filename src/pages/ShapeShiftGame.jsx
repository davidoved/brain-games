import { useEffect, useRef, useState } from 'react'
import { useAudio } from '../hooks/useAudio'
import ShareResults from '../components/ShareResults'
import BrainTip from '../components/BrainTip'

const SHAPES = ['circle', 'square', 'triangle', 'diamond']
const COLORS = ['#FF6B35', '#00B8D4', '#7C4DFF', '#00C853', '#FF4081']

function randomPick(arr) { return arr[Math.floor(Math.random() * arr.length)] }

export default function ShapeShiftGame() {
  const { play } = useAudio()
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(() => { try { return Number(localStorage.getItem('da_shape_high')) || 0 } catch { return 0 } })
  const [phase, setPhase] = useState('idle')
  const [target, setTarget] = useState({ shape: 'circle', color: '#00B8D4' })
  const [current, setCurrent] = useState({ shape: 'square', color: '#FF6B35' })
  const [timeLeft, setTimeLeft] = useState(30)
  const [flash, setFlash] = useState(null)
  const intervalRef = useRef(null)
  const timerRef = useRef(null)
  const shiftRate = useRef(800)

  const startGame = () => {
    play('click')
    setScore(0)
    setTimeLeft(30)
    shiftRate.current = 800
    const t = { shape: randomPick(SHAPES), color: randomPick(COLORS) }
    setTarget(t)
    setCurrent({ shape: randomPick(SHAPES), color: randomPick(COLORS) })
    setPhase('playing')
  }

  useEffect(() => {
    if (phase !== 'playing') { clearInterval(intervalRef.current); clearInterval(timerRef.current); return }
    intervalRef.current = setInterval(() => {
      setCurrent({ shape: randomPick(SHAPES), color: randomPick(COLORS) })
    }, shiftRate.current)
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(intervalRef.current)
          clearInterval(timerRef.current)
          setPhase('gameover')
          setScore(s => {
            if (s > highScore) { setHighScore(s); try { localStorage.setItem('da_shape_high', String(s)) } catch {} }
            return s
          })
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => { clearInterval(intervalRef.current); clearInterval(timerRef.current) }
  }, [phase])

  const hit = () => {
    if (phase !== 'playing') return
    if (current.shape === target.shape && current.color === target.color) {
      play('success')
      setScore(s => s + 10 + Math.floor(shiftRate.current / 200))
      setFlash('good')
      shiftRate.current = Math.max(250, shiftRate.current - 40)
      clearInterval(intervalRef.current)
      intervalRef.current = setInterval(() => {
        setCurrent({ shape: randomPick(SHAPES), color: randomPick(COLORS) })
      }, shiftRate.current)
      setTarget({ shape: randomPick(SHAPES), color: randomPick(COLORS) })
      setTimeout(() => setFlash(null), 250)
    } else {
      play('error')
      setFlash('bad')
      setScore(s => Math.max(0, s - 5))
      setTimeout(() => setFlash(null), 250)
    }
  }

  const renderShape = (s, size = 120) => {
    const style = { width: size, height: size, background: s.color, transition: 'all 0.15s ease' }
    if (s.shape === 'circle') return <div style={{ ...style, borderRadius: '50%' }} />
    if (s.shape === 'square') return <div style={{ ...style, borderRadius: 12 }} />
    if (s.shape === 'diamond') return <div style={{ ...style, borderRadius: 12, transform: 'rotate(45deg)', margin: size * 0.15 }} />
    if (s.shape === 'triangle') {
      const h = size * 0.866
      return (
        <div style={{ width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width={size} height={h} viewBox={`0 0 ${size} ${h}`}>
            <polygon points={`${size / 2},0 0,${h} ${size},${h}`} fill={s.color} />
          </svg>
        </div>
      )
    }
    return null
  }

  return (
    <div className="game-page">
      <div className="game-container" style={{ maxWidth: 480, margin: '0 auto', padding: '120px 20px 60px', textAlign: 'center' }}>
        <h1 className="game-title" style={{ fontSize: 'clamp(26px, 5vw, 38px)', fontWeight: 800, marginBottom: 8 }}>נ¨ ׳©׳™׳ ׳•׳™ ׳¦׳•׳¨׳•׳×</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>׳׳—׳¥ ׳›׳©׳”׳¦׳•׳¨׳” ׳”׳׳¨׳›׳–׳™׳× ׳×׳•׳׳׳× ׳‘׳“׳™׳•׳§ ׳׳× ׳”׳׳˜׳¨׳”!</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginBottom: 16, flexWrap: 'wrap' }}>
          <div className="glass" style={{ padding: '8px 18px', borderRadius: 12, fontWeight: 700 }}>׳ ׳§׳•׳“׳•׳×: {score}</div>
          <div className="glass" style={{ padding: '8px 18px', borderRadius: 12, fontWeight: 700 }}>׳©׳™׳: {highScore}</div>
          <div className="glass" style={{ padding: '8px 18px', borderRadius: 12, fontWeight: 700 }}>ג³ {timeLeft}s</div>
        </div>
        <div style={{ position: 'relative', padding: 24, borderRadius: 24, background: 'var(--surface)', border: '1px solid var(--border)', boxShadow: '0 20px 40px rgba(0,0,0,0.3)', minHeight: 320, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
          {phase === 'idle' && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
              <BrainTip />
              <div style={{ fontSize: 48 }}>נ¨</div>
              <h2 style={{ fontWeight: 800 }}>׳׳•׳›׳ ׳׳׳×׳’׳¨?</h2>
              <button className="hero-cta" onClick={startGame}>׳”׳×׳—׳ ׳׳©׳—׳§</button>
            </div>
          )}
          {phase === 'playing' && (
            <>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 8, fontWeight: 600 }}>׳׳˜׳¨׳”</div>
                <div style={{ width: 64, height: 64, margin: '0 auto' }}>{renderShape(target, 64)}</div>
              </div>
              <div style={{ borderRadius: 20, padding: 20, background: 'var(--surface-2)', border: `3px solid ${flash === 'good' ? 'rgba(0,200,83,0.6)' : flash === 'bad' ? 'rgba(255,71,87,0.6)' : 'transparent'}`, transition: 'border-color 0.2s ease' }}>
                <div style={{ width: 120, height: 120 }}>{renderShape(current, 120)}</div>
              </div>
              <button className="hero-cta" style={{ fontSize: 18, padding: '14px 48px' }} onClick={hit}>׳×׳₪׳•׳¡!</button>
            </>
          )}
          {phase === 'gameover' && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
              <div style={{ fontSize: 48 }}>נ</div>
              <h2 style={{ fontWeight: 800, fontSize: 24 }}>׳¡׳•׳£ ׳”׳׳©׳—׳§</h2>
              <p style={{ fontSize: 20 }}>׳ ׳§׳•׳“׳•׳×: {score}</p>
              <div style={{ display: 'flex', gap: 12 }}>
                <button className="hero-cta" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
                <ShareResults title="׳©׳™׳ ׳•׳™ ׳¦׳•׳¨׳•׳×" score={score} gameUrl="/game/shape" />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* BRAIN SCIENCE SECTION */}
      <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳¦׳•׳¨׳•׳×</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳©׳™׳ ׳•׳™ ׳¦׳•׳¨׳•׳× ׳׳׳׳ ׳‘׳׳•׳—</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳–׳™׳”׳•׳™ ׳¦׳•׳¨׳•׳× ׳•׳¦׳‘׳¢׳™׳ ׳“׳•׳¨׳© ׳¢׳™׳‘׳•׳“ ׳•׳™׳–׳•׳׳׳™ ׳׳•׳¨׳›׳‘ ג€” ׳׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳¨׳׳™׳™׳×׳™ ׳•׳¢׳“ ׳-PFC</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { title: 'Visual Cortex', desc: '׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳¨׳׳™׳™׳×׳™ ׳׳›׳™׳ ׳×׳׳™׳ ׳©׳׳’׳™׳‘׳™׳ ׳׳¦׳•׳¨׳•׳× (V2) ׳•׳¦׳‘׳¢׳™׳ (V4). ׳”׳׳•׳— "׳׳₪׳¨׳§" ׳׳× ׳”׳¦׳•׳¨׳” ׳׳×׳›׳•׳ ׳•׳× ׳‘׳¡׳™׳¡׳™׳•׳×.', icon: 'נ‘ן¸' },
            { title: 'Feature Binding', desc: '׳”׳׳•׳— ׳׳—׳‘׳¨ "׳¦׳•׳¨׳”" + "׳¦׳‘׳¢" + "׳’׳•׳“׳" ׳׳׳•׳‘׳™׳™׳§׳˜ ׳׳—׳“. Binding problem = ׳׳™׳ ׳”׳׳•׳— ׳™׳•׳“׳¢ ׳©׳–׳• "׳׳©׳•׳׳© ׳™׳¨׳•׳§"?', icon: 'נ”—' },
            { title: 'Inhibitory Control', desc: '׳›׳©׳”׳¦׳•׳¨׳” "׳›׳׳¢׳˜" ׳×׳•׳׳׳× ג€” ׳”׳׳•׳— ׳¦׳¨׳™׳ "׳׳¢׳¦׳•׳¨" ׳׳× ׳”׳¨׳₪׳׳§׳¡ ׳”׳¨׳׳©׳•׳ ׳™ ׳•"׳׳‘׳“׳•׳§" ׳©׳•׳‘. PFC = ׳‘׳§׳¨׳”.', icon: 'נ›‘' },
            { title: 'Perceptual Speed', desc: '׳׳”׳™׳¨׳•׳× ׳–׳™׳”׳•׳™ ׳¦׳•׳¨׳” ׳×׳׳•׳™׳” ׳‘"׳¨׳–׳•׳׳•׳¦׳™׳”" ׳”׳₪׳¨׳¦׳₪׳˜׳•׳׳׳™׳×. ׳׳™׳׳•׳ ׳׳©׳₪׳¨ ׳׳× ׳”׳׳”׳™׳¨׳•׳× ׳©׳‘׳” ׳”׳׳•׳— "׳׳₪׳¨׳§" ׳•"׳׳¨׳›׳™׳‘" ׳¦׳•׳¨׳•׳×.', icon: 'ג¡' },
            { title: 'Dopamine Reward', desc: '׳׳—׳™׳¦׳” ׳‘׳–׳׳ ׳”׳ ׳›׳•׳ ׳׳©׳—׳¨׳¨׳× ׳“׳•׳₪׳׳™׳. ׳”׳׳•׳— "׳׳•׳׳“" ׳׳” ׳”׳¦׳׳™׳— ׳•׳׳—׳–׳§ ׳׳× ׳”׳×׳‘׳ ׳™׳•׳× ׳©׳¢׳‘׳“׳•.', icon: 'נ¯' },
            { title: 'Attention Switching', desc: '׳”׳׳•׳— ׳¦׳¨׳™׳ "׳׳§׳₪׳•׳¥" ׳‘׳™׳ ׳¦׳•׳¨׳”, ׳¦׳‘׳¢, ׳•׳’׳•׳“׳ ג€” task switching ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™. ׳׳™׳׳•׳ ׳׳©׳₪׳¨ ׳׳× ׳”׳’׳׳™׳©׳•׳×.', icon: 'נ”„' },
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
