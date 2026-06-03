import { useState } from 'react';
import { useBrainAge } from '../hooks/useBrainAge.js';

export default function BrainAgePage() {
  const { inProgress, results, startAssessment, calculateBrainAge, getHistory } = useBrainAge();
  const [userAge, setUserAge] = useState(30);
  const [step, setStep] = useState('intro'); // intro, quiz, results
  const [quizAnswers, setQuizAnswers] = useState({});

  const history = getHistory();

  const handleStart = () => {
    startAssessment();
    setStep('quiz');
  };

  const handleComplete = () => {
    calculateBrainAge(userAge);
    setStep('results');
  };

  const updateAnswer = (domain, value) => {
    setQuizAnswers((prev) => ({ ...prev, [domain]: value }));
  };

  if (step === 'intro') {
    return (
      <div style={{ maxWidth: 700, margin: '0 auto', padding: '40px 24px', color: '#fff', textAlign: 'center' }}>
        <div style={{ fontSize: 64, marginBottom: 20 }}>🧠📊</div>
        <h1 style={{ fontSize: 32, fontWeight: 800, margin: '0 0 12px' }}>בדיקת גיל מוחי</h1>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 16, lineHeight: 1.7, marginBottom: 32 }}>
          בדוק את גיל המוח הקוגניטיבי שלך באמצעות 6 מבחנים מדעיים.<br />
          נקבלו את התחומים החזקים, החלשים, והמלצות מותאמות אישית.
        </p>

        <div style={{
          background: 'rgba(15,15,26,0.6)',
          borderRadius: 20,
          padding: 28,
          border: '1px solid rgba(255,255,255,0.06)',
          marginBottom: 24,
          textAlign: 'right',
        }}>
          <label style={{ fontSize: 14, fontWeight: 600, display: 'block', marginBottom: 12 }}>גילך האמיתי:</label>
          <input
            type="range" min={18} max={90} value={userAge}
            onChange={(e) => setUserAge(parseInt(e.target.value))}
            style={{ width: '100%', accentColor: '#6366f1', marginBottom: 8 }}
          />
          <div style={{ textAlign: 'center', fontSize: 24, fontWeight: 800 }}>{userAge}</div>
        </div>

        <button
          onClick={handleStart}
          style={{
            padding: '16px 48px',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            border: 'none',
            borderRadius: 16,
            color: '#fff',
            fontSize: 18,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          התחל בדיקה (6 דקות)
        </button>

        {history.length > 0 && (
          <div style={{ marginTop: 32 }}>
            <h3 style={{ fontSize: 16, marginBottom: 12 }}>היסטוריית בדיקות</h3>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
              {history.map((h, i) => (
                <div key={i} style={{
                  background: 'rgba(255,255,255,0.03)',
                  borderRadius: 10,
                  padding: '8px 16px',
                  fontSize: 13,
                }}>
                  {new Date(h.assessmentDate).toLocaleDateString('he-IL')}: גיל מוחי {h.cognitiveAge}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (step === 'quiz') {
    const questions = [
      { domain: 'memory', text: 'כמה פריטים אתה זוכר מרשימה של 7 מספרים?', options: [2, 4, 5, 6, 7] },
      { domain: 'attention', text: 'כמה פעמים התבלבלת בין צבע המילה למשמעות?', options: [5, 3, 1, 0] },
      { domain: 'speed', text: 'כמה זמן לקח לך לזהות 10 מספרים בסדר?', options: [30, 20, 15, 10, 8] },
      { domain: 'flexibility', text: 'כמה משימות עברת בין קטגוריות שונות?', options: [5, 10, 15, 20] },
      { domain: 'problemSolving', text: 'כמה מהלכים הייתה צריך למגדל לונדון?', options: [15, 12, 10, 8, 6] },
      { domain: 'language', text: 'כמה מילים נרדפות מצאת בדקה?', options: [3, 5, 8, 10, 12] },
    ];

    return (
      <div style={{ maxWidth: 600, margin: '0 auto', padding: '32px 24px', color: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
          <div style={{ flex: 1, height: 6, background: 'rgba(255,255,255,0.05)', borderRadius: 3 }}>
            <div style={{
              width: `${(Object.keys(quizAnswers).length / questions.length) * 100}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #6366f1, #8b5cf6)',
              borderRadius: 3,
              transition: 'width 0.3s',
            }} />
          </div>
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>
            {Object.keys(quizAnswers).length} / {questions.length}
          </span>
        </div>

        {questions.map((q, i) => (
          <div
            key={q.domain}
            style={{
              background: 'rgba(15,15,26,0.6)',
              borderRadius: 16,
              padding: 20,
              marginBottom: 12,
              border: quizAnswers[q.domain] !== undefined ? '1px solid rgba(99,102,241,0.2)' : '1px solid rgba(255,255,255,0.04)',
              opacity: quizAnswers[q.domain] !== undefined ? 0.7 : 1,
            }}
          >
            <div style={{ fontSize: 12, color: '#818cf8', fontWeight: 600, marginBottom: 6 }}>
              שאלה {i + 1} / {questions.length}
            </div>
            <p style={{ fontSize: 15, fontWeight: 600, margin: '0 0 14px' }}>{q.text}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {q.options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => updateAnswer(q.domain, opt)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: 10,
                    border: 'none',
                    background: quizAnswers[q.domain] === opt ? '#6366f1' : 'rgba(255,255,255,0.05)',
                    color: '#fff',
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ))}

        <button
          onClick={handleComplete}
          disabled={Object.keys(quizAnswers).length < questions.length}
          style={{
            width: '100%',
            padding: 16,
            background: Object.keys(quizAnswers).length >= questions.length
              ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
              : 'rgba(255,255,255,0.05)',
            border: 'none',
            borderRadius: 14,
            color: '#fff',
            fontSize: 16,
            fontWeight: 700,
            cursor: Object.keys(quizAnswers).length >= questions.length ? 'pointer' : 'default',
          }}
        >
          חשב תוצאות
        </button>
      </div>
    );
  }

  if (step === 'results' && results) {
    return (
      <div style={{ maxWidth: 700, margin: '0 auto', padding: '32px 24px', color: '#fff' }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🧠</div>
          <h2 style={{ fontSize: 28, fontWeight: 800, margin: '0 0 8px' }}>תוצאות הבדיקה</h2>
          <p style={{ color: 'rgba(255,255,255,0.5)' }}>
            {new Date(results.assessmentDate).toLocaleDateString('he-IL')}
          </p>
        </div>

        {/* Main Age Card */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.1))',
          borderRadius: 24,
          padding: 32,
          border: '1px solid rgba(99,102,241,0.2)',
          textAlign: 'center',
          marginBottom: 28,
        }}>
          <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', marginBottom: 8 }}>גיל מוחי</div>
          <div style={{ fontSize: 64, fontWeight: 800, color: '#818cf8', lineHeight: 1 }}>
            {results.cognitiveAge}
          </div>
          <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', marginTop: 8 }}>
            {results.ageDiff > 0
              ? `✨ מוחך צעיר ב-${results.ageDiff} שנים מגילך!`
              : results.ageDiff < 0
              ? `מוחך מבוגר ב-${Math.abs(results.ageDiff)} שנים — יש מקום לשיפור`
              : 'מוחך מדויק לגילך'}
          </div>
          <div style={{ fontSize: 14, color: '#f59e0b', marginTop: 8 }}>
            Percentile {results.percentile}% · ניקוד כללי {results.overallScore}
          </div>
        </div>

        {/* Domain Breakdown */}
        <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>פירוק תחומים</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
          {Object.entries(results.domainScores).map(([key, score]) => {
            const domainMap = {
              memory: 'זיכרון', attention: 'תשומת לב', speed: 'מהירות',
              flexibility: 'גמישות', problemSolving: 'פתרון בעיות', language: 'שפה',
            };
            const colors = {
              memory: '#ec4899', attention: '#6366f1', speed: '#f59e0b',
              flexibility: '#10b981', problemSolving: '#8b5cf6', language: '#3b82f6',
            };
            const isStrongest = results.strongest?.domain === key;
            const isWeakest = results.weakest?.domain === key;

            return (
              <div key={key} style={{
                background: 'rgba(15,15,26,0.6)',
                borderRadius: 12,
                padding: 14,
                border: isStrongest ? `1px solid ${colors[key]}40` : '1px solid rgba(255,255,255,0.04)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                  <span style={{ fontSize: 14, fontWeight: 600, flex: 1 }}>{domainMap[key]}</span>
                  <span style={{
                    fontSize: 20,
                    fontWeight: 800,
                    color: colors[key],
                  }}>{score}</span>
                  {isStrongest && <span style={{ fontSize: 11, background: 'rgba(16,185,129,0.15)', color: '#34d399', padding: '2px 8px', borderRadius: 8 }}>חזק</span>}
                  {isWeakest && <span style={{ fontSize: 11, background: 'rgba(239,68,68,0.15)', color: '#ef4444', padding: '2px 8px', borderRadius: 8 }}>לשפר</span>}
                </div>
                <div style={{ height: 6, background: 'rgba(255,255,255,0.05)', borderRadius: 3 }}>
                  <div style={{
                    width: `${Math.min((score / 1000) * 100, 100)}%`,
                    height: '100%',
                    background: colors[key],
                    borderRadius: 3,
                  }} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Insights */}
        <div style={{
          background: 'rgba(16,185,129,0.05)',
          borderRadius: 16,
          padding: 24,
          border: '1px solid rgba(16,185,129,0.1)',
          marginBottom: 28,
        }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 12px', color: '#34d399' }}>💡 תובנות AI</h3>
          <ul style={{ margin: 0, paddingRight: 20, color: 'rgba(255,255,255,0.8)', fontSize: 14, lineHeight: 1.9 }}>
            {results.insights.map((insight, i) => (
              <li key={i}>{insight}</li>
            ))}
          </ul>
        </div>

        <button
          onClick={() => setStep('intro')}
          style={{
            width: '100%',
            padding: 16,
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 14,
            color: '#fff',
            fontSize: 16,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          בדיקה חדשה
        </button>
      </div>
    );
  }

  return null;
}
