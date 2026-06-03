import { useEffect, useRef, useState } from 'react'
import { useAudio } from '../hooks/useAudio'
import BrainTip from '../components/BrainTip'

const SHAPES = ['L', 'T', 'Z', 'N']

function generateShape(type) {
  const blocks = {
    L: [[0,0],[1,0],[2,0],[2,1]],
    T: [[0,0],[0,1],[0,2],[1,1]],
    Z: [[0,0],[0,1],[1,1],[1,2]],
    N: [[0,1],[1,0],[1,1],[2,0]],
  }
  return blocks[type]
}

function rotate(coords, times) {
  let r = coords
  for (let i = 0; i < times; i++) {
    r = r.map(([x, y]) => [y, -x])
  }
  const minX = Math.min(...r.map(p => p[0]))
  const minY = Math.min(...r.map(p => p[1]))
  return r.map(([x, y]) => [x - minX, y - minY])
}

function shapeKey(coords) {
  return coords.map(p => p.join(',')).sort().join('|')
}

export default function MentalRotationGame() {
  const { play } = useAudio()
  const [phase, setPhase] = useState('idle')
  const [type, setType] = useState('L')
  const [targetRot, setTargetRot] = useState(0)
  const [opts, setOpts] = useState([])
  const [score, setScore] = useState(0)
  const [round, setRound] = useState(0)
  const [timeLeft, setTimeLeft] = useState(60)
  const timerRef = useRef(null)

  const startGame = () => {
    setScore(0)
    setRound(0)
    setTimeLeft(60)
    nextRound(0)
    setPhase('playing')
    timerRef.current = setInterval(() => {
      setTimeLeft(t => { if (t <= 1) { clearInterval(timerRef.current); setPhase('done'); return 0 } return t - 1 })
    }, 1000)
  }

  const nextRound = (r) => {
    const t = SHAPES[Math.floor(Math.random() * SHAPES.length)]
    const tr = Math.floor(Math.random() * 4)
    const base = generateShape(t)
    const target = rotate(base, tr)
    const targetK = shapeKey(target)
    const distractors = []
    while (distractors.length < 3) {
      const d = rotate(base, Math.floor(Math.random() * 4))
      const dk = shapeKey(d)
      if (dk !== targetK && !distractors.some(x => shapeKey(x) === dk)) distractors.push(d)
    }
    const all = [{ coords: target, correct: true }, ...distractors.map(c => ({ coords: c, correct: false }))]
    all.sort(() => Math.random() - 0.5)
    setType(t)
    setTargetRot(tr)
    setOpts(all)
    setRound(r + 1)
  }

  const clickOpt = (idx) => {
    if (phase !== 'playing') return
    if (opts[idx].correct) {
      play('pop')
      setScore(s => s + 15)
      nextRound(round)
    } else {
      play('error')
      setScore(s => Math.max(0, s - 5))
    }
  }

  useEffect(() => { return () => clearInterval(timerRef.current) }, [])

  const cellSize = 40
  const renderShape = (coords) => {
    const maxX = Math.max(...coords.map(p => p[0]))
    const maxY = Math.max(...coords.map(p => p[1]))
    return (
      <svg width={(maxX + 1) * cellSize} height={(maxY + 1) * cellSize} style={{ display: 'block', margin: '0 auto' }}>
        {coords.map(([x, y], i) => (
          <rect key={i} x={x * cellSize + 2} y={y * cellSize + 2} width={cellSize - 4} height={cellSize - 4} rx={6} fill="var(--primary)" />
        ))}
      </svg>
    )
  }

  return (
    <div className="game-page">
      <div className="game-container" style={{ maxWidth: 480, margin: '0 auto', padding: '120px 20px 60px', textAlign: 'center' }}>
        <h1 className="game-title" style={{ fontSize: 'clamp(26px, 5vw, 38px)', fontWeight: 800, marginBottom: 8 }}>נ”„ ׳¡׳™׳‘׳•׳‘ ׳׳ ׳˜׳׳™</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>׳׳¦׳ ׳׳× ׳”׳¦׳•׳¨׳” ׳”׳׳¡׳•׳׳ ׳× ׳׳—׳¨׳™ ׳¡׳™׳‘׳•׳‘.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳ ׳§׳•׳“׳•׳×: {score}</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>ג³ {timeLeft}s</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳¡׳‘׳‘: {round}</div>
        </div>
        {phase === 'idle' && (
          <>
            <BrainTip />
            <button className="hero-cta" onClick={startGame}>׳”׳×׳—׳</button>
          </>
        )}
        {phase === 'playing' && (
          <>
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 8 }}>׳¡׳•׳‘׳‘ ׳׳× {type} ׳‘-{targetRot * 90}ֲ°</div>
              <div className="glass" style={{ padding: 16, borderRadius: 16, display: 'inline-block' }}>
                {renderShape(rotate(generateShape(type), targetRot))}
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, maxWidth: 340, margin: '0 auto' }}>
              {opts.map((opt, i) => (
                <button key={i} onClick={() => clickOpt(i)} className="glass" style={{ padding: 12, borderRadius: 14, cursor: 'pointer', border: '2px solid var(--border)', background: 'var(--surface-elevated)' }}>
                  {renderShape(opt.coords)}
                </button>
              ))}
            </div>
          </>
        )}
        {phase === 'done' && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>נ ׳¡׳™׳™׳׳×!</h2>
            <p style={{ fontSize: 18, marginBottom: 16 }}>׳ ׳§׳•׳“׳•׳×: {score} | ׳¡׳‘׳‘׳™׳: {round - 1}</p>
            <button className="hero-cta" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
          </div>
        )}
      </div>

      {/* BRAIN SCIENCE SECTION */}
      <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳¡׳™׳‘׳•׳‘</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳¡׳™׳‘׳•׳‘ ׳׳ ׳˜׳׳™ ׳׳׳׳ ׳‘׳׳•׳—</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳¡׳™׳‘׳•׳‘ ׳¦׳•׳¨׳•׳× ׳‘׳׳¨׳—׳‘ ׳“׳•׳¨׳© ׳¢׳™׳‘׳•׳“ ׳•׳™׳–׳•׳׳׳™ ׳׳¨׳—׳‘׳™, ׳–׳™׳›׳¨׳•׳ ׳×׳׳×-׳׳׳“׳™, ׳•׳“׳׳™׳•׳ ׳׳•׳˜׳•׳¨׳™ ג€” ׳›׳ ׳”׳“׳¨׳ ׳׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳₪׳¨׳™׳׳˜׳׳™ ׳-PFC</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { title: 'Parietal Cortex', desc: '׳”׳§׳׳™׳₪׳” ׳”׳₪׳¨׳™׳׳˜׳׳™׳× ׳׳¢׳‘׳“׳× ׳׳¨׳—׳‘ ׳×׳׳×-׳׳׳“׳™. ׳›׳©׳׳×׳” "׳׳¡׳•׳‘׳‘" ׳¦׳•׳¨׳” ׳‘׳׳—׳©׳‘׳” ג€” ׳”׳₪׳¨׳™׳׳˜׳׳™׳× ׳׳—׳©׳‘׳× ׳׳× ׳”׳˜׳¨׳ ׳¡׳₪׳•׳¨׳׳¦׳™׳”.', icon: 'נ“' },
            { title: 'Mental Imagery', desc: '׳“׳׳™׳•׳ ׳׳ ׳˜׳׳™ = ׳™׳›׳•׳׳× "׳׳¨׳׳•׳×" ׳“׳‘׳¨׳™׳ ׳‘׳¢׳™׳ ׳™׳™׳ ׳₪׳ ׳™׳׳™׳•׳×. ׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳¨׳׳™׳™׳×׳™ ׳׳•׳₪׳¢׳ ׳’׳ ׳›׳©׳”׳¢׳™׳ ׳™׳™׳ ׳¡׳’׳•׳¨׳•׳×!', icon: 'נ‘ן¸' },
            { title: 'Object Constancy', desc: '׳”׳׳•׳— "׳™׳•׳“׳¢" ׳©׳׳•׳‘׳™׳™׳§׳˜ ׳ ׳©׳׳¨ ׳׳•׳×׳• ׳“׳‘׳¨ ׳’׳ ׳׳ ׳”׳•׳ ׳׳¡׳•׳‘׳‘. ׳–׳• ׳™׳›׳•׳׳× ׳‘׳¡׳™׳¡׳™׳× ׳©׳ ׳×׳₪׳™׳¡׳” ג€” ׳׳×׳₪׳×׳—׳× ׳›׳‘׳¨ ׳‘׳™׳ ׳§׳•׳×.', icon: 'נ”„' },
            { title: 'Spatial Reasoning', desc: '׳¡׳™׳‘׳•׳‘ ׳׳ ׳˜׳׳™ = ׳—׳™׳©׳•׳‘ ׳’׳™׳׳•׳׳˜׳¨׳™ ׳‘׳׳•׳—. ׳”-PFC ׳׳ ׳”׳ ׳׳× ׳”׳׳•׳’׳™׳§׳”; ׳”׳₪׳¨׳™׳׳˜׳׳™׳× ׳׳—׳©׳‘׳× ׳׳× ׳”׳׳¨׳—׳‘.', icon: 'נ§ ' },
            { title: 'Gender Differences', desc: '׳׳—׳§׳¨׳™׳ ׳׳¨׳׳™׳ ׳©׳’׳‘׳¨׳™׳ ׳׳׳•׳¦׳¢׳™׳ ׳׳¡׳×׳™׳™׳’׳™׳ ׳˜׳•׳‘ ׳™׳•׳×׳¨ ׳‘׳¡׳™׳‘׳•׳‘ ׳׳ ׳˜׳׳™ (׳˜׳¡׳˜׳•׳¡׳˜׳¨׳•׳ ׳׳©׳₪׳™׳¢). ׳׳‘׳: ׳׳™׳׳•׳ ׳׳•׳—׳™ ׳׳‘׳˜׳ ׳׳× ׳”׳”׳‘׳“׳!', icon: 'ג–ן¸' },
            { title: 'STEM & IQ', desc: '׳¡׳™׳‘׳•׳‘ ׳׳ ׳˜׳׳™ ׳”׳•׳ ׳׳ ׳‘׳ ׳—׳–׳§ ׳©׳ ׳”׳¦׳׳—׳” ׳‘׳׳“׳¢׳™׳, ׳”׳ ׳“׳¡׳” ׳•׳׳×׳׳˜׳™׳§׳”. ׳׳™׳׳•׳ ׳׳©׳₪׳¨ ׳׳ ׳¨׳§ ׳׳× ׳”׳׳©׳—׳§ ג€” ׳׳׳ ׳’׳ ׳׳× ׳”׳׳׳™׳“׳”.', icon: 'נ“' },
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
