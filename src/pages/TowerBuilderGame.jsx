import { useEffect, useRef, useState } from 'react'
import { useAudio } from '../hooks/useAudio'
import ShareResults from '../components/ShareResults'
import BrainTip from '../components/BrainTip'

const BLOCK_HEIGHT = 28
const INITIAL_WIDTH = 240
const INITIAL_SPEED = 2.2
const CANVAS_W = 320
const CANVAS_H = 480

export default function TowerBuilderGame() {
  const { play } = useAudio()
  const canvasRef = useRef(null)
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(() => { try { return Number(localStorage.getItem('da_tower_high')) || 0 } catch { return 0 } })
  const [phase, setPhase] = useState('idle')
  const [blocks, setBlocks] = useState([])
  const [currentBlock, setCurrentBlock] = useState(null)
  const animRef = useRef(null)

  const startGame = () => {
    play('click')
    setScore(0)
    const base = { x: CANVAS_W / 2 - INITIAL_WIDTH / 2, y: CANVAS_H - BLOCK_HEIGHT, w: INITIAL_WIDTH }
    setBlocks([base])
    setCurrentBlock({ x: 0, y: CANVAS_H - BLOCK_HEIGHT * 2, w: INITIAL_WIDTH, dir: 1, speed: INITIAL_SPEED })
    setPhase('playing')
  }

  useEffect(() => {
    if (phase !== 'playing') {
      if (animRef.current) cancelAnimationFrame(animRef.current)
      return
    }
    const tick = () => {
      setCurrentBlock(prev => {
        if (!prev) return prev
        let nx = prev.x + prev.speed * prev.dir
        let ndir = prev.dir
        if (nx <= 0) ndir = 1
        if (nx + prev.w >= CANVAS_W) ndir = -1
        return { ...prev, x: nx, dir: ndir }
      })
      animRef.current = requestAnimationFrame(tick)
    }
    animRef.current = requestAnimationFrame(tick)
    return () => { if (animRef.current) cancelAnimationFrame(animRef.current) }
  }, [phase])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H)

    // Background grid
    ctx.strokeStyle = 'rgba(255,255,255,0.04)'
    ctx.lineWidth = 1
    for (let i = 0; i < CANVAS_W; i += 20) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, CANVAS_H); ctx.stroke() }
    for (let i = 0; i < CANVAS_H; i += 20) { ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(CANVAS_W, i); ctx.stroke() }

    // Draw placed blocks
    blocks.forEach((b, i) => {
      const hue = (i * 18) % 360
      ctx.fillStyle = `hsl(${hue}, 80%, 55%)`
      ctx.fillRect(b.x, b.y, b.w, BLOCK_HEIGHT)
      ctx.strokeStyle = 'rgba(255,255,255,0.2)'
      ctx.lineWidth = 1
      ctx.strokeRect(b.x, b.y, b.w, BLOCK_HEIGHT)
    })

    // Draw current block
    if (currentBlock) {
      const hue = (blocks.length * 18) % 360
      ctx.fillStyle = `hsl(${hue}, 80%, 65%)`
      ctx.fillRect(currentBlock.x, currentBlock.y, currentBlock.w, BLOCK_HEIGHT)
      ctx.strokeStyle = 'rgba(255,255,255,0.4)'
      ctx.lineWidth = 2
      ctx.strokeRect(currentBlock.x, currentBlock.y, currentBlock.w, BLOCK_HEIGHT)
    }
  }, [blocks, currentBlock])

  const place = () => {
    if (!currentBlock || blocks.length === 0) return
    const prev = blocks.at(-1)
    const curr = currentBlock
    const left = Math.max(prev.x, curr.x)
    const right = Math.min(prev.x + prev.w, curr.x + curr.w)
    const overlap = right - left

    if (overlap <= 0) {
      play('error')
      setPhase('gameover')
      if (score > highScore) {
        setHighScore(score)
        try { localStorage.setItem('da_tower_high', String(score)) } catch {}
      }
      return
    }

    play('pop')
    const newBlock = { x: left, y: prev.y - BLOCK_HEIGHT, w: overlap }
    const nextY = newBlock.y - BLOCK_HEIGHT
    const speed = Math.min(INITIAL_SPEED + blocks.length * 0.18, 9)
    const nextW = newBlock.w
    setBlocks(b => [...b, newBlock])
    setScore(blocks.length)
    setCurrentBlock({ x: 0, y: nextY, w: nextW, dir: 1, speed })
  }

  return (
    <div className="game-page">
      <div className="game-container" style={{ maxWidth: 480, margin: '0 auto', padding: '120px 20px 60px', textAlign: 'center' }}>
        <h1 className="game-title" style={{ fontSize: 'clamp(26px, 5vw, 38px)', fontWeight: 800, marginBottom: 8 }}>נ—ן¸ ׳‘׳•׳ ׳™׳ ׳׳’׳“׳</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>׳”׳ ׳— ׳׳× ׳”׳‘׳׳•׳§׳™׳ ׳‘׳–׳׳ ׳”׳ ׳›׳•׳. ׳›׳›׳ ׳©׳×׳‘׳ ׳” ׳’׳‘׳•׳” ׳™׳•׳×׳¨ ג€” ׳›׳ ׳™׳”׳™׳” ׳§׳©׳” ׳™׳•׳×׳¨.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginBottom: 16, flexWrap: 'wrap' }}>
          <div className="glass" style={{ padding: '8px 18px', borderRadius: 12, fontWeight: 700 }}>׳ ׳§׳•׳“׳•׳×: {score}</div>
          <div className="glass" style={{ padding: '8px 18px', borderRadius: 12, fontWeight: 700 }}>׳©׳™׳: {highScore}</div>
        </div>
        <div style={{ position: 'relative', display: 'inline-block', borderRadius: 16, overflow: 'hidden', border: '2px solid var(--border)', background: 'var(--surface)', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}>
          <canvas ref={canvasRef} width={CANVAS_W} height={CANVAS_H} style={{ display: 'block', background: 'var(--surface)' }} />
          {phase === 'idle' && (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(6px)' }}>
              <BrainTip />
              <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 12 }}>נ—ן¸ ׳׳•׳›׳ ׳׳‘׳ ׳•׳×?</h2>
              <button className="hero-cta" onClick={startGame}>׳”׳×׳—׳ ׳׳©׳—׳§</button>
            </div>
          )}
          {phase === 'gameover' && (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(6px)' }}>
              <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 8 }}>נ ׳¡׳•׳£ ׳”׳׳©׳—׳§</h2>
              <p style={{ fontSize: 18, marginBottom: 16 }}>׳ ׳§׳•׳“׳•׳×: {score}</p>
              <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
                <button className="hero-cta" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
                <ShareResults title="׳‘׳•׳ ׳™׳ ׳׳’׳“׳" score={score} gameUrl="/game/tower" />
              </div>
            </div>
          )}
        </div>
        {phase === 'playing' && (
          <div style={{ marginTop: 16 }}>
            <button className="hero-cta" style={{ fontSize: 18, padding: '14px 48px' }} onClick={place}>׳”׳ ׳— ׳‘׳׳•׳§</button>
            <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 8 }}>׳׳• ׳׳—׳¥ ׳¢׳ ׳¨׳•׳•׳— / ׳׳¡׳ ׳׳’׳¢</p>
          </div>
        )}
      </div>

      {/* BRAIN SCIENCE SECTION */}
      <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳‘׳ ׳™׳™׳”</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳‘׳ ׳™׳™׳× ׳׳’׳“׳ ׳׳׳׳ ׳× ׳‘׳׳•׳—</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳‘׳ ׳™׳™׳× ׳׳’׳“׳ ׳“׳•׳¨׳©׳× ׳×׳–׳׳•׳ ׳׳•׳˜׳•׳¨׳™, ׳×׳›׳ ׳•׳ ׳§׳“׳-׳׳¦׳—׳™, ׳•׳‘׳§׳¨׳” ׳¨׳¦׳™׳₪׳” ג€” ׳©׳׳•׳© ׳׳¢׳¨׳›׳•׳× ׳¢׳•׳‘׳“׳•׳× ׳‘׳‘׳×-׳׳—׳×</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { title: 'Motor Timing', desc: '׳×׳–׳׳•׳ ׳׳—׳™׳¦׳” = ׳”׳׳•׳— ׳”׳§׳˜׳ + basal ganglia. ׳”׳ ׳׳—׳©׳‘׳™׳ ׳׳× ׳”׳–׳׳ ׳”׳׳“׳•׳™׳§ ׳׳”׳ ׳—׳× ׳”׳‘׳׳•׳§. ׳׳™׳׳™׳©׳ ׳™׳•׳× ׳§׳•׳‘׳¢׳•׳×.', icon: 'ג±ן¸' },
            { title: 'Predictive Timing', desc: '׳”׳׳•׳— "׳׳ ׳‘׳" ׳׳× ׳”׳׳™׳§׳•׳ ׳”׳¢׳×׳™׳“׳™ ׳©׳ ׳”׳‘׳׳•׳§ ׳•׳׳×׳–׳׳ ׳׳× ׳”׳׳—׳™׳¦׳”. ׳–׳• ׳™׳›׳•׳׳× predictive ג€” ׳׳ ׳¨׳§ ׳¨׳™׳׳§׳˜׳™׳‘׳™׳×.', icon: 'נ”®' },
            { title: 'Error Correction', desc: '׳›׳ ׳‘׳׳•׳§ ׳׳ ׳׳“׳•׳™׳§ = ׳©׳’׳™׳׳”. ׳”׳׳•׳— ׳׳•׳“׳“ ׳׳× ׳”׳©׳’׳™׳׳” ׳•׳׳×׳׳™׳ ׳׳× ׳”׳×׳–׳׳•׳ ׳”׳‘׳. ׳–׳• ׳׳׳™׳“׳× ׳©׳’׳™׳׳” (error-based learning).', icon: 'נ”„' },
            { title: 'Cerebellar Learning', desc: '׳”׳׳•׳— ׳”׳§׳˜׳ ׳׳•׳׳“ ׳׳˜׳¢׳•׳™׳•׳×. ׳›׳ ׳₪׳¡׳₪׳•׳¡ ׳׳—׳–׳§ ׳׳× ׳”׳§׳©׳¨ ׳‘׳™׳ ׳–׳׳ ׳׳×׳•׳¦׳׳”. Cerebellum = ׳׳¢׳‘׳“ ׳©׳’׳™׳׳•׳×.', icon: 'נ§ ' },
            { title: 'Dopamine & Stack', desc: '׳›׳ ׳‘׳׳•׳§ ׳׳•׳©׳׳ = ׳“׳•׳₪׳׳™׳. ׳”׳׳•׳— ׳׳×׳•׳’׳׳ ׳¢׳ ׳”׳¦׳׳—׳”. ׳–׳• ׳׳›׳ ׳™׳§׳× reward ׳©׳׳“׳¨׳‘׳ ׳× ׳”׳׳©׳ ׳׳©׳—׳§.', icon: 'נ' },
            { title: 'Flow State', desc: '׳›׳©׳”׳×׳–׳׳•׳ "׳–׳•׳¨׳" ג€” ׳”׳׳•׳— ׳ ׳›׳ ׳¡ ׳׳׳¦׳‘ flow. ׳–׳׳ ׳ ׳¢׳׳, ׳§׳©׳‘ ׳׳׳, ׳•׳×׳—׳•׳©׳× ׳©׳׳™׳˜׳”. ׳–׳”׳• ׳—׳•׳•׳™׳” ׳׳•׳₪׳˜׳™׳׳׳™׳×.', icon: 'נ' },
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
