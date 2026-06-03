import { useState } from 'react'

const REGIONS = [
  { id: 'frontal', name: '׳§׳•׳¨׳˜׳§׳¡ ׳₪׳¨׳”-׳₪׳¨׳•׳ ׳˜׳׳™', x: 200, y: 80, r: 45, color: '#2ec4b6', games: 'Stroop, ׳×׳›׳ ׳•׳, N-Back', func: '׳§׳‘׳׳× ׳”׳—׳׳˜׳•׳×, ׳‘׳§׳¨׳”', glow: 'rgba(46, 196, 182,0.3)' },
  { id: 'parietal', name: '׳§׳•׳¨׳˜׳§׳¡ ׳§׳•׳“׳§׳•׳“׳™', x: 140, y: 140, r: 38, color: '#a855f7', games: '׳׳•׳— ׳©׳•׳׳˜׳”, ׳׳¦׳™׳׳× ׳“׳₪׳•׳¡׳™׳', func: '׳¢׳™׳‘׳•׳“ ׳׳¨׳—׳‘׳™, ׳׳×׳׳˜׳™׳§׳”', glow: 'rgba(168,85,247,0.3)' },
  { id: 'temporal', name: '׳§׳•׳¨׳˜׳§׳¡ ׳¨׳§׳×׳™', x: 260, y: 150, r: 35, color: '#06b6d4', games: '׳–׳™׳›׳¨׳•׳ ׳׳¡׳₪׳¨׳™׳, ׳׳™׳׳™׳', func: '׳–׳™׳›׳¨׳•׳ ׳׳˜׳•׳•׳— ׳׳¨׳•׳, ׳©׳׳™׳¢׳”', glow: 'rgba(6,182,212,0.3)' },
  { id: 'occipital', name: '׳§׳•׳¨׳˜׳§׳¡ ׳¢׳•׳¨׳₪׳™', x: 200, y: 210, r: 32, color: '#10b981', games: '׳×׳’׳•׳‘׳” ׳׳׳”׳™׳¨׳•׳×, Aim', func: '׳¢׳™׳‘׳•׳“ ׳•׳™׳–׳•׳׳׳™', glow: 'rgba(16,185,129,0.3)' },
  { id: 'cerebellum', name: '׳¦׳¨׳•׳¨ ׳׳•׳—׳™', x: 200, y: 270, r: 30, color: '#ec4899', games: '׳”׳§׳׳“׳”, ׳¨׳₪׳׳§׳¡׳™׳', func: '׳×׳™׳׳•׳ ׳×׳ ׳•׳¢׳”, ׳׳׳™׳“׳” ׳׳•׳˜׳•׳¨׳™׳×', glow: 'rgba(236,72,153,0.3)' },
  { id: 'hippocampus', name: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', x: 185, y: 165, r: 20, color: '#f59e0b', games: '׳–׳™׳›׳¨׳•׳ ׳׳¡׳₪׳¨׳™׳, N-Back', func: '׳–׳™׳›׳¨׳•׳, ׳׳׳™׳“׳” ׳׳¨׳—׳‘׳™׳×', glow: 'rgba(245,158,11,0.3)' },
]

function InteractiveBrain() {
  const [hovered, setHovered] = useState(null)

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 48, flexWrap: 'wrap' }}>
      <div style={{ position: 'relative', width: 400, height: 360 }}>
        <svg viewBox="0 0 400 360" fill="none" style={{ width: '100%', height: '100%' }}>
          <defs>
            <linearGradient id="brainOutline" x1="0" y1="0" x2="400" y2="360" gradientUnits="userSpaceOnUse">
              <stop stopColor="rgba(46, 196, 182,0.15)" />
              <stop offset="1" stopColor="rgba(168,85,247,0.15)" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Brain outline */}
          <path
            d="M200 30 C120 30, 60 90, 60 160 C60 230, 100 280, 150 300 C170 310, 190 320, 200 320 C210 320, 230 310, 250 300 C300 280, 340 230, 340 160 C340 90, 280 30, 200 30Z"
            fill="url(#brainOutline)"
            stroke="rgba(46, 196, 182,0.2)"
            strokeWidth="1"
          />

          {/* Brain detail lines */}
          <path d="M140 80 Q200 60 260 80" stroke="rgba(46, 196, 182,0.1)" strokeWidth="0.5" fill="none" />
          <path d="M120 120 Q200 100 280 120" stroke="rgba(46, 196, 182,0.1)" strokeWidth="0.5" fill="none" />
          <path d="M100 160 Q200 140 300 160" stroke="rgba(46, 196, 182,0.1)" strokeWidth="0.5" fill="none" />
          <path d="M110 200 Q200 180 290 200" stroke="rgba(46, 196, 182,0.1)" strokeWidth="0.5" fill="none" />
          <path d="M140 240 Q200 220 260 240" stroke="rgba(46, 196, 182,0.1)" strokeWidth="0.5" fill="none" />

          {/* Corpus callosum */}
          <line x1="200" y1="60" x2="200" y2="300" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" strokeDasharray="4 4" />

          {/* Interactive regions */}
          {REGIONS.map((r) => (
            <g key={r.id}>
              <circle
                cx={r.x}
                cy={r.y}
                r={r.r + (hovered === r.id ? 8 : 0)}
                fill={hovered === r.id ? r.glow : 'transparent'}
                style={{ transition: 'all 0.4s ease', cursor: 'pointer' }}
                onMouseEnter={() => setHovered(r.id)}
                onMouseLeave={() => setHovered(null)}
              />
              <circle
                cx={r.x}
                cy={r.y}
                r={r.r}
                fill={hovered === r.id ? r.color : `${r.color}20`}
                stroke={hovered === r.id ? r.color : `${r.color}40`}
                strokeWidth={hovered === r.id ? 2 : 1}
                style={{ transition: 'all 0.4s ease', cursor: 'pointer' }}
                onMouseEnter={() => setHovered(r.id)}
                onMouseLeave={() => setHovered(null)}
              />
              {hovered === r.id && (
                <circle cx={r.x} cy={r.y} r={r.r + 12} fill="none" stroke={r.color} strokeWidth="0.5" opacity="0.3">
                  <animate attributeName="r" from={r.r + 8} to={r.r + 20} dur="1.5s" repeatCount="indefinite" />
                  <animate attributeName="opacity" from="0.5" to="0" dur="1.5s" repeatCount="indefinite" />
                </circle>
              )}
              {/* Pulsing dot */}
              <circle cx={r.x} cy={r.y} r={3} fill={r.color} opacity={hovered === r.id ? 1 : 0.4}>
                {hovered !== r.id && (
                  <animate attributeName="opacity" values="0.2;0.6;0.2" dur={`${2 + Math.random() * 2}s`} repeatCount="indefinite" />
                )}
              </circle>
            </g>
          ))}
        </svg>

        {/* Connecting lines to info panel */}
        <div style={{ position: 'absolute', top: 0, right: -20, width: 2, height: '100%', background: 'linear-gradient(180deg, transparent, rgba(46, 196, 182,0.1), transparent)' }} />
      </div>

      {/* Info panel */}
      <div style={{ minWidth: 280, maxWidth: 340 }}>
        {hovered ? (
          <div className="glass-premium" style={{ padding: 28, borderRadius: 20, animation: 'fadeInUp 0.3s ease' }}>
            {(() => {
              const r = REGIONS.find(x => x.id === hovered)
              return (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                    <div style={{ width: 14, height: 14, borderRadius: '50%', background: r.color, boxShadow: `0 0 12px ${r.color}` }} />
                    <h3 style={{ fontSize: 20, fontWeight: 700, color: r.color }}>{r.name}</h3>
                  </div>
                  <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.7 }}>{r.func}</p>
                  <div style={{ marginBottom: 12 }}>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 6 }}>׳׳©׳—׳§׳™׳ ׳׳׳™׳׳•׳</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {r.games.split(', ').map(g => (
                        <span key={g} style={{ fontSize: 12, padding: '4px 10px', borderRadius: 20, background: `${r.color}15`, color: r.color, border: `1px solid ${r.color}30`, fontWeight: 500 }}>{g}</span>
                      ))}
                    </div>
                  </div>
                </>
              )
            })()}
          </div>
        ) : (
          <div className="glass-premium" style={{ padding: 28, borderRadius: 20, textAlign: 'center' }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>נ§ </div>
            <h4 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>׳¨׳—׳£ ׳׳¢׳ ׳׳–׳•׳¨ ׳‘׳׳•׳—</h4>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              ׳’׳׳” ׳׳™׳׳• ׳׳©׳—׳§׳™׳ ׳׳׳׳ ׳™׳ ׳›׳ ׳׳–׳•׳¨ ׳׳•׳—׳™ ׳•׳׳” ׳”׳×׳₪׳§׳•׳“ ׳©׳׳•
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default InteractiveBrain
