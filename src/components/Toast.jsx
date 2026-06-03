import { useEffect, useState } from 'react'

function Toast({ message, type = 'info', duration = 3000, onClose }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(true)
    const t = setTimeout(() => {
      setVisible(false)
      setTimeout(onClose, 300)
    }, duration)
    return () => clearTimeout(t)
  }, [duration, onClose])

  const colors = {
    success: { bg: 'rgba(16,185,129,0.12)', border: 'rgba(16,185,129,0.3)', icon: '#10b981', glow: '0 0 20px rgba(16,185,129,0.2)' },
    info: { bg: 'rgba(46, 196, 182,0.12)', border: 'rgba(46, 196, 182,0.3)', icon: '#2ec4b6', glow: '0 0 20px rgba(46, 196, 182,0.2)' },
    warning: { bg: 'rgba(245,158,11,0.12)', border: 'rgba(245,158,11,0.3)', icon: '#f59e0b', glow: '0 0 20px rgba(245,158,11,0.2)' },
    xp: { bg: 'rgba(168,85,247,0.12)', border: 'rgba(168,85,247,0.3)', icon: '#a855f7', glow: '0 0 20px rgba(168,85,247,0.2)' },
  }

  const c = colors[type] || colors.info

  const icons = {
    success: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c.icon} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6L9 17l-5-5"/>
      </svg>
    ),
    info: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c.icon} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>
      </svg>
    ),
    warning: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c.icon} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/>
      </svg>
    ),
    xp: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c.icon} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ),
  }

  return (
    <div
      style={{
        position: 'fixed',
        top: visible ? 88 : 60,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 2000,
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        opacity: visible ? 1 : 0,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '12px 24px',
          borderRadius: 16,
          background: c.bg,
          border: `1px solid ${c.border}`,
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          boxShadow: `${c.glow}, 0 8px 32px rgba(0,0,0,0.3)`,
          color: 'var(--text)',
          fontSize: 14,
          fontWeight: 600,
          direction: 'rtl',
          whiteSpace: 'nowrap',
          minWidth: 200,
          justifyContent: 'center',
        }}
      >
        {icons[type] || icons.info}
        <span>{message}</span>
      </div>
    </div>
  )
}

export default Toast
