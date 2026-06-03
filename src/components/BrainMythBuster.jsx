import { useState } from 'react'

const MYTHS = [
  {
    myth: '׳׳ ׳—׳ ׳• ׳׳©׳×׳׳©׳™׳ ׳¨׳§ ׳‘-10% ׳׳”׳׳•׳—',
    truth: 'ג ׳׳™׳×׳•׳¡!',
    explain: '׳”׳׳•׳— ׳₪׳•׳¢׳ ׳›׳׳¢׳˜ ׳‘׳׳׳•׳׳• ׳›׳ ׳”׳–׳׳. ׳׳₪׳™׳׳• ׳₪׳¢׳•׳׳•׳× ׳₪׳©׳•׳˜׳•׳× ׳›׳׳• ׳“׳™׳‘׳•׳¨ ׳׳• ׳”׳׳™׳›׳” ׳׳₪׳¢׳™׳׳•׳× ׳׳–׳•׳¨׳™׳ ׳ ׳¨׳—׳‘׳™׳. ׳”׳“׳™׳׳•׳™ ׳©׳ 10% ׳”׳•׳ ׳׳¦׳™׳׳•׳× ׳׳“׳¢׳™׳× ׳©׳’׳•׳™׳”.',
    emoji: 'נ§ ',
    color: '#ff4081',
  },
  {
    myth: '׳׳ ׳©׳™׳ ׳™׳׳ ׳™׳™׳ ׳™׳•׳×׳¨ ׳™׳¦׳™׳¨׳×׳™׳™׳',
    truth: 'ג ׳׳™׳×׳•׳¡!',
    explain: '׳׳™׳ ׳”׳•׳›׳—׳” ׳׳“׳¢׳™׳× ׳׳§׳©׳¨ ׳‘׳™׳ ׳“׳•׳׳™׳ ׳ ׳˜׳™׳•׳× ׳™׳“ ׳׳™׳¦׳™׳¨׳×׳™׳•׳×. ׳©׳ ׳™ ׳¦׳™׳“׳™ ׳”׳׳•׳— ׳¢׳•׳‘׳“׳™׳ ׳™׳—׳“ ׳‘׳›׳ ׳׳©׳™׳׳” ג€” ׳©׳•׳ ׳¦׳“ ׳׳ "׳׳›׳™׳" ׳׳× ׳”׳™׳¦׳™׳¨׳×׳™׳•׳×.',
    emoji: 'נ¨',
    color: '#ffc107',
  },
  {
    myth: '׳”׳׳•׳— ׳׳₪׳¡׳™׳§ ׳׳’׳“׳•׳ ׳׳—׳¨׳™ ׳’׳™׳ 20',
    truth: 'ג ׳׳™׳×׳•׳¡!',
    explain: '׳ ׳•׳™׳¨׳•׳’׳ ׳–׳” ג€” ׳™׳¦׳™׳¨׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳—׳“׳©׳™׳ ג€” ׳׳×׳¨׳—׳©׳× ׳’׳ ׳‘׳’׳™׳ ׳׳‘׳•׳’׳¨, ׳‘׳¢׳™׳§׳¨ ׳‘׳”׳™׳₪׳•׳§׳׳₪׳•׳¡. ׳׳™׳׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ ׳׳’׳‘׳™׳¨ ׳׳× ׳”׳×׳”׳׳™׳.',
    emoji: 'נ±',
    color: '#00c853',
  },
  {
    myth: '׳©׳×׳™׳™׳× ׳׳¡׳₪׳™׳§ ׳׳™׳ ׳׳©׳₪׳¨׳× ׳׳× ׳”׳–׳™׳›׳¨׳•׳',
    truth: 'ג… ׳׳׳×!',
    explain: '׳”׳׳•׳— ׳׳•׳¨׳›׳‘ ׳-73% ׳׳™׳. ׳׳™׳‘׳•׳“ ׳ ׳•׳–׳׳™׳ ׳©׳ 2% ׳’׳•׳£ ׳›׳‘׳¨ ׳₪׳•׳’׳¢ ׳‘׳¨׳™׳›׳•׳–, ׳–׳™׳›׳¨׳•׳ ׳§׳¦׳¨ ׳˜׳•׳•׳— ׳•׳׳”׳™׳¨׳•׳× ׳×׳’׳•׳‘׳”. ׳©׳×׳•!',
    emoji: 'נ’§',
    color: '#2ec4b6',
  },
  {
    myth: '׳§׳¨׳™׳׳” ׳‘׳׳•׳¨ ׳—׳׳© ׳₪׳•׳’׳¢׳× ׳‘׳¨׳׳™׳™׳”',
    truth: 'ג ׳׳™׳×׳•׳¡!',
    explain: '׳׳•׳¨ ׳—׳׳© ׳’׳•׳¨׳ ׳׳¢׳™׳™׳₪׳•׳× ׳•׳›׳׳‘ ׳¨׳׳© ג€” ׳׳‘׳ ׳׳ ׳ ׳–׳§ ׳§׳‘׳•׳¢ ׳׳¢׳™׳ ׳™׳™׳. ׳”׳׳•׳— ׳׳×׳׳™׳ ׳׳×׳ ׳׳™ ׳×׳׳•׳¨׳”, ׳׳‘׳ ׳׳•׳¨ ׳׳×׳׳™׳ ׳¢׳•׳–׳¨ ׳׳׳ ׳•׳¢ ׳¢׳™׳™׳₪׳•׳×.',
    emoji: 'נ‘ן¸',
    color: '#a855f7',
  },
  {
    myth: '׳׳©׳—׳§׳™ ׳׳•׳— ׳׳‘׳™׳׳™׳ ׳׳©׳™׳₪׳•׳¨ ׳›׳׳׳™ ׳‘-IQ',
    truth: 'ג ן¸ ׳—׳׳§׳™',
    explain: '׳׳©׳—׳§׳™ ׳׳•׳— ׳׳©׳₪׳¨׳™׳ ׳׳× ׳”׳׳™׳•׳׳ ׳•׳× ׳”׳¡׳₪׳¦׳™׳₪׳™׳× ׳©׳׳×׳” ׳׳×׳׳׳ ׳‘׳”, ׳׳‘׳ ׳׳ ׳‘׳”׳›׳¨׳— ׳׳¢׳‘׳™׳¨׳™׳ ׳׳׳™׳•׳׳ ׳•׳™׳•׳× ׳׳—׳¨׳•׳×. ׳׳’׳•׳•׳ ׳׳©׳—׳§׳™׳ = ׳©׳™׳₪׳•׳¨ ׳¨׳—׳‘ ׳™׳•׳×׳¨.',
    emoji: 'נ®',
    color: '#ff6b35',
  },
  {
    myth: '׳©׳™׳ ׳” ׳©׳ 8 ׳©׳¢׳•׳× ׳”׳›׳¨׳—׳™׳× ׳׳›׳•׳׳',
    truth: 'ג ן¸ ׳—׳׳§׳™',
    explain: '׳›-1% ׳׳”׳׳•׳›׳׳•׳¡׳™׳™׳” ׳”׳ "׳§׳¦׳¨׳™ ׳©׳™׳ ׳”" ׳˜׳‘׳¢׳™׳™׳ (DEC2 mutation) ׳©׳–׳§׳•׳§׳™׳ ׳-4-6 ׳©׳¢׳•׳× ׳‘׳׳‘׳“. ׳׳¨׳•׳‘ ׳”׳׳ ׳©׳™׳ ג€” 7-9 ׳©׳¢׳•׳×.',
    emoji: 'נ˜´',
    color: '#7c4dff',
  },
  {
    myth: '׳¨׳™׳‘׳•׳™ ׳׳©׳™׳׳•׳× (multitasking) ׳™׳¢׳™׳ ׳™׳•׳×׳¨',
    truth: 'ג ׳׳™׳×׳•׳¡!',
    explain: '׳”׳׳•׳— ׳׳ ׳׳¡׳•׳’׳ ׳׳¢׳‘׳“ ׳©׳×׳™ ׳׳©׳™׳׳•׳× ׳‘׳׳§׳‘׳™׳. ׳”׳•׳ ׳׳—׳׳™׳£ ׳‘׳™׳ ׳™׳”׳ ׳׳”׳¨ ג€” ׳׳” ׳©׳₪׳•׳’׳¢ ׳‘׳‘׳™׳¦׳•׳¢׳™׳ ׳‘-40%. ׳₪׳•׳§׳•׳¡ ׳׳—׳“ = ׳™׳¢׳™׳׳•׳× ׳’׳‘׳•׳”׳” ׳™׳•׳×׳¨.',
    emoji: 'ג¡',
    color: '#ff4081',
  },
]

