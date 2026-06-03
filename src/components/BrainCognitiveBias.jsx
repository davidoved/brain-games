import { useState } from 'react'

const BIASES = [
  {
    id: 'confirmation',
    name: '׳”׳˜׳™׳™׳× ׳”׳׳™׳©׳•׳©',
    emoji: 'נ”',
    desc: '׳”׳ ׳˜׳™׳™׳” ׳׳—׳₪׳©, ׳׳₪׳¨׳© ׳•׳׳–׳›׳•׳¨ ׳׳™׳“׳¢ ׳©׳׳׳©׳© ׳׳× ׳”׳׳׳•׳ ׳•׳× ׳”׳§׳™׳™׳׳•׳× ׳©׳׳ ׳•.',
    example: '׳׳ ׳׳×׳” ׳׳׳׳™׳ ׳©׳§׳₪׳” ׳¨׳¢ ׳׳‘׳¨׳™׳׳•׳×, ׳×׳©׳™׳ ׳׳‘ ׳¨׳§ ׳׳׳—׳§׳¨׳™׳ ׳©׳׳“׳‘׳¨׳™׳ ׳¢׳ ׳”׳©׳׳™׳׳™.',
    fix: '׳—׳₪׳© ׳‘׳›׳•׳•׳ ׳” ׳׳§׳•׳¨׳•׳× ׳©׳¡׳•׳×׳¨׳™׳ ׳׳× ׳“׳¢׳×׳. ׳©׳׳: "׳׳” ׳”׳¨׳׳™׳•׳× ׳©׳™׳›׳•׳׳•׳× ׳׳”׳₪׳¨׳™׳ ׳׳× ׳–׳”?"',
  },
  {
    id: 'availability',
    name: '׳”׳˜׳™׳™׳× ׳”׳ ׳’׳™׳©׳•׳×',
    emoji: 'נ“÷',
    desc: '׳”׳ ׳˜׳™׳™׳” ׳׳”׳¢׳¨׳™׳ ׳׳× ׳”׳¡׳‘׳™׳¨׳•׳× ׳©׳ ׳׳™׳¨׳•׳¢ ׳׳₪׳™ ׳›׳׳” ׳§׳ ׳׳–׳›׳•׳¨ ׳“׳•׳’׳׳׳•׳× ׳©׳׳•.',
    example: '׳׳—׳¨׳™ ׳—׳“׳©׳•׳× ׳¢׳ ׳×׳׳•׳ ׳× ׳׳˜׳•׳¡, ׳׳ ׳©׳™׳ ׳—׳•׳©׳‘׳™׳ ׳©׳˜׳™׳¡׳•׳× ׳׳¡׳•׳›׳ ׳•׳× ׳™׳•׳×׳¨ ׳׳ ׳”׳™׳’׳”.',
    fix: '׳—׳₪׳© ׳ ׳×׳•׳ ׳™׳ ׳¡׳˜׳˜׳™׳¡׳˜׳™׳™׳ ׳‘׳׳§׳•׳ ׳׳”׳¡׳×׳׳ ׳¢׳ ׳“׳•׳’׳׳׳•׳× ׳‘׳•׳׳˜׳•׳×.',
  },
  {
    id: 'anchoring',
    name: '׳”׳˜׳™׳™׳× ׳”׳¢׳•׳’׳',
    emoji: 'ג“',
    desc: '׳”׳ ׳˜׳™׳™׳” ׳׳”׳¡׳×׳׳ ׳™׳•׳×׳¨ ׳׳“׳™ ׳¢׳ ׳”׳׳™׳“׳¢ ׳”׳¨׳׳©׳•׳ ׳©׳§׳™׳‘׳׳ ׳• ׳›"׳¢׳•׳’׳".',
    example: '׳׳ ׳׳•׳¦׳¨ ׳‘׳׳‘׳¦׳¢ ׳׳•׳¦׳’ ׳›"׳”׳™׳” 1000, ׳¢׳›׳©׳™׳• 500", ׳”-1000 ׳”׳•׳ ׳”׳¢׳•׳’׳.',
    fix: '׳©׳׳ ׳׳× ׳¢׳¦׳׳: "׳”׳׳ ׳”׳¢׳¨׳ ׳”׳–׳” ׳׳׳™׳×׳™, ׳׳• ׳©׳”׳•׳ ׳¨׳§ ׳¢׳•׳’׳ ׳©׳ ׳–׳¨׳§ ׳׳™?"',
  },
  {
    id: 'dunning',
    name: '׳׳₪׳§׳˜ ׳“׳ ׳™׳ ׳’-׳§׳¨׳•׳’׳¨',
    emoji: 'נ“‰',
    desc: '׳׳ ׳©׳™׳ ׳¢׳ ׳™׳“׳¢ ׳׳•׳’׳‘׳ ׳ ׳•׳˜׳™׳ ׳׳”׳¢׳¨׳™׳ ׳׳× ׳¢׳¦׳׳ ׳™׳×׳¨ ׳¢׳ ׳”׳׳™׳“׳”. ׳׳•׳׳—׳™׳ ׳ ׳•׳˜׳™׳ ׳׳”׳¢׳¨׳™׳ ׳׳× ׳¢׳¦׳׳ ׳ ׳׳•׳.',
    example: '׳׳™׳©׳”׳• ׳©׳§׳¨׳ 2 ׳׳׳׳¨׳™׳ ׳¢׳ ׳‘׳¨׳™׳׳•׳× ׳—׳•׳©׳‘ ׳©׳”׳•׳ ׳׳‘׳™׳ ׳™׳•׳×׳¨ ׳׳¨׳•׳₪׳.',
    fix: '׳”׳™׳• ׳¡׳§׳¨׳ ׳™׳™׳, ׳”׳™׳• ׳₪׳×׳•׳—׳™׳ ׳׳׳׳™׳“׳”, ׳•׳×׳׳™׳“ ׳©׳׳׳• ׳׳•׳׳—׳™׳.',
  },
  {
    id: 'sunk',
    name: '׳”׳˜׳™׳™׳× ׳”׳¢׳׳•׳× ׳”׳©׳§׳•׳¢׳”',
    emoji: 'נ’¸',
    desc: '׳”׳ ׳˜׳™׳™׳” ׳׳”׳׳©׳™׳ ׳׳”׳©׳§׳™׳¢ ׳‘׳׳©׳”׳• ׳¨׳§ ׳›׳™ ׳›׳‘׳¨ ׳”׳©׳§׳¢׳ ׳• ׳‘׳•, ׳’׳ ׳׳ ׳”׳”׳׳©׳ ׳׳ ׳›׳“׳׳™.',
    example: '׳׳©׳׳™׳׳™׳ ׳¡׳“׳¨׳” ׳׳©׳¢׳׳׳× ׳›׳™ "׳›׳‘׳¨ ׳¨׳׳™׳×׳™ 8 ׳₪׳¨׳§׳™׳".',
    fix: '׳©׳׳: "׳׳ ׳”׳™׳™׳×׳™ ׳׳×׳—׳™׳ ׳”׳™׳•׳, ׳”׳׳ ׳”׳™׳™׳×׳™ ׳‘׳•׳—׳¨ ׳‘׳–׳”?" ׳”׳×׳¢׳׳ ׳׳”׳¢׳‘׳¨.',
  },
]

