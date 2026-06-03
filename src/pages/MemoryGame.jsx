import { useState, useCallback, useEffect, useRef } from 'react'
import { useUser } from '../context/UserContext'
import { useKeyboardRestart } from '../hooks/useEffects'
import ShareResult from '../components/ShareResult'
import BrainRegionBadge from '../components/BrainRegionBadge'
import BrainTip from '../components/BrainTip'
import SynapseSpark from '../components/SynapseSpark'
import BrainPathwayUnlock from '../components/BrainPathwayUnlock'

const ICONS = ['נ§ ', 'ג¡', 'נ¯', 'נ”¥', 'נ', 'נ’', 'נ€', 'נµ', 'נ€', 'נˆ', 'נ¦‹', 'נ²']

function shuffle(array) {
  const arr = [...array]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

function MemoryGame() {
  const { addPoints } = useUser()
  const [phase, setPhase] = useState('idle')
  const [cards, setCards] = useState([])
  const [flipped, setFlipped] = useState([])
  const [matched, setMatched] = useState([])
  const [moves, setMoves] = useState(0)
  const [time, setTime] = useState(0)
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(() => Number.parseInt(localStorage.getItem('memoryHighScore')) || 0)
  const [gridSize, setGridSize] = useState(16)
  const timerRef = useRef(null)
  const lockRef = useRef(false)

  useEffect(() => {
    return () => clearInterval(timerRef.current)
  }, [])

  const startGame = useCallback((size) => {
    const pairs = size / 2
    const selected = ICONS.slice(0, pairs)
    const deck = shuffle([...selected, ...selected])
    setCards(deck.map((icon, i) => ({ id: i, icon })))
    setFlipped([])
    setMatched([])
    setMoves(0)
    setTime(0)
    setScore(0)
    setPhase('playing')
    setGridSize(size)
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => setTime(t => t + 1), 1000)
  }, [])

  const handleCardClick = useCallback((cardId) => {
    if (lockRef.current) return
    if (flipped.includes(cardId)) return
    if (matched.includes(cardId)) return
    if (flipped.length >= 2) return

    const newFlipped = [...flipped, cardId]
    setFlipped(newFlipped)

    if (newFlipped.length === 2) {
      setMoves(m => m + 1)
      const [first, second] = newFlipped
      if (cards[first].icon === cards[second].icon) {
        setMatched(m => [...m, first, second])
        setFlipped([])
      } else {
        lockRef.current = true
        setTimeout(() => {
          setFlipped([])
          lockRef.current = false
        }, 800)
      }
    }
  }, [flipped, matched, cards])

  useEffect(() => {
    if (matched.length === gridSize && phase === 'playing') {
      clearInterval(timerRef.current)
      const finalScore = Math.max(0, 1000 - moves * 20 - time * 5)
      setScore(finalScore)
      if (finalScore > highScore) {
        setHighScore(finalScore)
        localStorage.setItem('memoryHighScore', finalScore.toString())
      }
      const pts = Math.max(1, Math.floor(finalScore / 5))
      addPoints(pts, 'memory', finalScore)
      setPhase('over')
      if (finalScore >= 200) window.dispatchEvent(new CustomEvent('brain-confetti'))
      window.dispatchEvent(new CustomEvent('brain-toast', { detail: { message: `+${pts} ׳ ׳§׳•׳“׳•׳×!`, type: 'xp' } }))
    }
  }, [matched, gridSize, phase, moves, time, highScore])

  const cols = gridSize === 12 ? 4 : gridSize === 20 ? 5 : 4

  return (
    <div className="game-ui-container">
      <div className="game-ui-header">
        <h2>׳–׳™׳›׳¨׳•׳ ׳–׳•׳’׳•׳×</h2>
        <p>׳—׳₪׳© ׳–׳•׳’׳•׳× ׳׳×׳׳™׳׳™׳ ׳‘׳›׳׳” ׳©׳₪׳—׳•׳× ׳׳”׳׳›׳™׳</p>
      </div>

      <div className="game-ui-stats">
        <div className="game-ui-stat">
          <div className="label">׳׳”׳׳›׳™׳</div>
          <div className="value primary">{moves}</div>
        </div>
        <div className="game-ui-stat">
          <div className="label">׳–׳׳</div>
          <div className="value">{time}s</div>
        </div>
        <div className="game-ui-stat">
          <div className="label">׳©׳™׳</div>
          <div className="value warning">{highScore}</div>
        </div>
      </div>

      {phase === 'idle' && (
        <div style={{ textAlign: 'center' }}>
          <BrainTip />
          <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>׳‘׳—׳¨ ׳¨׳׳× ׳§׳•׳©׳™:</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="restart-btn" onClick={() => startGame(12)}>׳§׳ (12 ׳›׳¨׳˜׳™׳¡׳™׳)</button>
            <button className="restart-btn" onClick={() => startGame(16)}>׳‘׳™׳ ׳•׳ ׳™ (16 ׳›׳¨׳˜׳™׳¡׳™׳)</button>
            <button className="restart-btn" onClick={() => startGame(20)}>׳§׳©׳” (20 ׳›׳¨׳˜׳™׳¡׳™׳)</button>
          </div>
        </div>
      )}

      {phase === 'over' && (
        <div className="game-ui-result" style={{ position: 'relative' }}>
          <SynapseSpark active={phase === 'over'} />
          <p style={{ fontSize: 36, fontWeight: 800, color: 'var(--primary)', marginBottom: 8 }}>׳›׳ ׳”׳›׳‘׳•׳“!</p>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
            <BrainRegionBadge gameId="memory" />
          </div>
          <BrainPathwayUnlock gameId="memory" score={score} show={phase === 'over'} />
          <p style={{ color: 'var(--text-secondary)', marginBottom: 8 }}>{moves} ׳׳”׳׳›׳™׳ | {time} ׳©׳ ׳™׳•׳×</p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>׳©׳™׳: {highScore}</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
            <ShareResult game="׳–׳™׳›׳¨׳•׳ ׳–׳•׳’׳•׳×" score={score} />
            <button className="restart-btn" onClick={() => setPhase('idle')}>׳©׳—׳§ ׳©׳•׳‘</button>
          </div>
        </div>
      )}

      {phase === 'playing' && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${cols}, 1fr)`,
            gap: 12,
            maxWidth: cols === 5 ? 500 : 420,
            width: '100%',
          }}
        >
          {cards.map((card, i) => {
            const isFlipped = flipped.includes(i) || matched.includes(i)
            const isMatched = matched.includes(i)
            return (
              <button
                key={i}
                type="button"
                onClick={() => handleCardClick(i)}
                disabled={isFlipped}
                style={{
                  aspectRatio: '1',
                  borderRadius: 16,
                  border: isMatched ? '2px solid var(--success)' : '2px solid var(--border)',
                  background: isFlipped ? 'var(--surface-solid)' : 'linear-gradient(135deg, rgba(124,77,255,0.3), rgba(0,184,212,0.3))',
                  cursor: isFlipped ? 'default' : 'pointer',
                  fontSize: 32,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s ease',
                  transform: isFlipped ? 'rotateY(0deg)' : 'rotateY(0deg)',
                  opacity: isMatched ? 0.6 : 1,
                  outline: 'none',
                  padding: 0,
                }}
              >
                {isFlipped ? card.icon : 'ג“'}
              </button>
            )
          })}
        </div>
      )}

      {/* BRAIN SCIENCE SECTION */}
      <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳–׳™׳›׳¨׳•׳</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳׳©׳—׳§ ׳”׳–׳™׳›׳¨׳•׳ ׳׳׳׳ ׳‘׳׳•׳—</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳–׳™׳›׳¨׳•׳ ׳׳™׳ ׳• "׳׳’׳™׳¨׳”" ג€” ׳”׳•׳ ׳×׳”׳׳™׳ ׳₪׳¢׳™׳ ׳©׳ ׳§׳™׳“׳•׳“, ׳׳—׳¡׳•׳, ׳•׳©׳׳™׳₪׳”</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { title: '׳§׳™׳“׳•׳“ ׳•׳™׳–׳•׳׳׳™', desc: '׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳¨׳׳™׳™׳×׳™ ׳׳§׳•׳“׳“ ׳¦׳‘׳¢׳™׳ ׳•׳¦׳•׳¨׳•׳×. chunking = ׳§׳™׳‘׳•׳¥ ׳׳™׳—׳™׳“׳•׳× ׳’׳“׳•׳׳•׳× ׳™׳•׳×׳¨. 7ֲ±2 = ׳”׳׳’׳‘׳׳” ׳©׳ ׳׳™׳׳¨.', icon: 'נ‘ן¸' },
            { title: 'Hippocampus', desc: '׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ "׳׳“׳‘׳™׳§" ׳–׳™׳›׳¨׳•׳ ׳•׳× ׳§׳¦׳¨׳™ ׳˜׳•׳•׳— ׳•׳׳¢׳‘׳™׳¨ ׳׳•׳×׳ ׳׳§׳•׳¨׳˜׳§׳¡ ׳׳˜׳•׳•׳— ׳׳¨׳•׳. ׳©׳™׳ ׳” = ׳§׳¨׳™׳˜׳™׳× ׳׳§׳•׳ ׳¡׳•׳׳™׳“׳¦׳™׳”.', icon: 'נ§ ' },
            { title: 'Chunking Strategy', desc: '׳×׳–׳›׳•׳¨ 12 ׳₪׳¨׳™׳˜׳™׳? ׳§׳©׳”. ׳׳‘׳ 4 ׳§׳‘׳•׳¦׳•׳× ׳©׳ 3 ׳₪׳¨׳™׳˜׳™׳? ׳§׳. ׳”׳׳•׳— ׳׳•׳”׳‘ ׳“׳₪׳•׳¡׳™׳ ׳•׳׳‘׳ ׳™׳.', icon: 'נ§©' },
            { title: '׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™', desc: 'Method of Loci = "׳׳¨׳׳•׳ ׳–׳™׳›׳¨׳•׳". ׳§׳©׳¨ ׳׳™׳§׳•׳׳™׳ ׳׳•׳›׳¨׳™׳ ׳׳₪׳¨׳™׳˜׳™׳ ׳—׳“׳©׳™׳. ׳˜׳›׳ ׳™׳§׳” ׳¢׳×׳™׳§׳” ג€” ׳¢׳•׳‘׳“׳× ׳׳“׳¢׳™׳×.', icon: 'נ›ן¸' },
            { title: 'Retrieval Practice', desc: '׳׳ ׳׳—׳–׳•׳¨ ׳¢׳ ׳”׳§׳¨׳™׳׳” ג€” ׳׳ ׳¡׳•׳× ׳׳–׳›׳•׳¨! Testing effect = ׳”׳©׳׳™׳₪׳” ׳—׳–׳§׳” ׳™׳•׳×׳¨ ׳׳”׳—׳–׳¨׳”. ׳©׳—׳§ = ׳×׳¨׳’׳ ׳©׳׳™׳₪׳”.', icon: 'נ¯' },
            { title: 'Spaced Repetition', desc: '׳—׳–׳•׳¨ ׳¢׳ ׳”׳–׳™׳›׳¨׳•׳ ׳׳׳—׳¨ ׳–׳׳ ג€” ׳׳ ׳‘׳¨׳¦׳£. Forgetting curve ׳©׳ ׳׳‘׳™׳ ׳’׳”׳׳•׳¡: review ׳‘-1, 3, 7, 21 ׳™׳׳™׳.', icon: 'נ“…' },
            { title: 'Long-Term Potentiation', desc: 'LTP = ׳—׳™׳–׳•׳§ ׳¡׳™׳ ׳₪׳¡׳•׳× ׳׳˜׳•׳•׳— ׳׳¨׳•׳. "neurons that fire together, wire together". ׳׳™׳׳•׳ ׳–׳™׳›׳¨׳•׳ ׳׳’׳‘׳™׳¨ LTP ׳‘׳”׳™׳₪׳•׳§׳׳₪׳•׳¡.', icon: 'ג¡' },
            { title: 'Working Memory', desc: '׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳” = "׳©׳•׳׳—׳ ׳¢׳‘׳•׳“׳”" ׳׳•׳—׳™. ׳׳—׳–׳™׳§ 4ֲ±1 ׳₪׳¨׳™׳˜׳™׳. ׳”׳׳©׳—׳§ ׳׳׳׳ ׳׳× ׳”-capacity ׳•׳׳× ׳”-refresh rate ׳©׳׳•.', icon: 'נ’¼' },
            { title: 'Pattern Recognition', desc: '׳”׳׳•׳— ׳׳—׳₪׳© ׳“׳₪׳•׳¡׳™׳ ׳׳•׳˜׳•׳׳˜׳™׳× ג€” ׳’׳ ׳›׳©׳׳™׳. ׳׳¡׳˜׳¨׳˜׳’׳™׳”: ׳—׳₪׳© ׳¦׳‘׳¢׳™׳, ׳¦׳•׳¨׳•׳×, ׳׳• ׳¡׳׳׳™׳ ׳•׳§׳©׳¨ ׳׳•׳×׳ ׳׳¡׳™׳₪׳•׳¨.', icon: 'נ”' },
            { title: ' amygdala and Memory', desc: '׳–׳™׳›׳¨׳•׳ ׳•׳× ׳¨׳’׳©׳™׳™׳ (׳₪׳—׳“, ׳©׳׳—׳”) ׳ ׳©׳׳¨׳™׳ ׳—׳–׳§ ׳™׳•׳×׳¨ ג€” ׳”׳׳׳™׳’׳“׳׳” "׳׳—׳–׳§׳×" ׳׳× ׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡. ׳¨׳’׳© = ׳–׳™׳›׳¨׳•׳ ׳—׳–׳§.', icon: 'ג₪ן¸' },
            { title: 'Sleep and Consolidation', desc: '׳‘׳©׳™׳ ׳” ׳¢׳׳•׳§׳” (N3) ׳”׳׳•׳— "׳׳ ׳’׳" ׳׳× ׳”׳–׳™׳›׳¨׳•׳ ׳•׳× ׳©׳•׳‘ ג€” ׳׳—׳–׳§ ׳—׳©׳•׳‘׳™׳ ׳•׳׳•׳—׳§ ׳׳™׳•׳×׳¨׳™׳. ׳©׳™׳ ׳” = ׳—׳™׳ ׳ ׳׳׳™׳׳•׳.', icon: 'נ™' },
            { title: 'Neurogenesis', desc: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳׳™׳™׳¦׳¨ ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳—׳“׳©׳™׳ (neurogenesis) ׳’׳ ׳‘׳’׳™׳ ׳׳‘׳•׳’׳¨. ׳׳™׳׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™, ׳¨׳™׳¦׳”, ׳•׳©׳™׳ ׳” ׳׳’׳‘׳™׳¨׳™׳ ׳׳•׳×׳”.', icon: 'נ±' },
            { title: 'Interference', desc: '׳–׳™׳›׳¨׳•׳ ׳•׳× ׳—׳“׳©׳™׳ "׳׳₪׳¨׳™׳¢׳™׳" ׳׳™׳©׳ ׳™׳ (proactive interference). ׳”׳׳•׳— ׳¦׳¨׳™׳ "׳׳¡׳ ׳". ׳׳™׳׳•׳ ׳׳©׳₪׳¨ ׳׳× ׳”-signal-to-noise.', icon: 'נ“¡' },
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

export default MemoryGame