function BrainMythBuster() {
  const [revealed, setRevealed] = useState(new Set())

  const toggle = (i) => {
    setRevealed(prev => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })
  }

  return (
    <div style={{ display: 'grid', gap: 10 }}>
      {MYTHS.map((m, i) => {
        const isOpen = revealed.has(i)
        return (
          <button
            key={i}
            onClick={() => toggle(i)}
            style={{
              textAlign: 'right',
              direction: 'rtl',
              padding: '16px 20px',
              borderRadius: 14,
              fontFamily: 'inherit',
              cursor: 'pointer',
              background: isOpen ? `${m.color}08` : 'rgba(255,255,255,0.03)',
              border: `1px solid ${isOpen ? m.color + '25' : 'rgba(255,255,255,0.06)'}`,
              outline: 'none',
              transition: 'all 0.2s ease',
              width: '100%',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ fontSize: 28, flexShrink: 0 }}>{m.emoji}</div>
              <div style={{ flex: 1, textAlign: 'right' }}>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 2 }}>{m.myth}</div>
                {isOpen && (
                  <div style={{ animation: 'fadeIn 0.3s ease', textAlign: 'right' }}>
                    <div style={{ fontSize: 13, fontWeight: 800, color: m.color, marginTop: 6 }}>{m.truth}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4, lineHeight: 1.6 }}>
                      {m.explain}
                    </div>
                  </div>
                )}
              </div>
              <div style={{
                fontSize: 18,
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

export default BrainMythBuster
