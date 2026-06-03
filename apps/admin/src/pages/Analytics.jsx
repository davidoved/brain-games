export default function Analytics() {
  return (
    <div>
      <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 24 }}>אנליטיקה</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 20 }}>
        <div style={{ background: 'rgba(15,15,26,0.8)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: 24 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Retention - Cohort Analysis</h3>
          <CohortTable />
        </div>

        <div style={{ background: 'rgba(15,15,26,0.8)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: 24 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Funnel - המרה לתשלום</h3>
          <FunnelChart />
        </div>
      </div>
    </div>
  )
}

function CohortTable() {
  const cohorts = ['ינו', 'פבר', 'מרץ', 'אפר', 'מאי', 'יוני']
  const data = [
    [100, 45, 38, 32, 28, 25],
    [null, 100, 48, 40, 35, 30],
    [null, null, 100, 52, 42, 36],
    [null, null, null, 100, 55, 45],
    [null, null, null, null, 100, 58],
    [null, null, null, null, null, 100],
  ]

  return (
    <table className="admin-table" style={{ fontSize: 12 }}>
      <thead>
        <tr>
          <th>חודש</th>
          {cohorts.map((c) => (
            <th key={c}>{c}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, i) => (
          <tr key={i}>
            <td style={{ fontWeight: 600 }}>{cohorts[i]}</td>
            {row.map((val, j) => (
              <td key={j}>
                {val !== null ? (
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '2px 8px',
                      borderRadius: 4,
                      background: val > 50 ? 'rgba(16, 185, 129, 0.15)' : val > 30 ? 'rgba(99, 102, 241, 0.15)' : 'rgba(255,255,255,0.05)',
                      color: val > 50 ? '#34d399' : val > 30 ? '#818cf8' : 'rgba(255,255,255,0.5)',
                      fontWeight: 700,
                    }}
                  >
                    {val}%
                  </span>
                ) : (
                  <span style={{ color: 'rgba(255,255,255,0.1)' }}>-</span>
                )}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function FunnelChart() {
  const steps = [
    { label: 'הרשמה', value: 10000, width: 100 },
    { label: 'השלמת אימון ראשון', value: 6800, width: 68 },
    { label: '7 ימים רצופים', value: 3200, width: 32 },
    { label: 'שדרוג Premium', value: 850, width: 8.5 },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: '0 20px' }}>
      {steps.map((step, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 160, fontSize: 13, textAlign: 'left', color: 'rgba(255,255,255,0.6)' }}>
            {step.label}
          </div>
          <div style={{ flex: 1, height: 32, background: 'rgba(255,255,255,0.03)', borderRadius: 8, overflow: 'hidden' }}>
            <div
              style={{
                width: `${step.width}%`,
                height: '100%',
                background: `linear-gradient(90deg, #6366f1, #8b5cf6)`,
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                paddingRight: 12,
                color: '#fff',
                fontSize: 12,
                fontWeight: 700,
                transition: 'width 0.6s ease',
              }}
            >
              {step.value.toLocaleString()}
            </div>
          </div>
          {i > 0 && (
            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', width: 50 }}>
              {((step.value / steps[i - 1].value) * 100).toFixed(1)}%
            </span>
          )}
        </div>
      ))}
    </div>
  )
}
