import { useEffect, useRef, useState } from 'react'

const INITIAL = [
  { id: 1, text: 'נ¯ ׳”׳×׳—׳ ׳׳× ׳”׳׳×׳’׳¨ ׳”׳™׳•׳׳™!', read: false, time: '׳׳₪׳ ׳™ ׳©׳¢׳”' },
  { id: 2, text: 'נ”¥ ׳¨׳¦׳£ ׳©׳ 3 ׳™׳׳™׳! ׳”׳׳©׳ ׳›׳!', read: false, time: '׳׳₪׳ ׳™ 3 ׳©׳¢׳•׳×' },
  { id: 3, text: 'נ§  ׳˜׳™׳₪: 20 ׳“׳§׳•׳× ׳׳™׳׳•׳ ׳׳₪׳—׳™׳×׳•׳× ׳¡׳™׳›׳•׳ ׳׳“׳׳ ׳¦׳™׳”.', read: true, time: '׳׳×׳׳•׳' },
]

export default function BrainNotificationBell() {
  const [open, setOpen] = useState(false)
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('da_notifications') || '[]').length ? JSON.parse(localStorage.getItem('da_notifications')) : INITIAL } catch { return INITIAL }
  })
  const ref = useRef(null)

  const unread = items.filter(i => !i.read).length

  useEffect(() => {
    try { localStorage.setItem('da_notifications', JSON.stringify(items)) } catch {}
  }, [items])

  useEffect(() => {
    const onClick = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  const markAll = () => setItems(prev => prev.map(i => ({ ...i, read: true })))

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen(!open)}
        style={{ position: 'relative', background: 'none', border: 'none', color: 'var(--text)', fontSize: 22, cursor: 'pointer', padding: 8 }}
        aria-label="׳”׳×׳¨׳׳•׳×"
      >
        נ””
        {unread > 0 && (
          <span style={{ position: 'absolute', top: 4, right: 4, width: 16, height: 16, borderRadius: '50%', background: '#FF4081', color: '#fff', fontSize: 10, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {unread}
          </span>
        )}
      </button>
      {open && (
        <div style={{
          position: 'absolute', top: 44, left: 0, width: 300, maxWidth: 'calc(100vw - 32px)', maxHeight: 360, overflowY: 'auto',
          background: 'var(--surface-solid)', border: '1px solid var(--border)', borderRadius: 16,
          boxShadow: 'var(--shadow-lg)', zIndex: 1000, padding: 8,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', borderBottom: '1px solid var(--border)' }}>
            <span style={{ fontWeight: 800, fontSize: 14 }}>׳”׳×׳¨׳׳•׳×</span>
            {unread > 0 && <button onClick={markAll} style={{ background: 'none', border: 'none', color: 'var(--primary)', fontSize: 12, cursor: 'pointer' }}>׳¡׳׳ ׳”׳›׳ ׳›׳ ׳§׳¨׳</button>}
          </div>
          {items.length === 0 && <div style={{ padding: 16, textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>׳׳™׳ ׳”׳×׳¨׳׳•׳× ׳—׳“׳©׳•׳×</div>}
          {items.map(item => (
            <div key={item.id} style={{ padding: '10px 12px', borderRadius: 10, margin: '4px 0', background: item.read ? 'transparent' : 'rgba(46, 196, 182,0.05)', borderRight: item.read ? 'none' : '3px solid var(--primary)' }}>
              <div style={{ fontSize: 13, lineHeight: 1.5 }}>{item.text}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{item.time}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
