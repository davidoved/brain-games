import { useState, useEffect } from 'react'

function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState(null)
  const [isVisible, setIsVisible] = useState(false)
  const [isInstalled, setIsInstalled] = useState(false)

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault()
      setDeferredPrompt(e)
      setIsVisible(true)
    }
    window.addEventListener('beforeinstallprompt', handler)

    if (window.matchMedia('(display-mode: standalone)').matches ||
        window.navigator.standalone === true) {
      setIsInstalled(true)
    }

    return () => window.removeEventListener('beforeinstallprompt', handler)
  }, [])

  const handleInstall = async () => {
    if (!deferredPrompt) return
    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice
    if (outcome === 'accepted') {
      setIsInstalled(true)
    }
    setDeferredPrompt(null)
    setIsVisible(false)
  }

  const handleDismiss = () => {
    setIsVisible(false)
    localStorage.setItem('pwa-install-dismissed', Date.now().toString())
  }

  if (!isVisible || isInstalled) return null

  const dismissed = localStorage.getItem('pwa-install-dismissed')
  if (dismissed && Date.now() - parseInt(dismissed) < 7 * 24 * 60 * 60 * 1000) return null

  return (
    <div style={{
      position: 'fixed',
      bottom: 24,
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 9999,
      background: 'linear-gradient(135deg, rgba(46, 196, 182,0.15), rgba(139,92,246,0.15))',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(46, 196, 182,0.3)',
      borderRadius: 20,
      padding: '20px 28px',
      maxWidth: 420,
      width: 'calc(100% - 48px)',
      boxShadow: '0 20px 60px rgba(0,0,0,0.4), 0 0 30px rgba(46, 196, 182,0.1)',
      animation: 'slideUp 0.4s ease-out',
    }}>
      <style>{`
        @keyframes slideUp {
          from { transform: translateX(-50%) translateY(100px); opacity: 0; }
          to { transform: translateX(-50%) translateY(0); opacity: 1; }
        }
      `}</style>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
        <div style={{
          width: 44,
          height: 44,
          borderRadius: 12,
          background: 'linear-gradient(135deg, #2ec4b6, #8b5cf6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 22,
          flexShrink: 0,
        }}>נ§ </div>
        <div>
          <h4 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>׳”׳×׳§׳ ׳›׳×׳•׳›׳ ׳× ׳׳—׳©׳‘</h4>
          <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.4 }}>
            ׳”׳×׳§׳ ׳׳× ׳”׳׳×׳¨ ׳¢׳ ׳©׳•׳׳—׳ ׳”׳¢׳‘׳•׳“׳” ג€” ׳¢׳•׳‘׳“ ׳׳₪׳™׳׳• offline!
          </p>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <button
          onClick={handleInstall}
          style={{
            flex: 1,
            padding: '10px 20px',
            borderRadius: 10,
            border: 'none',
            background: 'linear-gradient(135deg, #2ec4b6, #8b5cf6)',
            color: '#fff',
            fontWeight: 700,
            fontSize: 14,
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
          onMouseEnter={(e) => e.target.style.transform = 'scale(1.03)'}
          onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
        >
          ׳”׳×׳§׳ ׳¢׳›׳©׳™׳• נ’»
        </button>
        <button
          onClick={handleDismiss}
          style={{
            padding: '10px 16px',
            borderRadius: 10,
            border: '1px solid var(--border)',
            background: 'transparent',
            color: 'var(--text-secondary)',
            fontSize: 13,
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
        >
          ׳׳ ׳¢׳›׳©׳™׳•
        </button>
      </div>
    </div>
  )
}

export default PWAInstallPrompt
