import { useEffect, useRef } from 'react'

function ImmersiveClickRipple() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let width, height, frameId
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const ripples = []

    const colors = [
      { r: 46, g: 196, b: 182 },   // cyan
      { r: 168, g: 85, b: 247 },   // purple
      { r: 82, g: 214, b: 129 },   // green
      { r: 100, g: 160, b: 255 },  // blue
    ]

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const spawnRipple = (x, y) => {
      const color = colors[Math.floor(Math.random() * colors.length)]
      ripples.push({
        x, y,
        radius: 0,
        maxRadius: 80 + Math.random() * 60,
        alpha: 0.6,
        color,
        speed: 2 + Math.random() * 2,
        rings: Math.floor(Math.random() * 2) + 2,
      })
      // Also spawn small particles
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI * 2 / 6) * i + Math.random() * 0.5
        const speed = 1 + Math.random() * 2
        ripples.push({
          x, y,
          px: x, py: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: 2 + Math.random() * 2,
          maxRadius: 0,
          alpha: 0.8,
          color,
          speed: 0,
          isParticle: true,
          life: 1,
        })
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height)

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i]

        if (r.isParticle) {
          r.px += r.vx
          r.py += r.vy
          r.life -= 0.02
          r.vx *= 0.96
          r.vy *= 0.96

          if (r.life <= 0) {
            ripples.splice(i, 1)
            continue
          }

          const { cr, cg, cb } = r.color
          ctx.globalAlpha = r.life * r.alpha
          ctx.fillStyle = `rgba(${r.color.r}, ${r.color.g}, ${r.color.b}, ${r.life})`
          ctx.beginPath()
          ctx.arc(r.px, r.py, r.radius * r.life, 0, Math.PI * 2)
          ctx.fill()

          // Glow
          const grad = ctx.createRadialGradient(r.px, r.py, 0, r.px, r.py, r.radius * 4)
          grad.addColorStop(0, `rgba(${r.color.r}, ${r.color.g}, ${r.color.b}, ${r.life * 0.3})`)
          grad.addColorStop(1, 'transparent')
          ctx.fillStyle = grad
          ctx.beginPath()
          ctx.arc(r.px, r.py, r.radius * 4, 0, Math.PI * 2)
          ctx.fill()
          continue
        }

        r.radius += r.speed
        r.alpha -= 0.015

        if (r.alpha <= 0) {
          ripples.splice(i, 1)
          continue
        }

        const { r: cr, g: cg, b: cb } = r.color
        ctx.globalAlpha = r.alpha

        // Draw multiple rings
        for (let ring = 0; ring < r.rings; ring++) {
          const ringRadius = r.radius - ring * 20
          if (ringRadius > 0) {
            ctx.beginPath()
            ctx.arc(r.x, r.y, ringRadius, 0, Math.PI * 2)
            ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${r.alpha * (1 - ring / r.rings)})`
            ctx.lineWidth = 1.5 - ring * 0.4
            ctx.stroke()
          }
        }

        // Center glow
        const grad = ctx.createRadialGradient(r.x, r.y, 0, r.x, r.y, r.radius * 0.5)
        grad.addColorStop(0, `rgba(${cr}, ${cg}, ${cb}, ${r.alpha * 0.15})`)
        grad.addColorStop(1, 'transparent')
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(r.x, r.y, r.radius * 0.5, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.globalAlpha = 1
      frameId = requestAnimationFrame(animate)
    }

    resize()
    frameId = requestAnimationFrame(animate)

    const handleClick = (e) => {
      spawnRipple(e.clientX, e.clientY)
    }

    window.addEventListener('click', handleClick)
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('click', handleClick)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 2,
      }}
    />
  )
}

export default ImmersiveClickRipple
