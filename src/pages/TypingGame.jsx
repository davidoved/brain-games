import { useState, useCallback, useEffect, useRef } from 'react'
import { useUser } from '../context/UserContext'
import { useKeyboardRestart } from '../hooks/useEffects'
import ShareResult from '../components/ShareResult'
import BrainTip from '../components/BrainTip'

const WORDS = ['׳׳•׳—', '׳–׳™׳›׳¨׳•׳', '׳§׳©׳‘', '׳¨׳™׳›׳•׳–', '׳׳”׳™׳¨׳•׳×', '׳—׳©׳™׳‘׳”', '׳×׳©׳•׳‘׳”', '׳׳™׳׳•׳', '׳›׳•׳—', '׳׳ ׳˜׳׳™', '׳׳•׳’׳™׳§׳”', '׳—׳•׳›׳׳”', '׳™׳¦׳™׳¨׳×׳™׳•׳×', '׳×׳‘׳•׳ ׳”', '׳“׳™׳•׳§', '׳¨׳₪׳׳§׳¡', '׳¢׳™׳‘׳•׳“', '׳ ׳×׳•׳ ׳™׳', '׳׳‘׳—׳', '׳×׳•׳¦׳׳”', '׳©׳™׳', '׳ ׳™׳¦׳—׳•׳', '׳׳˜׳¨׳”', '׳”׳¦׳׳—׳”', '׳©׳™׳₪׳•׳¨']

