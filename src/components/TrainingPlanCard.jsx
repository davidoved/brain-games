export default function TrainingPlanCard({ plan, onStart }) {
  if (!plan) return null;

  const domainColors = {
    memory: '#6366f1',
    attention: '#8b5cf6',
    speed: '#ec4899',
    flexibility: '#10b981',
    problemSolving: '#f59e0b',
    language: '#3b82f6',
  };

  return (
    <div
      style={{
        background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.05))',
        borderRadius: 20,
        padding: 24,
        border: '1px solid rgba(99, 102, 241, 0.15)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
        <div>
          <h3 style={{ margin: '0 0 4px', fontSize: 18, fontWeight: 700, color: '#fff' }}>תוכנית אימון יומית</h3>
          <p style={{ margin: 0, fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>
            מותאם אישית לפי חוזקות וחולשות שלך
          </p>
        </div>
        <div
          style={{
            background: 'rgba(99, 102, 241, 0.15)',
            padding: '6px 14px',
            borderRadius: 20,
            fontSize: 12,
            fontWeight: 600,
            color: '#818cf8',
          }}
        >
          {plan.estimatedDuration} דקות
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {plan.exercises.map((ex, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '12px 16px',
              background: 'rgba(255,255,255,0.03)',
              borderRadius: 12,
              border: '1px solid rgba(255,255,255,0.04)',
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: domainColors[ex.targetDomain] || '#6366f1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 14,
                fontWeight: 700,
                color: '#fff',
              }}
            >
              {i + 1}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>{ex.gameId}</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>
                {ex.targetDuration} דקות · רמה {ex.targetDifficulty}
              </div>
            </div>
          </div>
        ))}
      </div>

      {onStart && (
        <button
          onClick={onStart}
          style={{
            width: '100%',
            marginTop: 16,
            padding: '12px',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            border: 'none',
            borderRadius: 12,
            color: '#fff',
            fontSize: 14,
            fontWeight: 700,
            cursor: 'pointer',
            transition: 'opacity 0.2s',
          }}
        >
          התחל אימון
        </button>
      )}
    </div>
  );
}
