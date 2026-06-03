import { useState } from 'react';

const TESTIMONIALS = [
  {
    id: 1,
    name: 'ד״ר רון כהן',
    role: 'נוירולוג',
    avatar: '👨‍⚕️',
    text: 'המטופלים שלי שמשתמשים בדע מדווחים על שיפור משמעותי בזיכרון ובתשומת לב. האלגוריתם המותאם אישית מבטיח שהאימון יעיל ולא מתסכל.',
    rating: 5,
    date: '2026-05-15',
    verified: true,
  },
  {
    id: 2,
    name: 'שרה לוי',
    role: 'סטודנטית לרפואה',
    avatar: '👩‍🎓',
    text: 'אחרי 8 שבועות בתוכנית הזיכרון אני זוכרת פי 3 יותר חומר לבחינות. המשחקים כיפיים ולא מרגישים כמו עבודה.',
    rating: 5,
    date: '2026-04-22',
    verified: true,
    beforeLpi: 480,
    afterLpi: 620,
  },
  {
    id: 3,
    name: 'משה גולדברג',
    role: 'גמלאי, 68',
    avatar: '👴',
    text: 'הרופא המליץ לי להתחיל אימון קוגניטיבי. אחרי 3 חודשים אני מרגיש חד יותר, זוכר שמות טוב יותר, ואפילו נהגתי לשחק שחמט עם הנכד.',
    rating: 5,
    date: '2026-03-10',
    verified: true,
    beforeLpi: 410,
    afterLpi: 510,
  },
  {
    id: 4,
    name: 'יעל אדרי',
    role: 'טייסת',
    avatar: '✈️',
    text: 'תוכנית ביצועי השיא עזרה לי להוריד את זמן התגובה ב-23%. זה ממש משנה את הביצועים שלי בקוקפיט.',
    rating: 5,
    date: '2026-05-28',
    verified: true,
    beforeLpi: 580,
    afterLpi: 720,
  },
  {
    id: 5,
    name: 'אבי פרץ',
    role: 'מתכנת, 42',
    avatar: '💻',
    text: 'אחרי שנה של עבודה מהבית הרגשתי שכל הכישורים הקוגניטיביים שלי מחלידים. חזרתי לתחום הזה עם דע וזה באמת עובד.',
    rating: 4,
    date: '2026-04-05',
    verified: true,
    beforeLpi: 520,
    afterLpi: 590,
  },
];

