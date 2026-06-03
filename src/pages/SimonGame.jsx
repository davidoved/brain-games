import { useEffect, useRef, useState } from 'react'
import { useAudio } from '../hooks/useAudio'
import BrainTip from '../components/BrainTip'

const COLORS = [
  { id: 0, bg: '#EF5350', active: '#FFCDD2' },
  { id: 1, bg: '#42A5F5', active: '#BBDEFB' },
  { id: 2, bg: '#66BB6A', active: '#C8E6C9' },
  { id: 3, bg: '#FFA726', active: '#FFE0B2' },
]

export default function SimonGame() {
  const { play } = useAudio()
  const [phase, setPhase] = useState('idle')
  const [sequence, setSequence] = useState([])
  const [playerIdx, setPlayerIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(() => { try { return Number(localStorage.getItem('da_simon_best')) || 0 } catch { return 0 } })
  const [flash, setFlash] = useState(null)
  const [strict, setStrict] = useState(false)
  const playingRef = useRef(false)

  const startGame = () => {
    const first = [Math.floor(Math.random() * 4)]
    setSequence(first)
    setPlayerIdx(0)
    setScore(0)
    setPhase('watch')
    setTimeout(() => playSequence(first), 500)
  }

  const playSequence = async (seq) => {
    playingRef.current = true
    for (const id of seq) {
      setFlash(id)
      play('click')
      await new Promise(r => setTimeout(r, 400))
      setFlash(null)
      await new Promise(r => setTimeout(r, 200))
    }
    playingRef.current = false
    setPhase('play')
  }

  const clickPad = (id) => {
    if (phase !== 'play' || playingRef.current) return
    setFlash(id)
    setTimeout(() => setFlash(null), 250)
    if (id === sequence[playerIdx]) {
      play('pop')
      const nextIdx = playerIdx + 1
      if (nextIdx === sequence.length) {
        const nextScore = score + sequence.length * 10
        setScore(nextScore)
        if (nextScore > best) {
          setBest(nextScore)
          try { localStorage.setItem('da_simon_best', String(nextScore)) } catch {}
        }
        const nextSeq = [...sequence, Math.floor(Math.random() * 4)]
        setSequence(nextSeq)
        setPlayerIdx(0)
        setPhase('watch')
        setTimeout(() => playSequence(nextSeq), 800)
      } else {
        setPlayerIdx(nextIdx)
      }
    } else {
      play('error')
      if (strict) {
        setPhase('done')
      } else {
        setPlayerIdx(0)
        setPhase('watch')
        setTimeout(() => playSequence(sequence), 800)
      }
    }
  }

  return (
    <div className="game-page">
      <div className="game-container" style={{ maxWidth: 420, margin: '0 auto', padding: '120px 20px 60px', textAlign: 'center' }}>
        <h1 className="game-title" style={{ fontSize: 'clamp(26px, 5vw, 38px)', fontWeight: 800, marginBottom: 8 }}>נµ ׳¡׳™׳™׳׳•׳</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>׳—׳–׳•׳¨ ׳¢׳ ׳”׳¡׳“׳¨׳” ג€” ׳”׳™׳ ׳׳×׳׳¨׳›׳× ׳‘׳›׳ ׳¡׳‘׳‘.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳©׳׳‘: {sequence.length}</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳ ׳§׳•׳“׳•׳×: {score}</div>
          <div className="glass" style={{ padding: '8px 14px', borderRadius: 12, fontWeight: 700 }}>׳©׳™׳: {best || 'ג€”'}</div>
        </div>
        <div style={{ marginBottom: 12 }}>
          <label style={{ fontSize: 13, color: 'var(--text-secondary)', cursor: 'pointer' }}>
            <input type="checkbox" checked={strict} onChange={e => setStrict(e.target.checked)} style={{ marginLeft: 6 }} />
            ׳׳¦׳‘ ׳§׳©׳” (׳˜׳¢׳•׳× = ׳¡׳™׳•׳)
          </label>
        </div>
        {phase === 'idle' && (
          <>
            <BrainTip />
            <button className="hero-cta" onClick={startGame}>׳”׳×׳—׳</button>
          </>
        )}
        {(phase === 'watch' || phase === 'play' || phase === 'done') && (
          <>
            {phase === 'watch' && <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 12 }}>נ‘€ ׳¦׳₪׳”...</div>}
            {phase === 'play' && <div style={{ fontSize: 14, color: '#69F0AE', marginBottom: 12 }}>נ® ׳×׳•׳¨׳!</div>}
            {phase === 'done' && (
              <div style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 18, fontWeight: 800, color: '#FF5252', marginBottom: 8 }}>׳˜׳¢׳•׳×!</div>
                <div style={{ fontSize: 14, marginBottom: 8 }}>׳©׳׳‘: {sequence.length - 1} | ׳ ׳§׳•׳“׳•׳×: {score}</div>
                <button className="hero-cta" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
              </div>
            )}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, maxWidth: 280, margin: '0 auto' }}>
              {COLORS.map(c => (
                <button key={c.id} onClick={() => clickPad(c.id)} style={{
                  aspectRatio: '1', borderRadius: '50%', border: '4px solid var(--border)',
                  background: flash === c.id ? c.active : c.bg, cursor: 'pointer',
                  transform: flash === c.id ? 'scale(1.05)' : 'scale(1)', transition: 'all 0.15s',
                }} />
              ))}
            </div>
          </>
        )}
      </div>

      {/* BRAIN SCIENCE SECTION */}
      <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳¡׳™׳™׳׳•׳</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳׳©׳—׳§ ׳¡׳™׳™׳׳•׳ ׳׳׳׳ ׳‘׳׳•׳—</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳—׳–׳¨׳” ׳¢׳ ׳¨׳¦׳£ ׳¦׳‘׳¢׳™׳-׳¦׳׳™׳׳™׳ ׳“׳•׳¨׳©׳× ׳–׳™׳›׳¨׳•׳ ׳§׳¦׳¨-׳˜׳•׳•׳—, ׳§׳©׳‘, ׳•׳×׳™׳׳•׳ ׳—׳–׳•׳×׳™-׳©׳׳™׳¢׳×׳™</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { title: 'Auditory-Visual Binding', desc: '׳¡׳™׳™׳׳•׳ ׳׳—׳‘׳¨ ׳¦׳׳™׳ ׳•׳¦׳‘׳¢ ג€” "binding" ׳—׳–׳•׳×׳™-׳©׳׳™׳¢׳×׳™. ׳”׳׳•׳— ׳׳•׳׳“ ׳׳§׳©׳¨ ׳‘׳™׳ ׳—׳•׳©׳™׳. Multi-sensory integration.', icon: 'נ”—' },
            { title: 'Serial Memory', desc: '׳–׳™׳›׳¨׳•׳ ׳¡׳“׳¨׳×׳™ = ׳–׳™׳›׳¨׳•׳ ׳©׳ ׳¨׳¦׳£. ׳”׳׳•׳— ׳©׳•׳׳¨ ׳׳ ׳¨׳§ "׳׳”" ׳׳׳ ׳’׳ "׳׳×׳™". ׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ + PFC ׳¢׳•׳‘׳“׳™׳ ׳‘׳™׳—׳“.', icon: 'נ“' },
            { title: 'Chunking Strategy', desc: '׳©׳—׳§׳ ׳™׳ ׳׳ ׳•׳¡׳™׳ "׳׳§׳‘׳¦׳™׳" ׳¨׳¦׳₪׳™׳ ג€” 1-2-3-4 ׳”׳•׳₪׳ ׳"׳׳׳¢׳׳” ׳•׳׳– ׳׳׳˜׳”". Chunking ׳׳›׳₪׳™׳ ׳׳× ׳”׳§׳™׳‘׳•׳׳× ׳-7 ׳-20+.', icon: 'נ§©' },
            { title: 'Audio Cortex', desc: '׳¦׳׳™׳׳™׳ ׳׳¢׳•׳‘׳“׳™׳ ׳‘׳׳–׳•׳¨׳™ ׳”׳©׳׳™׳¢׳” (temporal lobe). ׳”׳׳•׳— "׳–׳•׳›׳¨" ׳’׳ ׳׳× ׳”׳¦׳׳™׳ ׳•׳’׳ ׳׳× ׳”׳׳™׳§׳•׳ ג€” dual coding.', icon: 'נ‘‚' },
            { title: 'Motor Sequence Learning', desc: '׳׳—׳™׳¦׳•׳× ׳—׳•׳–׳¨׳•׳× ׳™׳•׳¦׳¨׳•׳× "motor program" ׳‘-basal ganglia ׳•-cerebellum. ׳”׳׳•׳— ׳׳•׳׳“ ׳׳‘׳¦׳¢ ׳׳•׳˜׳•׳׳˜׳™׳×.', icon: 'נ’×' },
            { title: 'PFC Load', desc: '׳›׳›׳ ׳©׳”׳¨׳¦׳£ ׳׳¨׳•׳ ׳™׳•׳×׳¨ ג€” ׳›׳ ׳”-PFC ׳¢׳•׳‘׳“ ׳§׳©׳” ׳™׳•׳×׳¨. ׳׳™׳׳•׳ ׳׳’׳‘׳™׳¨ ׳׳× ׳”׳§׳™׳‘׳•׳׳× ׳©׳ ׳–׳™׳›׳¨׳•׳ ׳”׳¢׳‘׳•׳“׳” ג€” ׳›׳׳• ׳׳©׳§׳•׳׳•׳× ׳׳׳•׳—.', icon: 'נ§ ' },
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
