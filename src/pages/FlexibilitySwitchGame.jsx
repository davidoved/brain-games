import { useEffect, useRef, useState } from 'react'
import { useAudio } from '../hooks/useAudio'
import BrainTip from '../components/BrainTip'

const SHAPES = ['ג—', 'ג– ', 'ג–²', 'ג˜…']
const COLORS = ['#EF5350', '#42A5F5', '#66BB6A', '#FFA726']

export default function FlexibilitySwitchGame() {
  const { play } = useAudio()
  const [phase, setPhase] = useState('idle')
  const [rule, setRule] = useState('shape')
  const [targetShape, setTargetShape] = useState(0)
  const [targetColor, setTargetColor] = useState(0)
  const [items, setItems] = useState([])
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(60)
  const [combo, setCombo] = useState(0)
  const timerRef = useRef(null)
  const switchRef = useRef(null)

  const generateItems = () => {
    return Array.from({ length: 4 }, () => ({
      shape: Math.floor(Math.random() * SHAPES.length),
      color: Math.floor(Math.random() * COLORS.length),
    }))
  }

  const startGame = () => {
    setScore(0)
    setCombo(0)
    setTimeLeft(60)
    setRule('shape')
    setTargetShape(Math.floor(Math.random() * SHAPES.length))
    setTargetColor(Math.floor(Math.random() * COLORS.length))
    setItems(generateItems())
    setPhase('playing')
    play('click')
    timerRef.current = setInterval(() => {
      setTimeLeft(t => { if (t <= 1) { clearInterval(timerRef.current); setPhase('done'); return 0 } return t - 1 })
    }, 1000)
    switchRef.current = setInterval(() => {
      setRule(r => {
        const next = Math.random() > 0.5 ? 'shape' : 'color'
        if (next === 'shape') setTargetShape(Math.floor(Math.random() * SHAPES.length))
        else setTargetColor(Math.floor(Math.random() * COLORS.length))
        setItems(generateItems())
        return next
      })
    }, 4000)
  }

  const clickItem = (idx) => {
    if (phase !== 'playing') return
    const item = items[idx]
    const isMatch = rule === 'shape' ? item.shape === targetShape : item.color === targetColor
    if (isMatch) {
      play('pop')
      setCombo(c => c + 1)
      setScore(s => s + 10 + combo * 2)
      setItems(generateItems())
    } else {
      play('error')
      setCombo(0)
    }
  }

  useEffect(() => { return () => { clearInterval(timerRef.current); clearInterval(switchRef.current) } }, [])

  return (
    <div className="game-page">
      <div className="game-container" style={{ maxWidth: 480, margin: '0 auto', padding: '120px 20px 60px', textAlign: 'center' }}>
        <h1 className="game-title" style={{ fontSize: 'clamp(26px, 5vw, 38px)', fontWeight: 800, marginBottom: 8 }}>נ”„ ׳’׳׳™׳©׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>׳׳—׳¥ ׳¢׳ ׳”׳¦׳•׳¨׳”/׳¦׳‘׳¢ ׳”׳ ׳›׳•׳ ׳׳₪׳™ ׳”׳›׳׳ ׳”׳׳×׳—׳׳£ ׳›׳ 4 ׳©׳ ׳™׳•׳×.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳ ׳§׳•׳“׳•׳×: {score}</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>ג³ {timeLeft}s</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳§׳•׳׳‘׳•: {combo}</div>
        </div>
        {phase === 'idle' && (
          <>
            <BrainTip />
            <button className="hero-cta" onClick={startGame}>׳”׳×׳—׳</button>
          </>
        )}
        {phase === 'playing' && (
          <>
            <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 12, padding: '8px 16px', borderRadius: 12, background: rule === 'shape' ? 'rgba(102,187,106,0.2)' : 'rgba(66,165,245,0.2)', display: 'inline-block' }}>
              {rule === 'shape' ? `׳׳¦׳: ${SHAPES[targetShape]}` : `׳׳¦׳ ׳¦׳‘׳¢: ${COLORS[targetColor] === '#EF5350' ? '׳׳“׳•׳' : COLORS[targetColor] === '#42A5F5' ? '׳›׳—׳•׳' : COLORS[targetColor] === '#66BB6A' ? '׳™׳¨׳•׳§' : '׳›׳×׳•׳'}`}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16, maxWidth: 300, margin: '20px auto' }}>
              {items.map((item, i) => (
                <button key={i} onClick={() => clickItem(i)} style={{
                  aspectRatio: '1', borderRadius: 16, border: '2px solid var(--border)',
                  background: 'var(--surface-elevated)', fontSize: 40, cursor: 'pointer',
                  color: COLORS[item.color], display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {SHAPES[item.shape]}
                </button>
              ))}
            </div>
          </>
        )}
        {phase === 'done' && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>נ ׳¡׳™׳™׳׳×!</h2>
            <p style={{ fontSize: 18, marginBottom: 16 }}>׳ ׳§׳•׳“׳•׳×: {score} | ׳§׳•׳׳‘׳• ׳׳§׳¡: {combo}</p>
            <button className="hero-cta" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
          </div>
        )}
      </div>

      {/* BRAIN SCIENCE SECTION */}
      <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳’׳׳™׳©׳•׳×</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳׳©׳—׳§ ׳”׳’׳׳™׳©׳•׳× ׳”׳׳ ׳˜׳׳™׳× ׳׳׳׳ ׳‘׳׳•׳—</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳׳¢׳‘׳¨ ׳‘׳™׳ ׳›׳׳׳™׳ ׳“׳•׳¨׳© "reset" ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ ג€” ׳”׳׳•׳— ׳¦׳¨׳™׳ "׳׳׳—׳•׳§" ׳׳× ׳”׳›׳׳ ׳”׳™׳©׳ ׳•"׳׳˜׳¢׳•׳" ׳—׳“׳©</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { title: 'Task Switching', desc: '׳׳¢׳‘׳¨ ׳‘׳™׳ ׳׳©׳™׳׳•׳× (task switching) ׳“׳•׳¨׳© "inhibition" ׳©׳ ׳”׳›׳׳ ׳”׳§׳•׳“׳ ׳•"activation" ׳©׳ ׳”׳—׳“׳©. ׳–׳• "׳”׳₪׳¡׳§׳”" ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳× ׳©׳׳׳˜׳” ׳׳× ׳”׳׳•׳—.', icon: 'נ”„' },
            { title: 'Cognitive Flexibility', desc: '׳”-PFC ׳׳ ׳”׳ ׳׳× ׳”-switching. ׳׳ ׳©׳™׳ ׳¢׳ PFC ׳—׳–׳§ ׳™׳›׳•׳׳™׳ "׳׳§׳₪׳•׳¥" ׳‘׳™׳ ׳›׳׳׳™׳ ׳׳”׳¨ ׳™׳•׳×׳¨. ׳׳™׳׳•׳ ׳׳©׳₪׳¨ ׳׳× ׳”׳׳”׳™׳¨׳•׳×.', icon: 'נ§ ' },
            { title: 'Switch Cost', desc: '׳׳›׳ ׳׳¢׳‘׳¨ ׳™׳© "׳¢׳׳•׳×" ג€” 200-300ms ׳©׳ ׳”׳׳˜׳”. ׳–׳” ׳‘׳™׳•׳׳•׳’׳™. ׳׳‘׳ ׳׳™׳׳•׳ ׳׳§׳˜׳™׳ ׳׳× ׳”׳¢׳׳•׳×. ׳”׳׳•׳— ׳ ׳¢׳©׳” "׳–׳¨׳™׳–" ׳™׳•׳×׳¨.', icon: 'ג±ן¸' },
            { title: 'Rule Representation', desc: '׳”׳׳•׳— "׳׳™׳™׳¦׳’" ׳›׳׳׳™׳ ׳‘-PFC. ׳›׳©׳”׳›׳׳ ׳׳©׳×׳ ׳” ג€” ׳”׳™׳™׳¦׳•׳’ ׳¦׳¨׳™׳ ׳׳”׳×׳¢׳“׳›׳. ׳–׳” ׳›׳׳• "׳׳©׳ ׳•׳× ׳×׳•׳›׳ ׳”" ׳×׳•׳ ׳›׳“׳™ ׳¨׳™׳¦׳”.', icon: 'נ’»' },
            { title: 'Dopamine and Switching', desc: '׳×׳©׳•׳‘׳•׳× ׳ ׳›׳•׳ ׳•׳× ׳׳©׳—׳¨׳¨׳•׳× ׳“׳•׳₪׳׳™׳ ג€” ׳”׳׳•׳— "׳׳•׳׳“" ׳©׳”-switching ׳׳•׳¢׳™׳. ׳–׳” ׳׳—׳–׳§ ׳׳× ׳”׳’׳׳™׳©׳•׳× ׳”׳׳ ׳˜׳׳™׳× ׳׳׳•׳¨׳ ׳–׳׳.', icon: 'נ¯' },
            { title: 'Executive Function', desc: '׳’׳׳™׳©׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳× = ׳׳—׳“ ׳-3 ׳”׳¢׳׳•׳“׳™׳ ׳©׳ ׳”׳₪׳•׳ ׳§׳¦׳™׳” ׳”׳‘׳™׳¦׳•׳¢׳™׳× (׳™׳—׳“ ׳¢׳ ׳¢׳‘׳•׳“׳” ׳–׳™׳›׳¨׳•׳ ׳• inhibitory control). ׳׳™׳׳•׳ ׳׳©׳₪׳¨ ׳׳× ׳›׳ ׳”׳©׳׳•׳©׳”.', icon: 'נ“' },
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
