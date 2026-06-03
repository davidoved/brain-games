import { useState } from 'react'

const HACKS = [
  {
    id: 'chunking',
    name: '׳—׳׳•׳§׳” (Chunking)',
    icon: 'נ§©',
    desc: '׳”׳׳•׳— ׳׳—׳–׳™׳§ 4ֲ±1 ׳₪׳¨׳™׳˜׳™׳ ׳‘׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”. ׳₪׳¦׳ ׳׳™׳“׳¢ ׳׳§׳‘׳•׳¦׳•׳× ׳©׳ 3-4.',
    action: '׳ ׳¡׳” ׳׳–׳›׳•׳¨: 149217761945 ג†’ 1492ֲ·1776ֲ·1945',
    color: '#2ec4b6',
  },
  {
    id: 'spacing',
    name: '׳₪׳™׳–׳•׳¨ ׳׳™׳׳•׳“ (Spacing)',
    icon: 'נ“…',
    desc: '׳׳™׳׳•׳“ ׳׳₪׳•׳–׳¨ ׳¢׳“׳™׳£ ׳¢׳ ׳׳™׳׳•׳“ ׳¨׳™׳›׳•׳–׳™. ׳—׳–׳•׳¨ ׳¢׳ ׳—׳•׳׳¨ ׳‘׳™׳•׳, ׳©׳‘׳•׳¢, ׳—׳•׳“׳©.',
    action: '׳§׳‘׳¢ ׳×׳–׳›׳•׳¨׳× ׳׳—׳–׳•׳¨ ׳¢׳ ׳׳©׳—׳§ ׳׳•׳—׳™ ׳©׳©׳™׳—׳§׳× ׳”׳™׳•׳ ׳‘׳¢׳•׳“ ׳©׳‘׳•׳¢.',
    color: '#00c853',
  },
  {
    id: 'interleaving',
    name: '׳¢׳¨׳‘׳•׳‘ (Interleaving)',
    icon: 'נ”€',
    desc: '׳׳¡׳¨׳•׳’ ׳‘׳™׳ ׳¡׳•׳’׳™ ׳×׳¨׳’׳™׳׳™׳ ׳׳—׳–׳§ ׳׳× ׳”׳׳•׳— ׳™׳•׳×׳¨ ׳׳׳©׳¨ ׳׳×׳¨׳’׳ ׳¨׳§ ׳׳—׳“.',
    action: '׳‘׳©׳‘׳•׳¢ ׳”׳‘׳ ׳©׳—׳§ 3 ׳¡׳•׳’׳™ ׳׳©׳—׳§׳™׳ ׳©׳•׳ ׳™׳ ׳‘׳›׳ ׳™׳•׳.',
    color: '#ffc107',
  },
  {
    id: 'retrieval',
    name: '׳©׳׳™׳₪׳” (Retrieval Practice)',
    icon: 'נ§ ',
    desc: '׳׳ ׳¡׳•׳× ׳׳–׳›׳•׳¨ ׳׳‘׳“ ׳׳—׳–׳§ ׳׳× ׳”׳–׳™׳›׳¨׳•׳ ׳₪׳™ 3 ׳™׳•׳×׳¨ ׳׳§׳¨׳™׳׳” ׳—׳•׳–׳¨׳×.',
    action: '׳׳—׳¨׳™ ׳©׳§׳¨׳׳× ׳׳©׳”׳• ג€” ׳¡׳’׳•׳¨ ׳׳× ׳”׳˜׳§׳¡׳˜ ׳•׳ ׳¡׳” ׳׳¡׳₪׳¨ ׳׳¢׳¦׳׳.',
    color: '#a855f7',
  },
  {
    id: 'sleep',
    name: '׳׳׳™׳“׳” ׳‘׳©׳™׳ ׳”',
    icon: 'נ˜´',
    desc: '׳”׳׳•׳— "׳׳—׳‘׳¨" ׳׳” ׳©׳׳׳“׳× ׳‘׳׳”׳׳ ׳”׳׳™׳׳”. ׳׳׳ ׳©׳™׳ ׳” ג€” ׳”׳׳׳™׳“׳” ׳׳ ׳׳×׳§׳™׳™׳׳×.',
    action: '׳׳׳“ ׳׳©׳”׳• ׳—׳“׳© ׳׳₪׳ ׳™ ׳”׳©׳™׳ ׳” ג€” ׳”׳׳•׳— ׳™׳¢׳‘׳“ ׳׳× ׳–׳” ׳”׳׳™׳׳”.',
    color: '#ec4899',
  },
  {
    id: 'movement',
    name: '׳×׳ ׳•׳¢׳” = ׳׳•׳—',
    icon: 'נƒ',
    desc: '׳׳™׳¨׳•׳‘׳™ ׳׳’׳‘׳™׳¨ BDNF ג€” ׳—׳׳‘׳•׳ ׳©׳׳¢׳•׳“׳“ ׳¦׳׳™׳—׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳. 20 ׳“׳§׳•׳× ׳׳¡׳₪׳™׳§׳•׳×.',
    action: '׳׳ 20 ׳“׳§׳•׳× ׳׳₪׳ ׳™ ׳׳• ׳׳—׳¨׳™ ׳׳™׳׳•׳ ׳׳•׳—׳™.',
    color: '#06b6d4',
  },
]

function BrainNeuroHack() {
  const [idx, setIdx] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const h = HACKS[idx]

  const next = () => {
    setIdx(i => (i + 1) % HACKS.length)
    setFlipped(false)
  }

  const prev = () => {
    setIdx(i => (i - 1 + HACKS.length) % HACKS.length)
    setFlipped(false)
  }

  return (
    <div>
      <div style={{ display: 'flex', gap: 6, marginBottom: 10, flexWrap: 'wrap' }}>
        {HACKS.map((hack, i) => (
          <button
            key={hack.id}
            onClick={() => { setIdx(i); setFlipped(false) }}
            style={{
              width: 30, height: 30, borderRadius: 8,
              border: `1px solid ${i === idx ? hack.color + '40' : 'rgba(255,255,255,0.08)'}`,
              fontFamily: 'inherit',
              cursor: 'pointer',
              background: i === idx ? hack.color + '15' : 'rgba(255,255,255,0.03)',
              fontSize: 14,
              outline: 'none',
            }}
          >
            {hack.icon}
          </button>
        ))}
      </div>

      <div
        onClick={() => setFlipped(!flipped)}
        style={{
          padding: '18px 20px',
          borderRadius: 14,
          border: `1px solid ${h.color}30`,
          background: `${h.color}06`,
          cursor: 'pointer',
          textAlign: 'center',
          minHeight: 120,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 8,
        }}
      >
        {!flipped ? (
          <>
            <div style={{ fontSize: 28 }}>{h.icon}</div>
            <div style={{ fontSize: 16, fontWeight: 800, color: h.color }}>{h.name}</div>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{h.desc}</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>׳׳—׳¥ ׳׳₪׳¢׳•׳׳” ג</div>
          </>
        ) : (
          <>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#00c853' }}>נ’× ׳₪׳¢׳•׳׳”:</div>
            <div style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.6 }}>{h.action}</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>׳׳—׳¥ ׳׳—׳–׳•׳¨ ג¬…</div>
          </>
        )}
      </div>

      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 10 }}>
        <button onClick={prev} className="restart-btn" style={{ fontSize: 11 }}>ג† ׳§׳•׳“׳</button>
        <button onClick={next} className="restart-btn" style={{ fontSize: 11 }}>׳”׳‘׳ ג†’</button>
      </div>
    </div>
  )
}

export default BrainNeuroHack
