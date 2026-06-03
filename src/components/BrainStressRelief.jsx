import { useState } from 'react'

const TECHNIQUES = [
  {
    id: 'box',
    name: '׳ ׳©׳™׳׳× ׳§׳•׳₪׳¡׳”',
    emoji: 'נ“¦',
    color: '#2ec4b6',
    desc: '׳ ׳©׳™׳׳” ׳₪׳ ׳™׳׳” 4 ׳©׳ ׳™׳•׳×, ׳”׳—׳–׳§ 4, ׳ ׳©׳™׳׳” ׳—׳•׳¦׳” 4, ׳”׳—׳–׳§ 4. ׳׳₪׳¢׳™׳׳” ׳׳× ׳׳¢׳¨׳›׳× ׳”׳¢׳¦׳‘׳™׳ ׳”׳₪׳¨׳”-׳¡׳™׳׳₪׳×׳˜׳™׳×.',
    steps: ['׳ ׳©׳•׳ ׳₪׳ ׳™׳׳” (4)', '׳”׳—׳–׳§ (4)', '׳ ׳©׳•׳ ׳”׳—׳•׳¦׳” (4)', '׳”׳—׳–׳§ (4)'],
  },
  {
    id: '478',
    name: '4-7-8',
    emoji: 'נ¬ן¸',
    color: '#a855f7',
    desc: '׳ ׳©׳™׳׳” ׳₪׳ ׳™׳׳” 4, ׳”׳—׳–׳§ 7, ׳ ׳©׳™׳׳” ׳—׳•׳¦׳” 8. ׳׳•׳¨׳™׳“׳” ׳§׳•׳¨׳˜׳™׳–׳•׳ ׳•׳׳¨׳’׳™׳¢׳” ׳׳× ׳”׳׳•׳—.',
    steps: ['׳ ׳©׳•׳ ׳₪׳ ׳™׳׳” (4)', '׳”׳—׳–׳§ (7)', '׳ ׳©׳•׳ ׳”׳—׳•׳¦׳” (8)'],
  },
  {
    id: 'coherent',
    name: '׳ ׳©׳™׳׳” ׳׳׳•׳›׳“׳×',
    emoji: 'נ’«',
    color: '#00c853',
    desc: '׳ ׳©׳™׳׳” ׳׳—׳™׳“׳” ג€” 5 ׳©׳ ׳™׳•׳× ׳₪׳ ׳™׳׳”, 5 ׳”׳—׳•׳¦׳”. ׳׳¡׳ ׳›׳¨׳ ׳× ׳׳× ׳”׳׳‘ ׳•׳”׳׳•׳—.',
    steps: ['׳ ׳©׳•׳ ׳₪׳ ׳™׳׳” (5)', '׳ ׳©׳•׳ ׳”׳—׳•׳¦׳” (5)'],
  },
]

function BrainStressRelief() {
  const [active, setActive] = useState('box')
  const [breathing, setBreathing] = useState(false)
  const [phase, setPhase] = useState(0)

  const tech = TECHNIQUES.find(t => t.id === active)

  const start = () => {
    if (breathing) {
      setBreathing(false)
      return
    }
    setBreathing(true)
    setPhase(0)
    let currentPhase = 0
    const cycle = () => {
      currentPhase = (currentPhase + 1) % tech.steps.length
      setPhase(currentPhase)
    }
    const id = setInterval(cycle, 4000)
    setTimeout(() => {
      clearInterval(id)
      setBreathing(false)
    }, tech.steps.length * 4000 * 3)
  }

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
        {TECHNIQUES.map(t => (
          <button
            key={t.id}
            onClick={() => { setActive(t.id); setBreathing(false) }}
            style={{
              flex: 1,
              padding: '8px 10px',
              borderRadius: 12,
              border: `1px solid ${active === t.id ? t.color + '40' : 'rgba(255,255,255,0.1)'}`,
              fontFamily: 'inherit',
              cursor: 'pointer',
              background: active === t.id ? `${t.color}10` : 'rgba(255,255,255,0.03)',
              color: active === t.id ? t.color : 'var(--text-muted)',
              fontSize: 12,
              fontWeight: active === t.id ? 700 : 400,
              outline: 'none',
            }}
          >
            {t.emoji} {t.name}
          </button>
        ))}
      </div>

      <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 14, lineHeight: 1.6, textAlign: 'center' }}>
        {tech.desc}
      </div>

      {breathing && (
        <div style={{ textAlign: 'center', marginBottom: 14 }}>
          <div style={{
            width: 100, height: 100, borderRadius: '50%',
            margin: '0 auto 10px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: `2px solid ${tech.color}40`,
            background: `${tech.color}10`,
            animation: 'pulse-ring 4s ease-in-out infinite',
          }}>
            <span style={{ fontSize: 32 }}>{tech.emoji}</span>
          </div>
          <div style={{ fontSize: 18, fontWeight: 800, color: tech.color }}>
            {tech.steps[phase]}
          </div>
        </div>
      )}

      <button
        onClick={start}
        className="restart-btn"
        style={{
          width: '100%',
          background: breathing ? 'rgba(255,255,255,0.08)' : `${tech.color}20`,
          color: breathing ? 'var(--text)' : tech.color,
          borderColor: `${tech.color}40`,
        }}
      >
        {breathing ? '׳¢׳¦׳•׳¨' : '׳”׳×׳—׳ ׳×׳¨׳’׳™׳'}
      </button>
    </div>
  )
}

export default BrainStressRelief
