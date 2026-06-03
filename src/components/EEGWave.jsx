import { useEffect, useRef } from 'react'

function EEGWave() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    let w, h

    const waves = [
      { freq: 0.015, amp: 30, speed: 0.02, color: 'rgba(46, 196, 182, 0.6)', offset: 0 },
      { freq: 0.01, amp: 20, speed: 0.015, color: 'rgba(168, 85, 247, 0.4)', offset: 50 },
      { freq: 0.025, amp: 15, speed: 0.03, color: 'rgba(255, 0, 110, 0.3)', offset: 100 },
      { freq: 0.008, amp: 25, speed: 0.012, color: 'rgba(57, 255, 20, 0.3)', offset: 150 },
    ]

    let time = 0

    function resize() {
      w = canvas.width = canvas.offsetWidth * window.devicePixelRatio
      h = canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
      w = canvas.offsetWidth
      h = canvas.offsetHeight
    }

    function draw() {
      ctx.clearRect(0, 0, w, h)
      time += 1

      waves.forEach((wave) => {
        ctx.beginPath()
        ctx.strokeStyle = wave.color
        ctx.lineWidth = 1.5

        for (let x = 0; x < w; x += 2) {
          const y = h / 2 + wave.offset +
            Math.sin(x * wave.freq + time * wave.speed) * wave.amp +
            Math.sin(x * wave.freq * 2.3 + time * wave.speed * 1.5) * (wave.amp * 0.3)
          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.stroke()
      })

      // Draw center line
      ctx.beginPath()
      ctx.strokeStyle = 'rgba(255,255,255,0.03)'
      ctx.lineWidth = 0.5
      ctx.moveTo(0, h / 2)
      ctx.lineTo(w, h / 2)
      ctx.stroke()

      animId = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    />
  )
}

export default EEGWave
