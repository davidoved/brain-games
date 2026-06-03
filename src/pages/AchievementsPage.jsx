import { useAchievements } from '../hooks/useAchievements.js';

const CATEGORY_NAMES = {
  streak: 'רצפים',
  games: 'משחקים',
  score: 'ניקוד',
  domain: 'תחומים',
  social: 'חברתי',
  wellness: 'בריאות',
  special: 'מיוחדים',
};

export default function AchievementsPage() {
  const { getProgress, unlockedCount, totalAchievements, completionRate, newUnlock } = useAchievements();
  const progress = getProgress({ streak: 12, totalGames: 250, overallLpi: 620, domainLpi: { memory: 720, attention: 680 } });
  const grouped = progress.reduce((acc, a) => {
    acc[a.category] = acc[a.category] || [];
    acc[a.category].push(a);
    return acc;
  }, {});

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '32px 24px', color: '#fff' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <h1 style={{ fontSize: 32, fontWeight: 800, margin: '0 0 8px' }}>הישגים</h1>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 15, margin: '0 0 20px' }}>
          אסוף תגים ומיצים על ההתקדמות שלך
        </p>

        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 16,
          background: 'rgba(15,15,26,0.6)',
          borderRadius: 20,
          padding: '16px 32px',
          border: '1px solid rgba(255,255,255,0.06)',
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 28, fontWeight: 800 }}>{unlockedCount}</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>נפתחו</div>
          </div>
          <div style={{ width: 1, height: 40, background: 'rgba(255,255,255,0.08)' }} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 28, fontWeight: 800 }}>{totalAchievements}</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>סה"כ</div>
          </div>
          <div style={{ width: 1, height: 40, background: 'rgba(255,255,255,0.08)' }} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#f59e0b' }}>{completionRate}%</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>הושלם</div>
          </div>
        </div>
      </div>

      {/* New Unlock Notification */}
      {newUnlock && (
        <div style={{
          background: 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(236,72,153,0.1))',
          borderRadius: 16,
          padding: 20,
          border: '1px solid rgba(245,158,11,0.2)',
          marginBottom: 24,
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          animation: 'fadeIn 0.5s ease',
        }}>
          <div style={{ fontSize: 40 }}>{newUnlock.icon}</div>
          <div>
            <div style={{ fontSize: 13, color: '#f59e0b', fontWeight: 700 }}>🎉 הישג חדש!</div>
            <div style={{ fontSize: 18, fontWeight: 800 }}>{newUnlock.name}</div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>{newUnlock.description}</div>
          </div>
        </div>
      )}

      {/* Categories */}
      {Object.entries(grouped).map(([category, items]) => (
        <div key={category} style={{ marginBottom: 28 }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 14px', color: 'rgba(255,255,255,0.7)' }}>
            {CATEGORY_NAMES[category] || category}
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 12 }}>
            {items.map((ach) => (
              <div
                key={ach.id}
                style={{
                  background: ach.unlocked
                    ? ach.color + '10'
                    : 'rgba(15,15,26,0.6)',
                  borderRadius: 14,
                  padding: 16,
                  border: `1px solid ${ach.unlocked ? ach.color + '30' : 'rgba(255,255,255,0.04)'}`,
                  opacity: ach.unlocked ? 1 : 0.6,
                  transition: 'all 0.3s',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                  <div style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    background: ach.unlocked ? ach.color + '20' : 'rgba(255,255,255,0.03)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 20,
                    filter: ach.unlocked ? 'none' : 'grayscale(100%)',
                  }}>
                    {ach.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: ach.unlocked ? '#fff' : 'rgba(255,255,255,0.4)' }}>
                      {ach.name}
                    </div>
                    <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{ach.description}</div>
                  </div>
                  {ach.unlocked && (
                    <span style={{ fontSize: 20 }}>✨</span>
                  )}
                </div>
                {!ach.unlocked && (
                  <div>
                    <div style={{ height: 4, background: 'rgba(255,255,255,0.05)', borderRadius: 2, overflow: 'hidden' }}>
                      <div style={{
                        width: `${ach.percent}%`,
                        height: '100%',
                        background: ach.color,
                        borderRadius: 2,
                        transition: 'width 0.5s',
                      }} />
                    </div>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', marginTop: 4 }}>
                      {ach.progress} / {ach.requirement}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