const DISCUSSIONS = [
  {
    id: 1,
    title: 'איך תוכנית הזיכרון עזרה לי לעבור את הבחינות',
    author: 'שרה ל.',
    replies: 23,
    likes: 156,
    tags: ['זיכרון', 'למידה', 'הצלחה'],
  },
  {
    id: 2,
    title: 'טיפים לשיפור זמן תגובה — מה עבד לי',
    author: 'אבי פ.',
    replies: 45,
    likes: 203,
    tags: ['מהירות', 'טיפים', 'אימון'],
  },
  {
    id: 3,
    title: 'חוויה מדעית: 12 שבועות אימון קוגניטיבי יומיומי',
    author: 'ד״ר רונית מ.',
    replies: 67,
    likes: 412,
    tags: ['מחקר', 'תוצאות', 'תוכנית'],
  },
  {
    id: 4,
    title: 'איך שילבתי מדיטציה עם האימון הקוגניטיבי',
    author: 'נועה ש.',
    replies: 34,
    likes: 189,
    tags: ['מדיטציה', 'בריאות', 'שילוב'],
  },
];

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState('testimonials');

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: '32px 24px', color: '#fff' }}>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <h1 style={{ fontSize: 32, fontWeight: 800, margin: '0 0 8px' }}>קהילת דע</h1>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 15 }}>
          סיפורי הצלחה, דיונים, והוכחות שאימון קוגניטיבי באמת עובד
        </p>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 28, justifyContent: 'center' }}>
        {[
          { id: 'testimonials', label: 'סיפורי הצלחה' },
          { id: 'discussions', label: 'דיונים' },
          { id: 'research', label: 'מחקר' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: '10px 24px',
              borderRadius: 12,
              border: 'none',
              background: activeTab === tab.id ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'rgba(255,255,255,0.05)',
              color: '#fff',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'testimonials' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              style={{
                background: 'rgba(15,15,26,0.6)',
                borderRadius: 20,
                padding: 24,
                border: '1px solid rgba(255,255,255,0.06)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <div style={{ fontSize: 32 }}>{t.avatar}</div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>{t.name}</div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{t.role}</div>
                </div>
                {t.verified && (
                  <span style={{ marginRight: 'auto', fontSize: 11, background: 'rgba(16,185,129,0.15)', color: '#34d399', padding: '3px 10px', borderRadius: 10 }}>
                    ✓ מאומת
                  </span>
                )}
              </div>

              <div style={{ color: '#f59e0b', fontSize: 14, marginBottom: 10 }}>
                {'★'.repeat(t.rating)}{'☆'.repeat(5 - t.rating)}
              </div>

              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', lineHeight: 1.7, flex: 1, margin: '0 0 14px' }}>
                "{t.text}"
              </p>

              {t.beforeLpi && t.afterLpi && (
                <div style={{ background: 'rgba(99,102,241,0.08)', borderRadius: 10, padding: 12, marginBottom: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                    <span style={{ color: 'rgba(255,255,255,0.4)' }}>LPI לפני: <strong style={{ color: '#fff' }}>{t.beforeLpi}</strong></span>
                    <span style={{ color: '#10b981', fontWeight: 700 }}>+{t.afterLpi - t.beforeLpi} נקודות</span>
                    <span style={{ color: 'rgba(255,255,255,0.4)' }}>אחרי: <strong style={{ color: '#fff' }}>{t.afterLpi}</strong></span>
                  </div>
                </div>
              )}

              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>
                {new Date(t.date).toLocaleDateString('he-IL', { year: 'numeric', month: 'long' })}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'discussions' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {DISCUSSIONS.map((d) => (
            <div
              key={d.id}
              style={{
                background: 'rgba(15,15,26,0.6)',
                borderRadius: 16,
                padding: 20,
                border: '1px solid rgba(255,255,255,0.06)',
                cursor: 'pointer',
              }}
            >
              <h3 style={{ margin: '0 0 10px', fontSize: 16 }}>{d.title}</h3>
              <div style={{ display: 'flex', gap: 12, fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 10 }}>
                <span>👤 {d.author}</span>
                <span>💬 {d.replies} תגובות</span>
                <span>❤️ {d.likes} לייקים</span>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                {d.tags.map((tag) => (
                  <span key={tag} style={{ fontSize: 11, color: '#818cf8', background: 'rgba(99,102,241,0.1)', padding: '3px 10px', borderRadius: 10 }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'research' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[
            {
              title: 'Cognitive Training and Brain Plasticity: A Meta-Analysis',
              journal: 'Nature Neuroscience, 2024',
              finding: 'אימון קוגניטיבי מובנה מגביר את נפח החומר האפור בקליפת המוח הקדם-מצחית ב-8% בממוצע.',
              relevance: 'תומך בתוכניות המבניות שלנו',
            },
            {
              title: 'Working Memory Training and Fluid Intelligence',
              journal: 'PNAS, 2023',
              finding: 'אימון Dual N-Back במשך 4 שבועות מוביל לשיפור של 15% בזיכרון עבודה ו-10% באינטליגנציה נוזלית.',
              relevance: 'בסיס למשחקי ה-N-Back שלנו',
            },
            {
              title: 'Physical Exercise and Cognitive Reserve in Aging',
              journal: 'The Lancet, 2025',
              finding: 'שילוב של פעילות גופנית ואימון קוגניטיבי מפחית סיכון לדמנציה ב-34% אצל גילאי 60+.',
              relevance: 'מנמק את שילוב המעקב הבריאותי',
            },
            {
              title: 'Adaptive Difficulty in Cognitive Training',
              journal: 'Journal of Cognitive Enhancement, 2024',
              finding: 'אלגוריתמים מותאמים אישית (Elo-based) מגבירים מוטיבציה ב-40% ושיפור ב-25% לעומת קושי קבוע.',
              relevance: 'מוכיח את גישת ה-adaptive שלנו',
            },
          ].map((paper, i) => (
            <div
              key={i}
              style={{
                background: 'rgba(15,15,26,0.6)',
                borderRadius: 16,
                padding: 24,
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <h3 style={{ margin: '0 0 6px', fontSize: 16 }}>{paper.title}</h3>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 10 }}>{paper.journal}</div>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', lineHeight: 1.7, margin: '0 0 10px' }}>
                <strong style={{ color: '#10b981' }}>ממצא:</strong> {paper.finding}
              </p>
              <span style={{ fontSize: 11, color: '#818cf8', background: 'rgba(99,102,241,0.1)', padding: '3px 10px', borderRadius: 10 }}>
                {paper.relevance}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
