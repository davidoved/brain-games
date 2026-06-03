import { useCallback, useEffect, useRef, useState } from 'react'
import { useAudio } from '../hooks/useAudio'
import BrainTip from '../components/BrainTip'

const CANVAS_W = 400
const CANVAS_H = 400

function dist(x1, y1, x2, y2) { return Math.hypot(x2 - x1, y2 - y1) }

export default function TargetPracticeGame() {
  const { play } = useAudio()
  const canvasRef = useRef(null)
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(() => { try { return Number(localStorage.getItem('da_target_high')) || 0 } catch { return 0 } })
  const [phase, setPhase] = useState('idle')
  const [timeLeft, setTimeLeft] = useState(30)
  const [targets, setTargets] = useState([])
  const [combo, setCombo] = useState(0)
  const timerRef = useRef(null)
  const spawnRef = useRef(null)
  const nextIdRef = useRef(0)

  const draw = useCallback(() => {
    const c = canvasRef.current
    if (!c) return
    const ctx = c.getContext('2d')
    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H)
    // Grid
    ctx.strokeStyle = 'rgba(255,255,255,0.03)'
    for (let i = 0; i < CANVAS_W; i += 40) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, CANVAS_H); ctx.stroke() }
    for (let i = 0; i < CANVAS_H; i += 40) { ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(CANVAS_W, i); ctx.stroke() }
    // Targets
    targets.forEach(t => {
      ctx.beginPath()
      ctx.arc(t.x, t.y, t.r, 0, Math.PI * 2)
      ctx.fillStyle = t.color
      ctx.fill()
      ctx.strokeStyle = 'rgba(255,255,255,0.3)'
      ctx.lineWidth = 2
      ctx.stroke()
      ctx.shadowColor = t.color
      ctx.shadowBlur = 10
      ctx.shadowBlur = 0
    })
  }, [targets])

  useEffect(() => { draw() }, [draw])

  const startGame = () => {
    play('click')
    setScore(0)
    setCombo(0)
    setTargets([])
    setTimeLeft(30)
    nextIdRef.current = 0
    setPhase('playing')
  }

  useEffect(() => {
    if (phase !== 'playing') { clearInterval(timerRef.current); clearInterval(spawnRef.current); return }
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current)
          clearInterval(spawnRef.current)
          setPhase('gameover')
          setScore(s => {
            if (s > highScore) { setHighScore(s); try { localStorage.setItem('da_target_high', String(s)) } catch {} }
            return s
          })
          return 0
        }
        return t - 1
      })
    }, 1000)

    spawnRef.current = setInterval(() => {
      setTargets(prev => {
        const next = prev.filter(t => Date.now() - t.created < 2000)
        if (next.length >= 5) return next
        const r = 18 + Math.random() * 10
        const x = r + Math.random() * (CANVAS_W - r * 2)
        const y = r + Math.random() * (CANVAS_H - r * 2)
        const colors = ['#FF6B35', '#00B8D4', '#7C4DFF', '#00C853', '#FF4081']
        const color = colors[Math.floor(Math.random() * colors.length)]
        return [...next, { id: nextIdRef.current++, x, y, r, color, created: Date.now() }]
      })
    }, 700)

    return () => { clearInterval(timerRef.current); clearInterval(spawnRef.current) }
  }, [phase, highScore])

  const handleClick = (e) => {
    if (phase !== 'playing') return
    const rect = canvasRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) * (CANVAS_W / rect.width)
    const y = (e.clientY - rect.top) * (CANVAS_H / rect.height)

    setTargets(prev => {
      let hit = false
      const next = prev.filter(t => {
        if (!hit && dist(x, y, t.x, t.y) < t.r) {
          hit = true
          return false
        }
        return true
      })
      if (hit) {
        play('pop')
        setCombo(c => c + 1)
        setScore(s => s + 10 + combo * 2)
      } else {
        play('buzz')
        setCombo(0)
      }
      return next
    })
  }

  return (
    <div className="game-page">
      <div className="game-container" style={{ maxWidth: 500, margin: '0 auto', padding: '120px 20px 60px', textAlign: 'center' }}>
        <h1 className="game-title" style={{ fontSize: 'clamp(26px, 5vw, 38px)', fontWeight: 800, marginBottom: 8 }}>נ¯ ׳׳™׳׳•׳ ׳׳™׳§׳•׳“</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>׳׳—׳¥ ׳¢׳ ׳”׳׳˜׳¨׳•׳× ׳׳₪׳ ׳™ ׳©׳”׳ ׳ ׳¢׳׳׳•׳×. ׳‘׳•׳ ׳•׳¡ ׳׳¨׳¦׳£!</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
          <div className="glass" style={{ padding: '8px 16px', borderRadius: 12, fontWeight: 700 }}>׳ ׳§׳•׳“׳•׳×: {score}</div>
          <div className="glass" style={{ padding: '8px 16px', borderRadius: 12, fontWeight: 700 }}>׳©׳™׳: {highScore}</div>
          <div className="glass" style={{ padding: '8px 16px', borderRadius: 12, fontWeight: 700 }}>ג³ {timeLeft}s</div>
          <div className="glass" style={{ padding: '8px 16px', borderRadius: 12, fontWeight: 700 }}>׳¨׳¦׳£: {combo}x</div>
        </div>
        <div style={{ position: 'relative', display: 'inline-block', borderRadius: 16, overflow: 'hidden', border: '2px solid var(--border)', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}>
          <canvas ref={canvasRef} width={CANVAS_W} height={CANVAS_H} style={{ display: 'block', background: 'var(--surface-solid)', cursor: phase === 'playing' ? 'crosshair' : 'default' }} onClick={handleClick} />
          {phase === 'idle' && (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(6px)' }}>
              <BrainTip />
              <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 12 }}>נ¯ ׳׳•׳›׳?</h2>
              <button className="hero-cta" onClick={startGame}>׳”׳×׳—׳ ׳׳©׳—׳§</button>
            </div>
          )}
          {phase === 'gameover' && (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(6px)' }}>
              <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 8 }}>נ ׳¡׳•׳£ ׳”׳׳©׳—׳§</h2>
              <p style={{ fontSize: 18, marginBottom: 16 }}>׳ ׳§׳•׳“׳•׳×: {score} | ׳¨׳¦׳£ ׳׳§׳¡׳™׳׳׳™: {combo}</p>
              <button className="hero-cta" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
            </div>
          )}
        </div>

        {/* BRAIN SCIENCE SECTION */}
        <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳›׳•׳•׳ ׳×</div>
            <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳׳˜׳¨׳× ׳”׳›׳•׳•׳ ׳× ׳׳׳׳ ׳× ׳‘׳׳•׳—</h3>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳›׳™׳•׳•׳ ׳׳™׳¢׳“ ׳“׳•׳¨׳© ׳×׳™׳׳•׳ ׳¢׳™׳-׳™׳“ ׳׳•׳©׳׳ ג€” ׳׳¢׳¨׳›׳× ׳•׳™׳–׳•׳׳׳™׳×-׳׳•׳˜׳•׳¨׳™׳× ׳©׳׳‘׳•׳¡׳¡׳× ׳¢׳ ׳׳™׳׳׳™׳ ׳•׳×׳¨׳’׳•׳ ׳©׳ ׳™׳</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
            {[
              { title: 'Eye-Hand Coordination', desc: '׳”׳¢׳™׳ ׳׳–׳”׳” ׳׳× ׳”׳™׳¢׳“ ׳•׳”׳™׳“ ׳׳›׳•׳•׳ ׳× ׳׳׳™׳•. ׳”׳§׳׳™׳₪׳” ׳”׳₪׳¨׳™׳׳˜׳׳™׳× ׳׳—׳‘׳¨׳× ׳¨׳׳™׳™׳” ׳׳׳•׳˜׳•׳¨׳™׳§׳”. ׳–׳• "׳׳₪׳”" ׳׳¨׳—׳‘׳™׳×-׳׳•׳˜׳•׳¨׳™׳×.', icon: 'נ‘ן¸' },
              { title: 'Visuomotor Integration', desc: '׳׳™׳ ׳˜׳’׳¨׳¦׳™׳” ׳•׳™׳–׳•׳׳׳™׳×-׳׳•׳˜׳•׳¨׳™׳× = ׳™׳›׳•׳׳× ׳‘׳¡׳™׳¡׳™׳×. ׳׳ ׳©׳™׳ ׳¢׳ ׳₪׳’׳™׳¢׳” ׳₪׳¨׳™׳׳˜׳׳™׳× ׳׳ ׳™׳›׳•׳׳™׳ "׳׳”׳’׳™׳¢" ׳׳׳” ׳©׳”׳ ׳¨׳•׳׳™׳.', icon: 'נ¯' },
              { title: 'Fitt\'s Law', desc: '׳—׳•׳§ Fitts: ׳–׳׳ ׳×׳ ׳•׳¢׳” ׳×׳׳•׳™ ׳‘׳׳¨׳—׳§ ׳•׳‘׳’׳•׳“׳ ׳”׳™׳¢׳“. ׳™׳•׳×׳¨ ׳¨׳—׳•׳§/׳§׳˜׳ = ׳™׳•׳×׳¨ ׳–׳׳. ׳”׳׳•׳— ׳׳—׳©׳‘ ׳׳•׳₪׳˜׳™׳׳׳™׳•׳×.', icon: 'נ“' },
              { title: 'Motor Cortex Map', desc: '׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳׳•׳˜׳•׳¨׳™ ׳׳›׳™׳ "׳׳₪׳”" ׳©׳ ׳”׳’׳•׳£. ׳”׳™׳“ ׳׳™׳•׳¦׳’׳× ׳‘׳׳–׳•׳¨ ׳’׳“׳•׳ ׳‘׳׳™׳•׳—׳“ ג€” ׳›׳™ ׳׳ ׳• ׳׳©׳×׳׳©׳™׳ ׳‘׳” ׳”׳׳•׳.', icon: 'נ§ ' },
              { title: 'Feedback Loop', desc: '׳”׳׳•׳— ׳׳§׳‘׳ feedback ׳—׳–׳•׳×׳™ ׳¢׳ ׳›׳ ׳×׳ ׳•׳¢׳” ׳•׳׳×׳§׳. Loop ׳—׳–׳•׳×׳™-׳׳•׳˜׳•׳¨׳™ = ׳׳׳™׳“׳” ׳׳”׳™׳¨׳”. ׳˜׳¢׳•׳× = ׳×׳™׳§׳•׳ = ׳©׳™׳₪׳•׳¨.', icon: 'נ”„' },
              { title: 'Precision & Practice', desc: '׳“׳™׳•׳§ ׳׳©׳₪׳¨ ׳¢׳ ׳׳™׳׳•׳. 10,000 ׳©׳¢׳•׳× = expert. ׳”׳׳•׳— "׳׳¢׳‘׳”" ׳׳× ׳”׳׳¡׳׳•׳׳™׳ ׳”׳•׳™׳–׳•׳׳׳™׳™׳-׳׳•׳˜׳•׳¨׳™׳™׳.', icon: 'נ“ˆ' },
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
    </div>
  )
}
