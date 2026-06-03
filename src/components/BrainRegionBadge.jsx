const BRAIN_REGIONS = {
  schulte: { name: '׳¢׳™׳‘׳•׳“ ׳•׳™׳–׳•׳׳׳™', icon: 'נ‘ן¸', color: '#2ec4b6', skill: '׳¨׳׳™׳™׳” ׳₪׳¨׳™׳₪׳¨׳™׳× ׳•׳׳”׳™׳¨׳•׳× ׳¡׳¨׳™׳§׳”' },
  reaction: { name: '׳§׳•׳¨׳˜׳§׳¡ ׳”׳׳•׳˜׳•׳¨׳™', icon: 'ג¡', color: '#ff6b35', skill: '׳׳”׳™׳¨׳•׳× ׳×׳’׳•׳‘׳” ׳•׳¨׳₪׳׳§׳¡׳™׳' },
  typing: { name: '׳§׳•׳¨׳˜׳§׳¡ ׳”׳¡׳׳ ׳˜׳™', icon: 'גן¸', color: '#a855f7', skill: '׳©׳׳™׳˜׳” ׳׳•׳˜׳•׳¨׳™׳× ׳•׳–׳™׳›׳¨׳•׳ ׳׳™׳׳•׳׳™' },
  memory: { name: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', icon: 'נ§ ', color: '#22c55e', skill: '׳–׳™׳›׳¨׳•׳ ׳׳˜׳•׳•׳— ׳§׳¦׳¨ ׳•׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”' },
  sequence: { name: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', icon: 'נ§©', color: '#22c55e', skill: '׳–׳™׳›׳¨׳•׳ ׳¡׳“׳¨ ׳•׳×׳‘׳ ׳™׳•׳×' },
  math: { name: '׳”׳׳–׳•׳¨ ׳”׳—׳™׳©׳•׳‘׳™', icon: 'נ”¢', color: '#eab308', skill: '׳—׳©׳™׳‘׳” ׳׳×׳׳˜׳™׳× ׳•׳׳”׳™׳¨׳•׳× ׳¢׳™׳‘׳•׳“' },
  stroop: { name: '׳§׳•׳¨׳˜׳§׳¡ ׳”׳§׳“׳-׳׳¦׳—׳™', icon: 'נ¯', color: '#ef4444', skill: '׳‘׳§׳¨׳” ׳¢׳¦׳׳™׳× ׳•׳“׳™׳›׳•׳™ ׳×׳’׳•׳‘׳•׳×' },
  nBack: { name: '׳§׳•׳¨׳˜׳§׳¡ ׳”׳“׳•׳¨׳¡׳•׳׳˜׳¨׳׳™', icon: 'נ”„', color: '#3b82f6', skill: '׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳” ׳•׳¢׳“׳›׳•׳ ׳׳™׳“׳¢' },
  aim: { name: '׳”׳׳•׳— ׳”׳§׳˜׳ ׳•׳”׳׳•׳˜׳•׳¨׳™', icon: 'נ¯', color: '#ff6b35', skill: '׳×׳™׳׳•׳ ׳¢׳™׳-׳™׳“ ׳•׳“׳™׳•׳§ ׳׳•׳˜׳•׳¨׳™' },
  wordScramble: { name: '׳§׳•׳¨׳˜׳§׳¡ ׳”׳¡׳׳ ׳˜׳™', icon: 'נ“', color: '#a855f7', skill: '׳¢׳™׳‘׳•׳“ ׳©׳₪׳” ׳•׳–׳™׳”׳•׳™ ׳×׳‘׳ ׳™׳•׳×' },
  chimp: { name: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', icon: 'נµ', color: '#22c55e', skill: '׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™ ׳•׳¡׳“׳¨' },
  oddOneOut: { name: '׳§׳•׳¨׳˜׳§׳¡ ׳”׳¨׳׳™׳™׳”', icon: 'נ”', color: '#2ec4b6', skill: '׳§׳©׳‘ ׳•׳™׳–׳•׳׳׳™ ׳•׳”׳‘׳—׳ ׳” ׳‘׳₪׳¨׳˜׳™׳' },
  focusGrid: { name: '׳¨׳©׳× ׳§׳©׳‘ ׳׳׳—׳•׳¨׳×', icon: 'נ•¸ן¸', color: '#7c4dff', skill: '׳§׳©׳‘ ׳¡׳׳§׳˜׳™׳‘׳™ ׳•׳¡ustained attention' },
  reflex: { name: '׳×׳׳׳•׳¡ ׳•׳”׳׳•׳— ׳”׳׳•׳׳¨׳', icon: 'ג¡', color: '#ff6b35', skill: '׳¨׳₪׳׳§׳¡׳™׳ ׳•׳׳”׳™׳¨׳•׳× ׳×׳’׳•׳‘׳”' },
  speedMatch: { name: '׳§׳•׳¨׳˜׳§׳¡ ׳”׳§׳“׳-׳׳¦׳—׳™', icon: 'ג±ן¸', color: '#ef4444', skill: '׳”׳—׳׳˜׳” ׳׳”׳™׳¨׳” ׳•׳–׳™׳”׳•׳™ ׳×׳‘׳ ׳™׳•׳×' },
  pattern: { name: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', icon: 'נ“', color: '#22c55e', skill: '׳–׳™׳›׳¨׳•׳ ׳×׳‘׳ ׳™׳•׳× ׳•׳¡׳“׳¨ ׳׳¨׳—׳‘׳™' },
  colorMatch: { name: '׳’׳–׳¢ ׳”׳׳•׳— ׳•׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳§׳“׳-׳׳¦׳—׳™', icon: 'נ¨', color: '#ef4444', skill: '׳“׳™׳›׳•׳™ ׳׳•׳˜׳•׳׳˜׳™ ׳•׳‘׳§׳¨׳” ׳¢׳¦׳׳™׳×' },
  numbers: { name: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳•׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳§׳“׳-׳׳¦׳—׳™', icon: 'נ”¢', color: '#eab308', skill: '׳–׳™׳›׳¨׳•׳ ׳“׳™׳’׳™׳˜׳׳™ ׳•׳§׳™׳“׳•׳“ ׳׳¡׳₪׳¨׳™' },
  gridRecall: { name: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', icon: 'נ“', color: '#22c55e', skill: '׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™ ׳•׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳” ׳—׳–׳•׳×׳™' },
}

function BrainRegionBadge({ gameId, showSkill = true, size = 'normal' }) {
  const info = BRAIN_REGIONS[gameId]
  if (!info) return null

  const isSmall = size === 'small'

  return (
    <div
      className="glass-premium"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: isSmall ? 6 : 10,
        padding: isSmall ? '6px 12px' : '10px 18px',
        borderRadius: isSmall ? 10 : 14,
        border: `1px solid ${info.color}30`,
        fontSize: isSmall ? 12 : 14,
        fontWeight: 600,
        color: info.color,
        marginBottom: isSmall ? 0 : 8,
        maxWidth: '100%',
        flexWrap: 'wrap',
        justifyContent: 'center',
      }}
    >
      <span style={{ fontSize: isSmall ? 14 : 18 }}>{info.icon}</span>
      <span>{info.name}</span>
      {showSkill && !isSmall && (
        <span style={{ color: 'var(--text-secondary)', fontWeight: 400, fontSize: 12 }}>
          ֲ· {info.skill}
        </span>
      )}
    </div>
  )
}

export default BrainRegionBadge
