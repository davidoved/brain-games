import { useEffect, useRef } from 'react'

function NeuralBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let width, height, frameId
    let mouse = { x: -999, y: -999 }
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.scale(dpr, dpr)
    }

    // Color palettes
    const colors = [
      { r: 0, g: 212, b: 255 },   // cyan
      { r: 168, g: 85, b: 247 },   // purple
      { r: 0, g: 200, b: 180 },    // teal
      { r: 100, g: 160, b: 255 },  // blue
    ]

    // Brain particle class
    class BrainParticle {
      constructor() {
        this.reset(true)
      }

      reset(randomY = false) {
        this.x = Math.random() * width
        this.y = randomY ? Math.random() * height : -60
        this.vx = (Math.random() - 0.5) * 0.3
        this.vy = Math.random() * 0.25 + 0.15
        this.size = Math.random() * 18 + 12
        this.rotation = Math.random() * Math.PI * 2
        this.rotSpeed = (Math.random() - 0.5) * 0.003
        this.color = colors[Math.floor(Math.random() * colors.length)]
        this.opacity = Math.random() * 0.15 + 0.06
        this.pulsePhase = Math.random() * Math.PI * 2
        this.pulseSpeed = Math.random() * 0.02 + 0.01
        this.layer = Math.random() > 0.6 ? 1 : 0 // 40% in back layer
      }

      update(time) {
        // Float upward with sine wave drift
        this.y -= this.vy
        this.x += this.vx + Math.sin(time * 0.001 + this.pulsePhase) * 0.15
        this.rotation += this.rotSpeed
        this.pulsePhase += this.pulseSpeed

        // Mouse attraction
        const dx = mouse.x - this.x
        const dy = mouse.y - this.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 250) {
          const force = (250 - dist) / 250
          this.x += (dx / dist) * force * 0.8
          this.y += (dy / dist) * force * 0.8
        }

        // Reset when off screen
        if (this.y < -80) {
          this.reset()
          this.y = height + 60
        }
        if (this.x < -80) this.x = width + 60
        if (this.x > width + 80) this.x = -60
      }

      draw(ctx, time) {
        const pulse = Math.sin(this.pulsePhase) * 0.15 + 0.85
        const s = this.size * pulse
        const { r, g, b } = this.color

        ctx.save()
        ctx.translate(this.x, this.y)
        ctx.rotate(this.rotation)
        ctx.globalAlpha = this.opacity

        // Glow
        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, s * 1.5)
        gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.3)`)
        gradient.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, 0.08)`)
        gradient.addColorStop(1, 'transparent')
        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(0, 0, s * 1.5, 0, Math.PI * 2)
        ctx.fill()

        // Brain shape (simplified icon)
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.5)`
        ctx.lineWidth = 1.2
        ctx.beginPath()
        // Left hemisphere
        ctx.arc(-s * 0.22, -s * 0.05, s * 0.35, Math.PI * 0.8, Math.PI * 1.7, false)
        ctx.stroke()
        // Right hemisphere
        ctx.beginPath()
        ctx.arc(s * 0.22, -s * 0.05, s * 0.35, Math.PI * 1.3, Math.PI * 0.2, false)
        ctx.stroke()
        // Corpus callosum
        ctx.beginPath()
        ctx.moveTo(-s * 0.15, s * 0.15)
        ctx.quadraticCurveTo(0, s * 0.25, s * 0.15, s * 0.15)
        ctx.stroke()
        // Stem
        ctx.beginPath()
        ctx.moveTo(0, s * 0.15)
        ctx.lineTo(0, s * 0.45)
        ctx.stroke()

        ctx.restore()
      }
    }

    // Node (synapse point)
    class SynapseNode {
      constructor() {
        this.x = Math.random() * width
        this.y = Math.random() * height
        this.vx = (Math.random() - 0.5) * 0.25
        this.vy = (Math.random() - 0.5) * 0.25
        this.radius = Math.random() * 2 + 1
        this.color = colors[Math.floor(Math.random() * colors.length)]
        this.pulsePhase = Math.random() * Math.PI * 2
      }

      update(time) {
        this.x += this.vx
        this.y += this.vy
        this.pulsePhase += 0.02

        if (this.x < 0 || this.x > width) this.vx *= -1
        if (this.y < 0 || this.y > height) this.vy *= -1
      }

      draw(ctx) {
        const { r, g, b } = this.color
        const pulse = Math.sin(this.pulsePhase) * 0.3 + 0.7
        ctx.globalAlpha = pulse * 0.5

        // Glow
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius * 4)
        gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.4)`)
        gradient.addColorStop(1, 'transparent')
        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius * 4, 0, Math.PI * 2)
        ctx.fill()

        // Core
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.8)`
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
        ctx.fill()

        ctx.globalAlpha = 1
      }
    }

    resize()

    // Create particles
    const particles = []
    for (let i = 0; i < 20; i++) particles.push(new BrainParticle())

    const nodes = []
    for (let i = 0; i < 35; i++) nodes.push(new SynapseNode())

    // Signal traveling on connections
    const signals = []

    const spawnSignal = (n1, n2) => {
      signals.push({
        n1, n2,
        progress: 0,
        speed: 0.008 + Math.random() * 0.012,
        color: n1.color,
        life: 1,
      })
    }

    let lastSignalSpawn = 0

    const animate = (time) => {
      ctx.clearRect(0, 0, width, height)

      // Draw connections first (behind everything)
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < 180) {
            const opacity = (1 - dist / 180) * 0.15
            const { r, g, b } = nodes[i].color
            ctx.beginPath()
            ctx.moveTo(nodes[i].x, nodes[i].y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${opacity})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }
      }

      // Spawn random signals
      if (time - lastSignalSpawn > 800) {
        lastSignalSpawn = time
        const i = Math.floor(Math.random() * nodes.length)
        const j = Math.floor(Math.random() * nodes.length)
        if (i !== j) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 180) spawnSignal(nodes[i], nodes[j])
        }
      }

      // Update and draw signals
      for (let i = signals.length - 1; i >= 0; i--) {
        const s = signals[i]
        s.progress += s.speed
        s.life -= 0.005

        if (s.progress >= 1 || s.life <= 0) {
          signals.splice(i, 1)
          continue
        }

        const x = s.n1.x + (s.n2.x - s.n1.x) * s.progress
        const y = s.n1.y + (s.n2.y - s.n1.y) * s.progress
        const { r, g, b } = s.color

        // Signal glow
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, 8)
        gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${s.life * 0.8})`)
        gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`)
        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(x, y, 8, 0, Math.PI * 2)
        ctx.fill()

        // Signal core
        ctx.fillStyle = `rgba(255, 255, 255, ${s.life * 0.9})`
        ctx.beginPath()
        ctx.arc(x, y, 2.5, 0, Math.PI * 2)
        ctx.fill()
      }

      // Update and draw nodes
      nodes.forEach(node => {
        node.update(time)
        node.draw(ctx)
      })

      // Draw brain particles (back layer)
      particles.filter(p => p.layer === 1).forEach(p => {
        p.update(time)
        p.draw(ctx, time)
      })

      // Draw brain particles (front layer)
      particles.filter(p => p.layer === 0).forEach(p => {
        p.update(time)
        p.draw(ctx, time)
      })

      frameId = requestAnimationFrame(animate)
    }

    frameId = requestAnimationFrame(animate)

    window.addEventListener('resize', resize)
    const handleMouse = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    window.addEventListener('mousemove', handleMouse)

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouse)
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
        zIndex: 0,
      }}
    />
  )
}

export default NeuralBackground
