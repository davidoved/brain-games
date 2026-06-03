import { useEffect, useRef, useState } from 'react'
import { useAudio } from '../hooks/useAudio'
import BrainTip from '../components/BrainTip'

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function NumberRushGame() {
  const { play } = useAudio()
  const [phase, setPhase] = useState('idle')
  const [level, setLevel] = useState(1)
  const [numbers, setNumbers] = useState([])
  const [target, setTarget] = useState(1)
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(() => { try { return Number(localStorage.getItem('da_rush_high')) || 0 } catch { return 0 } })
  const [timeLeft, setTimeLeft] = useState(45)
  const [flash, setFlash] = useState(null)
  const [lives, setLives] = useState(3)
  const timerRef = useRef(null)

  const startGame = () => {
    play('click')
    setScore(0)
    setLevel(1)
    setLives(3)
    setTimeLeft(45)
    setPhase('playing')
    generateLevel(1)
  }

  const generateLevel = (lvl) => {
    const count = Math.min(3 + lvl, 12)
    const max = 10 + lvl * 4
    const nums = new Set()
    while (nums.size < count) nums.add(1 + Math.floor(Math.random() * max))
    const sorted = Array.from(nums).sort((a, b) => a - b)
    setNumbers(shuffle(sorted))
    setTarget(sorted[0])
  }

  useEffect(() => {
    if (phase !== 'playing') { clearInterval(timerRef.current); return }
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(timerRef.current); setPhase('gameover'); return 0 }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(timerRef.current)
  }, [phase])

  const clickNum = (n) => {
    if (phase !== 'playing') return
    if (n === target) {
      play('pop')
      setScore(s => s + level * 10)
      setFlash('good')
      setTimeout(() => setFlash(null), 200)
      const remaining = numbers.filter(x => x > target)
      if (remaining.length === 0) {
        play('success')
        const nextLvl = level + 1
        setLevel(nextLvl)
        generateLevel(nextLvl)
      } else {
        setTarget(Math.min(...remaining))
      }
    } else {
      play('error')
      setFlash('bad')
      setTimeout(() => setFlash(null), 200)
      setLives(l => {
        const next = l - 1
        if (next <= 0) {
          clearInterval(timerRef.current)
          setPhase('gameover')
          setScore(s => { if (s > highScore) { setHighScore(s); try { localStorage.setItem('da_rush_high', String(s)) } catch {} } return s })
        }
        return next
      })
    }
  }

  return (
    <div className="game-page">
      <div className="game-container" style={{ maxWidth: 480, margin: '0 auto', padding: '120px 20px 60px', textAlign: 'center' }}>
        <h1 className="game-title" style={{ fontSize: 'clamp(26px, 5vw, 38px)', fontWeight: 800, marginBottom: 8 }}>נ”¢ ׳׳™׳¨׳•׳¥ ׳׳¡׳₪׳¨׳™׳</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>׳׳—׳¥ ׳¢׳ ׳”׳׳¡׳₪׳¨׳™׳ ׳‘׳¡׳“׳¨ ׳¢׳•׳׳” ג€” ׳׳”׳§׳˜׳ ׳׳’׳“׳•׳. ׳׳”׳¨ ׳›׳›׳ ׳”׳׳₪׳©׳¨!</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳ ׳§׳•׳“׳•׳×: {score}</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳©׳™׳: {highScore}</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳©׳׳‘ {level}</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>ג³ {timeLeft}s</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>ג₪ן¸ {lives}</div>
        </div>
        <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 12 }}>׳׳¦׳: <span style={{ fontWeight: 800, color: 'var(--primary)', fontSize: 20 }}>{target}</span></div>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(4, numbers.length)}, 1fr)`, gap: 10, maxWidth: 400, margin: '0 auto', transition: 'border-color 0.2s', border: `3px solid ${flash === 'good' ? 'rgba(0,200,83,0.6)' : flash === 'bad' ? 'rgba(255,71,87,0.6)' : 'transparent'}`, borderRadius: 16, padding: 16 }}>
          {numbers.map((n, i) => (
            <button
              key={`${n}-${i}`}
              onClick={() => clickNum(n)}
              style={{
                aspectRatio: '1', borderRadius: 14, border: '1px solid var(--border)',
                background: 'var(--surface-elevated)', color: 'var(--text)',
                fontSize: 22, fontWeight: 800, cursor: 'pointer',
                transition: 'transform 0.1s', display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
              onMouseDown={e => e.currentTarget.style.transform = 'scale(0.95)'}
              onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              {n}
            </button>
          ))}
        </div>
        {phase === 'idle' && (
          <>
            <BrainTip />
            <div style={{ marginTop: 24 }}>
              <button className="hero-cta" onClick={startGame}>׳”׳×׳—׳ ׳׳©׳—׳§</button>
            </div>
          </>
        )}
        {phase === 'gameover' && (
          <div style={{ marginTop: 24 }}>
            <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>נ ׳¡׳•׳£ ׳”׳׳©׳—׳§</h2>
            <p style={{ fontSize: 18, marginBottom: 16 }}>׳ ׳§׳•׳“׳•׳×: {score} | ׳©׳׳‘: {level}</p>
            <button className="hero-cta" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
          </div>
        )}
      </div>

      {/* BRAIN SCIENCE SECTION */}
      <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳׳”׳™׳¨׳•׳×</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳׳©׳—׳§ ׳׳¡׳₪׳¨׳™׳ ׳׳”׳™׳¨ ׳׳׳׳ ׳‘׳׳•׳—</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳–׳™׳”׳•׳™ ׳׳¡׳₪׳¨׳™׳ ׳׳”׳™׳¨ ׳“׳•׳¨׳© ׳¢׳™׳‘׳•׳“ ׳•׳™׳–׳•׳׳׳™, ׳”׳©׳•׳•׳׳” ׳׳ ׳˜׳׳™׳×, ׳•׳×׳’׳•׳‘׳” ׳׳•׳˜׳•׳¨׳™׳× ג€” ׳”׳›׳ ׳‘׳§׳¦׳‘ ׳׳”׳™׳¨</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { title: 'Number Sense', desc: '׳”׳׳•׳— ׳׳¦׳•׳™׳“ ׳‘-ANS (Approximate Number System) ׳׳׳™׳“׳”. ׳–׳™׳”׳•׳™ ׳›׳׳•׳™׳•׳× ׳”׳•׳ ׳׳‘׳•׳׳•׳¦׳™׳•׳ ׳™ ג€” ׳¢׳•׳–׳¨ ׳׳©׳¨׳•׳“ ׳•׳׳§׳‘׳ ׳”׳—׳׳˜׳•׳×.', icon: 'נ”¢' },
            { title: 'Parietal Cortex', desc: '׳”׳§׳׳™׳₪׳” ׳”׳₪׳¨׳™׳׳˜׳׳™׳× (IPS) ׳׳¢׳‘׳“׳× ׳׳¡׳₪׳¨׳™׳ ׳•׳›׳׳•׳™׳•׳×. ׳›׳›׳ ׳©׳׳×׳” ׳׳©׳—׳§ ׳™׳•׳×׳¨ ג€” ׳›׳ ׳”׳׳–׳•׳¨ ׳”׳–׳” ׳ ׳¢׳©׳” ׳׳”׳™׳¨ ׳•׳™׳¢׳™׳ ׳™׳•׳×׳¨.', icon: 'נ§®' },
            { title: 'Speed Pressure', desc: '׳׳—׳¥ ׳–׳׳ ׳׳’׳‘׳™׳¨ ׳ ׳•׳¨׳׳“׳¨׳ ׳׳™׳ ג€” ׳׳׳™׳¥ ׳׳× ׳”׳׳•׳— ׳׳ ׳׳₪׳—׳™׳× ׳“׳™׳•׳§. ׳”׳׳•׳— ׳׳•׳׳“ "׳׳ ׳”׳" ׳׳× ׳”׳׳×׳— ׳‘׳™׳ ׳׳”׳™׳¨׳•׳× ׳׳“׳™׳•׳§.', icon: 'ג±ן¸' },
            { title: 'Visual Scanning', desc: '׳”׳׳•׳— "׳¡׳•׳¨׳§" ׳׳× ׳”׳׳¡׳ ׳׳׳¡׳₪׳¨ ׳”׳ ׳›׳•׳. ׳׳™׳׳•׳ ׳׳©׳₪׳¨ ׳׳× ׳׳”׳™׳¨׳•׳× ׳”׳¡׳¨׳™׳§׳” ׳”׳•׳•׳™׳–׳•׳׳׳™׳× ג€” ׳™׳›׳•׳׳× ׳§׳¨׳™׳˜׳™׳× ׳‘׳›׳ ׳×׳—׳•׳׳™ ׳”׳—׳™׳™׳.', icon: 'נ‘ן¸' },
            { title: 'Motor Response', desc: '׳׳—׳™׳¦׳” ׳¢׳ ׳”׳׳¡׳₪׳¨ ׳”׳ ׳›׳•׳ = ׳—׳™׳‘׳•׳¨ ׳‘׳™׳ ׳§׳׳™׳₪׳× ׳”׳¨׳׳™׳™׳” ׳׳§׳•׳¨׳˜׳§׳¡ ׳”׳׳•׳˜׳•׳¨׳™. ׳”׳׳•׳— "׳׳§׳¦׳¨" ׳׳× ׳”׳׳¡׳׳•׳ ׳¢׳ ׳׳™׳׳•׳.', icon: 'נ‘†' },
            { title: 'Working Memory', desc: '׳”׳׳•׳— ׳¦׳¨׳™׳ "׳׳©׳׳•׳¨" ׳׳× ׳”׳™׳¢׳“ (׳”׳׳¡׳₪׳¨ ׳”׳ ׳•׳›׳—׳™) ׳×׳•׳ ׳›׳“׳™ ׳—׳™׳₪׳•׳©. ׳–׳” ׳׳™׳׳•׳ ׳›׳₪׳•׳ ג€” ׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳” + ׳¢׳™׳‘׳•׳“ ׳•׳™׳–׳•׳׳׳™.', icon: 'נ’¾' },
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
