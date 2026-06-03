export default function BrainProgressRing({ value, max, size = 120, strokeWidth = 8, color = '#2ec4b6', label, sublabel }) {
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const pct = max > 0 ? Math.min(value / max, 1) : 0
  const dash = circumference * pct

  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="var(--surface-2)" strokeWidth={strokeWidth} />
        <circle
          cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color}
          strokeWidth={strokeWidth} strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference}`}
          style={{ transition: 'stroke-dasharray 0.5s ease' }}
        />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontSize: size * 0.22, fontWeight: 800, color }}>{Math.round(pct * 100)}%</div>
        {label && <div style={{ fontSize: size * 0.1, color: 'var(--text-muted)', marginTop: 2 }}>{label}</div>}
        {sublabel && <div style={{ fontSize: size * 0.08, color: 'var(--text-muted)' }}>{sublabel}</div>}
      </div>
    </div>
  )
}
