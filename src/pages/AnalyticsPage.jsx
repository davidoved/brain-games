import { useState, useEffect } from 'react';
import LPIDashboard from '../components/LPIDashboard.jsx';
import TrainingPlanCard from '../components/TrainingPlanCard.jsx';

function AnalyticsPage() {
  const [lpiScores, setLpiScores] = useState({
    memory: 520,
    attention: 610,
    speed: 480,
    flexibility: 550,
    problemSolving: 590,
    language: 470,
    overall: 537,
  });

  const [trainingPlan, setTrainingPlan] = useState({
    estimatedDuration: 15,
    exercises: [
      { gameId: 'Memory Matrix', targetDomain: 'memory', targetDuration: 5, targetDifficulty: 45 },
      { gameId: 'Speed Match', targetDomain: 'speed', targetDuration: 5, targetDifficulty: 38 },
      { gameId: 'Language Scramble', targetDomain: 'language', targetDuration: 5, targetDifficulty: 42 },
    ],
  });

  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="analytics-page" style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 24px' }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 32, fontWeight: 800, color: '#fff', margin: '0 0 8px' }}>
          ניתוח ביצועים
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 15, margin: 0 }}>
          עקוב אחרי ההתקדמות הקוגניטיבית שלך וקבל תובנות מותאמות אישית
        </p>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
        {[
          { id: 'overview', label: 'סקירה כללית' },
          { id: 'trends', label: 'מגמות' },
          { id: 'games', label: 'משחקים' },
          { id: 'compare', label: 'השוואה' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: '10px 20px',
              borderRadius: 12,
              border: 'none',
              background: activeTab === tab.id ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'rgba(255,255,255,0.05)',
              color: '#fff',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
            <LPIDashboard scores={lpiScores} />
            <TrainingPlanCard plan={trainingPlan} onStart={() => window.location.href = '#/games'} />
          </div>

          <div
            style={{
              background: 'rgba(15,15,26,0.6)',
              borderRadius: 20,
              padding: 24,
              border: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            <h3 style={{ margin: '0 0 16px', fontSize: 16, fontWeight: 700, color: '#fff' }}>הישגים אחרונים</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
              {[
                { icon: '🔥', title: 'רצף של 7 ימים', desc: 'אימון יומי ברציפות' },
                { icon: '🧠', title: 'זיכרון מתקדם', desc: 'הגעת לרמה 45 ב-Memory Matrix' },
                { icon: '⚡', title: 'מהירות משופרת', desc: 'שיפור של 12% בשבוע האחרון' },
                { icon: '🎯', title: 'דיוק מעולה', desc: '95% דיוק ב-3 משחקים אחרונים' },
              ].map((ach, i) => (
                <div
                  key={i}
                  style={{
                    padding: '16px',
                    background: 'rgba(255,255,255,0.03)',
                    borderRadius: 12,
                    border: '1px solid rgba(255,255,255,0.04)',
                  }}
                >
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{ach.icon}</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#fff', marginBottom: 4 }}>{ach.title}</div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{ach.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'trends' && (
        <div
          style={{
            background: 'rgba(15,15,26,0.6)',
            borderRadius: 20,
            padding: 40,
            border: '1px solid rgba(255,255,255,0.06)',
            textAlign: 'center',
            color: 'rgba(255,255,255,0.3)',
          }}
        >
          <div style={{ fontSize: 48, marginBottom: 16 }}>📊</div>
          <h3 style={{ color: '#fff', marginBottom: 8 }}>מגמות מתקדמות</h3>
          <p>גרפי מגמות מפורטים יופיעו כאן עם נתוני API חיים</p>
        </div>
      )}

      {activeTab === 'games' && (
        <div
          style={{
            background: 'rgba(15,15,26,0.6)',
            borderRadius: 20,
            padding: 40,
            border: '1px solid rgba(255,255,255,0.06)',
            textAlign: 'center',
            color: 'rgba(255,255,255,0.3)',
          }}
        >
          <div style={{ fontSize: 48, marginBottom: 16 }}>🎮</div>
          <h3 style={{ color: '#fff', marginBottom: 8 }}>ביצועי משחקים</h3>
          <p>ניתוח מפורט לכל משחק יופיע כאן עם נתוני API חיים</p>
        </div>
      )}

      {activeTab === 'compare' && (
        <div
          style={{
            background: 'rgba(15,15,26,0.6)',
            borderRadius: 20,
            padding: 40,
            border: '1px solid rgba(255,255,255,0.06)',
            textAlign: 'center',
            color: 'rgba(255,255,255,0.3)',
          }}
        >
          <div style={{ fontSize: 48, marginBottom: 16 }}>🏆</div>
          <h3 style={{ color: '#fff', marginBottom: 8 }}>השוואה לקבוצת גיל</h3>
          <p>השוואת percentiles תופיע כאן עם נתוני API חיים</p>
        </div>
      )}
    </div>
  );
}

export default AnalyticsPage;
