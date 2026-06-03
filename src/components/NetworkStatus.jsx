import { useEffect, useState } from 'react'

export default function NetworkStatus() {
  const [online, setOnline] = useState(navigator.onLine)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const on = () => { setOnline(true); setVisible(true); setTimeout(() => setVisible(false), 3000) }
    const off = () => { setOnline(false); setVisible(true) }
    window.addEventListener('online', on)
    window.addEventListener('offline', off)
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off) }
  }, [])

  if (!visible) return null
  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 9999,
      background: online ? 'rgba(0,200,83,0.9)' : 'rgba(255,71,87,0.9)',
      color: '#fff', textAlign: 'center', padding: '8px 16px', fontWeight: 700, fontSize: 14,
      backdropFilter: 'blur(8px)', transition: 'transform 0.4s ease', transform: 'translateY(0)'
    }}>
      {online ? 'נ¢ ׳—׳™׳‘׳•׳¨ ׳׳׳™׳ ׳˜׳¨׳ ׳˜ ׳©׳•׳—׳–׳¨' : 'נ”´ ׳׳™׳ ׳—׳™׳‘׳•׳¨ ׳׳׳™׳ ׳˜׳¨׳ ׳˜ ג€” ׳”׳׳©׳—׳§׳™׳ ׳–׳׳™׳ ׳™׳ ׳‘׳׳¦׳‘ ׳׳ ׳׳§׳•׳•׳'}
    </div>
  )
}
