import { useEffect, useState } from 'react'

export default function KeyboardShortcuts() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === '?' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return
        setOpen(o => !o)
      }
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  if (!open) return null
  const shortcuts = [
    { key: '?', desc: '׳”׳¦׳’ / ׳”׳¡׳×׳¨ ׳§׳™׳¦׳•׳¨׳™ ׳“׳¨׳' },
    { key: 'Esc', desc: '׳¡׳’׳•׳¨ ׳—׳׳•׳ / ׳—׳–׳•׳¨' },
    { key: '1-9', desc: '׳׳¢׳‘׳¨ ׳׳׳©׳—׳§׳™׳ ׳₪׳•׳₪׳•׳׳¨׳™׳™׳ (׳‘׳“׳£ ׳׳©׳—׳§׳™׳)' },
    { key: 'g g', desc: '׳¢׳‘׳•׳¨ ׳׳“׳£ ׳”׳׳©׳—׳§׳™׳' },
    { key: 'h', desc: '׳¢׳‘׳•׳¨ ׳׳“׳£ ׳”׳‘׳™׳×' },
    { key: 'd', desc: '׳¢׳‘׳•׳¨ ׳׳“׳™׳¨׳•׳’' },
    { key: 'p', desc: '׳¢׳‘׳•׳¨ ׳׳₪׳¨׳•׳₪׳™׳' },
    { key: 'Tab', desc: '׳ ׳™׳•׳•׳˜ ׳ ׳’׳™׳© ׳‘׳™׳ ׳¨׳›׳™׳‘׳™׳' },
  ]

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9998, background: 'rgba(0,0,0,0.7)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(4px)'
    }} onClick={() => setOpen(false)}>
      <div style={{
        background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20,
        padding: 32, maxWidth: 420, width: '90%', boxShadow: '0 24px 48px rgba(0,0,0,0.4)'
      }} onClick={e => e.stopPropagation()}>
        <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 16 }}>ג¨ן¸ ׳§׳™׳¦׳•׳¨׳™ ׳“׳¨׳</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {shortcuts.map(s => (
            <div key={s.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 14 }}>
              <span style={{ color: 'var(--text-secondary)' }}>{s.desc}</span>
              <kbd style={{ background: 'var(--surface-2)', padding: '4px 10px', borderRadius: 6, fontFamily: 'monospace', fontSize: 13, border: '1px solid var(--border)' }}>{s.key}</kbd>
            </div>
          ))}
        </div>
        <button className="hero-cta" style={{ marginTop: 20, width: '100%', fontSize: 14, padding: '10px' }} onClick={() => setOpen(false)}>׳¡׳’׳•׳¨</button>
      </div>
    </div>
  )
}
