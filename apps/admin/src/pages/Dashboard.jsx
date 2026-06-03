import { useState, useEffect } from 'react'

const MOCK_KPIS = [
  { label: 'MAU', value: '12,450', change: '+8.2%', positive: true },
  { label: 'DAU', value: '3,210', change: '+12.1%', positive: true },
  { label: 'הכנסות חודשיות', value: '₪24,800', change: '+15.3%', positive: true },
  { label: 'Churn Rate', value: '4.2%', change: '-0.8%', positive: true },
  { label: 'LTV ממוצע', value: '₪186', change: '+5.4%', positive: true },
  { label: 'ARPU', value: '₪12.40', change: '+3.2%', positive: true },
]

export default function Dashboard() {
  return (
    <div>
      <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 24 }}>דשבורד</h1>

      <div className="kpi-grid">
        {MOCK_KPIS.map((kpi) => (
          <div key={kpi.label} className="kpi-card">
            <div className="kpi-label">{kpi.label}</div>
            <div className="kpi-value">{kpi.value}</div>
            <div className={`kpi-change ${kpi.positive ? 'positive' : 'negative'}`}>
              {kpi.change} מהחודש שעבר
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 20 }}>
        <div style={{ background: 'rgba(15,15,26,0.8)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: 24 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>הכנסות לפי חודש</h3>
          <SimpleBarChart data={[
            { month: 'ינואר', value: 18000 },
            { month: 'פברואר', value: 21000 },
            { month: 'מרץ', value: 19500 },
            { month: 'אפריל', value: 24800 },
            { month: 'מאי', value: 26500 },
            { month: 'יוני', value: 31200 },
          ]} />
        </div>

        <div style={{ background: 'rgba(15,15,26,0.8)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: 24 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>התפלגות מנויים</h3>
          <SimpleDonut data={[
            { label: 'Free', value: 8200, color: '#6b7280' },
            { label: 'Premium', value: 3200, color: '#6366f1' },
            { label: 'Pro', value: 1050, color: '#ec4899' },
          ]} />
        </div>
      </div>
    </div>
  )
}

function SimpleBarChart({ data }) {
  const max = Math.max(...data.map(d => d.value))
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16, height: 200 }}>
      {data.map((d) => (
        <div key={d.month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <div
            style={{
              width: '100%',
              height: `${(d.value / max) * 160}px`,
              background: 'linear-gradient(180deg, #6366f1, #4f46e5)',
              borderRadius: '6px 6px 0 0',
              transition: 'height 0.5s ease',
            }}
          />
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>{d.month}</span>
        </div>
      ))}
    </div>
  )
}

function SimpleDonut({ data }) {
  const total = data.reduce((s, d) => s + d.value, 0)
  let offset = 0
  const C = 2 * Math.PI * 50

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 32 }}>
      <svg width={140} height={140} viewBox="0 0 120 120">
        {data.map((d) => {
          const pct = d.value / total
          const dash = pct * C
          const seg = (
            <circle
              key={d.label}
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke={d.color}
              strokeWidth={14}
              strokeDasharray={`${dash} ${C - dash}`}
              strokeDashoffset={-offset}
              transform="rotate(-90 60 60)"
            />
          )
          offset += dash
          return seg
        })}
      </svg>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {data.map((d) => (
          <div key={d.label} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: d.color }} />
            <span>{d.label}: {((d.value / total) * 100).toFixed(1)}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
