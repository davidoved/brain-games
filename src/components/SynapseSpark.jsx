import { useEffect, useRef } from 'react'

function SynapseSpark({ active, color = 'var(--primary)', count = 30 }) {
  const canvasRef = useRef(null)
  const animRef = useRef(null)

  useEffect(() => {
    if (!active) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const dpr = window.devicePixelRatio || 1
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    canvas.width = w * dpr
    canvas.height = h * dpr
    ctx.scale(dpr, dpr)

    const particles = []
    for (let i = 0; i < count; i++) {
      particles.push({
        x: w / 2 + (Math.random() - 0.5) * 60,
        y: h / 2 + (Math.random() - 0.5) * 60,
        vx: (Math.random() - 0.5) * 4,
        vy: (Math.random() - 0.5) * 4 - 2,
        life: 1,
        decay: 0.015 + Math.random() * 0.02,
        size: 2 + Math.random() * 3,
      })
    }

    let t = 0
    function draw() {
      ctx.clearRect(0, 0, w, h)
      t += 0.05

      // Draw connections between close particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 80 && particles[i].life > 0 && particles[j].life > 0) {
            ctx.strokeStyle = color + Math.round(Math.min(particles[i].life, particles[j].life) * 40).toString(16).padStart(2, '0')
            ctx.lineWidth = 0.5
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }

      // Draw particles
      particles.forEach(p => {
        if (p.life <= 0) return
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.05 // gravity
        p.life -= p.decay

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2)
        ctx.fillStyle = color + Math.round(p.life * 120).toString(16).padStart(2, '0')
        ctx.fill()

        // Glow
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * p.life * 2.5, 0, Math.PI * 2)
        ctx.fillStyle = color + Math.round(p.life * 20).toString(16).padStart(2, '0')
        ctx.fill()
      })

      const alive = particles.some(p => p.life > 0)
      if (alive) {
        animRef.current = requestAnimationFrame(draw)
      }
    }

    draw()
    return () => cancelAnimationFrame(animRef.current)
  }, [active, color, count])

  if (!active) return null

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 10,
      }}
    />
  )
}

export default SynapseSpark
