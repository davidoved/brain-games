import { useState } from 'react'

const SLEEP_STAGES = [
  {
    stage: 'NREM 1-2',
    name: '׳©׳™׳ ׳” ׳§׳׳”',
    emoji: 'נ™',
    color: '#7c4dff',
    brain: '׳”׳׳•׳— ׳׳¡׳ ׳ ׳׳™׳“׳¢ ׳׳ ׳¨׳׳•׳•׳ ׳˜׳™ ׳•׳׳׳¨׳’׳ ׳–׳™׳›׳¨׳•׳ ׳•׳× ׳§׳¦׳¨׳™ ׳˜׳•׳•׳—',
    benefit: '׳§׳©׳‘ ׳•׳¨׳™׳›׳•׳– ׳׳׳—׳¨׳×',
  },
  {
    stage: 'NREM 3',
    name: '׳©׳™׳ ׳” ׳¢׳׳•׳§׳”',
    emoji: 'נ’₪',
    color: '#5c6bc0',
    brain: '׳׳¢׳¨׳›׳× ׳”-glymphatic ׳׳ ׳§׳” ׳¨׳¢׳׳™׳ ׳•׳—׳׳‘׳•׳ ׳™׳ ׳׳¡׳•׳›׳ ׳™׳ (׳›׳•׳׳ ׳‘׳˜׳-׳׳׳™׳׳•׳׳™׳“)',
    benefit: '׳׳ ׳™׳¢׳× ׳ ׳™׳•׳•׳ ׳׳•׳—׳™ ׳•׳©׳™׳₪׳•׳¨ ׳–׳™׳›׳¨׳•׳ ׳׳˜׳•׳•׳— ׳׳¨׳•׳',
  },
  {
    stage: 'REM',
    name: 'REM / ׳—׳׳•׳׳•׳×',
    emoji: 'נ§ ',
    color: '#2ec4b6',
    brain: '׳—׳™׳‘׳•׳¨׳™׳ ׳¡׳™׳ ׳₪׳˜׳™׳™׳ ׳—׳“׳©׳™׳ ׳ ׳•׳¦׳¨׳™׳, ׳¨׳’׳©׳•׳× ׳׳¢׳•׳‘׳“׳™׳, ׳™׳¦׳™׳¨׳×׳™׳•׳× ׳׳•׳’׳‘׳¨׳×',
    benefit: '׳₪׳×׳¨׳•׳ ׳‘׳¢׳™׳•׳×, ׳׳׳™׳“׳” ׳׳•׳¨׳›׳‘׳×, ׳¨׳’׳•׳׳¦׳™׳” ׳¨׳’׳©׳™׳×',
  },
]

function SleepBrainBenefits() {
  const [active, setActive] = useState(1)

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        {SLEEP_STAGES.map((s, i) => (
          <button
            key={s.stage}
            onClick={() => setActive(i)}
            style={{
              padding: '10px 16px',
              borderRadius: 14,
              fontFamily: 'inherit',
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer',
              background: i === active ? s.color + '20' : 'rgba(255,255,255,0.05)',
              color: i === active ? s.color : 'var(--text-secondary)',
              border: `1px solid ${i === active ? s.color + '50' : 'rgba(255,255,255,0.08)'}`,
              outline: 'none',
              transition: 'all 0.2s ease',
            }}
          >
            {s.emoji} {s.name}
          </button>
        ))}
      </div>

      <div className="glass-premium" style={{ padding: '20px 24px', borderRadius: 16, borderLeft: `4px solid ${SLEEP_STAGES[active].color}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
          <span style={{ fontSize: 28 }}>{SLEEP_STAGES[active].emoji}</span>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700 }}>{SLEEP_STAGES[active].name}</div>
            <div style={{ fontSize: 12, color: SLEEP_STAGES[active].color, fontWeight: 700 }}>{SLEEP_STAGES[active].stage}</div>
          </div>
        </div>
        <div style={{ fontSize: 14, lineHeight: 1.7, color: 'var(--text-secondary)', marginBottom: 10 }}>
          <strong style={{ color: 'var(--text)' }}>׳׳” ׳§׳•׳¨׳” ׳‘׳׳•׳—:</strong> {SLEEP_STAGES[active].brain}
        </div>
        <div style={{
          background: `${SLEEP_STAGES[active].color}10`,
          border: `1px solid ${SLEEP_STAGES[active].color}25`,
          borderRadius: 12,
          padding: '10px 14px',
          fontSize: 13,
          color: SLEEP_STAGES[active].color,
          fontWeight: 600,
        }}>
          נ’¡ <strong>׳”׳×׳•׳¦׳׳”:</strong> {SLEEP_STAGES[active].benefit}
        </div>
      </div>

      <div style={{ marginTop: 16, padding: '14px 18px', background: 'rgba(255,193,7,0.06)', borderRadius: 12, border: '1px solid rgba(255,193,7,0.15)' }}>
        <div style={{ fontSize: 13, color: '#ffc107', fontWeight: 700, marginBottom: 6 }}>ג ן¸ ׳—׳¡׳¨ ׳©׳™׳ ׳” = ׳׳•׳— ׳׳§׳•׳™</div>
        <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          17 ׳©׳¢׳•׳× ׳׳׳ ׳©׳™׳ ׳” = ׳™׳¨׳™׳“׳” ׳©׳ 50% ׳‘׳‘׳™׳¦׳•׳¢׳™׳ ׳”׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳™׳. ׳—׳•׳¡׳¨ ׳©׳™׳ ׳” ׳׳¦׳˜׳‘׳¨ ׳׳’׳‘׳™׳¨ ׳¡׳™׳›׳•׳ ׳׳“׳׳ ׳¦׳™׳” ׳₪׳™ 33%.
        </div>
      </div>
    </div>
  )
}

export default SleepBrainBenefits
