import { useEffect, useRef, useState } from 'react'

const WAVES = [
  { name: '׳’׳׳ (־³)', freq: '30-100 Hz', color: '#2ec4b6', desc: '׳¨׳™׳›׳•׳– ׳’׳‘׳•׳”, ׳׳׳™׳“׳”, ׳¢׳™׳‘׳•׳“ ׳׳™׳“׳¢' },
  { name: '׳‘׳˜׳ (־²)', freq: '13-30 Hz', color: '#a855f7', desc: '׳¢׳¨׳ ׳•׳×, ׳—׳©׳™׳‘׳” ׳׳•׳’׳™׳×, ׳₪׳¢׳™׳׳•׳×' },
  { name: '׳׳׳₪׳ (־±)', freq: '8-13 Hz', color: '#7c4dff', desc: '׳¨׳’׳™׳¢׳”, ׳™׳¦׳™׳¨׳×׳™׳•׳×, ׳׳“׳™׳˜׳¦׳™׳”' },
  { name: '׳×׳˜׳ (־¸)', freq: '4-8 Hz', color: '#ff4081', desc: '׳©׳™׳ ׳” ׳§׳׳”, ׳—׳׳•׳׳•׳×, ׳–׳™׳›׳¨׳•׳' },
  { name: '׳“׳׳×׳ (־´)', freq: '0.5-4 Hz', color: '#00c853', desc: '׳©׳™׳ ׳” ׳¢׳׳•׳§׳”, ׳”׳×׳׳•׳©׳©׳•׳×' },
]

function BrainWaveVisualizer() {
  const canvasRef = useRef(null)
  const [activeWave, setActiveWave] = useState(1)
  const animationRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const dpr = window.devicePixelRatio || 1
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    canvas.width = w * dpr
    canvas.height = h * dpr
    ctx.scale(dpr, dpr)

    let t = 0
    const wave = WAVES[activeWave]

    function draw() {
      ctx.clearRect(0, 0, w, h)
      ctx.strokeStyle = wave.color
      ctx.lineWidth = 2
      ctx.beginPath()

      for (let x = 0; x < w; x++) {
        const freq = (activeWave + 1) * 0.02
        const amp = 20 + activeWave * 5
        const y = h / 2 + Math.sin(x * freq + t) * amp + Math.sin(x * freq * 2.3 + t * 1.5) * (amp * 0.3)
        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }

      ctx.stroke()

      // Glow effect
      ctx.strokeStyle = wave.color + '40'
      ctx.lineWidth = 8
      ctx.beginPath()
      for (let x = 0; x < w; x++) {
        const freq = (activeWave + 1) * 0.02
        const amp = 20 + activeWave * 5
        const y = h / 2 + Math.sin(x * freq + t) * amp + Math.sin(x * freq * 2.3 + t * 1.5) * (amp * 0.3)
        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()

      t += 0.08
      animationRef.current = requestAnimationFrame(draw)
    }

    draw()
    return () => cancelAnimationFrame(animationRef.current)
  }, [activeWave])

  return (
    <div>
      <canvas
        ref={canvasRef}
        style={{ width: '100%', height: 100, borderRadius: 12, background: 'rgba(0,0,0,0.2)' }}
      />
      <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
        {WAVES.map((w, i) => (
          <button
            key={w.name}
            onClick={() => setActiveWave(i)}
            style={{
              padding: '6px 12px',
              borderRadius: 20,
              fontSize: 12,
              fontWeight: 700,
              cursor: 'pointer',
              fontFamily: 'inherit',
              background: i === activeWave ? w.color + '25' : 'rgba(255,255,255,0.05)',
              color: i === activeWave ? w.color : 'var(--text-secondary)',
              border: `1px solid ${i === activeWave ? w.color + '50' : 'rgba(255,255,255,0.08)'}`,
              transition: 'all 0.2s ease',
            }}
          >
            {w.name} {w.freq}
          </button>
        ))}
      </div>
      <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 10, textAlign: 'center' }}>
        {WAVES[activeWave].desc}
      </p>
    </div>
  )
}

export default BrainWaveVisualizer
