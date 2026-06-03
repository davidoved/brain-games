import { useState, useCallback, useRef, useEffect } from 'react'
import { useUser } from '../context/UserContext'
import { useKeyboardRestart } from '../hooks/useEffects'
import ShareResult from '../components/ShareResult'
import BrainTip from '../components/BrainTip'

const COLORS = [
  { id: 0, color: '#FF6B35', glow: 'rgba(255,107,53,0.5)', name: '׳›׳×׳•׳' },
  { id: 1, color: '#00B8D4', glow: 'rgba(0,184,212,0.5)', name: '׳˜׳•׳¨׳§׳™׳–' },
  { id: 2, color: '#7C4DFF', glow: 'rgba(124,77,255,0.5)', name: '׳¡׳’׳•׳' },
  { id: 3, color: '#00C853', glow: 'rgba(0,200,83,0.5)', name: '׳™׳¨׳•׳§' },
]

function SequenceGame() {
  const { addPoints } = useUser()
  const [sequence, setSequence] = useState([])
  const [playerIndex, setPlayerIndex] = useState(0)
  const [phase, setPhase] = useState('idle')
  const [activeColor, setActiveColor] = useState(null)
  const [level, setLevel] = useState(1)
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(() => Number.parseInt(localStorage.getItem('sequenceHighScore')) || 0)
  const [showing, setShowing] = useState(false)
  const timeoutRef = useRef(null)
  const timeoutsRef = useRef([])
  const mountedRef = useRef(true)

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      timeoutsRef.current.forEach(clearTimeout)
      timeoutsRef.current = []
      clearTimeout(timeoutRef.current)
    }
  }, [])

  const safeSetState = useCallback((setter) => {
    if (mountedRef.current) setter()
  }, [])

  const playTone = useCallback((freq, duration = 200) => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.frequency.value = freq
      osc.type = 'sine'
      gain.gain.setValueAtTime(0.15, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration / 1000)
      osc.start()
      osc.stop(ctx.currentTime + duration / 1000)
    } catch { /* ignore audio errors */ }
  }, [])

  const flashColor = useCallback((colorId, duration = 400) => {
    safeSetState(() => setActiveColor(colorId))
    playTone(300 + colorId * 150, duration)
    timeoutRef.current = setTimeout(() => safeSetState(() => setActiveColor(null)), duration)
  }, [playTone, safeSetState])

  const showSequence = useCallback(async (seq) => {
    safeSetState(() => setShowing(true))
    safeSetState(() => setPhase('watch'))
    for (let i = 0; i < seq.length; i++) {
      if (!mountedRef.current) return
      await new Promise(r => setTimeout(r, 600))
      if (!mountedRef.current) return
      flashColor(seq[i], 350)
      await new Promise(r => setTimeout(r, 350))
    }
    if (!mountedRef.current) return
    safeSetState(() => setShowing(false))
    safeSetState(() => setPhase('play'))
    safeSetState(() => setPlayerIndex(0))
  }, [flashColor, safeSetState])

  const startGame = useCallback(() => {
    const newSeq = [Math.floor(Math.random() * 4)]
    setSequence(newSeq)
    setLevel(1)
    setScore(0)
    setPhase('watch')
    const t = setTimeout(() => showSequence(newSeq), 500)
    timeoutsRef.current.push(t)
  }, [showSequence])
  useKeyboardRestart(startGame, phase)

  const handleColorClick = useCallback((colorId) => {
    if (phase !== 'play' || showing) return

    flashColor(colorId, 200)

    if (colorId === sequence[playerIndex]) {
      if (playerIndex + 1 === sequence.length) {
        const newScore = score + level * 10
        setScore(newScore)
        if (newScore > highScore) {
          setHighScore(newScore)
          localStorage.setItem('sequenceHighScore', newScore.toString())
        }
        const nextSeq = [...sequence, Math.floor(Math.random() * 4)]
        setSequence(nextSeq)
        setLevel(l => l + 1)
        setPhase('watch')
        const t = setTimeout(() => showSequence(nextSeq), 800)
        timeoutsRef.current.push(t)
      } else {
        setPlayerIndex(i => i + 1)
      }
    } else {
      const pts = Math.max(1, Math.floor(score / 5))
      addPoints(pts, 'sequence', score)
      setPhase('gameover')
      if (score >= 20) window.dispatchEvent(new CustomEvent('brain-confetti'))
      window.dispatchEvent(new CustomEvent('brain-toast', { detail: { message: `+${pts} ׳ ׳§׳•׳“׳•׳×!`, type: 'xp' } }))
      playTone(150, 500)
    }
  }, [phase, showing, sequence, playerIndex, score, level, highScore, flashColor, playTone, showSequence])

  return (
    <div className="game-ui-container">
      <div className="game-ui-header">
        <h2>׳–׳™׳›׳¨׳•׳ ׳¡׳“׳¨</h2>
        <p>׳—׳–׳•׳¨ ׳¢׳ ׳”׳¨׳¦׳£. ׳›׳›׳ ׳©׳×׳×׳§׳“׳ ג€” ׳”׳¨׳¦׳£ ׳™׳×׳׳¨׳.</p>
      </div>

      <div style={{ display: 'flex', gap: 16, marginBottom: 32, flexWrap: 'wrap', justifyContent: 'center' }}>
        <div style={{ background: 'var(--surface)', padding: '12px 24px', borderRadius: 14, border: '1px solid var(--border)', textAlign: 'center' }}>
          <p style={{ fontSize: 11, color: 'var(--text-secondary)' }}>׳©׳׳‘</p>
          <p style={{ fontSize: 22, fontWeight: 700, color: 'var(--primary)' }}>{level}</p>
        </div>
        <div style={{ background: 'var(--surface)', padding: '12px 24px', borderRadius: 14, border: '1px solid var(--border)', textAlign: 'center' }}>
          <p style={{ fontSize: 11, color: 'var(--text-secondary)' }}>׳ ׳§׳•׳“׳•׳×</p>
          <p style={{ fontSize: 22, fontWeight: 700, color: 'var(--accent)' }}>{score}</p>
        </div>
        <div style={{ background: 'var(--surface)', padding: '12px 24px', borderRadius: 14, border: '1px solid var(--border)', textAlign: 'center' }}>
          <p style={{ fontSize: 11, color: 'var(--text-secondary)' }}>׳©׳™׳</p>
          <p style={{ fontSize: 22, fontWeight: 700, color: 'var(--success)' }}>{highScore}</p>
        </div>
      </div>

      {phase === 'idle' && (
        <>
          <BrainTip />
          <button className="restart-btn" onClick={startGame} style={{ fontSize: 18, padding: '16px 48px' }}>
            ׳”׳×׳—׳ ׳׳©׳—׳§
          </button>
        </>
      )}

      {phase === 'gameover' && (
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 24, fontWeight: 700, color: '#ff8a80', marginBottom: 8 }}>׳˜׳¢׳•׳×!</p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>׳”׳’׳¢׳× ׳׳©׳׳‘ {level} ׳¢׳ {score} ׳ ׳§׳•׳“׳•׳×</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
            <ShareResult game="׳¡׳“׳¨׳•׳× ׳¦׳‘׳¢׳™׳" score={score} />
            <button className="restart-btn" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
          </div>
          <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-muted)' }}>
            ׳׳—׳¥ <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Space</kbd> ׳׳• <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Enter</kbd> ׳›׳“׳™ ׳׳©׳—׳§ ׳©׳•׳‘
          </div>
        </div>
      )}

      {(phase === 'watch' || phase === 'play') && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 12,
          width: 'min(320px, 80vw)',
          height: 'min(320px, 80vw)',
        }}>
          {COLORS.map(c => (
            <button
              key={c.id}
              onClick={() => handleColorClick(c.id)}
              disabled={phase === 'watch'}
              style={{
                borderRadius: 20,
                border: 'none',
                outline: 'none',
                cursor: phase === 'watch' ? 'default' : 'pointer',
                background: activeColor === c.id ? c.color : `${c.color}30`,
                boxShadow: activeColor === c.id ? `0 0 40px ${c.glow}` : 'none',
                transition: 'all 0.15s',
                transform: activeColor === c.id ? 'scale(0.95)' : 'scale(1)',
                opacity: phase === 'watch' ? 0.6 : 1,
              }}
            />
          ))}
        </div>
      )}

      {phase === 'watch' && (
        <p style={{ marginTop: 24, color: 'var(--text-secondary)', fontSize: 16 }}>׳©׳׳•׳¨ ׳¢׳ ׳”׳¨׳¦׳£...</p>
      )}
      {phase === 'play' && (
        <p style={{ marginTop: 24, color: 'var(--text-secondary)', fontSize: 16 }}>׳×׳•׳¨׳! ׳—׳–׳•׳¨ ׳¢׳ ׳”׳¨׳¦׳£</p>
      )}

      {/* BRAIN SCIENCE SECTION */}
      <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳¡׳“׳¨</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳–׳™׳›׳¨׳•׳ ׳¡׳“׳¨ ׳׳׳׳ ׳‘׳׳•׳—</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳—׳–׳¨׳” ׳¢׳ ׳¨׳¦׳£ ׳“׳•׳¨׳©׳× ׳©׳™׳׳•׳‘ ׳©׳ ׳–׳™׳›׳¨׳•׳ ׳§׳¦׳¨-׳˜׳•׳•׳—, ׳§׳©׳‘, ׳•׳×׳™׳׳•׳ ׳׳•׳˜׳•׳¨׳™</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { title: '׳–׳™׳›׳¨׳•׳ ׳§׳¦׳¨-׳˜׳•׳•׳—', desc: '׳”׳¨׳¦׳£ ׳ ׳©׳׳¨ ׳‘-phonological loop (׳׳ ׳׳“׳׳™׳™׳ ׳™׳ ׳¦׳׳™׳׳™׳) ׳׳• visuospatial sketchpad (׳׳ ׳׳“׳׳™׳™׳ ׳™׳ ׳׳™׳§׳•׳׳™׳). ׳©׳×׳™ ׳׳¢׳¨׳›׳•׳× ׳©׳•׳ ׳•׳×.', icon: 'נ’¾' },
            { title: 'Central Executive', desc: '׳”-Baddeley model: "׳׳ ׳”׳ ׳׳¨׳›׳–׳™" ׳׳₪׳§׳— ׳¢׳ ׳–׳™׳›׳¨׳•׳ ׳”׳¢׳‘׳•׳“׳”. ׳”׳•׳ ׳׳—׳׳™׳˜ ׳׳” ׳׳©׳׳•׳¨, ׳׳” ׳׳׳—׳•׳§, ׳•׳׳” ׳׳¢׳©׳•׳×.', icon: 'נ›ן¸' },
            { title: '׳§׳׳™׳₪׳” ׳§׳“׳-׳׳¦׳—׳™׳×', desc: '׳”-PFC ׳׳—׳–׳™׳§ ׳׳× ׳”׳׳™׳“׳¢ "׳‘׳™׳“" ׳›׳“׳™ ׳׳₪׳¢׳•׳. ׳›׳›׳ ׳©׳”׳¨׳¦׳£ ׳׳¨׳•׳ ׳™׳•׳×׳¨ ג€” ׳›׳ ׳”-PFC ׳¢׳•׳‘׳“ ׳§׳©׳” ׳™׳•׳×׳¨.', icon: 'נ§ ' },
            { title: '׳×׳™׳׳•׳ ׳׳•׳˜׳•׳¨׳™', desc: '׳׳—׳™׳¦׳” ׳ ׳›׳•׳ ׳” ׳‘׳–׳׳ ׳”׳ ׳›׳•׳ = ׳׳¡׳׳•׳ sensorimotor. ׳׳™׳׳•׳ ׳׳©׳₪׳¨ ׳׳× ׳”׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳” ׳‘׳™׳ ׳¨׳׳™׳™׳” ׳׳™׳“.', icon: 'נ₪' },
            { title: '׳§׳¦׳‘ ׳’׳“׳™׳׳”', desc: '׳¨׳¦׳£ ׳©׳ 4 = ׳§׳. ׳¨׳¦׳£ ׳©׳ 7 = ׳§׳©׳”. ׳¨׳¦׳£ ׳©׳ 10 = ׳׳•׳׳—׳”. ׳”׳׳•׳— ׳’׳“׳ ׳›׳©׳׳׳×׳’׳¨׳™׳ ׳׳•׳×׳• ׳׳¢׳ ׳”׳§׳™׳‘׳•׳׳×.', icon: 'נ“ˆ' },
            { title: 'Simon Says = ׳׳—׳§׳¨', desc: '׳׳©׳—׳§׳™ ׳¡׳“׳¨ (Corsi blocks, digit span) ׳׳©׳׳©׳™׳ ׳‘׳׳—׳§׳¨ ׳׳•׳—׳™ ׳׳–׳” ׳¢׳©׳¨׳•׳× ׳©׳ ׳™׳. ׳׳‘׳—׳ ׳׳•׳‘׳™׳ ׳׳§׳©׳‘ ׳•׳–׳™׳›׳¨׳•׳.', icon: 'נ”¬' },
            { title: 'Chunking in Sequences', desc: '׳”׳׳•׳— "׳׳§׳•׳‘׳¥" ׳¨׳¦׳₪׳™׳ ג€” 1-4-9-3 ׳”׳•׳₪׳ ׳-"1493" (׳©׳ ׳”). ׳׳¡׳˜׳¨׳˜׳’׳™׳” ׳–׳• ׳׳›׳₪׳™׳׳” ׳׳× ׳”׳§׳™׳‘׳•׳׳× ׳-7 ׳-20+ ׳₪׳¨׳™׳˜׳™׳.', icon: 'נ§©' },
            { title: 'Motor Sequence Learning', desc: '׳׳–׳•׳¨׳™ ׳׳•׳— ׳‘׳¡׳™׳¡׳™ (basal ganglia, cerebellum) ׳׳•׳׳“׳™׳ ׳¨׳¦׳₪׳™׳ ׳׳•׳˜׳•׳¨׳™׳™׳ ׳•׳¢׳•׳©׳™׳ ׳׳•׳×׳ ׳׳•׳˜׳•׳׳˜׳™׳™׳. "Muscle memory" = ׳׳•׳—.', icon: 'נ’×' },
            { title: 'Proactive Interference', desc: '׳¨׳¦׳₪׳™׳ ׳§׳•׳“׳׳™׳ "׳׳₪׳¨׳™׳¢׳™׳" ׳׳–׳™׳›׳¨׳•׳ ׳”׳ ׳•׳›׳—׳™. ׳”׳׳•׳— ׳¦׳¨׳™׳ ׳׳¡׳ ׳ ׳¨׳¢׳©. ׳׳™׳׳•׳ ׳׳©׳₪׳¨ ׳׳× ׳”׳™׳›׳•׳׳× "׳׳ ׳§׳•׳×" ׳׳× ׳”׳׳•׳—.', icon: 'נ“¡' },
            { title: 'Digit Span Expansion', desc: 'Digit span ׳׳׳•׳¦׳¢ = 7ֲ±2. ׳׳™׳׳•׳ ׳™׳•׳׳™ ׳׳¨׳—׳™׳‘ ׳-9ֲ±2. ׳–׳” ׳׳ "׳–׳™׳›׳¨׳•׳" ׳˜׳•׳‘ ׳™׳•׳×׳¨ ג€” ׳׳׳ ׳׳¡׳˜׳¨׳˜׳’׳™׳•׳× ׳˜׳•׳‘׳•׳× ׳™׳•׳×׳¨.', icon: 'נ“' },
            { title: 'Hippocampal Replay', desc: '׳‘׳©׳™׳ ׳” ׳”׳׳•׳— "׳׳ ׳’׳" ׳¨׳¦׳₪׳™׳ ׳©׳•׳‘ ג€” ׳׳—׳–׳§ ׳׳× ׳”׳§׳©׳¨׳™׳. ׳׳ ׳׳׳“׳× ׳¨׳¦׳£ ׳—׳“׳© ג€” ׳©׳™׳ ׳” ׳×׳©׳₪׳¨ ׳׳•׳×׳• ׳‘-20%.', icon: 'נ™' },
            { title: 'Interference Control', desc: '׳‘׳¡׳“׳¨ ׳׳¨׳•׳ ׳”׳׳•׳— ׳¦׳¨׳™׳ ׳׳”׳×׳¢׳׳ ׳׳’׳™׳¨׳•׳™׳™׳ ׳׳₪׳¨׳™׳¢׳™׳. ׳–׳• inhibitory control ג€” ׳׳—׳“ ׳”׳™׳¡׳•׳“׳•׳× ׳©׳ ׳‘׳§׳¨׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×.', icon: 'נ›‘' },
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

export default SequenceGame
