import { useState, useCallback, useEffect, useRef } from 'react'
import { useUser } from '../context/UserContext'
import { useKeyboardRestart } from '../hooks/useEffects'
import ShareResult from '../components/ShareResult'
import BrainTip from '../components/BrainTip'

const SHAPES = ['נ”´', 'נ¦', 'נ¢', 'נ¨']

function NBackGame() {
  const { addPoints } = useUser()
  const [phase, setPhase] = useState('idle')
  const [n, setN] = useState(2)
  const [sequence, setSequence] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [wrong, setWrong] = useState(0)
  const [rounds, setRounds] = useState(0)
  const [highScore, setHighScore] = useState(() => Number.parseInt(localStorage.getItem('nBackHighScore')) || 0)
  const timeoutsRef = useRef([])

  const startGame = useCallback(() => {
    const seq = Array.from({ length: 25 }, () => Math.floor(Math.random() * SHAPES.length))
    setSequence(seq)
    setCurrentIndex(0)
    setScore(0)
    setCorrect(0)
    setWrong(0)
    setRounds(0)
    setPhase('playing')

    let idx = 0
    const show = () => {
      setCurrentIndex(idx)
      idx++
      if (idx < seq.length) {
        const t = setTimeout(show, 1500)
        timeoutsRef.current.push(t)
      } else {
        const t = setTimeout(() => {
          setPhase('over')
          const finalScore = Math.max(10, score + (correct - wrong) * 10)
          const pts = Math.max(1, Math.floor(finalScore / 5))
          addPoints(pts, 'nBack', finalScore)
          if (finalScore >= 30) window.dispatchEvent(new CustomEvent('brain-confetti'))
          window.dispatchEvent(new CustomEvent('brain-toast', { detail: { message: `+${pts} ׳ ׳§׳•׳“׳•׳×!`, type: 'xp' } }))
          if (finalScore > highScore) {
            setHighScore(finalScore)
            localStorage.setItem('nBackHighScore', finalScore.toString())
          }
        }, 1500)
        timeoutsRef.current.push(t)
      }
    }
    const t = setTimeout(show, 800)
    timeoutsRef.current.push(t)
  }, [n, score, correct, wrong, highScore, addPoints])
  useKeyboardRestart(startGame, phase)

  const handleMatch = useCallback((isMatch) => {
    if (phase !== 'playing' || currentIndex < n) return
    const prev = sequence[currentIndex - n]
    const curr = sequence[currentIndex]
    const actualMatch = prev === curr

    if (isMatch === actualMatch) {
      setScore(s => s + 20)
      setCorrect(c => c + 1)
    } else {
      setScore(s => Math.max(0, s - 10))
      setWrong(w => w + 1)
    }
    setRounds(r => r + 1)
  }, [phase, currentIndex, n, sequence])

  useEffect(() => {
    return () => timeoutsRef.current.forEach(clearTimeout)
  }, [])

  return (
    <div className="game-ui-container">
      <div className="game-ui-header">
        <h2>N-Back</h2>
        <p>׳”׳׳ ׳”׳¦׳•׳¨׳” ׳”׳ ׳•׳›׳—׳™׳× ׳–׳”׳” ׳׳¦׳•׳¨׳” ׳׳₪׳ ׳™ {n} ׳©׳׳‘׳™׳?</p>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap', justifyContent: 'center' }}>
        <div style={{ background: 'var(--surface)', padding: '12px 20px', borderRadius: 14, border: '1px solid var(--border)', textAlign: 'center' }}>
          <p style={{ fontSize: 11, color: 'var(--text-secondary)' }}>׳ ׳§׳•׳“׳•׳×</p>
          <p style={{ fontSize: 22, fontWeight: 700, color: 'var(--primary)' }}>{score}</p>
        </div>
        <div style={{ background: 'var(--surface)', padding: '12px 20px', borderRadius: 14, border: '1px solid var(--border)', textAlign: 'center' }}>
          <p style={{ fontSize: 11, color: 'var(--text-secondary)' }}>׳©׳׳‘ N</p>
          <p style={{ fontSize: 22, fontWeight: 700 }}>{n}</p>
        </div>
        <div style={{ background: 'var(--surface)', padding: '12px 20px', borderRadius: 14, border: '1px solid var(--border)', textAlign: 'center' }}>
          <p style={{ fontSize: 11, color: 'var(--text-secondary)' }}>׳©׳™׳</p>
          <p style={{ fontSize: 22, fontWeight: 700, color: 'var(--warning)' }}>{highScore}</p>
        </div>
      </div>

      {phase === 'idle' && (
        <div style={{ textAlign: 'center' }}>
          <BrainTip />
          <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>׳‘׳—׳¨ ׳¨׳׳× N:</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginBottom: 24 }}>
            {[1, 2, 3, 4].map(val => (
              <button key={val} className="restart-btn" onClick={() => setN(val)} style={{ fontSize: 16, opacity: n === val ? 1 : 0.5 }}>N={val}</button>
            ))}
          </div>
          <button className="restart-btn" onClick={startGame} style={{ fontSize: 18, padding: '16px 48px' }}>׳”׳×׳—׳ ׳׳©׳—׳§</button>
        </div>
      )}

      {phase === 'over' && (
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 36, fontWeight: 800, color: 'var(--primary)', marginBottom: 8 }}>{score} ׳ ׳§׳•׳“׳•׳×</p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 8 }}>׳ ׳›׳•׳ ׳•׳×: {correct} | ׳˜׳¢׳•׳™׳•׳×: {wrong}</p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>׳©׳™׳: {highScore}</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
            <ShareResult game="N-Back" score={score} />
            <button className="restart-btn" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
          </div>
          <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-muted)' }}>
            ׳׳—׳¥ <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Space</kbd> ׳׳• <kbd style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'inherit' }}>Enter</kbd> ׳›׳“׳™ ׳׳©׳—׳§ ׳©׳•׳‘
          </div>
        </div>
      )}

      {phase === 'playing' && sequence.length > 0 && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 80, marginBottom: 32, minHeight: 100 }}>
            {SHAPES[sequence[currentIndex]]}
          </div>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
            <button className="restart-btn" onClick={() => handleMatch(false)} style={{ fontSize: 18, padding: '14px 36px', background: 'linear-gradient(135deg, #FF4081, #F8BBD0)' }}>׳©׳•׳ ׳”</button>
            <button className="restart-btn" onClick={() => handleMatch(true)} style={{ fontSize: 18, padding: '14px 36px' }}>׳–׳”׳” ג“</button>
          </div>
          <p style={{ color: 'var(--text-secondary)', marginTop: 16, fontSize: 14 }}>{currentIndex + 1} / {sequence.length}</p>
        </div>
      )}

      {/* BRAIN SCIENCE SECTION */}
      <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ N-Back</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳׳” N-Back ׳”׳•׳ ׳”"׳–׳”׳‘" ׳©׳ ׳׳™׳׳•׳ ׳׳•׳—׳™</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>N-Back ׳”׳•׳ ׳”׳׳©׳—׳§ ׳”׳׳—׳§׳¨׳™ ׳”׳›׳™ ׳׳•׳›׳— ׳׳”׳¢׳׳׳× ׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳” ׳•׳׳™׳ ׳˜׳׳™׳’׳ ׳¦׳™׳” ׳ ׳•׳–׳׳™׳×</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { title: '׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”', desc: 'N-Back ׳׳׳׳¥ ׳׳× ׳”-DLPFC (׳§׳•׳¨׳˜׳§׳¡ ׳§׳“׳-׳׳¦׳—׳™ ׳¦׳™׳“׳™) ׳•׳׳× ׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳׳¢׳‘׳•׳“ ׳‘׳™׳—׳“. ׳–׳” "׳”׳׳¡׳" ׳©׳¢׳׳™׳• ׳”׳׳•׳— ׳—׳•׳©׳‘.', icon: 'נ§ ' },
            { title: 'Dual N-Back = ׳™׳¢׳™׳ ׳‘׳™׳•׳×׳¨', desc: 'Jaeggi et al. (2008): Dual N-Back (׳©׳ ׳™ ׳׳™׳׳“׳™׳ ׳‘׳•-׳–׳׳ ׳™׳×) ׳”׳¢׳׳” IQ ׳ ׳•׳–׳׳™ ׳‘-4 ׳ ׳§׳•׳“׳•׳× ׳׳׳—׳¨ 20 ׳™׳׳™׳.', icon: 'נ“ˆ' },
            { title: 'PFC + Parietal', desc: 'N-Back ׳׳₪׳¢׳™׳ ׳׳× ׳¨׳©׳× ׳”-frontoparietal ג€” ׳¨׳©׳× ׳”׳‘׳§׳¨׳” ׳”׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳× ׳”׳׳¨׳›׳–׳™׳×. ׳—׳™׳–׳•׳§ = ׳©׳׳™׳˜׳” ׳˜׳•׳‘׳” ׳™׳•׳×׳¨.', icon: 'ג¡' },
            { title: 'Dopamine', desc: '׳×׳©׳•׳‘׳•׳× ׳ ׳›׳•׳ ׳•׳× ׳׳©׳—׳¨׳¨׳•׳× ׳“׳•׳₪׳׳™׳. ׳”׳׳•׳— "׳׳•׳׳“" ׳׳” ׳”׳¦׳׳™׳— ׳•׳׳—׳–׳§ ׳׳× ׳”׳׳¡׳׳•׳׳™׳ ׳©׳¢׳‘׳“׳•. Reinforcement learning = biology.', icon: 'נ¯' },
            { title: 'Transfer Effect', desc: '׳”׳©׳™׳₪׳•׳¨ ׳‘-N-Back ׳¢׳•׳‘׳¨ ׳’׳ ׳׳׳©׳™׳׳•׳× ׳§׳©׳‘, ׳–׳™׳›׳¨׳•׳, ׳•׳׳£ ׳׳×׳׳˜׳™׳§׳”. ׳–׳” ׳׳ ׳¨׳§ "׳׳”׳×׳׳׳ ׳׳׳‘׳—׳".', icon: 'נ”„' },
            { title: '׳¨׳׳•׳× ׳§׳•׳©׳™', desc: 'n=2 ׳׳×׳—׳™׳. n=3-4 ׳׳×׳§׳“׳. n=5-6 = ׳׳•׳׳—׳”. ׳”׳׳•׳— ׳׳×׳׳™׳ ׳׳× ׳”׳§׳™׳‘׳•׳׳× ׳©׳׳• ׳׳׳×׳’׳¨. ׳›׳׳• ׳׳©׳§׳•׳׳•׳× ׳׳׳•׳—.', icon: 'נ‹ן¸' },
            { title: 'Insula Activation', desc: '׳”׳׳™׳ ׳¡׳•׳׳” ׳׳¢׳•׳¨׳‘׳× ׳‘-N-Back ג€” ׳”׳™׳ ׳׳ ׳”׳׳× "׳¢׳¨׳ ׳•׳×" ׳•"׳‘׳§׳¨׳”". ׳₪׳¢׳™׳׳•׳× ׳’׳‘׳•׳”׳” = ׳¨׳™׳›׳•׳– ׳˜׳•׳‘ ׳™׳•׳×׳¨.', icon: 'נ””' },
            { title: 'N-Back and ADHD', desc: 'N-Back ׳׳—׳“ ׳”׳›׳׳™׳ ׳”׳™׳¢׳™׳׳™׳ ׳׳”׳¢׳¨׳›׳× ADHD. ׳™׳׳“׳™׳ ׳¢׳ ADHD ׳׳¨׳׳™׳ ׳₪׳¢׳™׳׳•׳× DLPFC ׳ ׳׳•׳›׳” ׳™׳•׳×׳¨. ׳׳™׳׳•׳ ׳׳©׳₪׳¨.', icon: 'נ§©' },
            { title: 'Neurofeedback', desc: 'N-Back ׳׳©׳׳© ׳’׳ ׳›׳‘׳¡׳™׳¡ ׳-neurofeedback ג€” ׳׳™׳׳•׳ ׳©׳‘׳• ׳”׳׳•׳— ׳¨׳•׳׳” ׳׳× ׳”׳₪׳¢׳™׳׳•׳× ׳©׳׳• ׳‘׳–׳׳ ׳׳׳× ׳•׳׳•׳׳“ ׳׳©׳׳•׳˜.', icon: 'נ“' },
            { title: 'Load Theory', desc: '׳×׳™׳׳•׳¨׳™׳™׳× ׳”׳¢׳•׳׳¡ (Load Theory): ׳›׳›׳ ׳©׳¢׳•׳׳¡ ׳”׳¢׳‘׳•׳“׳” ׳’׳“׳•׳ ׳™׳•׳×׳¨ ג€” ׳›׳ ׳”׳§׳©׳‘ "׳׳¡׳•׳ ׳" ׳˜׳•׳‘ ׳™׳•׳×׳¨. N-Back ׳׳’׳‘׳™׳¨ ׳׳× ׳”׳¢׳•׳׳¡.', icon: 'ג–ן¸' },
            { title: 'Capacity Expansion', desc: '׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳” ׳׳•׳’׳‘׳ ׳-4ֲ±1 ׳₪׳¨׳™׳˜׳™׳. ׳׳™׳׳•׳ N-Back ׳׳¨׳—׳™׳‘ ׳׳× ׳”׳§׳™׳‘׳•׳׳× ׳‘-15-20% ׳׳׳—׳¨ 4 ׳©׳‘׳•׳¢׳•׳×.', icon: 'נ“¦' },
            { title: 'fMRI Evidence', desc: '׳¡׳¨׳™׳§׳•׳× fMRI ׳׳¨׳׳•׳× ׳™׳¨׳™׳“׳” ׳‘׳₪׳¢׳™׳׳•׳× DLPFC ׳׳׳—׳¨ ׳׳™׳׳•׳ N-Back ג€” ׳”׳׳•׳— ׳ ׳¢׳©׳” "׳™׳¢׳™׳" ׳™׳•׳×׳¨, ׳׳ ׳₪׳¢׳™׳ ׳™׳•׳×׳¨.', icon: 'נ§²' },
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

export default NBackGame