function TypingGame() {
  const { addPoints } = useUser()
  const [phase, setPhase] = useState('idle')
  const [word, setWord] = useState('')
  const [input, setInput] = useState('')
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(60)
  const [correct, setCorrect] = useState(0)
  const [streak, setStreak] = useState(0)
  const [highScore, setHighScore] = useState(() => Number.parseInt(localStorage.getItem('typingHighScore')) || 0)
  const [celebration, setCelebration] = useState(null)
  const timerRef = useRef(null)
  const inputRef = useRef(null)

  const nextWord = useCallback(() => {
    const w = WORDS[Math.floor(Math.random() * WORDS.length)]
    setWord(w)
    setInput('')
    inputRef.current?.focus()
  }, [])

  const startGame = useCallback(() => {
    setPhase('playing')
    setScore(0)
    setTimeLeft(60)
    setCorrect(0)
    setStreak(0)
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
      const accuracy = correct > 0 ? 100 : 0
      addPoints(Math.max(1, Math.floor(score / 5)), 'typing', score, accuracy).then(cd => {
        setCelebration(cd)
      })
      if (score >= 40) window.dispatchEvent(new CustomEvent('brain-confetti'))
      window.dispatchEvent(new CustomEvent('brain-toast', { detail: { message: `+${Math.max(1, Math.floor(score / 5))} ׳ ׳§׳•׳“׳•׳×!`, type: 'xp' } }))
      if (score > highScore) {
        setHighScore(score)
        localStorage.setItem('typingHighScore', score.toString())
      }
    }
  }, [timeLeft, phase, score, correct, highScore, addPoints])

  const handleInput = (e) => {
    const val = e.target.value
    setInput(val)
    if (val === word) {
      const newStreak = streak + 1
      const bonus = newStreak >= 3 ? 10 : newStreak >= 2 ? 5 : 0
      const pts = 10 + word.length * 2 + bonus
      setScore(s => s + pts)
      setCorrect(c => c + 1)
      setStreak(newStreak)
      nextWord()
    } else if (word.startsWith(val)) {
      // still typing correctly
    } else {
      setStreak(0)
    }
  }

  return (
    <>
    <div className="game-ui-container">
      <div className="game-ui-header">
        <h2>׳”׳§׳׳“׳” ׳׳”׳™׳¨׳”</h2>
        <p>׳”׳§׳׳“ ׳׳× ׳”׳׳™׳׳™׳ ׳‘׳׳”׳™׳¨׳•׳× ג€” ׳›׳›׳ ׳©׳×׳”׳™׳” ׳׳“׳•׳™׳§ ׳™׳•׳×׳¨, ׳×׳¨׳•׳•׳™׳— ׳™׳•׳×׳¨</p>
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
          <p style={{ fontSize: 11, color: 'var(--text-secondary)' }}>׳¨׳¦׳£</p>
          <p style={{ fontSize: 22, fontWeight: 700, color: streak >= 2 ? 'var(--success)' : 'var(--text)' }}>{streak}נ”¥</p>
        </div>
        <div style={{ background: 'var(--surface)', padding: '12px 20px', borderRadius: 14, border: '1px solid var(--border)', textAlign: 'center' }}>
          <p style={{ fontSize: 11, color: 'var(--text-secondary)' }}>׳©׳™׳</p>
          <p style={{ fontSize: 22, fontWeight: 700, color: 'var(--warning)' }}>{highScore}</p>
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

      {phase === 'over' && (
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 36, fontWeight: 800, color: 'var(--primary)', marginBottom: 8 }}>{score} ׳ ׳§׳•׳“׳•׳×</p>

          {celebration && (
            <div style={{display:'flex',gap:10,flexWrap:'wrap',justifyContent:'center',marginBottom:16}}>
              <div style={{background:'linear-gradient(135deg,rgba(99,102,241,0.15),rgba(168,85,247,0.15))',border:'1px solid rgba(99,102,241,0.3)',borderRadius:14,padding:'8px 16px',fontSize:14,fontWeight:700,color:'var(--primary)'}}>
                +{celebration.xpGained} XP
              </div>
              <div style={{background:'linear-gradient(135deg,rgba(255,107,53,0.15),rgba(255,152,0,0.15))',border:'1px solid rgba(255,152,0,0.3)',borderRadius:14,padding:'8px 16px',fontSize:14,fontWeight:700,color:'#ffc107'}}>
                {celebration.streak >= 2 ? `${celebration.streak} ׳™׳׳™׳ ׳‘׳¨׳¦׳£ נ”¥` : '׳™׳•׳ 1 נ”¥'}
              </div>
              {celebration.leveledUp && (
                <div style={{background:'linear-gradient(135deg,rgba(57,255,20,0.15),rgba(34,211,238,0.15))',border:'1px solid rgba(57,255,20,0.4)',borderRadius:14,padding:'8px 16px',fontSize:14,fontWeight:800,color:'var(--success)',animation:'highScorePop 0.6s ease'}}>
                  נ†™ ׳¨׳׳” ׳—׳“׳©׳”! {celebration.newLevel}
                </div>
              )}
            </div>
          )}

          {celebration?.achievementsEarned?.length > 0 && (
            <div style={{marginBottom:16,animation:'fadeInUp 0.5s ease'}}>
              <div style={{fontSize:13,color:'var(--text-secondary)',marginBottom:8,fontWeight:600}}>׳”׳™׳©׳’׳™׳ ׳—׳“׳©׳™׳:</div>
              <div style={{display:'flex',gap:8,flexWrap:'wrap',justifyContent:'center'}}>
                {celebration.achievementsEarned.map(a=>(
                  <div key={a.id} style={{background:'linear-gradient(135deg,rgba(255,204,0,0.12),rgba(255,152,0,0.12))',border:'1px solid rgba(255,204,0,0.35)',borderRadius:14,padding:'10px 16px',display:'flex',alignItems:'center',gap:8,fontSize:14,fontWeight:700,color:'#ffc107'}}>
                    <span style={{fontSize:20}}>{a.icon}</span>
                    <span>{a.title}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <p style={{ color: 'var(--text-secondary)', marginBottom: 8 }}>׳׳™׳׳™׳ ׳ ׳›׳•׳ ׳•׳×: {correct}</p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>׳©׳™׳: {highScore}</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <ShareResult game="׳”׳§׳׳“׳” ׳׳”׳™׳¨׳”" score={score} accuracy={correct > 0 ? 100 : 0} level={celebration?.newLevel} />
            <button className="restart-btn" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
          </div>
          <div style={{ textAlign: 'center', marginTop: 12, fontSize: 12, color: 'var(--text-muted)' }}>
            ׳׳—׳¥ <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Space</kbd> ׳׳• <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Enter</kbd> ׳›׳“׳™ ׳׳©׳—׳§ ׳©׳•׳‘
          </div>
        </div>
      )}

      {phase === 'playing' && (
        <div style={{ textAlign: 'center', width: 'min(400px, 90vw)' }}>
          <div style={{ fontSize: 42, fontWeight: 700, marginBottom: 24, letterSpacing: 4, minHeight: 56 }}>
            {word.split('').map((char, i) => (
              <span key={i} style={{ color: i < input.length ? (input[i] === char ? 'var(--success)' : '#ff8a80') : 'var(--text)' }}>
                {char}
              </span>
            ))}
          </div>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={handleInput}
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
            }}
          />
        </div>
      )}
    </div>

    {/* BRAIN SCIENCE SECTION */}
    <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳”׳§׳׳“׳”</div>
        <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳”׳§׳׳“׳” ׳׳”׳™׳¨׳” ׳׳׳׳ ׳× ׳‘׳׳•׳—</h3>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳”׳§׳׳“׳” ׳׳”׳™׳¨׳” ׳“׳•׳¨׳©׳× ׳×׳™׳׳•׳ ׳׳•׳˜׳•׳¨׳™, ׳–׳™׳›׳¨׳•׳ ׳׳•׳˜׳•׳¨׳™, ׳•׳¢׳™׳‘׳•׳“ ׳•׳™׳–׳•׳׳׳™-׳©׳׳™׳¢׳×׳™ ג€” ׳©׳׳•׳© ׳׳¢׳¨׳›׳•׳× ׳‘׳׳§׳‘׳™׳</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
        {[
          { title: 'Motor Program', desc: '׳”׳§׳׳“׳” ׳”׳•׳₪׳›׳× ׳"׳×׳•׳›׳ ׳™׳× ׳׳•׳˜׳•׳¨׳™׳×" ׳‘-basal ganglia ׳•-cerebellum. ׳”׳׳•׳— "׳׳¨׳™׳¥" ׳׳× ׳”׳×׳•׳›׳ ׳™׳× ׳‘׳׳™ ׳׳—׳©׳•׳‘ ׳¢׳ ׳›׳ ׳׳•׳×.', icon: 'ג™ן¸' },
          { title: 'Somatosensory Cortex', desc: '׳”׳§׳׳™׳₪׳” ׳”׳¡׳•׳׳˜׳•׳¡׳ ׳¡׳•׳¨׳™׳× ׳׳§׳‘׳׳× ׳׳©׳•׳‘ ׳׳§׳¦׳•׳× ׳”׳׳¦׳‘׳¢׳•׳×. ׳”׳׳•׳— "׳™׳•׳“׳¢" ׳׳™׳₪׳” ׳›׳ ׳׳¦׳‘׳¢ ׳‘׳׳™ ׳׳¨׳׳•׳× ׳׳•׳×׳”.', icon: 'ג‹' },
          { title: 'Broca & Wernicke', desc: '׳”׳§׳׳“׳” ׳׳₪׳¢׳™׳׳” ׳׳× ׳׳–׳•׳¨׳™ ׳”׳©׳₪׳” ג€” ׳‘׳¨׳•׳§׳” (׳”׳₪׳§׳”) ׳•׳•׳•׳¨׳ ׳™׳§׳” (׳”׳‘׳ ׳”). ׳”׳׳•׳— "׳©׳•׳׳¢" ׳׳× ׳”׳׳™׳׳” ׳›׳©׳”׳•׳ ׳׳§׳׳™׳“.', icon: 'נ—£ן¸' },
          { title: 'Visual Word Form', desc: 'VWFA (Visual Word Form Area) ׳‘׳׳•׳— ׳”׳§׳˜׳ ׳׳–׳”׳” ׳¦׳•׳¨׳•׳× ׳©׳ ׳׳™׳׳™׳ ׳©׳׳׳•׳×. ׳׳ ׳• ׳§׳•׳¨׳׳™׳ ׳׳™׳׳™׳ ג€” ׳׳ ׳׳•׳×׳™׳•׳×.', icon: 'נ‘ן¸' },
          { title: 'Dopamine Reward', desc: '׳›׳ ׳׳™׳׳” ׳ ׳›׳•׳ ׳” ׳׳©׳—׳¨׳¨׳× ׳“׳•׳₪׳׳™׳. ׳¨׳¦׳£ ׳©׳ ׳”׳¦׳׳—׳•׳× = ׳¨׳¦׳£ ׳“׳•׳₪׳׳™׳ = ׳—׳™׳–׳•׳§ ׳”׳׳•׳˜׳™׳‘׳¦׳™׳” ׳׳”׳׳©׳™׳.', icon: 'נ¯' },
          { title: 'Finger Independence', desc: '׳׳›׳ ׳׳¦׳‘׳¢ ׳™׳™׳¦׳•׳’ ׳ ׳₪׳¨׳“ ׳‘׳§׳•׳¨׳˜׳§׳¡ ׳”׳׳•׳˜׳•׳¨׳™. ׳׳™׳׳•׳ ׳”׳§׳׳“׳” ׳׳’׳“׳™׳ ׳׳× ׳”׳™׳™׳¦׳•׳’ ׳©׳ ׳”׳׳¦׳‘׳¢׳•׳× ׳‘׳׳•׳—.', icon: 'נ§ ' },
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
    </>
  )
}

export default TypingGame
