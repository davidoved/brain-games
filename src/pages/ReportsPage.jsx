import { useState } from 'react';

const REPORT_TYPES = [
  { id: 'weekly', label: 'דוח שבועי', icon: '📅', desc: 'סיכום ביצועים משבוע האחרון' },
  { id: 'monthly', label: 'דוח חודשי', icon: '📊', desc: 'מגמות ותובנות חודשיות' },
  { id: 'domain', label: 'ניתוח תחומים', icon: '🧠', desc: 'בדיקת חוזקות וחולשות' },
  { id: 'comparison', label: 'השוואה לקבוצה', icon: '🏆', desc: 'היכן אתה עומד מול אחרים' },
];

export default function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [reportData, setReportData] = useState(null);

  const generateReport = async (type) => {
    setSelectedReport(type);
    setGenerating(true);
    setReportData(null);

    // Simulate API call
    setTimeout(() => {
      setReportData(generateMockReport(type));
      setGenerating(false);
    }, 1500);
  };

  const downloadPDF = () => {
    alert('הורדת PDF תתבצע דרך ה-API כשהשרת פעיל');
  };

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '32px 24px', color: '#fff' }}>
      <h1 style={{ fontSize: 32, fontWeight: 800, margin: '0 0 8px' }}>דוחות ותובנות</h1>
      <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 15, margin: '0 0 32px' }}>
        צור דוחות מפורטים לעקוב אחרי ההתקדמות שלך
      </p>

      {!reportData && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
          {REPORT_TYPES.map((r) => (
            <button
              key={r.id}
              onClick={() => generateReport(r.id)}
              disabled={generating}
              style={{
                padding: 24,
                background: selectedReport === r.id ? 'rgba(99, 102, 241, 0.15)' : 'rgba(15, 15, 26, 0.6)',
                border: `1px solid ${selectedReport === r.id ? 'rgba(99, 102, 241, 0.3)' : 'rgba(255,255,255,0.06)'}`,
                borderRadius: 20,
                color: '#fff',
                textAlign: 'right',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              <div style={{ fontSize: 32, marginBottom: 12 }}>{r.icon}</div>
              <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>{r.label}</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{r.desc}</div>
            </button>
          ))}
        </div>
      )}

      {generating && (
        <div style={{ textAlign: 'center', padding: 60 }}>
          <div className="quantum-pulse" style={{ width: 50, height: 50, margin: '0 auto 20px' }} />
          <p style={{ color: 'rgba(255,255,255,0.5)' }}>מייצר דוח...</p>
        </div>
      )}

      {reportData && (
        <div style={{ animation: 'fadeIn 0.5s ease' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <h2 style={{ margin: 0, fontSize: 22 }}>{reportData.title}</h2>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                onClick={() => { setReportData(null); setSelectedReport(null); }}
                style={{
                  padding: '8px 16px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: 10,
                  color: '#fff',
                  cursor: 'pointer',
                }}
              >
                חזור
              </button>
              <button
                onClick={downloadPDF}
                style={{
                  padding: '8px 16px',
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  border: 'none',
                  borderRadius: 10,
                  color: '#fff',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                הורד PDF
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 24 }}>
            {reportData.kpis.map((kpi, i) => (
              <div
                key={i}
                style={{
                  padding: 20,
                  background: 'rgba(15, 15, 26, 0.6)',
                  borderRadius: 16,
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
              >
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 6 }}>{kpi.label}</div>
                <div style={{ fontSize: 26, fontWeight: 800, color: kpi.color || '#fff' }}>{kpi.value}</div>
                {kpi.change && (
                  <div style={{ fontSize: 12, color: kpi.change.startsWith('+') ? '#10b981' : '#ef4444', marginTop: 4 }}>
                    {kpi.change} מהתקופה הקודמת
                  </div>
                )}
              </div>
            ))}
          </div>

          {reportData.insights && (
            <div
              style={{
                padding: 24,
                background: 'rgba(15, 15, 26, 0.6)',
                borderRadius: 16,
                border: '1px solid rgba(255,255,255,0.06)',
                marginBottom: 24,
              }}
            >
              <h3 style={{ margin: '0 0 12px', fontSize: 16 }}>תובנות AI</h3>
              <ul style={{ margin: 0, paddingRight: 20, color: 'rgba(255,255,255,0.7)', lineHeight: 1.8 }}>
                {reportData.insights.map((insight, i) => (
                  <li key={i}>{insight}</li>
                ))}
              </ul>
            </div>
          )}

          {reportData.recommendations && (
            <div
              style={{
                padding: 24,
                background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.05))',
                borderRadius: 16,
                border: '1px solid rgba(99, 102, 241, 0.15)',
              }}
            >
              <h3 style={{ margin: '0 0 12px', fontSize: 16 }}>המלצות</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {reportData.recommendations.map((rec, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '10px 14px',
                      background: 'rgba(255,255,255,0.03)',
                      borderRadius: 10,
                    }}
                  >
                    <span style={{ color: '#6366f1', fontWeight: 700 }}>{i + 1}.</span>
                    <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: 14 }}>{rec}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function generateMockReport(type) {
  const reports = {
    weekly: {
      title: 'דוח שבועי',
      kpis: [
        { label: 'זמן אימון', value: '2.5 שעות', change: '+15%', color: '#6366f1' },
        { label: 'משחקים', value: '18', change: '+12%', color: '#ec4899' },
        { label: 'LPI ממוצע', value: '552', change: '+8', color: '#10b981' },
        { label: 'דיוק', value: '84%', change: '+3%', color: '#f59e0b' },
      ],
      insights: [
        'השבוע שיפרת את זמן התגובה שלך ב-12% — זה מעולה!',
        'התחום החזק ביותר שלך כרגע הוא תשומת לב, עם LPI של 610.',
        'יש לך מגמה עקבית של שיפור במשחקי הזיכרון.',
      ],
      recommendations: [
        'נסה את מגדל לונדון 3 פעמים השבוע — הוא ישפר את תכנון שלך.',
        'הגבר את רמת הקושי ב-N-Back ל-3-back.',
        'קח יום מנוחה אחד באמצע השבוע למניעת עייפות קוגניטיבית.',
      ],
    },
    monthly: {
      title: 'דוח חודשי',
      kpis: [
        { label: 'סה"כ זמן', value: '10.5 שעות', change: '+22%' },
        { label: 'ימי רצף', value: '24', change: '+6' },
        { label: 'שיא LPI', value: '578', change: '+32' },
        { label: 'משחקים שונים', value: '12', change: '+3' },
      ],
      insights: [
        'חודש מרשים! 24 ימי רצף הם הישג משמעותי.',
        'התחום עם השיפור הגדול ביותר: פתרון בעיות (+45 נקודות LPI).',
        'אתה משחק ב-12 משחקים שונים — מגוון מצוין!',
      ],
      recommendations: [
        'המשך באותו קצב — אתה בדרך ל-LPI 600.',
        'נסה משחק חדש: Mental Rotation לשיפור מיומנות מרחבית.',
        'הגדר מטרה ל-30 ימי רצף בחודש הבא.',
      ],
    },
    domain: {
      title: 'ניתוח תחומים',
      kpis: [
        { label: 'זיכרון', value: '520', color: '#6366f1' },
        { label: 'תשומת לב', value: '610', color: '#8b5cf6' },
        { label: 'מהירות', value: '480', color: '#ec4899' },
        { label: 'פתרון בעיות', value: '590', color: '#f59e0b' },
      ],
      insights: [
        'תשומת לב הוא התחום החזק שלך — אתה מדורג ב-percentile ה-78.',
        'מהירות דורשת תשומת לב — יש מקום לשיפור של 20%.',
        'האיזון בין התחומים שלך טוב, אך גמישות יכולה להשתפר.',
      ],
      recommendations: [
        'התמקד במהירות — שחק Aim Trainer 5 דקות ביום.',
        'הוסף משחקי גמישות לשגרה השבועית.',
        'שמור על החוזקות שלך בתשומת לב עם N-Back.',
      ],
    },
    comparison: {
      title: 'השוואה לקבוצה',
      kpis: [
        { label: 'LPI שלך', value: '537', color: '#6366f1' },
        { label: 'ממוצע גיל', value: '498', color: 'rgba(255,255,255,0.4)' },
        { label: 'percentile', value: '68%', color: '#10b981' },
        { label: 'חזקים ממך', value: '32%', color: 'rgba(255,255,255,0.4)' },
      ],
      insights: [
        'אתה מדורג ב-percentile ה-68 בקבוצת הגיל שלך (25-35).',
        'תשומת לב שלך (610) גבוהה מהממוצע ב-22%.',
        'מהירות שלך (480) קרובה לממוצע — יש מקום לשבור את המעגל.',
      ],
      recommendations: [
        'התמקד במהירות כדי לעלות percentile ל-75.',
        'שמור על היתרון בתשומת לב עם אימון קבוע.',
      ],
    },
  };

  return reports[type] || reports.weekly;
}
