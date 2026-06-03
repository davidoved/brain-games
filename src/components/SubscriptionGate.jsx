import { useNavigate } from 'react-router-dom';

export default function SubscriptionGate({ feature, children }) {
  const navigate = useNavigate();

  // For demo, always show content. In production, check subscription tier
  const isLocked = false;

  if (!isLocked) return children;

  return (
    <div
      style={{
        position: 'relative',
        filter: 'blur(4px)',
        pointerEvents: 'none',
        userSelect: 'none',
      }}
    >
      {children}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(8, 8, 12, 0.85)',
          backdropFilter: 'blur(8px)',
          borderRadius: 16,
          zIndex: 10,
        }}
      >
        <div style={{ fontSize: 40, marginBottom: 12 }}>🔒</div>
        <h3 style={{ color: '#fff', margin: '0 0 8px', fontSize: 18 }}>תכונה פרימיום</h3>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, margin: '0 0 16px', textAlign: 'center' }}>
          {feature || 'שדרג למנוי כדי לגשת לתכונה זו'}
        </p>
        <button
          onClick={() => navigate('/subscription')}
          style={{
            padding: '10px 28px',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            border: 'none',
            borderRadius: 12,
            color: '#fff',
            fontSize: 14,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          שדרג עכשיו
        </button>
      </div>
    </div>
  );
}
