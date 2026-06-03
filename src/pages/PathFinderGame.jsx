import { useEffect, useRef, useState, useCallback } from 'react'
import { useAudio } from '../hooks/useAudio'
import BrainTip from '../components/BrainTip'

const GRID = 8
const CELL = 40
const CANVAS_S = GRID * CELL

function generateMaze(size) {
  const m = Array.from({ length: size }, () => Array(size).fill(1))
  const stack = [[0, 0]]
  m[0][0] = 0
  const dirs = [[0, 2], [2, 0], [0, -2], [-2, 0]]
  while (stack.length) {
    const [cx, cy] = stack.at(-1)
    const unvisited = dirs
      .map(([dx, dy]) => [cx + dx, cy + dy])
      .filter(([nx, ny]) => nx >= 0 && nx < size && ny >= 0 && ny < size && m[ny][nx] === 1)
    if (unvisited.length === 0) { stack.pop(); continue }
    const [nx, ny] = unvisited[Math.floor(Math.random() * unvisited.length)]
    m[ny][nx] = 0
    m[(cy + ny) / 2][(cx + nx) / 2] = 0
    stack.push([nx, ny])
  }
  return m
}

function bfsPath(maze, start, end) {
  const q = [start]
  const parent = new Map()
  const key = (x, y) => `${x},${y}`
  const visited = new Set([key(...start)])
  const dirs = [[0, 1], [1, 0], [0, -1], [-1, 0]]
  while (q.length) {
    const [cx, cy] = q.shift()
    if (cx === end[0] && cy === end[1]) {
      const path = []
      let cur = key(...end)
      while (cur !== key(...start)) { path.push(cur); cur = parent.get(cur) }
      path.push(key(...start))
      return path.reverse()
    }
    for (const [dx, dy] of dirs) {
      const [nx, ny] = [cx + dx, cy + dy]
      const k = key(nx, ny)
      if (nx >= 0 && nx < GRID && ny >= 0 && ny < GRID && maze[ny][nx] === 0 && !visited.has(k)) {
        visited.add(k)
        parent.set(k, key(cx, cy))
        q.push([nx, ny])
      }
    }
  }
  return []
}

