import { useEffect, useState } from 'react'

export default function BrainBlueLight() {
  const [enabled, setEnabled] = useState(false)
  const [intensity, setIntensity] = useState(30)

  useEffect(() => {
    let overlay = document.getElementById('blue-light-overlay')
    if (!overlay) {
      overlay = document.createElement('div')
      overlay.id = 'blue-light-overlay'
      overlay.style.position = 'fixed'
      overlay.style.top = '0'
      overlay.style.left = '0'
      overlay.style.width = '100vw'
      overlay.style.height = '100vh'
      overlay.style.pointerEvents = 'none'
      overlay.style.zIndex = '9999'
      overlay.style.transition = 'opacity 0.3s'
      document.body.appendChild(overlay)
    }
    if (enabled) {
      overlay.style.background = `rgba(255, 160, 0, ${intensity / 100})`
      overlay.style.opacity = '1'
    } else {
      overlay.style.opacity = '0'
    }
    return () => { if (overlay) overlay.style.opacity = '0' }
  }, [enabled, intensity])

  return (
    <div className="glass-premium" style={{ padding: 20, borderRadius: 20, textAlign: 'center', maxWidth: 340, margin: '0 auto' }}>
      <h3 style={{ fontSize: 15, fontWeight: 800, marginBottom: 12 }}>נ™ ׳׳¡׳ ׳ ׳׳•׳¨ ׳›׳—׳•׳</h3>
      <div style={{ marginBottom: 12 }}>
        <input type="range" min={10} max={80} step={5} value={intensity} onChange={e => { setIntensity(Number(e.target.value)); if (!enabled) setEnabled(true) }} style={{ width: '100%' }} />
        <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>׳¢׳•׳¦׳׳”: {intensity}%</div>
      </div>
      <button onClick={() => setEnabled(!enabled)} style={{
        padding: '8px 20px', borderRadius: 10, border: 'none', fontSize: 13, fontWeight: 700, cursor: 'pointer',
        background: enabled ? '#FF5252' : 'var(--primary)', color: '#fff',
      }}>
        {enabled ? '׳›׳‘׳”' : '׳”׳“׳׳§'}
      </button>
    </div>
  )
}
