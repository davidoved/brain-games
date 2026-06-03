import { useEffect, useRef, useState } from 'react'
import { useAudio } from '../hooks/useAudio'
import BrainTip from '../components/BrainTip'

const CATEGORIES = [
  { name: '׳—׳™׳•׳×', items: ['׳›׳׳‘', '׳—׳×׳•׳', '׳₪׳™׳', '׳׳¨׳™׳”', '׳ ׳׳¨', '׳“׳•׳׳₪׳™׳', '׳ ׳©׳¨', '׳ ׳—׳©', '׳¡׳•׳¡', '׳₪׳¨׳”', '׳¢׳–', '׳×׳¨׳ ׳’׳•׳', '׳‘׳¨׳•׳•׳–', '׳™׳•׳ ׳”', '׳¢׳›׳‘׳¨'] },
  { name: '׳׳§׳¦׳•׳¢׳•׳×', items: ['׳¨׳•׳₪׳', '׳׳”׳ ׳“׳¡', '׳׳•׳¨׳”', '׳©׳£', '׳˜׳™׳™׳¡', '׳׳©׳₪׳˜׳', '׳׳“׳¨׳™׳›׳', '׳¢׳•׳¨׳ ׳“׳™׳', '׳¢׳™׳×׳•׳ ׳׳™', '׳₪׳¡׳™׳›׳•׳׳•׳’', '׳›׳™׳׳׳™', '׳׳×׳›׳ ׳×', '׳׳¢׳¦׳‘', '׳¦׳׳', '׳ ׳”׳’'] },
  { name: '׳׳“׳™׳ ׳•׳×', items: ['׳™׳©׳¨׳׳', '׳׳¨׳¦׳•׳× ׳”׳‘׳¨׳™׳×', '׳¦׳¨׳₪׳×', '׳’׳¨׳׳ ׳™׳”', '׳™׳₪׳', '׳‘׳¨׳–׳™׳', '׳”׳•׳“׳•', '׳׳•׳¡׳˜׳¨׳׳™׳”', '׳§׳ ׳“׳”', '׳׳§׳¡׳™׳§׳•', '׳¨׳•׳¡׳™׳”', '׳¡׳™׳', '׳׳™׳˜׳׳™׳”', '׳¡׳₪׳¨׳“', '׳‘׳¨׳™׳˜׳ ׳™׳”'] },
  { name: '׳¦׳‘׳¢׳™׳', items: ['׳׳“׳•׳', '׳›׳—׳•׳', '׳™׳¨׳•׳§', '׳¦׳”׳•׳‘', '׳›׳×׳•׳', '׳¡׳’׳•׳', '׳©׳—׳•׳¨', '׳׳‘׳', '׳•׳¨׳•׳“', '׳—׳•׳', '׳׳₪׳•׳¨', '׳˜׳•׳¨׳§׳™׳–', '׳‘׳•׳¨׳“׳•', '׳‘׳–', '׳™׳¨׳•׳§ ׳–׳™׳×'] },
  { name: '׳׳–׳•׳', items: ['׳×׳₪׳•׳—', '׳‘׳ ׳ ׳”', '׳׳—׳', '׳’׳‘׳™׳ ׳”', '׳¢׳•׳£', '׳“׳’', '׳׳•׳¨׳–', '׳₪׳¡׳˜׳”', '׳¡׳׳˜', '׳©׳•׳§׳•׳׳“', '׳¢׳•׳’׳”', '׳™׳•׳’׳•׳¨׳˜', '׳‘׳™׳¦׳”', '׳×׳₪׳•׳— ׳׳“׳׳”', '׳¢׳ ׳‘׳™׳'] },
]

