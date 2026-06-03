import { useEffect, useRef, useState } from 'react'
import { useAudio } from '../hooks/useAudio'
import BrainTip from '../components/BrainTip'

const COLORS = ['#FF5252', '#448AFF', '#69F0AE', '#FFD740', '#E040FB']

export default function PatternSequenceGame() {
  const { play } = useAudio()
  const [phase, setPhase] = useState('idle')
  const [sequence, setSequence] = useState([])
  const [playerInput, setPlayerInput] = useState([])
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(() => { try { return Number(localStorage.getItem('da_pattern_high')) || 0 } catch { return 0 } })
  const [activeIdx, setActiveIdx] = useState(null)
  const [level, setLevel] = useState(1)
  const [lives, setLives] = useState(3)
  const busyRef = useRef(false)

  const startGame = () => {
    play('click')
    setScore(0)
    setLevel(1)
    setLives(3)
    setSequence([Math.floor(Math.random() * COLORS.length)])
    setPlayerInput([])
    setPhase('show')
  }

  const showSequence = async (seq) => {
    busyRef.current = true
    for (let i = 0; i < seq.length; i++) {
      await new Promise(r => setTimeout(r, 300))
      setActiveIdx(seq[i])
      play('click')
      await new Promise(r => setTimeout(r, 400))
      setActiveIdx(null)
    }
    busyRef.current = false
    setPhase('input')
    setPlayerInput([])
  }

  useEffect(() => {
    if (phase === 'show' && sequence.length > 0) {
      showSequence(sequence)
    }
  }, [phase, sequence])

  const clickColor = (idx) => {
    if (phase !== 'input' || busyRef.current) return
    setActiveIdx(idx)
    setTimeout(() => setActiveIdx(null), 200)
    play('pop')
    const nextInput = [...playerInput, idx]
    setPlayerInput(nextInput)
    if (sequence[nextInput.length - 1] !== idx) {
      play('error')
      setLives(l => {
        const next = l - 1
        if (next <= 0) {
          setPhase('gameover')
          setScore(s => { if (s > highScore) { setHighScore(s); try { localStorage.setItem('da_pattern_high', String(s)) } catch {} } return s })
        } else {
          setPhase('show')
        }
        return next
      })
      return
    }
    if (nextInput.length === sequence.length) {
      setScore(s => s + level * 10)
      const nextLevel = level + 1
      setLevel(nextLevel)
      const nextSeq = [...sequence, Math.floor(Math.random() * COLORS.length)]
      setSequence(nextSeq)
      setPhase('show')
    }
  }

  return (
    <div className="game-page">
      <div className="game-container" style={{ maxWidth: 400, margin: '0 auto', padding: '120px 20px 60px', textAlign: 'center' }}>
        <h1 className="game-title" style={{ fontSize: 'clamp(26px, 5vw, 38px)', fontWeight: 800, marginBottom: 8 }}>נµ ׳¡׳“׳¨ ׳¦׳‘׳¢׳™׳</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>׳—׳–׳•׳¨ ׳¢׳ ׳”׳¡׳“׳¨ ׳”׳¦׳‘׳¢׳™׳. ׳›׳ ׳©׳׳‘ ׳׳•׳¡׳™׳£ ׳¦׳‘׳¢ ׳׳—׳“.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳ ׳§׳•׳“׳•׳×: {score}</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳©׳™׳: {highScore}</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳©׳׳‘: {level}</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>ג₪ן¸ {lives}</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, maxWidth: 300, margin: '0 auto' }}>
          {COLORS.map((c, i) => (
            <button
              key={i}
              onClick={() => clickColor(i)}
              disabled={phase !== 'input'}
              style={{
                aspectRatio: '1', borderRadius: '50%', border: '3px solid var(--border)',
                background: c, cursor: phase === 'input' ? 'pointer' : 'default',
                transform: activeIdx === i ? 'scale(1.15)' : 'scale(1)',
                transition: 'transform 0.15s, box-shadow 0.15s',
                boxShadow: activeIdx === i ? `0 0 30px ${c}` : 'none',
                opacity: phase === 'idle' ? 0.5 : 1,
              }}
            />
          ))}
        </div>
        <div style={{ marginTop: 16, fontSize: 14, color: 'var(--text-secondary)', minHeight: 22 }}>
          {phase === 'show' && <span>נ‘€ ׳¦׳₪׳” ׳‘׳¡׳“׳¨...</span>}
          {phase === 'input' && <span>נ‘† ׳—׳–׳•׳¨ ׳¢׳ ׳”׳¡׳“׳¨</span>}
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
          <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳¡׳“׳¨</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳׳©׳—׳§ ׳¨׳¦׳£ ׳¦׳‘׳¢׳™׳ ׳׳׳׳ ׳‘׳׳•׳—</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳—׳–׳¨׳” ׳¢׳ ׳¨׳¦׳£ ׳¦׳‘׳¢׳™׳ ׳“׳•׳¨׳©׳× ׳–׳™׳›׳¨׳•׳ ׳¡׳“׳¨׳×׳™, ׳§׳©׳‘, ׳•׳×׳™׳׳•׳ ׳—׳–׳•׳×׳™-׳׳•׳˜׳•׳¨׳™</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { title: 'Serial Order Memory', desc: '׳”׳׳•׳— ׳©׳•׳׳¨ ׳׳ ׳¨׳§ "׳׳”" ׳׳׳ ׳’׳ "׳‘׳׳™׳–׳” ׳¡׳“׳¨". ׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ + PFC ׳¢׳•׳‘׳“׳™׳ ׳‘׳™׳—׳“ ׳›׳“׳™ ׳׳§׳•׳“׳“ ׳¨׳¦׳₪׳™׳.', icon: 'נ“' },
            { title: 'Visual Cortex', desc: '׳›׳ ׳¦׳‘׳¢ ׳׳•׳₪׳¢׳ ׳‘׳§׳•׳¨׳˜׳§׳¡ ׳”׳¨׳׳™׳™׳×׳™ (V4). ׳”׳׳•׳— ׳׳•׳׳“ ׳׳§׳©׳¨ ׳¦׳‘׳¢׳™׳ ׳¢׳ ׳׳™׳§׳•׳׳™׳ ׳•׳¦׳׳™׳׳™׳.', icon: 'נ‘ן¸' },
            { title: 'Chunking', desc: '׳©׳—׳§׳ ׳™׳ ׳׳ ׳•׳¡׳™׳ "׳׳§׳‘׳¦׳™׳" ׳¨׳¦׳₪׳™׳ ג€” 1-2-3 ׳”׳•׳₪׳ ׳"׳׳“׳•׳-׳›׳—׳•׳-׳™׳¨׳•׳§". Chunking ׳׳›׳₪׳™׳ ׳׳× ׳§׳™׳‘׳•׳׳× ׳”׳–׳™׳›׳¨׳•׳.', icon: 'נ§©' },
            { title: 'Auditory-Visual', desc: '׳׳ ׳™׳© ׳¦׳׳™׳׳™׳ ג€” ׳”׳׳•׳— ׳׳—׳‘׳¨ ׳‘׳™׳ ׳©׳׳™׳¢׳” ׳׳¨׳׳™׳™׳”. Multi-sensory integration = ׳–׳™׳›׳¨׳•׳ ׳—׳–׳§ ׳™׳•׳×׳¨.', icon: 'נ”—' },
            { title: 'Motor Program', desc: '׳׳—׳™׳¦׳•׳× ׳—׳•׳–׳¨׳•׳× ׳™׳•׳¦׳¨׳•׳× "׳×׳•׳›׳ ׳™׳× ׳׳•׳˜׳•׳¨׳™׳×" ׳‘-basal ganglia. ׳”׳׳•׳— "׳¨׳¥" ׳¢׳ ׳׳•׳˜׳•׳׳˜.', icon: 'ג™ן¸' },
            { title: 'Cognitive Load', desc: '׳›׳›׳ ׳©׳”׳¨׳¦׳£ ׳׳¨׳•׳ ׳™׳•׳×׳¨ ג€” ׳›׳ ׳”-PFC ׳¢׳•׳‘׳“ ׳§׳©׳” ׳™׳•׳×׳¨. ׳׳™׳׳•׳ ׳׳’׳‘׳™׳¨ ׳׳× ׳§׳™׳‘׳•׳׳× ׳–׳™׳›׳¨׳•׳ ׳”׳¢׳‘׳•׳“׳”.', icon: 'נ§ ' },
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
