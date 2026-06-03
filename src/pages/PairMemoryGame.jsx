import { useEffect, useRef, useState } from 'react'
import { useAudio } from '../hooks/useAudio'
import BrainTip from '../components/BrainTip'

const EMOJIS = ['נ','נ','נ‡','נ‰','נ’','נ“','נ¥','נ','נ¥‘','נ‹','נ','נ¥¥']

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}

export default function PairMemoryGame() {
  const { play } = useAudio()
  const [phase, setPhase] = useState('idle')
  const [cards, setCards] = useState([])
  const [flipped, setFlipped] = useState([])
  const [matched, setMatched] = useState([])
  const [moves, setMoves] = useState(0)
  const [timeLeft, setTimeLeft] = useState(90)
  const timerRef = useRef(null)
  const sizeRef = useRef(4)

  const startGame = (size = 4) => {
    sizeRef.current = size
    const count = (size * size) / 2
    const picked = EMOJIS.slice(0, count)
    const deck = shuffle([...picked, ...picked]).map((emoji, id) => ({ id, emoji }))
    setCards(deck)
    setFlipped([])
    setMatched([])
    setMoves(0)
    setTimeLeft(90)
    setPhase('playing')
    timerRef.current = setInterval(() => {
      setTimeLeft(t => { if (t <= 1) { clearInterval(timerRef.current); setPhase('done'); return 0 } return t - 1 })
    }, 1000)
  }

  const clickCard = (id) => {
    if (phase !== 'playing' || flipped.includes(id) || matched.includes(id) || flipped.length >= 2) return
    const next = [...flipped, id]
    setFlipped(next)
    if (next.length === 2) {
      setMoves(m => m + 1)
      const [a, b] = next
      if (cards[a].emoji === cards[b].emoji) {
        setTimeout(() => { play('pop'); setMatched(prev => [...prev, a, b]); setFlipped([]) }, 400)
      } else {
        setTimeout(() => { play('error'); setFlipped([]) }, 800)
      }
    }
  }

  useEffect(() => {
    if (matched.length === cards.length && cards.length > 0) {
      clearInterval(timerRef.current)
      setPhase('done')
    }
  }, [matched, cards])

  useEffect(() => { return () => clearInterval(timerRef.current) }, [])

  const gridSize = sizeRef.current

  return (
    <div className="game-page">
      <div className="game-container" style={{ maxWidth: 520, margin: '0 auto', padding: '120px 20px 60px', textAlign: 'center' }}>
        <h1 className="game-title" style={{ fontSize: 'clamp(26px, 5vw, 38px)', fontWeight: 800, marginBottom: 8 }}>נƒ ׳–׳™׳›׳¨׳•׳ ׳–׳•׳’׳•׳×</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>׳”׳×׳׳ ׳׳× ׳”׳–׳•׳’׳•׳× ׳‘׳׳¡׳₪׳¨ ׳׳™׳ ׳™׳׳׳™ ׳©׳ ׳׳”׳׳›׳™׳.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳׳”׳׳›׳™׳: {moves}</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>ג³ {timeLeft}s</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳–׳•׳’׳•׳×: {matched.length / 2}/{cards.length / 2}</div>
        </div>
        {phase === 'idle' && (
          <>
            <BrainTip />
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
              <button className="hero-cta" onClick={() => startGame(4)}>4x4</button>
              <button className="hero-cta" style={{ opacity: 0.8 }} onClick={() => startGame(6)}>6x6</button>
            </div>
          </>
        )}
        {phase === 'playing' && (
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${gridSize}, 1fr)`, gap: 10, maxWidth: 400, margin: '0 auto' }}>
            {cards.map((card, i) => {
              const isOpen = flipped.includes(i) || matched.includes(i)
              return (
                <button key={card.id} onClick={() => clickCard(i)} style={{
                  aspectRatio: '1', borderRadius: 12, border: '2px solid var(--border)',
                  background: isOpen ? '#69F0AE' : 'var(--surface-elevated)',
                  fontSize: gridSize === 4 ? 32 : 24, cursor: 'pointer', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', transition: 'background 0.3s',
                }}>
                  {isOpen ? card.emoji : 'ג“'}
                </button>
              )
            })}
          </div>
        )}
        {phase === 'done' && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>{matched.length === cards.length ? 'נ‰ ׳›׳ ׳”׳–׳•׳’׳•׳×!' : 'ג° ׳”׳–׳׳ ׳ ׳’׳׳¨'}</h2>
            <p style={{ fontSize: 18, marginBottom: 16 }}>׳׳”׳׳›׳™׳: {moves} | ׳–׳׳: {90 - timeLeft}s</p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
              <button className="hero-cta" onClick={() => startGame(4)}>4x4</button>
              <button className="hero-cta" style={{ opacity: 0.8 }} onClick={() => startGame(6)}>6x6</button>
            </div>
          </div>
        )}
      </div>

      {/* BRAIN SCIENCE SECTION */}
      <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳–׳™׳›׳¨׳•׳</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳׳©׳—׳§ ׳–׳™׳›׳¨׳•׳ ׳–׳•׳’׳•׳× ׳׳׳׳ ׳‘׳׳•׳—</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳׳¦׳™׳׳× ׳–׳•׳’׳•׳× ׳“׳•׳¨׳©׳× ׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™, ׳–׳™׳›׳¨׳•׳ ׳—׳–׳•׳×׳™, ׳•׳׳¡׳˜׳¨׳˜׳’׳™׳” ג€” ׳”׳׳•׳— ׳׳•׳׳“ ׳׳׳¨׳’׳ ׳׳™׳“׳¢</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { title: 'Visual Memory', desc: '׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳¨׳׳™׳™׳×׳™ ׳׳§׳•׳“׳“ ׳¦׳‘׳¢׳™׳ ׳•׳¦׳•׳¨׳•׳× (emojis). ׳›׳›׳ ׳©׳׳×׳” ׳׳©׳—׳§ ׳™׳•׳×׳¨ ג€” ׳›׳ ׳”׳§׳™׳“׳•׳“ ׳ ׳¢׳©׳” ׳׳”׳™׳¨ ׳•׳™׳¦׳™׳‘ ׳™׳•׳×׳¨.', icon: 'נ‘ן¸' },
            { title: 'Spatial Memory', desc: '׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ "׳׳׳₪׳”" ׳׳™׳§׳•׳׳™׳ ׳¢׳ ׳”׳׳•׳—. Method of Loci = ׳׳•׳×׳• ׳׳ ׳’׳ ׳•׳ ג€” ׳”׳׳•׳— ׳׳•׳”׳‘ ׳׳¨׳—׳‘.', icon: 'נ—÷ן¸' },
            { title: 'Pattern Recognition', desc: '׳”׳׳•׳— ׳׳—׳₪׳© ׳“׳₪׳•׳¡׳™׳ ׳׳•׳˜׳•׳׳˜׳™׳×. "׳׳™׳₪׳” ׳¨׳׳™׳×׳™ ׳׳× ׳”׳‘׳ ׳ ׳”?" = ׳—׳™׳₪׳•׳© associative ׳‘׳׳¢׳¨׳›׳× ׳”׳–׳™׳›׳¨׳•׳.', icon: 'נ”' },
            { title: 'Strategy Formation', desc: '׳©׳—׳§׳ ׳™׳ ׳׳ ׳•׳¡׳™׳ ׳׳₪׳×׳—׳™׳ ׳׳¡׳˜׳¨׳˜׳’׳™׳•׳× ג€” ׳׳₪׳×׳•׳— ׳§׳¦׳•׳•׳×, ׳׳–׳›׳•׳¨ ׳׳™׳§׳•׳׳™׳, ׳׳—׳‘׳¨ ׳–׳•׳’׳•׳×. PFC = ׳×׳›׳ ׳•׳.', icon: 'נ§ ' },
            { title: 'Retrieval Practice', desc: '׳›׳ ׳₪׳¢׳ ׳©׳׳×׳” "׳׳ ׳¡׳” ׳׳–׳›׳•׳¨" ׳׳™׳§׳•׳ ג€” ׳׳×׳” ׳׳×׳¨׳’׳ ׳©׳׳™׳₪׳”. Testing effect: ׳”׳©׳׳™׳₪׳” ׳—׳–׳§׳” ׳™׳•׳×׳¨ ׳׳”׳§׳¨׳™׳׳”.', icon: 'נ¯' },
            { title: 'Dopamine Reward', desc: '׳›׳ ׳–׳•׳’ ׳©׳ ׳׳¦׳ ׳׳©׳—׳¨׳¨ ׳“׳•׳₪׳׳™׳. ׳”׳׳•׳— "׳׳×׳’׳׳" ׳¢׳ ׳”׳¦׳׳—׳” ׳•׳׳—׳–׳§ ׳׳× ׳”׳§׳™׳©׳•׳¨׳™׳ ׳©׳¢׳‘׳“׳•.', icon: 'נ’' },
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