export default function VerbalFluencyGame() {
  const { play } = useAudio()
  const [phase, setPhase] = useState('idle')
  const [category, setCategory] = useState(null)
  const [input, setInput] = useState('')
  const [found, setFound] = useState([])
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(60)
  const timerRef = useRef(null)

  const startGame = () => {
    const cat = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)]
    setCategory(cat)
    setFound([])
    setScore(0)
    setInput('')
    setTimeLeft(60)
    setPhase('playing')
    play('click')
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(timerRef.current); setPhase('done'); return 0 }
        return t - 1
      })
    }, 1000)
  }

  const submitWord = () => {
    if (phase !== 'playing' || !input.trim() || !category) return
    const word = input.trim()
    if (found.includes(word)) { setInput(''); return }
    const normalized = word.replace(/[\u0591-\u05C7]/g, '')
    const match = category.items.find(item => item.replace(/[\u0591-\u05C7]/g, '') === normalized)
    if (match) {
      play('pop')
      setFound(f => [...f, match])
      setScore(s => s + 10)
    } else {
      play('error')
    }
    setInput('')
  }

  useEffect(() => { return () => clearInterval(timerRef.current) }, [])

  return (
    <div className="game-page">
      <div className="game-container" style={{ maxWidth: 480, margin: '0 auto', padding: '120px 20px 60px', textAlign: 'center' }}>
        <h1 className="game-title" style={{ fontSize: 'clamp(26px, 5vw, 38px)', fontWeight: 800, marginBottom: 8 }}>נ—£ן¸ ׳©׳˜׳£ ׳׳™׳׳•׳׳™</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>׳¨׳©׳•׳ ׳›׳׳” ׳©׳™׳•׳×׳¨ ׳׳™׳׳™׳ ׳׳”׳§׳˜׳’׳•׳¨׳™׳” ׳‘-60 ׳©׳ ׳™׳•׳×.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳ ׳§׳•׳“׳•׳×: {score}</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>ג³ {timeLeft}s</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳ ׳׳¦׳׳•: {found.length}</div>
        </div>
        {phase === 'idle' && (
          <>
            <BrainTip />
            <button className="hero-cta" onClick={startGame}>׳”׳×׳—׳</button>
          </>
        )}
        {phase === 'playing' && category && (
          <>
            <div style={{ fontSize: 24, fontWeight: 800, marginBottom: 16, color: 'var(--primary)' }}>
              ׳§׳˜׳’׳•׳¨׳™׳”: {category.name}
            </div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 20, maxWidth: 360, margin: '0 auto 20px' }}>
              <input
                autoFocus
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && submitWord()}
                style={{
                  flex: 1, padding: 12, borderRadius: 10, border: '2px solid var(--border)',
                  background: 'var(--surface-elevated)', color: 'var(--text)', fontSize: 16,
                  outline: 'none', direction: 'rtl',
                }}
                placeholder="׳”׳§׳׳“ ׳׳™׳׳”..."
              />
              <button className="hero-cta" style={{ padding: '10px 18px' }} onClick={submitWord}>+</button>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', maxWidth: 400, margin: '0 auto' }}>
              {found.map((w, i) => (
                <span key={w + i} className="glass" style={{ padding: '6px 12px', borderRadius: 8, fontSize: 13, fontWeight: 700 }}>{w}</span>
              ))}
            </div>
          </>
        )}
        {phase === 'done' && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>נ ׳¡׳™׳™׳׳×!</h2>
            <p style={{ fontSize: 18, marginBottom: 16 }}>׳ ׳§׳•׳“׳•׳×: {score} | ׳׳™׳׳™׳: {found.length}</p>
            <button className="hero-cta" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
          </div>
        )}
      </div>

      {/* BRAIN SCIENCE SECTION */}
      <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳©׳₪׳”</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳©׳˜׳£ ׳׳™׳׳•׳׳™ ׳׳׳׳ ׳‘׳׳•׳—</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳™׳¦׳™׳¨׳× ׳׳™׳׳™׳ ׳‘׳§׳˜׳’׳•׳¨׳™׳” ׳“׳•׳¨׳©׳× ׳’׳™׳©׳” ׳׳׳§׳¡׳™׳§׳•׳ ׳”׳׳ ׳˜׳׳™, ׳‘׳§׳¨׳” ׳׳©׳•׳ ׳™׳×, ׳•׳–׳™׳›׳¨׳•׳ ׳¡׳׳ ׳˜׳™ ג€” ׳©׳׳•׳© ׳׳¢׳¨׳›׳•׳× ׳‘׳׳•׳—</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { title: 'Lexical Access', desc: '׳”׳׳•׳— "׳©׳•׳׳£" ׳׳™׳׳™׳ ׳׳”׳׳§׳¡׳™׳§׳•׳ ׳”׳׳ ׳˜׳׳™ ג€” ׳׳׳’׳¨ ׳©׳ ׳¢׳©׳¨׳•׳× ׳׳׳₪׳™ ׳׳™׳׳™׳. ׳×׳¨׳’׳•׳ ׳׳©׳₪׳¨ ׳׳× ׳”׳׳”׳™׳¨׳•׳×.', icon: 'נ“–' },
            { title: 'Broca Area', desc: '׳׳–׳•׳¨ ׳‘׳¨׳•׳§׳” (PFC ׳¦׳™׳“׳™) ׳׳¢׳•׳¨׳‘ ׳‘׳׳—׳–׳•׳¨ ׳׳™׳׳™׳ ׳•׳‘׳”׳₪׳§׳× ׳©׳₪׳”. ׳₪׳’׳™׳¢׳” = anomia ג€” ׳׳ ׳׳•׳¦׳׳™׳ ׳׳™׳׳™׳.', icon: 'נ§ ' },
            { title: 'Semantic Network', desc: '׳׳™׳׳™׳ ׳׳§׳•׳©׳¨׳•׳× ׳‘׳׳•׳— ׳‘׳׳‘׳ ׳” ׳¡׳׳ ׳˜׳™ ג€” "׳›׳׳‘" ׳§׳¨׳•׳‘ ׳"׳—׳×׳•׳", ׳¨׳—׳•׳§ ׳"׳©׳•׳׳—׳". ׳”׳׳•׳— "׳’׳•׳׳©" ׳‘׳¨׳©׳×.', icon: 'נ•¸ן¸' },
            { title: 'Inhibitory Control', desc: '׳”׳׳•׳— ׳¦׳¨׳™׳ "׳׳“׳›׳" ׳׳™׳׳™׳ ׳©׳›׳‘׳¨ ׳׳׳¨׳ ׳• ׳•"׳׳׳ ׳•׳¢" ׳׳™׳׳™׳ ׳©׳׳ ׳‘׳§׳˜׳’׳•׳¨׳™׳”. PFC = ׳‘׳§׳¨׳”.', icon: 'נ›‘' },
            { title: 'Verbal Fluency', desc: '׳©׳˜׳£ ׳׳™׳׳•׳׳™ = ׳׳‘׳—׳ ׳ ׳•׳™׳¨׳•׳₪׳¡׳™׳›׳•׳׳•׳’׳™ ׳׳•׳‘׳™׳ ׳׳‘׳“׳™׳§׳× ׳×׳₪׳§׳•׳“ ׳”-PFC ׳•׳”׳§׳׳™׳₪׳” ׳”׳˜׳׳₪׳•׳¨׳׳™׳×. ׳—׳©׳•׳‘ ׳׳׳‘׳—׳•׳.', icon: 'נ¯' },
            { title: 'Dopamine & Creativity', desc: '׳׳—׳¥ ׳–׳׳ + ׳—׳™׳₪׳•׳© ׳׳™׳׳™׳ ׳׳©׳—׳¨׳¨׳™׳ ׳“׳•׳₪׳׳™׳. ׳׳¦׳‘ ׳–׳” ׳׳¢׳•׳“׳“ "׳—׳©׳™׳‘׳” ׳™׳¦׳™׳¨׳×׳™׳×" ג€” ׳׳™׳׳™׳ ׳׳ ׳©׳’׳¨׳×׳™׳•׳×.', icon: 'ג¡' },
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
