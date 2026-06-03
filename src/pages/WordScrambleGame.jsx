import { useState, useCallback, useEffect, useRef } from 'react'
import { useUser } from '../context/UserContext'
import { useKeyboardRestart } from '../hooks/useEffects'
import ShareResult from '../components/ShareResult'
import BrainTip from '../components/BrainTip'

const WORDS = ['׳׳•׳—', '׳–׳™׳›׳¨׳•׳', '׳§׳©׳‘', '׳¨׳™׳›׳•׳–', '׳׳”׳™׳¨׳•׳×', '׳—׳©׳™׳‘׳”', '׳×׳©׳•׳‘׳”', '׳׳™׳׳•׳', '׳›׳•׳—', '׳׳ ׳˜׳׳™', '׳׳•׳’׳™׳§׳”', '׳—׳•׳›׳׳”', '׳™׳¦׳™׳¨׳×׳™׳•׳×', '׳×׳‘׳•׳ ׳”', '׳“׳™׳•׳§', '׳¨׳₪׳׳§׳¡', '׳¢׳™׳‘׳•׳“', '׳ ׳×׳•׳ ׳™׳', '׳׳‘׳—׳', '׳×׳•׳¦׳׳”', '׳©׳™׳', '׳ ׳™׳¦׳—׳•׳', '׳׳˜׳¨׳”', '׳”׳¦׳׳—׳”', '׳©׳™׳₪׳•׳¨', '׳׳—׳©׳‘׳”', '׳‘׳™׳ ׳”', '׳—׳™׳“׳”', '׳₪׳×׳¨׳•׳', '׳׳×׳’׳¨']

function scramble(word) {
  const arr = word.split('')
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  const result = arr.join('')
  return result === word ? scramble(word) : result
}

