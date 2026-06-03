import { useEffect, useRef, useState } from 'react'
import { useAudio } from '../hooks/useAudio'
import BrainTip from '../components/BrainTip'

function generateChain(length = 5) {
  const ops = ['+', '-', '*']
  const nums = Array.from({ length: length + 1 }, () => Math.floor(Math.random() * 9) + 1)
  const chainOps = Array.from({ length }, () => ops[Math.floor(Math.random() * ops.length)])
  let result = nums[0]
  for (let i = 0; i < length; i++) {
    if (chainOps[i] === '+') result += nums[i + 1]
    else if (chainOps[i] === '-') result -= nums[i + 1]
    else result *= nums[i + 1]
  }
  const expr = nums.map((n, i) => (i < length ? `${n} ${chainOps[i]} ` : `${n}`)).join('')
  return { expr, result, nums, chainOps }
}

export default function MathChainGame() {
  const { play } = useAudio()
  const [phase, setPhase] = useState('idle')
  const [chain, setChain] = useState(null)
  const [input, setInput] = useState('')
  const [round, setRound] = useState(0)
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(() => { try { return Number(localStorage.getItem('da_chain_best')) || 0 } catch { return 0 } })
  const [timeLeft, setTimeLeft] = useState(45)
  const timerRef = useRef(null)

  const startGame = () => {
    setScore(0)
    setRound(0)
    setTimeLeft(45)
    nextRound(0)
    setPhase('playing')
    timerRef.current = setInterval(() => {
      setTimeLeft(t => { if (t <= 1) { clearInterval(timerRef.current); setPhase('done'); return 0 } return t - 1 })
    }, 1000)
  }

  const nextRound = (r) => {
    setChain(generateChain(3 + Math.floor(r / 3)))
    setInput('')
    setRound(r + 1)
  }

  const submit = () => {
    if (!chain || phase !== 'playing') return
    const val = Number(input)
    if (val === chain.result) {
      play('pop')
      setScore(s => s + 10 + chain.chainOps.length * 2)
      nextRound(round)
    } else {
      play('error')
    }
    setInput('')
  }

  useEffect(() => { return () => clearInterval(timerRef.current) }, [])

  return (
    <div className="game-page">
      <div className="game-container" style={{ maxWidth: 480, margin: '0 auto', padding: '120px 20px 60px', textAlign: 'center' }}>
        <h1 className="game-title" style={{ fontSize: 'clamp(26px, 5vw, 38px)', fontWeight: 800, marginBottom: 8 }}>ג›“ן¸ ׳©׳¨׳©׳¨׳× ׳—׳©׳‘׳•׳</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>׳₪׳×׳•׳¨ ׳׳× ׳©׳¨׳©׳¨׳× ׳”׳₪׳¢׳•׳׳•׳× ׳‘׳–׳¨׳™׳–׳•׳×.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳ ׳§׳•׳“׳•׳×: {score}</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>ג³ {timeLeft}s</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳©׳™׳: {best || 'ג€”'}</div>
        </div>
        {phase === 'idle' && (
          <>
            <BrainTip />
            <button className="hero-cta" onClick={startGame}>׳”׳×׳—׳</button>
          </>
        )}
        {phase === 'playing' && chain && (
          <>
            <div style={{ fontSize: 28, fontWeight: 800, marginBottom: 20, letterSpacing: 2, direction: 'ltr' }}>
              {chain.expr} = ?
            </div>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 16 }}>
              <input
                autoFocus
                type="number"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && submit()}
                style={{ padding: 12, borderRadius: 10, border: '2px solid var(--border)', background: 'var(--surface-elevated)', color: 'var(--text)', fontSize: 18, width: 140, textAlign: 'center', outline: 'none' }}
              />
              <button className="hero-cta" style={{ padding: '10px 18px' }} onClick={submit}>׳‘׳“׳•׳§</button>
            </div>
          </>
        )}
        {phase === 'done' && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>נ ׳¡׳™׳™׳׳×!</h2>
            <p style={{ fontSize: 18, marginBottom: 16 }}>׳ ׳§׳•׳“׳•׳×: {score} | ׳¡׳‘׳‘׳™׳: {round - 1}</p>
            {score > best && <p style={{ color: '#69F0AE', fontWeight: 800 }}>׳©׳™׳ ׳—׳“׳©!</p>}
            <button className="hero-cta" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
          </div>
        )}
      </div>

      {/* BRAIN SCIENCE SECTION */}
      <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳׳×׳׳˜׳™׳§׳”</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳©׳¨׳©׳¨׳× ׳—׳™׳©׳•׳‘׳™׳ ׳׳׳׳ ׳× ׳‘׳׳•׳—</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳©׳¨׳©׳¨׳× ׳—׳™׳©׳•׳‘׳™׳ ׳“׳•׳¨׳©׳× ׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”, ׳¢׳™׳‘׳•׳“ ׳׳¡׳₪׳¨׳™, ׳•׳×׳™׳׳•׳ ׳׳ ׳˜׳׳™ ג€” ׳›׳ ׳”׳“׳¨׳</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { title: 'Mental Math Chain', desc: '׳©׳¨׳©׳¨׳× ׳—׳™׳©׳•׳‘׳™׳ ׳“׳•׳¨׳©׳× ׳׳× ׳”-IPS (intraparietal sulcus) ׳׳—׳™׳©׳•׳‘ ׳•׳׳× ׳”-PFC ׳׳©׳׳™׳¨׳× ׳”׳×׳•׳¦׳׳” ׳”׳‘׳™׳ ׳™׳™׳. ׳©׳ ׳™ ׳׳–׳•׳¨׳™׳ ׳‘׳•-׳–׳׳ ׳™׳×.', icon: 'נ”—' },
            { title: 'Working Memory Load', desc: '׳›׳ ׳×׳•׳¦׳׳” ׳‘׳™׳ ׳™׳™׳ ׳ ׳©׳׳¨׳× ׳‘׳–׳™׳›׳¨׳•׳ ׳”׳¢׳‘׳•׳“׳”. 3+ ׳©׳׳‘׳™׳ = ׳¢׳•׳׳¡ ׳›׳‘׳“. ׳”׳׳•׳— ׳¦׳¨׳™׳ "׳׳¨׳•׳§׳" ׳•"׳׳׳׳" ׳׳× ׳”-laptop ׳”׳׳ ׳˜׳׳™.', icon: 'נ’¾' },
            { title: 'Arithmetic Fluency', desc: '׳—׳™׳©׳•׳‘׳™׳ ׳׳•׳˜׳•׳׳˜׳™׳™׳ ׳׳©׳—׳¨׳¨׳™׳ ׳׳©׳׳‘׳™׳ ׳׳©׳׳‘׳™׳ ׳׳•׳¨׳›׳‘׳™׳ ׳™׳•׳×׳¨. ׳׳™׳׳•׳ ׳׳©׳₪׳¨ ׳׳× ׳”-fluency ג€” ׳׳” ׳©׳׳׳₪׳©׳¨ ׳©׳¨׳©׳¨׳׳•׳× ׳׳¨׳•׳›׳•׳× ׳™׳•׳×׳¨.', icon: 'ג¡' },
            { title: 'Error Detection', desc: '׳›׳©׳”׳×׳•׳¦׳׳” ׳׳ "׳׳¨׳’׳™׳©׳”" ׳ ׳›׳•׳ ׳” ג€” ׳”׳׳•׳— ׳׳₪׳¢׳™׳ ׳׳× ׳”-ACC (anterior cingulate) ׳׳‘׳“׳™׳§׳”. "Sense of number" = ׳™׳›׳•׳׳× ׳׳•׳—׳™׳× ׳׳׳™׳×׳™׳×.', icon: 'נ”' },
            { title: 'Dopamine Reward', desc: '׳›׳ ׳×׳©׳•׳‘׳” ׳ ׳›׳•׳ ׳” ׳׳©׳—׳¨׳¨׳× ׳“׳•׳₪׳׳™׳. ׳©׳¨׳©׳¨׳× ׳©׳ ׳”׳¦׳׳—׳•׳× = ׳¨׳¦׳£ ׳“׳•׳₪׳׳™׳ ׳©׳׳—׳–׳§ ׳׳× ׳”׳¨׳¦׳•׳ ׳׳”׳׳©׳™׳. ׳–׳” learning by reward.', icon: 'נ¯' },
            { title: 'Cognitive Endurance', desc: '׳©׳¨׳©׳¨׳× ׳׳¨׳•׳›׳” ׳“׳•׳¨׳©׳× "׳¡׳™׳‘׳•׳׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×". ׳׳™׳׳•׳ ׳׳©׳₪׳¨ ׳׳× ׳”׳™׳›׳•׳׳× ׳׳¢׳‘׳“ ׳׳¡׳₪׳¨׳™׳ ׳׳׳•׳¨׳ ׳–׳׳ ג€” ׳›׳׳• ׳¨׳™׳¦׳× ׳׳¨׳×׳•׳ ׳׳׳•׳—.', icon: 'נƒ' },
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
