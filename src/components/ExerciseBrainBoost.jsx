const BENEFITS = [
  {
    icon: 'נ§ ',
    title: 'BDNF ג€” ׳—׳׳‘׳•׳ ׳”׳׳•׳—',
    desc: '׳׳™׳׳•׳ ׳׳™׳¨׳•׳‘׳™ ׳׳’׳‘׳™׳ ׳׳× BDNF (Brain-Derived Neurotrophic Factor), ׳—׳׳‘׳•׳ ׳©׳׳’׳‘׳™׳ ׳×׳׳™ ׳׳•׳— ׳—׳“׳©׳™׳ ׳•׳׳—׳–׳§ ׳¡׳™׳ ׳₪׳¡׳•׳× ׳§׳™׳™׳׳•׳×.',
    color: '#2ec4b6',
  },
  {
    icon: 'נ©¸',
    title: '׳–׳¨׳™׳׳× ׳“׳ ׳׳•׳’׳‘׳¨׳×',
    desc: '׳׳™׳׳•׳ ׳׳©׳₪׳¨ ׳–׳¨׳™׳׳× ׳“׳ ׳׳׳•׳— ׳‘-20-30%, ׳׳¡׳₪׳§ ׳—׳׳¦׳ ׳•׳’׳׳•׳§׳•׳– ׳ ׳•׳¡׳₪׳™׳ ׳׳×׳׳™ ׳”׳׳•׳—.',
    color: '#ff4081',
  },
  {
    icon: 'נ†•',
    title: '׳ ׳•׳™׳¨׳•׳’׳ ׳–׳” ג€” ׳×׳׳™׳ ׳—׳“׳©׳™׳',
    desc: '׳׳™׳׳•׳ ׳§׳‘׳•׳¢ ׳׳’׳‘׳™׳ ׳׳× ׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ג€” ׳׳–׳•׳¨ ׳”׳–׳™׳›׳¨׳•׳ ג€” ׳׳™׳™׳¦׳¨ ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳—׳“׳©׳™׳ ׳’׳ ׳‘׳’׳™׳ ׳׳‘׳•׳’׳¨.',
    color: '#a855f7',
  },
  {
    icon: 'ג¡',
    title: '׳׳”׳™׳¨׳•׳× ׳×׳’׳•׳‘׳”',
    desc: '׳׳™׳׳•׳ HIIT ׳׳©׳₪׳¨ ׳׳× ׳–׳׳ ׳”׳×׳’׳•׳‘׳” ׳”׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ ׳‘-15% ׳•׳׳× ׳§׳‘׳׳× ׳”׳”׳—׳׳˜׳•׳×.',
    color: '#ffc107',
  },
  {
    icon: 'נ›¡ן¸',
    title: '׳”׳’׳ ׳” ׳׳₪׳ ׳™ ׳“׳׳ ׳¦׳™׳”',
    desc: '׳׳ ׳©׳™׳ ׳₪׳¢׳™׳׳™׳ ׳₪׳™׳–׳™׳× ׳¡׳•׳‘׳׳™׳ ׳׳“׳׳ ׳¦׳™׳” ׳₪׳™ 2-3 ׳₪׳—׳•׳× ׳׳׳ ׳©׳™׳ ׳™׳•׳©׳‘׳ ׳™׳™׳.',
    color: '#00c853',
  },
  {
    icon: 'נ˜',
    title: '׳“׳•׳₪׳׳™׳ ׳˜׳‘׳¢׳™',
    desc: '׳׳™׳׳•׳ ׳׳©׳—׳¨׳¨ ׳׳ ׳“׳•׳¨׳₪׳™׳ ׳™׳ ׳•׳“׳•׳₪׳׳™׳ ג€” ׳׳©׳₪׳¨ ׳׳¦׳‘ ׳¨׳•׳— ׳•׳׳•׳˜׳™׳‘׳¦׳™׳” ׳‘׳׳™ ׳×׳•׳₪׳¢׳•׳× ׳׳•׳•׳׳™.',
    color: '#ff6b35',
  },
]

function ExerciseBrainBoost() {
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      {BENEFITS.map(b => (
        <div
          key={b.title}
          className="glass-premium"
          style={{
            padding: '16px 20px',
            borderRadius: 14,
            display: 'flex',
            gap: 14,
            alignItems: 'flex-start',
            borderRight: `3px solid ${b.color}`,
          }}
        >
          <div style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background: `${b.color}15`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 22,
            flexShrink: 0,
          }}>
            {b.icon}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{b.title}</div>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{b.desc}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ExerciseBrainBoost