function BrainCognitiveBias() {
  const [idx, setIdx] = useState(0)
  const bias = BIASES[idx]

  return (
    <div>
      <div style={{ display: 'flex', gap: 6, marginBottom: 14, overflowX: 'auto' }}>
        {BIASES.map((b, i) => (
          <button
            key={b.id}
            onClick={() => setIdx(i)}
            style={{
              padding: '6px 10px',
              borderRadius: 10,
              border: `1px solid ${i === idx ? 'var(--primary)40' : 'rgba(255,255,255,0.1)'}`,
              fontFamily: 'inherit',
              cursor: 'pointer',
              background: i === idx ? 'rgba(46, 196, 182,0.1)' : 'rgba(255,255,255,0.03)',
              color: i === idx ? 'var(--primary)' : 'var(--text-muted)',
              fontSize: 11,
              fontWeight: i === idx ? 700 : 400,
              outline: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            {b.emoji} {b.name}
          </button>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginBottom: 12 }}>
        <div style={{ fontSize: 28, marginBottom: 4 }}>{bias.emoji}</div>
        <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--primary)' }}>{bias.name}</div>
      </div>

      <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12, lineHeight: 1.6 }}>
        {bias.desc}
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', marginBottom: 10 }}>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>׳“׳•׳’׳׳:</div>
        <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{bias.example}</div>
      </div>

      <div style={{ padding: '10px 14px', borderRadius: 10, background: 'rgba(0,200,83,0.06)', border: '1px solid rgba(0,200,83,0.15)', marginBottom: 10 }}>
        <div style={{ fontSize: 11, color: '#00c853', marginBottom: 4 }}>׳׳™׳ ׳׳”׳×׳’׳‘׳¨:</div>
        <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{bias.fix}</div>
      </div>

      <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
        <button onClick={() => setIdx(i => (i - 1 + BIASES.length) % BIASES.length)} className="restart-btn" style={{ fontSize: 11 }}>ג† ׳§׳•׳“׳</button>
        <button onClick={() => setIdx(i => (i + 1) % BIASES.length)} className="restart-btn" style={{ fontSize: 11 }}>׳”׳‘׳ ג†’</button>
      </div>
    </div>
  )
}

export default BrainCognitiveBias
