import WellnessTracker from '../components/WellnessTracker.jsx';

export default function WellnessPage() {
  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: '32px 24px', color: '#fff' }}>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <h1 style={{ fontSize: 32, fontWeight: 800, margin: '0 0 8px' }}>בריאות ומוח</h1>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 15, margin: 0 }}>
          גורמי אורח חיים משפיעים ישירות על תפקוד קוגניטיבי. עקוב אחריהם כדי לקבל תובנות מותאמות אישית.
        </p>
      </div>
      <WellnessTracker />
    </div>
  );
}
