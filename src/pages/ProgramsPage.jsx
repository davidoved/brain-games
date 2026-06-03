import { useState } from 'react';
import { Link } from 'react-router-dom';

const PROGRAMS = [
  {
    id: 'foundation',
    name: 'תוכנית יסודות',
    duration: '4 שבועות',
    sessionsPerWeek: 4,
    minutesPerSession: 10,
    description: 'בנה את היסודות — זיכרון, תשומת לב, ומהירות. מושלם למתחילים.',
    goals: ['שיפור זיכרון קצר טווח', 'הגברת ריכוז', 'האצת זמן תגובה'],
    schedule: [
      { day: 'יום א', game: 'Memory Matrix', domain: 'זיכרון' },
      { day: 'יום ב', game: 'Reaction Time', domain: 'מהירות' },
      { day: 'יום ג', game: 'Focus Grid', domain: 'תשומת לב' },
      { day: 'יום ד', game: 'N-Back', domain: 'זיכרון' },
    ],
    color: '#6366f1',
    icon: '🌱',
    difficulty: 1,
    researchBacked: true,
    enrolled: 1240,
  },
  {
    id: 'focus',
    name: 'תוכנית ריכוז עמוק',
    duration: '6 שבועות',
    sessionsPerWeek: 5,
    minutesPerSession: 12,
    description: 'פתח יכולת ריכוז עמוק וחיתוך הפרעות. מבוססת על מחקרי DAF.',
    goals: ['ריכוז ממושך', 'חיתוך הפרעות', 'שיפור בביצועי multitasking'],
    schedule: [
      { day: 'יום א', game: 'Stroop Challenge', domain: 'גמישות קוגניטיבית' },
      { day: 'יום ב', game: 'Focus Grid', domain: 'תשומת לב' },
      { day: 'יום ג', game: 'Dual N-Back', domain: 'זיכרון עבודה' },
      { day: 'יום ד', game: 'Trail Making', domain: 'מעבר מהיר בין משימות' },
      { day: 'יום ה', game: 'Meditation + Focus', domain: 'מיומנות ריכוז' },
    ],
    color: '#10b981',
    icon: '🎯',
    difficulty: 2,
    researchBacked: true,
    enrolled: 890,
  },
  {
    id: 'memory-master',
    name: 'אמן הזיכרון',
    duration: '8 שבועות',
    sessionsPerWeek: 5,
    minutesPerSession: 15,
    description: 'התקדם מזיכרון קצר טווח לזיכרון לטווח ארוך עם טכניקות מוכחות.',
    goals: ['זיכרון מרחבי', 'זיכרון מילולי משופר', 'זיכרון חזותי חזק'],
    schedule: [
      { day: 'יום א', game: 'Grid Recall', domain: 'זיכרון מרחבי' },
      { day: 'יום ב', game: 'Number Memory', domain: 'זיכרון דיגיטלי' },
      { day: 'יום ג', game: 'N-Back (3-back)', domain: 'זיכרון עבודה' },
      { day: 'יום ד', game: 'Simon Says', domain: 'זיכרון תבניות' },
      { day: 'יום ה', game: 'Memory Palace Training', domain: 'טכניקת ארמון זיכרון' },
    ],
    color: '#8b5cf6',
    icon: '🧠',
    difficulty: 3,
    researchBacked: true,
    enrolled: 650,
  },
  {
    id: 'executive',
    name: 'פונקציות ניהוליות',
    duration: '8 שבועות',
    sessionsPerWeek: 5,
    minutesPerSession: 15,
    description: 'חזק את תפקודי המנהל — תכנון, גמישות מחשבתית, פתרון בעיות.',
    goals: ['חשיבה אסטרטגית', 'גמישות מחשבתית', 'תכנון וסדר עדיפויות'],
    schedule: [
      { day: 'יום א', game: 'Tower of London', domain: 'תכנון' },
      { day: 'יום ב', game: 'Wisconsin Card Sort', domain: 'גמישות' },
      { day: 'יום ג', game: 'Pattern Recognition', domain: 'זיהוי תבניות' },
      { day: 'יום ד', game: 'Math Chain', domain: 'חישוב מהיר' },
      { day: 'יום ה', game: 'Mental Rotation', domain: 'חשיבה מרחבית' },
    ],
    color: '#f59e0b',
    icon: '⚡',
    difficulty: 3,
    researchBacked: true,
    enrolled: 520,
  },
  {
    id: 'aging-well',
    name: 'בריאות מוחית לגילאי 50+',
    duration: '12 שבועות',
    sessionsPerWeek: 3,
    minutesPerSession: 12,
    description: 'תוכנית מותאמת לשמירה על חדות מחשבתית ומניעת ירידה קוגניטיבית.',
    goals: ['שמירה על מהירות עיבוד', 'זיכרון שמות ופרטים', 'מניעת ירידה קוגניטיבית'],
    schedule: [
      { day: 'יום א', game: 'Speed Match', domain: 'מהירות' },
      { day: 'יום ג', game: 'Word Scramble', domain: 'שפה' },
      { day: 'יום ה', game: 'Memory Matrix', domain: 'זיכרון' },
    ],
    color: '#ec4899',
    icon: '❤️',
    difficulty: 1,
    researchBacked: true,
    enrolled: 1580,
  },
  {
    id: 'peak-performance',
    name: 'ביצועים שיא',
    duration: '12 שבועות',
    sessionsPerWeek: 6,
    minutesPerSession: 20,
    description: 'תוכנית מתקדמת לספורטאים, רופאים, טייסים וכל מי שצריך ביצועים קוגניטיביים בשיא.',
    goals: ['זמן תגובה תת-שנייה', 'עיבוד מרובה מקורות', 'שיפור קבלת החלטות'],
    schedule: [
      { day: 'יום א', game: 'Aim Trainer', domain: 'דיוק + מהירות' },
      { day: 'יום ב', game: 'Dual Task', domain: 'מולטיטסקינג' },
      { day: 'יום ג', game: 'N-Back (4-back)', domain: 'זיכרון עבודה' },
      { day: 'יום ד', game: 'Quick Math', domain: 'חישוב מהיר' },
      { day: 'יום ה', game: 'Stroop Advanced', domain: 'עיכוב וגמישות' },
      { day: 'יום ו', game: 'Reaction + Decision', domain: 'קבלת החלטות' },
    ],
    color: '#ef4444',
    icon: '🏆',
    difficulty: 4,
    researchBacked: true,
    enrolled: 340,
  },
];

