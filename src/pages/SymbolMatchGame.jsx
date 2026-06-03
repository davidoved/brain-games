import { useEffect, useRef, useState, useCallback } from 'react'
import { useAudio } from '../hooks/useAudio'
import BrainTip from '../components/BrainTip'

const SYMBOLS = ['ג—†', 'ג—', 'ג–²', 'ג– ', 'ג˜…', 'ג™¦', 'ג™ ', 'ג™¥', 'ג™£', 'ג¦']

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function SymbolMatchGame() {
  const { play } = useAudio()
  const [phase, setPhase] = useState('idle')
  const [cards, setCards] = useState([])
  const [flipped, setFlipped] = useState([])
  const [matched, setMatched] = useState([])
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(() => { try { return Number(localStorage.getItem('da_symbol_high')) || 0 } catch { return 0 } })
  const [timeLeft, setTimeLeft] = useState(60)
  const [level, setLevel] = useState(1)
  const [streak, setStreak] = useState(0)
  const timerRef = useRef(null)
  const lockRef = useRef(false)

  const startGame = useCallback((lvl = 1) => {
    play('click')
    const pairCount = Math.min(3 + lvl, 10)
    const picked = shuffle(SYMBOLS).slice(0, pairCount)
    const deck = shuffle([...picked, ...picked])
    setCards(deck.map((s, i) => ({ id: i, symbol: s, matched: false })))
    setFlipped([])
    setMatched([])
    setScore(0)
    setStreak(0)
    setTimeLeft(Math.max(30, 70 - lvl * 4))
    setLevel(lvl)
    setPhase('playing')
  }, [play])

  useEffect(() => {
    if (phase !== 'playing') { clearInterval(timerRef.current); return }
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current)
          setPhase('gameover')
          setScore(s => {
            if (s > highScore) { setHighScore(s); try { localStorage.setItem('da_symbol_high', String(s)) } catch {} }
            return s
          })
          return 0
        }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(timerRef.current)
  }, [phase, highScore])

  useEffect(() => {
    if (matched.length > 0 && matched.length === cards.length && cards.length > 0) {
      play('levelup')
      setScore(s => s + timeLeft * 5 + level * 20)
      setTimeout(() => startGame(level + 1), 1200)
    }
  }, [matched, cards, timeLeft, level, play, startGame])

  const flip = (id) => {
    if (phase !== 'playing' || lockRef.current) return
    if (flipped.includes(id) || matched.includes(id)) return
    const next = [...flipped, id]
    setFlipped(next)
    play('click')
    if (next.length === 2) {
      lockRef.current = true
      const [a, b] = next
      if (cards[a].symbol === cards[b].symbol) {
        play('success')
        setStreak(s => s + 1)
        setScore(s => s + 10 + streak * 2)
        setMatched(m => [...m, a, b])
        setFlipped([])
        lockRef.current = false
      } else {
        play('error')
        setStreak(0)
        setTimeout(() => { setFlipped([]); lockRef.current = false }, 700)
      }
    }
  }

  return (
    <div className="game-page">
      <div className="game-container" style={{ maxWidth: 520, margin: '0 auto', padding: '120px 20px 60px', textAlign: 'center' }}>
        <h1 className="game-title" style={{ fontSize: 'clamp(26px, 5vw, 38px)', fontWeight: 800, marginBottom: 8 }}>נ”£ ׳–׳™׳›׳¨׳•׳ ׳¡׳™׳׳ ׳™׳</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>׳׳¦׳ ׳–׳•׳’׳•׳× ׳©׳ ׳¡׳™׳׳ ׳™׳ ׳–׳”׳™׳. ׳›׳›׳ ׳©׳×׳×׳§׳“׳ ג€” ׳™׳”׳™׳• ׳™׳•׳×׳¨ ׳–׳•׳’׳•׳× ׳•׳₪׳—׳•׳× ׳–׳׳.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
          <div className="glass" style={{ padding: '8px 16px', borderRadius: 12, fontWeight: 700 }}>׳ ׳§׳•׳“׳•׳×: {score}</div>
          <div className="glass" style={{ padding: '8px 16px', borderRadius: 12, fontWeight: 700 }}>׳©׳™׳: {highScore}</div>
          <div className="glass" style={{ padding: '8px 16px', borderRadius: 12, fontWeight: 700 }}>׳©׳׳‘ {level}</div>
          <div className="glass" style={{ padding: '8px 16px', borderRadius: 12, fontWeight: 700 }}>ג³ {timeLeft}s</div>
        </div>
        {phase === 'idle' && (
          <>
            <BrainTip />
            <button className="hero-cta" style={{ fontSize: 18, padding: '14px 48px' }} onClick={() => startGame(1)}>׳”׳×׳—׳ ׳׳©׳—׳§</button>
          </>
        )}
        {phase !== 'idle' && (
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(5, cards.length / 2)}, 1fr)`, gap: 10, maxWidth: 400, margin: '0 auto' }}>
            {cards.map((c) => {
              const isFlipped = flipped.includes(c.id) || matched.includes(c.id)
              const isMatched = matched.includes(c.id)
              return (
                <button
                  key={c.id}
                  onClick={() => flip(c.id)}
                  disabled={isFlipped}
                  style={{
                    aspectRatio: '1',
                    borderRadius: 14,
                    border: isMatched ? '2px solid rgba(0,200,83,0.5)' : '2px solid var(--border)',
                    background: isFlipped ? (isMatched ? 'rgba(0,200,83,0.1)' : 'var(--surface-elevated)') : 'var(--surface)',
                    color: 'var(--text)',
                    fontSize: 28,
                    cursor: isFlipped ? 'default' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.3s ease',
                    transform: isFlipped ? 'rotateY(0deg)' : 'rotateY(180deg)',
                    opacity: isMatched ? 0.6 : 1,
                  }}
                >
                  {isFlipped ? c.symbol : '?'}
                </button>
              )
            })}
          </div>
        )}
        {phase === 'gameover' && (
          <div style={{ marginTop: 24 }}>
            <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>נ ׳¡׳•׳£ ׳”׳–׳׳</h2>
            <p style={{ fontSize: 18, marginBottom: 16 }}>׳ ׳§׳•׳“׳•׳×: {score} | ׳©׳׳‘: {level}</p>
            <button className="hero-cta" onClick={() => startGame(1)}>׳©׳—׳§ ׳©׳•׳‘</button>
          </div>
        )}
      </div>

      {/* BRAIN SCIENCE SECTION */}
      <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳¡׳׳׳™׳</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳”׳×׳׳׳× ׳¡׳׳׳™׳ ׳׳׳׳ ׳× ׳‘׳׳•׳—</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳–׳™׳”׳•׳™ ׳¡׳׳׳™׳ ׳–׳”׳™׳ ׳׳₪׳¢׳™׳ ׳׳× ׳׳¢׳¨׳›׳× ׳”׳–׳™׳”׳•׳™ ׳”׳•׳•׳™׳–׳•׳׳׳™ ג€” ׳׳•׳×׳” ׳׳¢׳¨׳›׳× ׳©׳׳׳₪׳©׳¨׳× ׳׳ ׳• ׳׳–׳”׳•׳× ׳₪׳¨׳¦׳•׳₪׳™׳ ׳•׳—׳₪׳¦׳™׳</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { title: 'Visual Matching', desc: '׳”׳׳•׳— ׳׳©׳•׳•׳” ׳©׳ ׳™ ׳¡׳׳׳™׳ ׳‘׳׳§׳‘׳™׳. Fusiform gyrus ׳׳–׳”׳” ׳¦׳•׳¨׳•׳× ׳׳•׳¨׳›׳‘׳•׳×. ׳›׳ ׳–׳•׳’ = ׳–׳™׳”׳•׳™ ׳“׳₪׳•׳¡.', icon: 'נ‘ן¸' },
            { title: 'Same-Different Judgment', desc: '׳”׳—׳׳˜׳” "׳–׳”׳”/׳©׳•׳ ׳”" ׳”׳™׳ ׳”׳‘׳¡׳™׳¡ ׳©׳ ׳”׳–׳™׳”׳•׳™. ׳”׳׳•׳— ׳׳—׳©׳‘ "׳׳¨׳—׳§" ׳‘׳™׳ ׳“׳₪׳•׳¡׳™׳. ׳§׳¨׳•׳‘ = ׳–׳”׳”, ׳¨׳—׳•׳§ = ׳©׳•׳ ׳”.', icon: 'ג–ן¸' },
            { title: 'Temporal Lobe & Objects', desc: '׳”׳§׳׳™׳₪׳” ׳”׳˜׳׳₪׳•׳¨׳׳™׳× ׳×׳—׳×׳•׳ ׳” ׳׳–׳”׳” ׳׳•׳‘׳™׳™׳§׳˜׳™׳. ׳₪׳’׳™׳¢׳” = agnosia ג€” ׳׳ ׳׳–׳”׳” ׳—׳₪׳¦׳™׳ ׳׳׳¨׳•׳× ׳¨׳׳™׳™׳” ׳×׳§׳™׳ ׳”.', icon: 'נ§ ' },
            { title: 'Iconic Memory', desc: '׳¡׳׳ "׳ ׳©׳׳¨" ׳‘-iconic memory ׳-200ms ׳׳—׳¨׳™ ׳©׳¨׳׳™׳× ׳׳•׳×׳•. ׳–׳” "׳¦׳™׳׳•׳" ׳•׳™׳–׳•׳׳׳™ ׳©׳׳׳₪׳©׳¨ ׳”׳©׳•׳•׳׳” ׳׳”׳™׳¨׳”.', icon: 'נ“¸' },
            { title: 'Pattern Constancy', desc: '׳”׳׳•׳— ׳׳–׳”׳” ׳¡׳׳ ׳’׳ ׳›׳©׳”׳•׳ ׳‘׳’׳•׳“׳ ׳©׳•׳ ׳”, ׳׳¡׳•׳‘׳‘, ׳׳• ׳׳•׳¡׳×׳¨. Constancy = ׳™׳¦׳™׳‘׳•׳× ׳×׳₪׳™׳¡׳×׳™׳×.', icon: 'נ”„' },
            { title: 'Speed Matching', desc: '׳›׳ ׳©׳׳‘ ׳׳”׳™׳¨ ׳™׳•׳×׳¨. ׳”׳׳•׳— ׳¦׳¨׳™׳ ׳׳”׳׳™׳¥ ׳׳× ׳”׳”׳©׳•׳•׳׳”. ׳׳™׳׳•׳ ׳׳©׳₪׳¨ ׳׳× ׳׳”׳™׳¨׳•׳× ׳”׳–׳™׳”׳•׳™ ׳‘-25-35%.', icon: 'ג¡' },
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
