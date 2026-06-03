import { useState } from 'react'

const NOOTROPICS = [
  {
    name: '׳׳•׳׳’׳”-3 (DHA)',
    emoji: 'נ',
    dose: '500-1000mg DHA ׳™׳•׳׳™',
    effect: 85,
    color: '#2ec4b6',
    desc: '׳—׳•׳׳¦׳•׳× ׳©׳•׳׳ ׳—׳™׳•׳ ׳™׳•׳× ׳©׳׳¨׳›׳™׳‘׳•׳× 30% ׳׳”׳׳•׳—. DHA ׳׳—׳–׳§ ׳׳× ׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳•׳׳©׳₪׳¨ ׳–׳™׳›׳¨׳•׳.',
    sources: ['׳“׳’׳™ ׳©׳•׳׳', '׳׳’׳•׳–׳™ ׳׳׳', '׳–׳¨׳¢׳™ ׳₪׳©׳×׳'],
    evidence: '׳—׳–׳§',
  },
  {
    name: '׳׳’׳ ׳–׳™׳•׳',
    emoji: 'נ¿',
    dose: '300-400mg ׳™׳•׳׳™',
    effect: 80,
    color: '#00c853',
    desc: '׳׳™׳ ׳¨׳ ׳—׳©׳•׳‘ ׳׳×׳§׳©׳•׳¨׳× ׳‘׳™׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳. ׳׳₪׳—׳™׳× ׳—׳¨׳“׳”, ׳׳©׳₪׳¨ ׳©׳™׳ ׳”, ׳•׳׳’׳ ׳¢׳ ׳”׳׳•׳— ׳׳–׳“׳§׳ ׳•׳×.',
    sources: ['׳©׳§׳“׳™׳', '׳׳‘׳•׳§׳“׳•', '׳©׳•׳§׳•׳׳“ ׳׳¨׳™׳¨', '׳¢׳׳™ ׳×׳¨׳“'],
    evidence: '׳—׳–׳§',
  },
  {
    name: 'Bacopa Monnieri',
    emoji: 'נ±',
    dose: '300mg ׳™׳•׳׳™',
    effect: 75,
    color: '#a855f7',
    desc: '׳¦׳׳— ׳”׳•׳“׳™ ׳׳¡׳•׳¨׳×׳™ ׳©׳׳©׳₪׳¨ ׳–׳™׳›׳¨׳•׳ ׳׳˜׳•׳•׳— ׳׳¨׳•׳ ׳•׳׳”׳™׳¨׳•׳× ׳¢׳™׳‘׳•׳“ ׳׳™׳“׳¢.',
    sources: ['׳×׳•׳¡׳£ ׳×׳–׳•׳ ׳”'],
    evidence: '׳‘׳™׳ ׳•׳ ׳™',
  },
  {
    name: 'Lion\'s Mane',
    emoji: 'נ„',
    dose: '500-3000mg ׳™׳•׳׳™',
    effect: 78,
    color: '#7c4dff',
    desc: '׳₪׳˜׳¨׳™׳™׳” ׳©׳׳’׳‘׳™׳¨׳” NGF ג€” ׳’׳•׳¨׳ ׳’׳“׳™׳׳” ׳¢׳¦׳‘׳™. ׳׳¢׳•׳“׳“׳× ׳™׳¦׳™׳¨׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳—׳“׳©׳™׳.',
    sources: ['׳×׳•׳¡׳£ ׳×׳–׳•׳ ׳”', '׳₪׳˜׳¨׳™׳™׳” ׳˜׳¨׳™׳™׳”'],
    evidence: '׳‘׳™׳ ׳•׳ ׳™',
  },
  {
    name: '׳¨׳™׳‘׳•׳¡׳™׳“׳•׳',
    emoji: 'ג˜•',
    dose: '200mg ׳§׳₪׳׳™׳ + 100mg L-Theanine',
    effect: 82,
    color: '#ff6b35',
    desc: '׳©׳™׳׳•׳‘ ׳§׳₪׳׳™׳ ׳•-L-Theanine ׳׳©׳₪׳¨ ׳¨׳™׳›׳•׳– ׳׳‘׳׳™ ׳׳’׳¨׳•׳ ׳׳¢׳¦׳‘׳ ׳•׳×.',
    sources: ['׳×׳” ׳™׳¨׳•׳§', '׳§׳₪׳”', '׳×׳•׳¡׳£ ׳×׳–׳•׳ ׳”'],
    evidence: '׳—׳–׳§',
  },
  {
    name: '׳›׳•׳¨׳›׳•׳ (Curcumin)',
    emoji: 'נ»',
    dose: '500mg ׳™׳•׳׳™',
    effect: 70,
    color: '#ffc107',
    desc: '׳ ׳•׳’׳“ ׳“׳׳§׳•׳× ׳—׳–׳§ ׳©׳—׳•׳“׳¨ ׳׳׳•׳—. ׳׳¢׳׳” BDNF ׳•׳׳’׳‘׳™׳¨ ׳™׳¦׳™׳¨׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳.',
    sources: ['׳›׳•׳¨׳›׳•׳', '׳₪׳׳₪׳ ׳©׳—׳•׳¨ (׳׳’׳‘׳™׳¨ ׳¡׳₪׳™׳’׳”)'],
    evidence: '׳‘׳™׳ ׳•׳ ׳™',
  },
  {
    name: 'Creatine',
    emoji: 'נ’×',
    dose: '5g ׳™׳•׳׳™',
    effect: 72,
    color: '#ff4081',
    desc: '׳׳ ׳¨׳§ ׳׳©׳¨׳™׳¨׳™׳! Creatine ׳׳¡׳₪׳§ ׳׳ ׳¨׳’׳™׳” ׳׳×׳׳™ ׳׳•׳— ׳•׳׳©׳₪׳¨ ׳‘׳™׳¦׳•׳¢׳™׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳™׳.',
    sources: ['׳‘׳©׳¨', '׳“׳’׳™׳', '׳×׳•׳¡׳£ ׳×׳–׳•׳ ׳”'],
    evidence: '׳—׳–׳§',
  },
  {
    name: 'Ginkgo Biloba',
    emoji: 'נ‚',
    dose: '120-240mg ׳™׳•׳׳™',
    effect: 65,
    color: '#9e9e9e',
    desc: '׳׳©׳₪׳¨ ׳–׳¨׳™׳׳× ׳“׳ ׳׳׳•׳—. ׳₪׳•׳₪׳•׳׳¨׳™ ׳׳‘׳ ׳׳—׳§׳¨׳™׳ ׳׳¢׳•׳¨׳‘׳™׳ ׳׳’׳‘׳™ ׳׳₪׳§׳˜׳™׳‘׳™׳•׳×.',
    sources: ['׳×׳•׳¡׳£ ׳×׳–׳•׳ ׳”'],
    evidence: '׳—׳׳©',
  },
]

