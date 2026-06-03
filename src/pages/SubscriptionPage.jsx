import { useState } from 'react';
import { apiRequest } from '../hooks/useApi.js';

const PLANS = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    period: '',
    features: ['3 משחקים ליום', 'אנליטיקה בסיסית', 'ללא AI coach', 'פרסומות'],
    notIncluded: ['אימון אישי', 'דוחות מפורטים', 'משחקים ללא הגבלה'],
    cta: 'המשך בחינם',
    popular: false,
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 29.99,
    period: 'לחודש',
    features: ['משחקים ללא הגבלה', 'AI coach מלא', 'אנליטיקה מפורטת', 'תוכניות אימון', 'ללא פרסומות'],
    notIncluded: ['5 פרופילי משפחה', 'API גישה'],
    cta: 'התחל ניסיון חינם',
    popular: true,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 49.99,
    period: 'לחודש',
    features: ['הכל ב-Premium', '5 פרופילי משפחה', 'ייצוא נתונים', 'API גישה', 'תמיכה מ priority'],
    notIncluded: [],
    cta: 'שדרג ל-Pro',
    popular: false,
  },
];

export default function SubscriptionPage() {
  const [billingPeriod, setBillingPeriod] = useState('monthly');
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (planId) => {
    if (planId === 'free') return;
    setLoading(true);
    try {
      const result = await apiRequest('/subscriptions/checkout', {
        method: 'POST',
        body: JSON.stringify({ tier: planId, period: billingPeriod }),
      });
      if (result.success && result.data?.sessionUrl) {
        window.location.href = result.data.sessionUrl;
      }
    } catch (err) {
      console.error('Checkout error:', err);
      alert('לא ניתן לטעון את דף התשלום כרגע. נסה שוב מאוחר יותר.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 24px', color: '#fff' }}>
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <h1 style={{ fontSize: 36, fontWeight: 800, margin: '0 0 12px' }}>בחר את התוכנית שלך</h1>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 16, margin: 0 }}>
          שדרג את האימון הקוגניטיבי שלך עם תכונות מתקדמות
        </p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 32 }}>
        <div
          style={{
            display: 'flex',
            background: 'rgba(255,255,255,0.05)',
            borderRadius: 12,
            padding: 4,
          }}
        >
          {[
            { id: 'monthly', label: 'חודשי' },
            { id: 'annual', label: 'שנתי (-20%)' },
          ].map((opt) => (
            <button
              key={opt.id}
              onClick={() => setBillingPeriod(opt.id)}
              style={{
                padding: '8px 20px',
                borderRadius: 10,
                border: 'none',
                background: billingPeriod === opt.id ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'transparent',
                color: '#fff',
                fontSize: 14,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
        {PLANS.map((plan) => (
          <div
            key={plan.id}
            style={{
              background: plan.popular
                ? 'linear-gradient(180deg, rgba(99, 102, 241, 0.1), rgba(15, 15, 26, 0.9))'
                : 'rgba(15, 15, 26, 0.6)',
              borderRadius: 20,
              padding: 28,
              border: plan.popular ? '1px solid rgba(99, 102, 241, 0.3)' : '1px solid rgba(255,255,255,0.06)',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {plan.popular && (
              <div
                style={{
                  position: 'absolute',
                  top: -10,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  padding: '4px 16px',
                  borderRadius: 20,
                  fontSize: 11,
                  fontWeight: 700,
                  color: '#fff',
                }}
              >
                הכי פופולרי
              </div>
            )}

            <h3 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 8px' }}>{plan.name}</h3>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 20 }}>
              <span style={{ fontSize: 36, fontWeight: 800 }}>
                {plan.price === 0 ? 'חינם' : `₪${billingPeriod === 'annual' ? Math.round(plan.price * 0.8) : plan.price}`}
              </span>
              {plan.period && (
                <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)' }}>
                  {billingPeriod === 'annual' ? '/לחודש (בשנתי)' : `/${plan.period}`}
                </span>
              )}
            </div>

            <div style={{ flex: 1 }}>
              {plan.features.map((f, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, fontSize: 14 }}>
                  <span style={{ color: '#10b981', fontSize: 16 }}>✓</span>
                  <span>{f}</span>
                </div>
              ))}
              {plan.notIncluded.map((f, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, fontSize: 14, color: 'rgba(255,255,255,0.3)' }}>
                  <span style={{ fontSize: 16 }}>×</span>
                  <span>{f}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => handleSubscribe(plan.id)}
              disabled={loading}
              style={{
                width: '100%',
                marginTop: 20,
                padding: '12px',
                background: plan.popular
                  ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
                  : 'rgba(255,255,255,0.08)',
                border: 'none',
                borderRadius: 12,
                color: '#fff',
                fontSize: 15,
                fontWeight: 700,
                cursor: 'pointer',
                opacity: loading ? 0.5 : 1,
              }}
            >
              {loading ? 'טוען...' : plan.cta}
            </button>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 40, textAlign: 'center', color: 'rgba(255,255,255,0.3)', fontSize: 12 }}>
        ניתן לבטל בכל עת · אין התחייבות · 30 ימי החזר כספי
      </div>
    </div>
  );
}
