import { useMemo } from 'react';

const DOMAINS = [
  { key: 'memory', label: 'זיכרון', color: '#6366f1' },
  { key: 'attention', label: 'תשומת לב', color: '#8b5cf6' },
  { key: 'speed', label: 'מהירות', color: '#ec4899' },
  { key: 'flexibility', label: 'גמישות', color: '#10b981' },
  { key: 'problemSolving', label: 'פתרון בעיות', color: '#f59e0b' },
  { key: 'language', label: 'שפה', color: '#3b82f6' },
];

export default function LPIDashboard({ scores = {} }) {
  const values = DOMAINS.map((d) => scores[d.key] || 500);
  const overall = scores.overall || 500;

  const radarData = useMemo(() => {
    const centerX = 140;
    const centerY = 120;
    const radius = 90;
    const angleStep = (Math.PI * 2) / DOMAINS.length;

    const points = values.map((val, i) => {
      const angle = i * angleStep - Math.PI / 2;
      const normalized = Math.max(0, Math.min(1000, val)) / 1000;
      const r = radius * normalized;
      return {
        x: centerX + r * Math.cos(angle),
        y: centerY + r * Math.sin(angle),
        labelX: centerX + (radius + 24) * Math.cos(angle),
        labelY: centerY + (radius + 24) * Math.sin(angle),
        value: val,
        domain: DOMAINS[i],
      };
    });

    const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ') + ' Z';

    // Grid rings
    const rings = [0.25, 0.5, 0.75, 1].map((scale) => {
      const ringPoints = DOMAINS.map((_, i) => {
        const angle = i * angleStep - Math.PI / 2;
        const r = radius * scale;
        return `${centerX + r * Math.cos(angle)},${centerY + r * Math.sin(angle)}`;
      });
      return ringPoints.join(' ');
    });

    return { points, pathD, rings, centerX, centerY, radius };
  }, [values]);

  return (
    <div style={{ background: 'rgba(15,15,26,0.6)', borderRadius: 20, padding: 24, border: '1px solid rgba(255,255,255,0.06)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: '#fff' }}>פרופיל קוגניטיבי</h3>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 28, fontWeight: 800, color: '#6366f1' }}>{Math.round(overall)}</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>LPI כללי</div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'center' }}>
        <svg width={280} height={260} viewBox="0 0 280 260" style={{ flexShrink: 0 }}>
          {/* Grid */}
          {radarData.rings.map((ring, i) => (
            <polygon
              key={i}
              points={ring}
              fill="none"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth={1}
            />
          ))}

          {/* Axis lines */}
          {radarData.points.map((p, i) => (
            <line
              key={i}
              x1={radarData.centerX}
              y1={radarData.centerY}
              x2={p.labelX}
              y2={p.labelY}
              stroke="rgba(255,255,255,0.05)"
              strokeWidth={1}
            />
          ))}

          {/* Data area */}
          <path
            d={radarData.pathD}
            fill="rgba(99, 102, 241, 0.15)"
            stroke="#6366f1"
            strokeWidth={2}
            strokeLinejoin="round"
          />

          {/* Data points */}
          {radarData.points.map((p, i) => (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r={4} fill={p.domain.color} stroke="#fff" strokeWidth={1.5} />
              <text
                x={p.labelX}
                y={p.labelY}
                textAnchor={p.labelX > radarData.centerX ? 'start' : p.labelX < radarData.centerX ? 'end' : 'middle'}
                dominantBaseline="middle"
                fill="rgba(255,255,255,0.5)"
                fontSize={11}
                fontWeight={500}
              >
                {p.domain.label}
              </text>
            </g>
          ))}
        </svg>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1, minWidth: 200 }}>
          {DOMAINS.map((d) => {
            const val = scores[d.key] || 500;
            const pct = Math.max(0, Math.min(100, (val / 1000) * 100));
            return (
              <div key={d.key} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', width: 80, textAlign: 'left' }}>{d.label}</span>
                <div style={{ flex: 1, height: 6, background: 'rgba(255,255,255,0.05)', borderRadius: 3, overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${pct}%`,
                      height: '100%',
                      background: d.color,
                      borderRadius: 3,
                      transition: 'width 0.8s ease',
                    }}
                  />
                </div>
                <span style={{ fontSize: 12, color: '#fff', fontWeight: 600, width: 40, textAlign: 'left' }}>{Math.round(val)}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