function BrainNootropicGuide() {
  const [expanded, setExpanded] = useState(null)

  const toggle = (i) => {
    setExpanded(prev => prev === i ? null : i)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {NOOTROPICS.map((n, i) => {
        const isOpen = expanded === i
        return (
          <button
            key={n.name}
            onClick={() => toggle(i)}
            style={{
              padding: '14px 18px',
              borderRadius: 14,
              fontFamily: 'inherit',
              cursor: 'pointer',
              textAlign: 'right',
              direction: 'rtl',
              background: isOpen ? `${n.color}08` : 'rgba(255,255,255,0.03)',
              border: `1px solid ${isOpen ? n.color + '25' : 'rgba(255,255,255,0.06)'}`,
              outline: 'none',
              transition: 'all 0.2s ease',
              width: '100%',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ fontSize: 24, flexShrink: 0 }}>{n.emoji}</div>
              <div style={{ flex: 1, textAlign: 'right' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                    <span style={{
                      fontSize: 10,
                      padding: '2px 8px',
                      borderRadius: 10,
                      background: `${n.color}15`,
                      color: n.color,
                      fontWeight: 700,
                    }}>
                      {n.evidence}
                    </span>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{n.dose}</span>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>{n.name}</div>
                </div>

                <div style={{
                  height: 5,
                  borderRadius: 999,
                  background: 'rgba(255,255,255,0.06)',
                  marginTop: 8,
                  overflow: 'hidden',
                }}>
                  <div style={{
                    width: `${n.effect}%`,
                    height: '100%',
                    borderRadius: 999,
                    background: n.color,
                  }} />
                </div>

                {isOpen && (
                  <div style={{ animation: 'fadeIn 0.3s ease', textAlign: 'right', marginTop: 10 }}>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 8 }}>
                      {n.desc}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                      <strong style={{ color: n.color }}>׳׳§׳•׳¨׳•׳×:</strong> {n.sources.join(' ֲ· ')}
                    </div>
                  </div>
                )}
              </div>
              <div style={{
                fontSize: 16,
                color: 'var(--text-muted)',
                transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s ease',
                flexShrink: 0,
              }}>
                ג–¼
              </div>
            </div>
          </button>
        )
      })}
    </div>
  )
}

export default BrainNootropicGuide
