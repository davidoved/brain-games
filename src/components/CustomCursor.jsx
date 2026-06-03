import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const glowRef = useRef(null)
  const [isHovering, setIsHovering] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [cursorType, setCursorType] = useState('default') // 'default' | 'text' | 'pointer'

  useEffect(() => {
    // Check for touch device - disable custom cursor on mobile/tablet
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    if (isTouch) return

    const dot = dotRef.current
    const ring = ringRef.current
    const glow = glowRef.current
    if (!dot || !ring || !glow) return

    let mouseX = -100
    let mouseY = -100
    let ringX = -100
    let ringY = -100
    let glowX = -100
    let glowY = -100
    let rafId = null
    let isActive = false
    let inactivityTimeout = null

    const onMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      setIsVisible(true)

      // Reset inactivity timer
      clearTimeout(inactivityTimeout)
      inactivityTimeout = setTimeout(() => setIsVisible(false), 3000)

      if (!isActive) {
        isActive = true
        animate()
      }
    }

    const onMouseEnter = () => setIsVisible(true)
    const onMouseLeave = () => setIsVisible(false)

    // Interactive element detection
    const onMouseOver = (e) => {
      const target = e.target
      const isInteractive =
        target.closest('a') ||
        target.closest('button') ||
        target.closest('input') ||
        target.closest('textarea') ||
        target.closest('select') ||
        target.closest('[role="button"]') ||
        target.closest('.nav-link') ||
        target.closest('.nav-dropdown-trigger') ||
        target.closest('.nav-dropdown-item') ||
        target.closest('.mobile-nav-category-btn') ||
        target.closest('.card') ||
        target.closest('.game-card') ||
        target.closest('.cat-chip')

      if (isInteractive) {
        setIsHovering(true)
        setCursorType('pointer')
      } else if (
        target.closest('p') ||
        target.closest('span') ||
        target.closest('h1') ||
        target.closest('h2') ||
        target.closest('h3') ||
        target.closest('h4') ||
        target.closest('h5') ||
        target.closest('h6') ||
        target.closest('label') ||
        target.closest('article') ||
        target.closest('.section-lead') ||
        target.closest('.hero-subtitle')
      ) {
        setCursorType('text')
      } else {
        setCursorType('default')
      }
    }

    const onMouseOut = (e) => {
      const target = e.target
      if (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('input') ||
        target.closest('textarea') ||
        target.closest('select') ||
        target.closest('[role="button"]') ||
        target.closest('.nav-link') ||
        target.closest('.nav-dropdown-trigger') ||
        target.closest('.nav-dropdown-item') ||
        target.closest('.mobile-nav-category-btn') ||
        target.closest('.card') ||
        target.closest('.game-card') ||
        target.closest('.cat-chip') ||
        target.closest('p') ||
        target.closest('span') ||
        target.closest('h1') ||
        target.closest('h2') ||
        target.closest('h3') ||
        target.closest('h4') ||
        target.closest('h5') ||
        target.closest('h6') ||
        target.closest('label')
      ) {
        setIsHovering(false)
        setCursorType('default')
      }
    }

    const animate = () => {
      if (!isActive) return

      // Dot follows instantly
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`

      // Ring follows with snappier lag
      const dx = mouseX - ringX
      const dy = mouseY - ringY
      ringX += dx * 0.25
      ringY += dy * 0.25
      ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`

      // Glow follows with subtle lag
      const gdx = mouseX - glowX
      const gdy = mouseY - glowY
      glowX += gdx * 0.12
      glowY += gdy * 0.12
      glow.style.transform = `translate(${glowX}px, ${glowY}px) translate(-50%, -50%)`

      rafId = requestAnimationFrame(animate)
    }

    document.addEventListener('mousemove', onMouseMove, { passive: true })
    document.addEventListener('mouseenter', onMouseEnter)
    document.addEventListener('mouseleave', onMouseLeave)
    document.addEventListener('mouseover', onMouseOver, { passive: true })
    document.addEventListener('mouseout', onMouseOut, { passive: true })

    return () => {
      isActive = false
      if (rafId) cancelAnimationFrame(rafId)
      clearTimeout(inactivityTimeout)
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseenter', onMouseEnter)
      document.removeEventListener('mouseleave', onMouseLeave)
      document.removeEventListener('mouseover', onMouseOver)
      document.removeEventListener('mouseout', onMouseOut)
    }
  }, [])

  // Don't render on touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null
  }

  return (
    <>
      <div
        ref={glowRef}
        className={`cursor-glow ${isVisible ? 'visible' : ''} ${isHovering ? 'hover' : ''}`}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: isHovering ? 80 : 50,
          height: isHovering ? 80 : 50,
          borderRadius: '50%',
          background: isHovering
            ? 'radial-gradient(circle, rgba(46, 196, 182,0.08) 0%, rgba(168,85,247,0.04) 50%, transparent 70%)'
            : 'radial-gradient(circle, rgba(46, 196, 182,0.05) 0%, rgba(168,85,247,0.03) 50%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 9998,
          transition: 'width 0.4s cubic-bezier(0.16, 1, 0.3, 1), height 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease',
          opacity: isVisible ? 1 : 0,
          mixBlendMode: 'screen',
        }}
      />
      <div
        ref={ringRef}
        className={`cursor-ring ${isVisible ? 'visible' : ''} ${isHovering ? 'hover' : ''}`}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: cursorType === 'text' ? 2 : (isHovering ? 40 : 28),
          height: cursorType === 'text' ? 24 : (isHovering ? 40 : 28),
          borderRadius: cursorType === 'text' ? '1px' : '50%',
          border: cursorType === 'text' ? 'none' : `1.5px solid ${isHovering ? 'rgba(46, 196, 182,0.5)' : 'rgba(255,255,255,0.2)'}`,
          background: cursorType === 'text' ? 'rgba(46, 196, 182,0.4)' : 'transparent',
          pointerEvents: 'none',
          zIndex: 9999,
          transition: 'width 0.35s cubic-bezier(0.16, 1, 0.3, 1), height 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease, opacity 0.3s ease',
          opacity: isVisible ? 1 : 0,
        }}
      />
      <div
        ref={dotRef}
        className={`cursor-dot ${isVisible ? 'visible' : ''}`}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: cursorType === 'text' ? 0 : 8,
          height: cursorType === 'text' ? 0 : 8,
          borderRadius: '50%',
          background: isHovering
            ? 'linear-gradient(135deg, var(--primary), var(--secondary))'
            : 'rgba(255,255,255,0.9)',
          pointerEvents: 'none',
          zIndex: 10000,
          transition: 'background 0.2s ease, opacity 0.2s ease, transform 0.2s ease',
          opacity: isVisible ? 1 : 0,
          boxShadow: isHovering
            ? '0 0 10px rgba(46, 196, 182,0.4), 0 0 20px rgba(168,85,247,0.2)'
            : '0 0 4px rgba(255,255,255,0.4)',
        }}
      />
      <style>{`
        @media (pointer: fine) {
          body, a, button, [role="button"], .card, .game-card, .cat-chip {
            cursor: none !important;
          }
          p, span, h1, h2, h3, h4, h5, h6, label, article, .section-lead, .hero-subtitle {
            cursor: none !important;
          }
          input, textarea, select, [contenteditable] {
            cursor: text !important;
          }
        }
      `}</style>
    </>
  )
}