export default function PathFinderGame() {
  const { play } = useAudio()
  const canvasRef = useRef(null)
  const [phase, setPhase] = useState('idle')
  const [maze, setMaze] = useState([])
  const [player, setPlayer] = useState([0, 0])
  const [goal, setGoal] = useState([GRID - 1, GRID - 1])
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(() => { try { return Number(localStorage.getItem('da_path_high')) || 0 } catch { return 0 } })
  const [timeLeft, setTimeLeft] = useState(45)
  const [moves, setMoves] = useState(0)
  const timerRef = useRef(null)

  const draw = useCallback(() => {
    const c = canvasRef.current
    if (!c) return
    const ctx = c.getContext('2d')
    ctx.clearRect(0, 0, CANVAS_S, CANVAS_S)
    for (let y = 0; y < GRID; y++) {
      for (let x = 0; x < GRID; x++) {
        const isWall = maze[y]?.[x] === 1
        ctx.fillStyle = isWall ? 'rgba(255,255,255,0.08)' : 'rgba(46, 196, 182,0.06)'
        ctx.fillRect(x * CELL, y * CELL, CELL, CELL)
        if (!isWall) {
          ctx.strokeStyle = 'rgba(255,255,255,0.03)'
          ctx.strokeRect(x * CELL, y * CELL, CELL, CELL)
        }
      }
    }
    // Goal
    ctx.fillStyle = 'rgba(57,255,20,0.5)'
    ctx.beginPath()
    ctx.arc(goal[0] * CELL + CELL / 2, goal[1] * CELL + CELL / 2, CELL * 0.3, 0, Math.PI * 2)
    ctx.fill()
    // Player
    ctx.fillStyle = '#2ec4b6'
    ctx.beginPath()
    ctx.arc(player[0] * CELL + CELL / 2, player[1] * CELL + CELL / 2, CELL * 0.35, 0, Math.PI * 2)
    ctx.fill()
    ctx.shadowColor = '#2ec4b6'
    ctx.shadowBlur = 12
    ctx.stroke()
    ctx.shadowBlur = 0
  }, [maze, player, goal])

  useEffect(() => { draw() }, [draw])

  const startGame = () => {
    play('click')
    const m = generateMaze(GRID)
    setMaze(m)
    setPlayer([0, 0])
    setGoal([GRID - 1, GRID - 1])
    setMoves(0)
    setScore(0)
    setTimeLeft(45)
    setPhase('playing')
  }

  useEffect(() => {
    if (phase !== 'playing') { clearInterval(timerRef.current); return }
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current)
          setPhase('gameover')
          setScore(s => {
            if (s > highScore) { setHighScore(s); try { localStorage.setItem('da_path_high', String(s)) } catch {} }
            return s
          })
          return 0
        }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(timerRef.current)
  }, [phase, highScore])

  const move = (dx, dy) => {
    if (phase !== 'playing') return
    setPlayer(([px, py]) => {
      const [nx, ny] = [px + dx, py + dy]
      if (nx < 0 || nx >= GRID || ny < 0 || ny >= GRID) return [px, py]
      if (maze[ny]?.[nx] === 1) { play('buzz'); return [px, py] }
      play('tick')
      setMoves(m => m + 1)
      const optimal = bfsPath(maze, [0, 0], goal).length
      const dist = bfsPath(maze, [nx, ny], goal).length
      const pts = optimal > 0 ? Math.max(5, Math.round(20 * (optimal / (dist || 1)))) : 10
      setScore(s => s + pts)
      if (nx === goal[0] && ny === goal[1]) {
        play('success')
        setPhase('won')
        setScore(s => s + timeLeft * 2)
        if (s + timeLeft * 2 > highScore) {
          setHighScore(s + timeLeft * 2)
          try { localStorage.setItem('da_path_high', String(s + timeLeft * 2)) } catch {}
        }
        globalThis.dispatchEvent(new CustomEvent('brain-confetti'))
      }
      return [nx, ny]
    })
  }

  useEffect(() => {
    const onKey = (e) => {
      if (phase !== 'playing') return
      if (['ArrowUp', 'w', 'W'].includes(e.key)) { e.preventDefault(); move(0, -1) }
      if (['ArrowDown', 's', 'S'].includes(e.key)) { e.preventDefault(); move(0, 1) }
      if (['ArrowLeft', 'a', 'A'].includes(e.key)) { e.preventDefault(); move(-1, 0) }
      if (['ArrowRight', 'd', 'D'].includes(e.key)) { e.preventDefault(); move(1, 0) }
    }
    globalThis.addEventListener('keydown', onKey)
    return () => globalThis.removeEventListener('keydown', onKey)
  }, [phase, maze, goal, timeLeft])

  return (
    <div className="game-page">
      <div className="game-container" style={{ maxWidth: 500, margin: '0 auto', padding: '120px 20px 60px', textAlign: 'center' }}>
        <h1 className="game-title" style={{ fontSize: 'clamp(26px, 5vw, 38px)', fontWeight: 800, marginBottom: 8 }}>נ§­ ׳׳•׳¦׳ ׳“׳¨׳</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>׳ ׳•׳•׳˜ ׳“׳¨׳ ׳”׳׳‘׳•׳ ׳׳”׳₪׳™׳ ׳” ׳”׳›׳—׳•׳׳” ׳׳™׳¨׳•׳§׳”. ׳׳”׳¨ ׳›׳›׳ ׳”׳׳₪׳©׳¨!</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
          <div className="glass" style={{ padding: '8px 16px', borderRadius: 12, fontWeight: 700 }}>׳ ׳§׳•׳“׳•׳×: {score}</div>
          <div className="glass" style={{ padding: '8px 16px', borderRadius: 12, fontWeight: 700 }}>׳©׳™׳: {highScore}</div>
          <div className="glass" style={{ padding: '8px 16px', borderRadius: 12, fontWeight: 700 }}>ג³ {timeLeft}s</div>
          <div className="glass" style={{ padding: '8px 16px', borderRadius: 12, fontWeight: 700 }}>׳¦׳¢׳“׳™׳: {moves}</div>
        </div>
        <div style={{ display: 'inline-block', borderRadius: 12, overflow: 'hidden', border: '2px solid var(--border)', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}>
          <canvas ref={canvasRef} width={CANVAS_S} height={CANVAS_S} style={{ display: 'block', background: 'var(--surface-solid)' }} />
        </div>
        {phase === 'idle' && (
          <>
            <BrainTip />
            <div style={{ marginTop: 20 }}>
              <button className="hero-cta" onClick={startGame}>׳”׳×׳—׳ ׳׳©׳—׳§</button>
              <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 8 }}>׳”׳©׳×׳׳© ׳‘׳—׳™׳¦׳™׳ ׳׳• WASD</p>
            </div>
          </>
        )}
        {phase === 'playing' && (
          <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: 'repeat(3, 48px)', gap: 4, justifyContent: 'center' }}>
            <div />
            <button className="hero-cta" style={{ padding: 8, fontSize: 20 }} onClick={() => move(0, -1)}>ג¬†ן¸</button>
            <div />
            <button className="hero-cta" style={{ padding: 8, fontSize: 20 }} onClick={() => move(-1, 0)}>ג¬…ן¸</button>
            <button className="hero-cta" style={{ padding: 8, fontSize: 20 }} onClick={() => move(0, 1)}>ג¬‡ן¸</button>
            <button className="hero-cta" style={{ padding: 8, fontSize: 20 }} onClick={() => move(1, 0)}>ג¡ן¸</button>
          </div>
        )}
        {(phase === 'gameover' || phase === 'won') && (
          <div style={{ marginTop: 20 }}>
            <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>{phase === 'won' ? 'נ‰ ׳ ׳™׳¦׳—׳×!' : 'נ ׳¡׳•׳£ ׳”׳–׳׳'}</h2>
            <p style={{ fontSize: 18, marginBottom: 12 }}>׳ ׳§׳•׳“׳•׳×: {score} | ׳¦׳¢׳“׳™׳: {moves}</p>
            <button className="hero-cta" onClick={startGame}>׳©׳—׳§ ׳©׳•׳‘</button>
          </div>
        )}
      </div>

      {/* BRAIN SCIENCE SECTION */}
      <div style={{ maxWidth: 800, margin: '48px auto 0', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div className="section-label">׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳ ׳™׳•׳•׳˜</div>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳׳” ׳׳•׳¦׳ ׳”׳“׳¨׳ ׳׳׳׳ ׳‘׳׳•׳—</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳ ׳™׳•׳•׳˜ ׳‘׳׳‘׳•׳ ׳“׳•׳¨׳© ׳×׳›׳ ׳•׳ ׳׳¨׳—׳‘׳™, ׳–׳™׳›׳¨׳•׳ ׳׳¡׳׳•׳, ׳•׳×׳™׳׳•׳ ׳׳•׳˜׳•׳¨׳™ ג€” ׳›׳ ׳”׳“׳¨׳ ׳׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳-PFC</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
          {[
            { title: 'Place Cells', desc: '׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳׳›׳™׳ ׳×׳׳™ ׳׳™׳§׳•׳ ג€” ׳›׳ ׳×׳ ׳׳›׳•׳•׳ ׳׳§׳•׳׳•׳¨׳“׳™׳ ׳˜׳” ׳‘׳׳¨׳—׳‘. ׳”׳׳•׳— ׳‘׳•׳ ׳” "׳׳₪׳× ׳׳‘׳•׳" ׳₪׳ ׳™׳׳™׳×.', icon: 'נ“' },
            { title: 'Grid Cells', desc: '׳”׳׳ ׳×׳•׳¨׳™׳ ׳ ׳§׳•׳¨׳˜׳§׳¡ ׳׳›׳™׳ ׳×׳׳™ ׳¨׳©׳× ג€” ׳׳™׳₪׳•׳™ ׳׳©׳•׳©׳” ׳©׳ ׳”׳׳¨׳—׳‘. ׳–׳” ׳”-GPS ׳”׳‘׳™׳•׳׳•׳’׳™ ׳©׳ ׳”׳׳•׳—.', icon: 'נ”·' },
            { title: 'Spatial Planning', desc: '׳”-PFC ׳׳×׳›׳ ׳ ׳׳× ׳”׳׳¡׳׳•׳ ג€” "׳׳ ׳©׳׳׳׳”, ׳׳– ׳™׳׳™׳ ׳”". ׳×׳›׳ ׳•׳ ׳׳¨׳—׳‘׳™ = ׳׳—׳“ ׳”׳™׳¡׳•׳“׳•׳× ׳©׳ ׳‘׳§׳¨׳” ׳‘׳™׳¦׳•׳¢׳™׳×.', icon: 'נ§­' },
            { title: 'Working Memory', desc: '׳”׳׳•׳— ׳¦׳¨׳™׳ "׳׳©׳׳•׳¨" ׳׳× ׳”׳׳¡׳׳•׳ ׳×׳•׳ ׳›׳“׳™ ׳ ׳™׳•׳•׳˜. ׳›׳›׳ ׳©׳”׳׳‘׳•׳ ׳׳•׳¨׳›׳‘ ׳™׳•׳×׳¨ ג€” ׳›׳ ׳”׳¢׳•׳׳¡ ׳¢׳ ׳–׳™׳›׳¨׳•׳ ׳”׳¢׳‘׳•׳“׳” ׳’׳“׳•׳ ׳™׳•׳×׳¨.', icon: 'נ’¾' },
            { title: 'Motor Coordination', desc: '׳׳—׳™׳¦׳•׳× ׳¢׳ ׳—׳¦׳™׳ = ׳×׳™׳׳•׳ ׳‘׳™׳ ׳§׳©׳‘ ׳׳¨׳—׳‘׳™ ׳׳×׳ ׳•׳¢׳”. ׳”׳׳•׳— ׳”׳§׳˜׳ (cerebellum) ׳׳›׳™׳™׳ ׳׳× ׳”׳×׳ ׳•׳¢׳” ׳‘׳–׳׳ ׳׳׳×.', icon: 'נ₪' },
            { title: 'Neuroplasticity', desc: '׳׳™׳׳•׳ ׳‘׳׳‘׳•׳›׳™׳ ׳׳©׳₪׳¨ ׳׳× ׳”׳§׳©׳¨׳™׳•׳× ׳‘׳™׳ ׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳׳§׳׳™׳₪׳” ׳”׳₪׳¨׳™׳׳˜׳׳™׳×. ׳”׳׳•׳— ׳ ׳¢׳©׳” "׳׳ ׳•׳•׳˜" ׳˜׳•׳‘ ׳™׳•׳×׳¨.', icon: 'נ§¬' },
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
