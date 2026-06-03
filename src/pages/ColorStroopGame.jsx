import { useEffect, useRef, useState } from 'react'
import { useAudio } from '../hooks/useAudio'
import BrainTip from '../components/BrainTip'

const WORDS = ['׳׳“׳•׳', '׳›׳—׳•׳', '׳™׳¨׳•׳§', '׳¦׳”׳•׳‘', '׳¡׳’׳•׳', '׳›׳×׳•׳']
const COLORS = ['#FF5252', '#448AFF', '#69F0AE', '#FFD740', '#E040FB', '#FFAB40']
const COLOR_NAMES = ['׳׳“׳•׳', '׳›׳—׳•׳', '׳™׳¨׳•׳§', '׳¦׳”׳•׳‘', '׳¡׳’׳•׳', '׳›׳×׳•׳']

export default function ColorStroopGame() {
  const { play } = useAudio()
  const [phase, setPhase] = useState('idle')
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(() => { try { return Number(localStorage.getItem('da_stroop_high')) || 0 } catch { return 0 } })
  const [roundsLeft, setRoundsLeft] = useState(20)
  const [current, setCurrent] = useState(null)
  const [streak, setStreak] = useState(0)
  const [results, setResults] = useState([])
  const startTimeRef = useRef(0)

  const generateRound = () => {
    const wordIdx = Math.floor(Math.random() * WORDS.length)
    const colorIdx = Math.random() < 0.4
      ? wordIdx // congruent
      : (wordIdx + 1 + Math.floor(Math.random() * (WORDS.length - 1))) % WORDS.length
    setCurrent({ word: WORDS[wordIdx], color: COLORS[colorIdx], correctColorName: COLOR_NAMES[colorIdx], correctIdx: colorIdx })
    startTimeRef.current = performance.now()
  }

  const startGame = () => {
    play('click')
    setScore(0)
    setStreak(0)
    setRoundsLeft(20)
    setResults([])
    setPhase('playing')
    generateRound()
  }

  const answer = (colorIdx) => {
    if (phase !== 'playing' || !current) return
    const time = performance.now() - startTimeRef.current
    const correct = colorIdx === current.correctIdx
    if (correct) {
      play('pop')
      const nextStreak = streak + 1
      setStreak(nextStreak)
      const speedBonus = time < 1000 ? 15 : time < 2000 ? 10 : 5
      setScore(s => s + speedBonus + nextStreak)
      setResults(r => [...r, { correct: true, time: Math.round(time) }])
    } else {
      play('error')
      setStreak(0)
      setScore(s => Math.max(0, s - 5))
      setResults(r => [...r, { correct: false, time: Math.round(time) }])
    }
    setRoundsLeft(r => {
      const next = r - 1
      if (next <= 0) {
        setPhase('done')
        setScore(s => { if (s > highScore) { setHighScore(s); try { localStorage.setItem('da_stroop_high', String(s)) } catch {} } return s })
      }
      return next
    })
    generateRound()
  }

  const avgTime = results.length > 0 ? Math.round(results.reduce((a, b) => a + b.time, 0) / results.length) : 0
  const accuracy = results.length > 0 ? Math.round((results.filter(r => r.correct).length / results.length) * 100) : 0

  return (
    <div className="game-page">
      <div className="game-container" style={{ maxWidth: 500, margin: '0 auto', padding: '120px 20px 60px', textAlign: 'center' }}>
        <h1 className="game-title" style={{ fontSize: 'clamp(26px, 5vw, 38px)', fontWeight: 800, marginBottom: 8 }}>נˆ ׳׳×׳’׳¨ ׳¡׳˜׳¨׳•׳₪</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>׳‘׳—׳¨ ׳׳× ׳”׳¦׳‘׳¢ ׳©׳‘׳• ׳›׳×׳•׳‘ ׳”׳׳™׳׳” ג€” ׳׳ ׳׳× ׳”׳׳™׳׳” ׳¢׳¦׳׳”!</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳ ׳§׳•׳“׳•׳×: {score}</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳©׳™׳: {highScore}</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳ ׳•׳×׳¨׳•: {roundsLeft}</div>
        </div>
        {phase === 'idle' && (
          <>
            <BrainTip />
            <button className="hero-cta" onClick={startGame}>׳”׳×׳—׳ ׳׳©׳—׳§</button>
          </>
        )}
        {phase === 'playing' && current && (
          <>
            <div style={{
              fontSize: 48, fontWeight: 900, margin: '24px 0', minHeight: 70, display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: current.color, textShadow: `0 0 20px ${current.color}40`,
            }}>
              {current.word}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, maxWidth: 360, margin: '0 auto' }}>
              {COLORS.map((c, i) => (
                <button
                  key={i}
                  onClick={() => answer(i)}
                  style={{
                    aspectRatio: '1.6', borderRadius: 14, border: '2px solid var(--border)',
                    background: c, cursor: 'pointer', fontSize: 13, fontWeight: 700, color: '#fff',
                    textShadow: '0 1px 3px rgba(0,0,0,0.5)', transition: 'transform 0.1s',
                  }}
                  onMouseDown={e => e.currentTarget.style.transform = 'scale(0.95)'}
                  onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
                >
                  {COLOR_NAMES[i]}
                </button>
              ))}
            </div>
            {streak > 2 && <div style={{ marginTop: 12, fontSize: 14, color: '#FFD700', fontWeight: 700 }}>נ”¥ ׳¨׳¦׳£: {streak}x</div>}
          </>
        )}
        {phase === 'done' && (
          <div>
            <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 8 }}>נ ׳¡׳™׳™׳׳×!</h2>
            <p style={{ fontSize: 18, marginBottom: 8 }}>׳ ׳§׳•׳“׳•׳×: {score} | ׳©׳™׳: {highScore}</p>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16 }}>׳“׳™׳•׳§: {accuracy}% | ׳–׳׳ ׳׳׳•׳¦׳¢: {avgTime}ms</p>
            <button className="hero-cta" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
          </div>
        )}
      </div>

      {/* BRAIN SCIENCE SECTION */}
      <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳¡׳˜׳¨׳•׳₪</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳׳©׳—׳§ ׳¡׳˜׳¨׳•׳₪ ׳”׳¦׳‘׳¢׳™׳ ׳׳׳׳ ׳‘׳׳•׳—</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳׳₪׳§׳˜ ׳¡׳˜׳¨׳•׳₪ ׳”׳§׳׳׳¡׳™ ג€” ׳”׳׳•׳— ׳§׳•׳¨׳ ׳׳™׳׳™׳ ׳׳•׳˜׳•׳׳˜׳™׳×, ׳׳‘׳ ׳¦׳¨׳™׳ ׳׳“׳›׳ ׳׳× ׳–׳” ׳›׳“׳™ ׳׳–׳”׳•׳× ׳¦׳‘׳¢</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { title: 'Stroop Effect', desc: '׳”׳׳•׳— ׳§׳•׳¨׳ ׳׳™׳׳” ׳׳•׳˜׳•׳׳˜׳™׳× (pathway ׳•׳ ׳˜׳¨׳׳™). ׳¦׳‘׳¢ ׳“׳•׳¨׳© pathway ׳“׳•׳¨׳¡׳׳™. ׳›׳©׳”׳ ׳׳×׳ ׳’׳©׳™׳ ג€” ׳”-PFC ׳¦׳¨׳™׳ "׳׳›׳‘׳•׳×" ׳׳× ׳”׳׳•׳˜׳•׳׳˜׳™.', icon: 'ג”ן¸' },
            { title: 'Anterior Cingulate', desc: '׳”-ACC ׳׳–׳”׳” ׳§׳•׳ ׳₪׳׳™׳§׳˜. ׳›׳©׳”׳׳™׳׳” ׳•׳¦׳‘׳¢ ׳׳×׳ ׳’׳©׳™׳ ג€” ׳”-ACC "׳׳“׳׳™׳§" ׳”׳×׳¨׳׳”. ׳׳™׳׳•׳ ׳׳©׳₪׳¨ ׳׳× ׳׳”׳™׳¨׳•׳× ׳”׳–׳™׳”׳•׳™ ׳•׳”׳‘׳§׳¨׳”.', icon: 'נ§ ' },
            { title: 'Inhibitory Control', desc: '׳”-PFC ׳׳“׳›׳ ׳׳× ׳”׳×׳’׳•׳‘׳” ׳”׳׳•׳˜׳•׳׳˜׳™׳× (׳׳§׳¨׳•׳) ׳•׳׳׳׳¥ ׳׳× ׳”׳׳›׳•׳•׳ ׳× (׳׳–׳”׳•׳× ׳¦׳‘׳¢). ׳–׳• "׳‘׳׳™׳׳”" ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳× ג€” ׳׳—׳“ ׳”׳™׳¡׳•׳“׳•׳× ׳©׳ ׳‘׳§׳¨׳”.', icon: 'נ›‘' },
            { title: 'Reading Automaticity', desc: '׳§׳¨׳™׳׳” ׳”׳•׳₪׳›׳× ׳׳•׳˜׳•׳׳˜׳™׳× ׳׳—׳¨׳™ ׳©׳ ׳™׳ ׳©׳ ׳׳™׳׳•׳. ׳”׳׳•׳— "׳׳ ׳™׳›׳•׳ ׳©׳׳" ׳׳§׳¨׳•׳. ׳¡׳˜׳¨׳•׳₪ ׳׳׳׳“ ׳׳•׳×׳ ׳• ׳"׳”׳×׳¢׳׳" ׳׳׳” ׳©׳׳ ׳—׳ ׳• ׳¨׳•׳׳™׳.', icon: 'נ“–' },
            { title: 'Emotional Stroop', desc: '׳’׳¨׳¡׳” ׳¨׳’׳©׳™׳×: ׳׳™׳׳™׳ ׳¨׳’׳©׳™׳•׳× (׳׳•׳•׳×, ׳›׳™׳©׳׳•׳) ׳׳¢׳›׳‘׳•׳× ׳™׳•׳×׳¨ ׳׳׳™׳׳™׳ ׳ ׳™׳™׳˜׳¨׳׳™׳•׳×. ׳”׳׳׳™׳’׳“׳׳” "׳׳₪׳¨׳™׳¢׳”" ׳-PFC ג€” ׳¨׳’׳© = ׳§׳•׳©׳™.', icon: 'נ’”' },
            { title: 'Neuroplasticity', desc: '׳׳™׳׳•׳ ׳™׳•׳׳™ ׳©׳ 10 ׳“׳§׳•׳× ׳׳©׳₪׳¨ ׳‘׳™׳¦׳•׳¢׳™ Stroop ׳‘-20% ׳×׳•׳ ׳©׳‘׳•׳¢. ׳”׳׳•׳— "׳׳•׳׳“" ׳׳“׳›׳ ׳׳”׳¨ ׳™׳•׳×׳¨ ג€” PFC ׳—׳–׳§ ׳™׳•׳×׳¨, ׳׳•׳˜׳•׳׳˜׳™׳•׳× ׳—׳׳©׳” ׳™׳•׳×׳¨.', icon: 'נ§¬' },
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
