import { useState, useRef, useEffect } from 'react'

export default function BrainCard({ title, subtitle, icon, functions, data, accent = 'primary', detailKey = 'role' }) {
  const items = functions || data || []
  const [active, setActive] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [ripple, setRipple] = useState(null)
  const cardRef = useRef(null)
  const contentRef = useRef(null)
  const f = items[active] || {}

  // Tilt effect
  const handleMouseMove = (e) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const cx = rect.width / 2
    const cy = rect.height / 2
    const dx = (x - cx) / cx
    const dy = (y - cy) / cy
    card.style.transform = `perspective(1000px) rotateX(${dy * -3}deg) rotateY(${dx * 3}deg) scale(1.01)`
  }

  const handleMouseLeave = () => {
    const card = cardRef.current
    if (!card) return
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)'
    setHovered(false)
  }

  // Ripple on tab click
  const handleTabClick = (e, i) => {
    const btn = e.currentTarget
    const rect = btn.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    setRipple({ x, y, id: Date.now() })
    setActive(i)
    setTimeout(() => setRipple(null), 600)
  }

  // Content animation on tab switch
  useEffect(() => {
    const el = contentRef.current
    if (!el) return
    el.style.opacity = '0'
    el.style.transform = 'translateY(8px) scale(0.98)'
    requestAnimationFrame(() => {
      el.style.transition = 'opacity 0.35s cubic-bezier(0.4,0,0.2,1), transform 0.35s cubic-bezier(0.4,0,0.2,1)'
      el.style.opacity = '1'
      el.style.transform = 'translateY(0) scale(1)'
    })
  }, [active])

  const accentMap = {
    primary: { color: '#2ec4b6', glow: 'rgba(46, 196, 182,0.35)', bg: 'rgba(46, 196, 182,0.08)' },
    secondary: { color: '#a855f7', glow: 'rgba(168,85,247,0.35)', bg: 'rgba(168,85,247,0.08)' },
    accent: { color: '#ff006e', glow: 'rgba(255,0,110,0.35)', bg: 'rgba(255,0,110,0.08)' },
    success: { color: '#52d681', glow: 'rgba(82,214,129,0.25)', bg: 'rgba(82,214,129,0.08)' },
    warning: { color: '#ffd166', glow: 'rgba(255,209,102,0.35)', bg: 'rgba(255,209,102,0.08)' },
    coral: { color: '#ff6b6b', glow: 'rgba(255,107,107,0.35)', bg: 'rgba(255,107,107,0.08)' },
    teal: { color: '#2ec4b6', glow: 'rgba(46,196,182,0.35)', bg: 'rgba(46,196,182,0.08)' },
  }

  const a = accentMap[accent] || accentMap.primary

  return (
    <section
      ref={cardRef}
      className="brain-card-premium"
      aria-label={title}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        position: 'relative',
        padding: '28px 24px',
        borderRadius: 'var(--radius-2xl)',
        background: 'rgba(12, 12, 20, 0.7)',
        backdropFilter: 'blur(40px) saturate(180%)',
        WebkitBackdropFilter: 'blur(40px) saturate(180%)',
        border: '1px solid rgba(255,255,255,0.06)',
        boxShadow: hovered
          ? `0 24px 64px rgba(0,0,0,0.5), 0 0 80px ${a.glow}`
          : '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)',
        transition: 'transform 0.4s cubic-bezier(0.25,0.46,0.45,0.94), box-shadow 0.4s ease',
        transformStyle: 'preserve-3d',
        overflow: 'hidden',
      }}
    >
      {/* Animated gradient border top */}
      <div style={{
        position: 'absolute',
        top: 0, left: '10%', right: '10%', height: 1,
        background: `linear-gradient(90deg, transparent, ${a.color}, transparent)`,
        opacity: hovered ? 0.8 : 0.3,
        transition: 'opacity 0.4s ease',
      }} />

      {/* Corner glow accents */}
      <div style={{
        position: 'absolute',
        top: -40, right: -40,
        width: 120, height: 120,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${a.glow} 0%, transparent 70%)`,
        opacity: hovered ? 0.6 : 0.2,
        transition: 'opacity 0.5s ease',
        filter: 'blur(20px)',
        pointerEvents: 'none',
      }} />

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 20, position: 'relative', zIndex: 2 }}>
        <div style={{
          width: 64, height: 64,
          margin: '0 auto 14px',
          borderRadius: 'var(--radius-xl)',
          background: `linear-gradient(135deg, ${a.bg}, transparent)`,
          border: `1px solid ${a.color}20`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 30,
          boxShadow: `0 0 30px ${a.glow}`,
          transition: 'box-shadow 0.4s ease, transform 0.4s ease',
          transform: hovered ? 'scale(1.08)' : 'scale(1)',
        }}>
          {icon}
        </div>
        <h3 style={{
          fontSize: 'var(--text-xl)',
          fontWeight: 800,
          letterSpacing: '-0.02em',
          marginBottom: 6,
          background: 'linear-gradient(135deg, #ffffff 0%, #c4c4d4 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}>
          {title}
        </h3>
        <p style={{
          fontSize: 'var(--text-sm)',
          color: 'var(--text-muted)',
          lineHeight: 1.5,
          maxWidth: 260,
          margin: '0 auto',
        }}>
          {subtitle}
        </p>
      </div>

      {/* Tabs */}
      <div style={{
        display: 'flex',
        gap: 6,
        justifyContent: 'center',
        marginBottom: 18,
        flexWrap: 'wrap',
        position: 'relative',
        zIndex: 2,
      }}>
        {items.map((fn, i) => {
          const isActive = active === i
          return (
            <button
              key={fn.name}
              onClick={(e) => handleTabClick(e, i)}
              style={{
                position: 'relative',
                padding: '6px 12px',
                borderRadius: 'var(--radius-full)',
                border: isActive ? `1.5px solid ${a.color}50` : '1px solid rgba(255,255,255,0.05)',
                background: isActive
                  ? `linear-gradient(135deg, ${a.bg}, ${a.color}10)`
                  : 'rgba(255,255,255,0.02)',
                color: isActive ? a.color : 'var(--text-muted)',
                fontSize: 11,
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.25s cubic-bezier(0.4,0,0.2,1)',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                letterSpacing: '0.02em',
                backdropFilter: isActive ? 'blur(8px)' : 'none',
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.02)'
              }}
            >
              <span style={{ fontSize: 13 }}>{fn.icon}</span>
              <span>{fn.name}</span>
              {isActive && (
                <span style={{
                  position: 'absolute',
                  bottom: -1, left: '15%', right: '15%',
                  height: 2,
                  borderRadius: 2,
                  background: `linear-gradient(90deg, transparent, ${a.color}, transparent)`,
                  animation: 'brainCardTabPulse 2s ease-in-out infinite',
                }} />
              )}
              {ripple?.id && i === active && (
                <span style={{
                  position: 'absolute',
                  left: ripple.x, top: ripple.y,
                  width: 4, height: 4,
                  borderRadius: '50%',
                  background: a.color,
                  transform: 'translate(-50%, -50%) scale(1)',
                  animation: 'brainCardRipple 0.6s ease-out forwards',
                  pointerEvents: 'none',
                }} />
              )}
            </button>
          )
        })}
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        style={{
          position: 'relative',
          zIndex: 2,
          padding: '22px 18px',
          borderRadius: 'var(--radius-lg)',
          background: 'rgba(8, 8, 14, 0.5)',
          border: '1px solid rgba(255,255,255,0.04)',
          textAlign: 'center',
          backdropFilter: 'blur(20px)',
        }}
      >
        {/* Subtle inner glow */}
        <div style={{
          position: 'absolute',
          top: '30%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 100, height: 100,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${a.glow} 0%, transparent 70%)`,
          opacity: 0.15,
          filter: 'blur(25px)',
          pointerEvents: 'none',
        }} />

        <div style={{
          fontSize: 38,
          marginBottom: 10,
          display: 'inline-block',
          animation: 'brainCardIconFloat 3s ease-in-out infinite',
          filter: `drop-shadow(0 0 12px ${a.glow})`,
        }}>
          {f.icon}
        </div>
        <div style={{
          fontSize: 'var(--text-lg)',
          fontWeight: 700,
          color: a.color,
          marginBottom: 8,
          letterSpacing: '-0.01em',
        }}>
          {f.name}
        </div>
        <div style={{
          fontSize: 'var(--text-base)',
          color: 'var(--text-secondary)',
          marginBottom: 6,
          lineHeight: 1.5,
        }}>
          {f.desc}
        </div>
        <div style={{
          fontSize: 'var(--text-sm)',
          color: 'var(--text-muted)',
          fontStyle: 'italic',
          lineHeight: 1.4,
        }}>
          {f[detailKey]}
        </div>
      </div>
    </section>
  )
}
