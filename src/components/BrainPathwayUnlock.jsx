import { useState, useEffect } from 'react'

const PATHWAYS = {
  math: [
    { name: '׳§׳•׳¨׳˜׳§׳¡ ׳§׳“׳׳™ dorsolateral', desc: '׳—׳™׳©׳•׳‘ ׳•׳×׳›׳ ׳•׳', icon: 'נ§®', color: '#2ec4b6' },
    { name: '׳§׳•׳¨׳˜׳§׳¡ ׳§׳•׳“׳§׳•׳“׳™', desc: '׳¢׳™׳‘׳•׳“ ׳׳¡׳₪׳¨׳™', icon: 'נ”¢', color: '#7c4dff' },
  ],
  memory: [
    { name: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', desc: '׳§׳™׳“׳•׳“ ׳–׳™׳›׳¨׳•׳ ׳•׳×', icon: 'נ§ ', color: '#a855f7' },
    { name: '׳§׳•׳¨׳˜׳§׳¡ ׳¨׳§׳×׳™', desc: '׳׳—׳¡׳•׳ ׳׳˜׳•׳•׳— ׳׳¨׳•׳', icon: 'נ“', color: '#ff4081' },
  ],
  typing: [
    { name: '׳§׳•׳¨׳˜׳§׳¡ ׳§׳•׳“׳§׳•׳“׳™', desc: '׳×׳™׳׳•׳ ׳™׳“-׳¢׳™׳', icon: 'ג¨ן¸', color: '#7c4dff' },
    { name: '׳׳•׳— ׳§׳˜׳', desc: '׳“׳™׳•׳§ ׳×׳ ׳•׳¢׳”', icon: 'נ¯', color: '#00c853' },
  ],
  stroop: [
    { name: '׳§׳•׳¨׳˜׳§׳¡ ׳§׳“׳׳™', desc: '׳¢׳™׳›׳•׳‘ ׳×׳’׳•׳‘׳”', icon: 'נ›‘', color: '#2ec4b6' },
    { name: '׳׳–׳•׳¨ ׳”-Broca', desc: '׳¢׳™׳‘׳•׳“ ׳©׳₪׳”', icon: 'נ—£ן¸', color: '#ffc107' },
  ],
  default: [
    { name: '׳§׳•׳¨׳˜׳§׳¡ ׳§׳“׳׳™', desc: '׳§׳‘׳׳× ׳”׳—׳׳˜׳•׳×', icon: 'נ¯', color: '#2ec4b6' },
    { name: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', desc: '׳׳׳™׳“׳”', icon: 'נ“', color: '#a855f7' },
  ],
}

function BrainPathwayUnlock({ gameId, score, show = true }) {
  const [visible, setVisible] = useState(false)
  const pathways = PATHWAYS[gameId] || PATHWAYS.default

  useEffect(() => {
    if (show) {
      const id = setTimeout(() => setVisible(true), 300)
      return () => clearTimeout(id)
    }
  }, [show])

  if (!show) return null

  return (
    <div style={{
      position: 'relative',
      padding: '16px 20px',
      borderRadius: 16,
      background: 'rgba(46, 196, 182,0.04)',
      border: '1px solid rgba(46, 196, 182,0.12)',
      marginBottom: 16,
      overflow: 'hidden',
      transition: 'opacity 0.5s ease',
      opacity: visible ? 1 : 0,
    }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--primary)', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
        <span>ג¡</span> ׳׳¡׳׳•׳׳™׳ ׳׳•׳—׳™׳™׳ ׳©׳—׳•׳–׳§׳•
      </div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        {pathways.map((p, i) => (
          <div
            key={p.name}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 14px',
              borderRadius: 12,
              background: `${p.color}10`,
              border: `1px solid ${p.color}30`,
              animation: visible ? `fadeInUp 0.4s ease ${i * 0.15}s both` : 'none',
            }}
          >
            <span style={{ fontSize: 18 }}>{p.icon}</span>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: p.color }}>{p.name}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{p.desc}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, height: 2,
        background: 'linear-gradient(90deg, var(--primary), var(--accent))',
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.8s ease 0.3s',
      }} />
    </div>
  )
}

export default BrainPathwayUnlock