function WordScrambleGame() {
  const { addPoints } = useUser()
  const [phase, setPhase] = useState('idle')
  const [word, setWord] = useState('')
  const [scrambled, setScrambled] = useState('')
  const [input, setInput] = useState('')
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(60)
  const [correct, setCorrect] = useState(0)
  const [highScore, setHighScore] = useState(() => Number.parseInt(localStorage.getItem('wordScrambleHighScore')) || 0)
  const timerRef = useRef(null)
  const inputRef = useRef(null)

  const nextWord = useCallback(() => {
    const w = WORDS[Math.floor(Math.random() * WORDS.length)]
    setWord(w)
    setScrambled(scramble(w))
    setInput('')
    inputRef.current?.focus()
  }, [])

  const startGame = useCallback(() => {
    setPhase('playing')
    setScore(0)
    setTimeLeft(60)
    setCorrect(0)
    nextWord()
    timerRef.current = setInterval(() => {
      if (document.hidden) return
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current)
          return 0
        }
        return t - 1
      })
    }, 1000)
  }, [nextWord])
  useKeyboardRestart(startGame, phase)

  useEffect(() => {
    if (timeLeft === 0 && phase === 'playing') {
      setPhase('over')
      const pts = Math.max(1, Math.floor(score / 5))
      addPoints(pts, 'wordScramble', score)
      if (score >= 30) window.dispatchEvent(new CustomEvent('brain-confetti'))
      window.dispatchEvent(new CustomEvent('brain-toast', { detail: { message: `+${pts} ׳ ׳§׳•׳“׳•׳×!`, type: 'xp' } }))
      if (score > highScore) {
        setHighScore(score)
        localStorage.setItem('wordScrambleHighScore', score.toString())
      }
    }
  }, [timeLeft, phase, score, highScore, addPoints])

  const handleSubmit = () => {
    if (input === word) {
      const pts = 15 + word.length * 3
      setScore(s => s + pts)
      setCorrect(c => c + 1)
      nextWord()
    } else {
      setScore(s => Math.max(0, s - 5))
      setInput('')
    }
  }

  const handleKey = (e) => {
    if (e.key === 'Enter') handleSubmit()
  }

  return (
    <div className="game-ui-container">
      <div className="game-ui-header">
        <h2>׳₪׳™׳¢׳ ׳•׳— ׳׳™׳׳™׳</h2>
        <p>׳¡׳“׳¨ ׳׳× ׳”׳׳•׳×׳™׳•׳× ׳›׳“׳™ ׳׳™׳¦׳•׳¨ ׳׳™׳׳” ׳ ׳›׳•׳ ׳”</p>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap', justifyContent: 'center' }}>
        <div style={{ background: 'var(--surface)', padding: '12px 20px', borderRadius: 14, border: '1px solid var(--border)', textAlign: 'center' }}>
          <p style={{ fontSize: 11, color: 'var(--text-secondary)' }}>׳ ׳§׳•׳“׳•׳×</p>
          <p style={{ fontSize: 22, fontWeight: 700, color: 'var(--primary)' }}>{score}</p>
        </div>
        <div style={{ background: 'var(--surface)', padding: '12px 20px', borderRadius: 14, border: '1px solid var(--border)', textAlign: 'center' }}>
          <p style={{ fontSize: 11, color: 'var(--text-secondary)' }}>׳–׳׳</p>
          <p style={{ fontSize: 22, fontWeight: 700, color: timeLeft <= 10 ? '#ff8a80' : 'var(--text)' }}>{timeLeft}s</p>
        </div>
        <div style={{ background: 'var(--surface)', padding: '12px 20px', borderRadius: 14, border: '1px solid var(--border)', textAlign: 'center' }}>
          <p style={{ fontSize: 11, color: 'var(--text-secondary)' }}>׳©׳™׳</p>
          <p style={{ fontSize: 22, fontWeight: 700, color: 'var(--warning)' }}>{highScore}</p>
        </div>
      </div>

      {phase === 'idle' && (
        <>
          <BrainTip />
          <button className="restart-btn" onClick={startGame} style={{ fontSize: 18, padding: '16px 48px' }}>׳”׳×׳—׳ ׳׳©׳—׳§</button>
        </>
      )}

      {phase === 'over' && (
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 36, fontWeight: 800, color: 'var(--primary)', marginBottom: 8 }}>{score} ׳ ׳§׳•׳“׳•׳×</p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 8 }}>׳׳™׳׳™׳ ׳ ׳›׳•׳ ׳•׳×: {correct}</p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>׳©׳™׳: {highScore}</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
            <ShareResult game="׳₪׳™׳¢׳ ׳•׳— ׳׳™׳׳™׳" score={score} />
            <button className="restart-btn" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
          </div>
          <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-muted)' }}>
            ׳׳—׳¥ <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Space</kbd> ׳׳• <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Enter</kbd> ׳›׳“׳™ ׳׳©׳—׳§ ׳©׳•׳‘
          </div>
        </div>
      )}

      {phase === 'playing' && (
        <div style={{ textAlign: 'center', width: 'min(400px, 90vw)' }}>
          <div style={{ fontSize: 48, fontWeight: 800, letterSpacing: 6, marginBottom: 24, color: 'var(--accent)', minHeight: 60 }}>
            {scrambled}
          </div>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKey}
            autoFocus
            style={{
              fontSize: 28,
              padding: '16px 24px',
              borderRadius: 16,
              border: '2px solid var(--border)',
              background: 'var(--surface)',
              color: 'var(--text)',
              fontFamily: 'inherit',
              fontWeight: 600,
              width: '100%',
              textAlign: 'center',
              outline: 'none',
              marginBottom: 16,
            }}
          />
          <button className="restart-btn" onClick={handleSubmit} style={{ fontSize: 16, padding: '12px 32px' }}>׳©׳׳— (Enter)</button>
        </div>
      )}

      {/* BRAIN SCIENCE SECTION */}
      <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳׳™׳׳™׳</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳₪׳™׳¢׳ ׳•׳— ׳׳™׳׳™׳ ׳׳׳׳ ׳‘׳׳•׳—</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳₪׳™׳¢׳ ׳•׳— ׳׳•׳×׳™׳•׳× ׳׳‘׳•׳׳‘׳׳•׳× ׳“׳•׳¨׳© ׳’׳™׳©׳” ׳׳׳§׳¡׳™׳§׳•׳ ׳”׳׳ ׳˜׳׳™ ג€” ׳׳•׳×׳• ׳׳׳’׳¨ ׳׳™׳׳™׳ ׳©׳׳›׳™׳ ׳¢׳©׳¨׳•׳× ׳׳׳₪׳™ ׳׳™׳׳™׳</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { title: 'Lexical Access', desc: '׳”׳׳•׳— ׳׳—׳₪׳© ׳‘׳׳׳’׳¨ ׳”׳׳™׳׳™׳ (lexicon) ׳׳™׳׳” ׳©׳׳×׳׳™׳׳” ׳׳׳•׳×׳™׳•׳×. Lexical access = ׳׳—׳–׳•׳¨ ׳׳”׳™׳¨ ׳׳׳׳’׳¨ ׳¢׳ ׳§.', icon: 'נ“–' },
            { title: 'Anagram Solving', desc: '׳₪׳×׳¨׳•׳ ׳׳ ׳’׳¨׳ = "׳׳¢׳¨׳‘׳‘" ׳׳•׳×׳™׳•׳× ׳‘׳׳•׳— ׳¢׳“ ׳©"׳ ׳•׳¦׳¨׳×" ׳׳™׳׳”. ׳–׳• ׳—׳™׳₪׳•׳© ׳‘׳׳¨׳—׳‘ ׳׳₪׳©׳¨׳•׳™׳•׳× ג€” ׳”׳׳•׳— "׳׳ ׳¡׳”" ׳¦׳™׳¨׳•׳₪׳™׳.', icon: 'נ§©' },
            { title: 'Broca & Retrieval', desc: '׳׳–׳•׳¨ ׳‘׳¨׳•׳§׳” ׳׳¢׳•׳¨׳‘ ׳‘׳׳—׳–׳•׳¨ ׳׳™׳׳™׳. ׳›׳©׳׳ ׳• "׳׳—׳₪׳©׳™׳" ׳׳™׳׳” ג€” ׳‘׳¨׳•׳§׳” "׳¡׳•׳¨׳§" ׳׳× ׳”׳׳§׳¡׳™׳§׳•׳. ׳₪׳’׳™׳¢׳” = anomia (׳׳ ׳׳•׳¦׳׳™׳ ׳׳™׳׳™׳).', icon: 'נ§ ' },
            { title: 'Parallel Letter Recognition', desc: '׳”׳׳•׳— ׳׳–׳”׳” ׳׳•׳×׳™׳•׳× ׳‘׳׳§׳‘׳™׳ ג€” ׳׳ ׳׳—׳× ׳׳—׳×. "cat" = ׳©׳׳•׳© ׳׳•׳×׳™׳•׳× ׳׳–׳•׳”׳•׳× ׳‘׳•-׳–׳׳ ׳™׳×. ׳–׳” ׳¢׳™׳‘׳•׳“ ׳׳§׳‘׳™׳׳™.', icon: 'ג¡' },
            { title: 'Word Superiority', desc: '׳׳ ׳• ׳׳–׳”׳™׳ ׳׳™׳׳” ׳©׳׳׳” ׳׳”׳¨ ׳™׳•׳×׳¨ ׳׳׳©׳¨ ׳׳•׳× ׳‘׳•׳“׳“׳×. Word superiority effect = ׳”׳׳•׳— "׳׳•׳”׳‘" ׳©׳׳׳™׳.', icon: 'נ‘ן¸' },
            { title: 'Bilingual Lexicon', desc: '׳“׳•-׳׳©׳•׳ ׳™׳ ׳׳¨׳׳™׳ lexicon ׳׳©׳•׳׳‘ ג€” ׳׳™׳׳™׳ ׳‘׳©׳×׳™ ׳©׳₪׳•׳× ׳׳•׳₪׳¢׳׳•׳× ׳‘׳•-׳–׳׳ ׳™׳×. ׳”׳׳•׳— "׳׳¢׳¨׳‘׳‘" ׳•"׳׳₪׳¨׳™׳“" ׳‘׳•-׳–׳׳ ׳™׳×.', icon: 'נ' },
            { title: 'Orthographic Processing', desc: '׳”׳׳•׳— ׳׳›׳™׳¨ ׳¦׳•׳¨׳•׳× ׳׳•׳×׳™׳•׳× (orthography) ׳‘׳׳™ ׳§׳©׳¨ ׳׳¦׳׳™׳. ׳׳ ׳• ׳§׳•׳¨׳׳™׳ ׳׳™׳׳™׳ ׳©׳׳׳•׳× ׳›"׳¦׳•׳¨׳•׳×" ג€” ׳׳ ׳›׳׳•׳×׳™׳•׳× ׳‘׳•׳“׳“׳•׳×.', icon: 'גן¸' },
            { title: 'Phonological Loop', desc: '׳›׳©׳׳ ׳• "׳׳¢׳•׳¨׳‘׳‘׳™׳" ׳׳•׳×׳™׳•׳× ג€” ׳”-motor loop "׳׳•׳׳¨" ׳׳•׳×׳ ׳‘׳§׳•׳. ׳–׳” ׳¢׳•׳–׳¨ ׳׳׳•׳— "׳׳©׳׳•׳¢" ׳¦׳™׳¨׳•׳₪׳™׳ ׳׳₪׳©׳¨׳™׳™׳.', icon: 'נ”' },
            { title: 'Semantic Priming', desc: '׳”׳׳•׳— "׳׳›׳™׳" ׳׳™׳׳™׳ ׳§׳©׳•׳¨׳•׳× ׳׳₪׳ ׳™ ׳©׳¨׳•׳׳” ׳׳•׳×׳. ׳׳ ׳”׳׳•׳×׳™׳•׳× ׳׳×׳—׳™׳׳•׳× ׳‘-"׳‘..." ג€” ׳”׳׳•׳— ׳׳›׳™׳ ׳׳™׳׳™׳ ׳©׳׳×׳—׳™׳׳•׳× ׳‘-׳‘.', icon: 'נ’¡' },
            { title: 'Neuroplasticity in Reading', desc: '׳׳™׳׳•׳ ׳׳™׳׳™׳ ׳׳©׳₪׳¨ ׳׳× ׳”׳׳–׳•׳¨׳™׳ ׳”׳׳©׳•׳ ׳™׳™׳ ׳‘׳׳•׳— ג€” ׳’׳ ׳׳ ׳׳ ׳§׳¨׳׳ ׳• ׳׳× ׳”׳׳™׳׳™׳. "׳›׳×׳™׳‘׳”" ׳•"׳₪׳×׳¨׳•׳" ׳׳—׳–׳§׳™׳ ׳׳× ׳׳•׳×׳ ׳׳¡׳׳•׳׳™׳.', icon: 'נ§¬' },
            { title: 'Frequency Effect', desc: '׳׳™׳׳™׳ ׳ ׳₪׳•׳¦׳•׳× ("׳‘׳™׳×", "׳׳™׳") ׳ ׳–׳›׳¨׳•׳× ׳׳”׳¨ ׳™׳•׳×׳¨ ׳׳׳™׳׳™׳ ׳ ׳“׳™׳¨׳•׳×. ׳”׳׳•׳— ׳׳¡׳•׳“׳¨ ׳׳₪׳™ "׳×׳“׳™׳¨׳•׳× ׳©׳™׳׳•׳©" ג€” Zipf law.', icon: 'נ“' },
            { title: 'Tip of the Tongue', desc: '׳›׳©׳׳ ׳• "׳™׳•׳“׳¢׳™׳" ׳׳× ׳”׳׳™׳׳” ׳׳‘׳ ׳׳ ׳׳•׳¦׳׳™׳ ׳׳•׳×׳” ג€” ׳–׳” TOT state. ׳”׳׳•׳— ׳׳¦׳ ׳׳× ׳”׳׳©׳׳¢׳•׳× ׳׳‘׳ ׳׳ ׳׳× ׳”׳¦׳׳™׳. ׳×׳•׳₪׳¢׳” ׳ ׳₪׳•׳¦׳”.', icon: 'נ‘…' },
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

export default WordScrambleGame
