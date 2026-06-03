import { useOnline } from '../hooks/useOnline'

export default function BrainOfflineBadge() {
  const online = useOnline()
  if (online) return null
  return (
    <div style={{
      position: 'fixed', top: 12, left: '50%', transform: 'translateX(-50%)',
      zIndex: 200, padding: '8px 20px', borderRadius: 20,
      background: 'rgba(255,71,87,0.9)', color: '#fff',
      fontSize: 13, fontWeight: 700, backdropFilter: 'blur(8px)',
      boxShadow: '0 4px 12px rgba(255,71,87,0.3)',
      display: 'flex', alignItems: 'center', gap: 6,
    }}>
      <span>נ“¡</span>
      <span>׳׳×׳” ׳‘׳׳¦׳‘ offline ג€” ׳”׳׳©׳—׳§׳™׳ ׳¢׳•׳‘׳“׳™׳ ׳›׳¨׳’׳™׳!</span>
    </div>
  )
}