export default function ProgramsPage() {
  const [expanded, setExpanded] = useState(null);
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? PROGRAMS : PROGRAMS.filter((p) => p.difficulty <= parseInt(filter));

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: '32px 24px', color: '#fff' }}>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <h1 style={{ fontSize: 32, fontWeight: 800, margin: '0 0 8px' }}>תוכניות אימון מבניות</h1>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 15, margin: '0 0 20px' }}>
          לא רנדומלי — כל תוכנית מבוססת מחקר עם מסלול מוגדר, מדדים, ויעדים
        </p>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
          {[
            { id: 'all', label: 'הכל' },
            { id: '1', label: 'מתחיל' },
            { id: '2', label: 'בינוני' },
            { id: '3', label: 'מתקדם' },
            { id: '4', label: 'מקצועי' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              style={{
                padding: '8px 16px',
                borderRadius: 20,
                border: 'none',
                background: filter === f.id ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'rgba(255,255,255,0.05)',
                color: '#fff',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {filtered.map((prog) => (
          <div
            key={prog.id}
            style={{
              background: 'rgba(15,15,26,0.6)',
              borderRadius: 20,
              border: `1px solid ${expanded === prog.id ? prog.color + '40' : 'rgba(255,255,255,0.06)'}`,
              overflow: 'hidden',
              transition: 'border-color 0.3s',
            }}
          >
            <div
              onClick={() => setExpanded(expanded === prog.id ? null : prog.id)}
              style={{
                padding: 24,
                cursor: 'pointer',
                display: 'flex',
                gap: 16,
                alignItems: 'center',
              }}
            >
              <div style={{ fontSize: 36 }}>{prog.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>{prog.name}</h3>
                  {prog.researchBacked && (
                    <span style={{ fontSize: 11, background: 'rgba(16,185,129,0.15)', color: '#34d399', padding: '2px 8px', borderRadius: 10, fontWeight: 700 }}>
                      מבוסס מחקר
                    </span>
                  )}
                </div>
                <p style={{ margin: '0 0 8px', fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>{prog.description}</p>
                <div style={{ display: 'flex', gap: 12, fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>
                  <span>⏱️ {prog.duration}</span>
                  <span>📅 {prog.sessionsPerWeek}x בשבוע</span>
                  <span>👥 {prog.enrolled.toLocaleString()} נרשמו</span>
                  <span>🔥 רמה {prog.difficulty}/4</span>
                </div>
              </div>
              <div style={{ fontSize: 20, color: prog.color }}>
                {expanded === prog.id ? '▼' : '◀'}
              </div>
            </div>

            {expanded === prog.id && (
              <div style={{ padding: '0 24px 24px', borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: 20 }}>
                <div style={{ marginBottom: 20 }}>
                  <h4 style={{ fontSize: 14, margin: '0 0 10px' }}>🎯 יעדים</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {prog.goals.map((goal) => (
                      <span key={goal} style={{ background: prog.color + '15', color: prog.color, padding: '5px 12px', borderRadius: 10, fontSize: 12 }}>
                        {goal}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: 20 }}>
                  <h4 style={{ fontSize: 14, margin: '0 0 10px' }}>📆 לוח זמנים שבועי</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {prog.schedule.map((s, i) => (
                      <div
                        key={i}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 12,
                          padding: '10px 14px',
                          background: 'rgba(255,255,255,0.03)',
                          borderRadius: 10,
                        }}
                      >
                        <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', width: 50 }}>{s.day}</span>
                        <span style={{ fontSize: 13, fontWeight: 600, flex: 1 }}>{s.game}</span>
                        <span style={{ fontSize: 11, color: prog.color, background: prog.color + '15', padding: '3px 10px', borderRadius: 10 }}>
                          {s.domain}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link to={`/games`}>
                  <button
                    style={{
                      width: '100%',
                      padding: 14,
                      background: `linear-gradient(135deg, ${prog.color}, ${prog.color}aa)`,
                      border: 'none',
                      borderRadius: 12,
                      color: '#fff',
                      fontSize: 15,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    התחל תוכנית
                  </button>
                </Link>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
