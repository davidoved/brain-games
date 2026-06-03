import { useDailyChallenge } from '../hooks/useDailyChallenge.js';

export default function DailyChallengePage() {
  const { challenge, streak, updateProgress, getTimeUntilNext } = useDailyChallenge();
  const progressPercent = Math.min((challenge.progress / challenge.target.value) * 100, 100);

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: '32px 24px', color: '#fff' }}>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <h1 style={{ fontSize: 32, fontWeight: 800, margin: '0 0 8px' }}>אתגר יומי</h1>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 15 }}>
          כל יום משחק חדש עם יעד מוגדר · מי שלא משחק מפסיד
        </p>
      </div>

      {/* Streak */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: 20,
        marginBottom: 28,
      }}>
        <div style={{
          background: 'linear-gradient(135deg, rgba(245,158,11,0.15), rgba(239,68,68,0.1))',
          borderRadius: 16,
          padding: '20px 32px',
          border: '1px solid rgba(245,158,11,0.2)',
          textAlign: 'center',
          minWidth: 140,
        }}>
          <div style={{ fontSize: 36 }}>🔥</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: '#f59e0b' }}>{streak.current}</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>ימי רצף</div>
        </div>
        <div style={{
          background: 'rgba(15,15,26,0.6)',
          borderRadius: 16,
          padding: '20px 32px',
          border: '1px solid rgba(255,255,255,0.06)',
          textAlign: 'center',
          minWidth: 140,
        }}>
          <div style={{ fontSize: 36 }}>🏆</div>
          <div style={{ fontSize: 28, fontWeight: 800 }}>{streak.best}</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>שיא רצף</div>
        </div>
        <div style={{
          background: 'rgba(15,15,26,0.6)',
          borderRadius: 16,
          padding: '20px 32px',
          border: '1px solid rgba(255,255,255,0.06)',
          textAlign: 'center',
          minWidth: 140,
        }}>
          <div style={{ fontSize: 36 }}>⏰</div>
          <div style={{ fontSize: 18, fontWeight: 800 }}>{getTimeUntilNext()}</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>לאתחל הבא</div>
        </div>
      </div>

      {/* Challenge Card */}
      <div style={{
        background: challenge.completed
          ? 'linear-gradient(135deg, rgba(16,185,129,0.1), rgba(99,102,241,0.05))'
          : 'rgba(15,15,26,0.8)',
        borderRadius: 24,
        padding: 32,
        border: `1px solid ${challenge.completed ? 'rgba(16,185,129,0.2)' : 'rgba(255,255,255,0.06)'}`,
        position: 'relative',
        overflow: 'hidden',
      }}>
        {challenge.completed && (
          <div style={{
            position: 'absolute',
            top: 16,
            right: 16,
            background: 'rgba(16,185,129,0.2)',
            color: '#34d399',
            padding: '6px 14px',
            borderRadius: 20,
            fontSize: 13,
            fontWeight: 700,
          }}>
            ✓ הושלם
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
          <div style={{
            width: 64,
            height: 64,
            borderRadius: 20,
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 32,
          }}>
            {challenge.game.icon}
          </div>
          <div>
            <div style={{ fontSize: 12, color: '#818cf8', fontWeight: 600, marginBottom: 4 }}>
              {challenge.game.domain} · {challenge.difficulty}
            </div>
            <h2 style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>{challenge.game.name}</h2>
          </div>
        </div>

        <div style={{
          background: 'rgba(255,255,255,0.03)',
          borderRadius: 16,
          padding: 20,
          marginBottom: 20,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>יעד</div>
              <div style={{ fontSize: 18, fontWeight: 700 }}>
                {challenge.target.label} {challenge.target.value} {challenge.target.unit}
              </div>
            </div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>פרס</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#f59e0b' }}>
                +{challenge.reward.points} נקודות {challenge.reward.badge && '· תג'}
              </div>
            </div>
          </div>

          <div style={{ height: 10, background: 'rgba(255,255,255,0.05)', borderRadius: 5, overflow: 'hidden' }}>
            <div style={{
              width: `${progressPercent}%`,
              height: '100%',
              background: challenge.completed
                ? 'linear-gradient(90deg, #10b981, #34d399)'
                : 'linear-gradient(90deg, #6366f1, #8b5cf6)',
              borderRadius: 5,
              transition: 'width 0.6s ease',
            }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>
            <span>{Math.round(challenge.progress)} / {challenge.target.value}</span>
            <span>{Math.round(progressPercent)}%</span>
          </div>
        </div>

        {!challenge.completed ? (
          <button
            style={{
              width: '100%',
              padding: 16,
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              border: 'none',
              borderRadius: 14,
              color: '#fff',
              fontSize: 16,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            התחל אתגר יומי
          </button>
        ) : (
          <div style={{
            textAlign: 'center',
            padding: 16,
            background: 'rgba(16,185,129,0.05)',
            borderRadius: 14,
            color: '#34d399',
            fontWeight: 700,
          }}>
            🎉 השלמת את האתגר היומי! חזור מחר לאתגר חדש.
          </div>
        )}
      </div>

      {/* Simulate progress buttons (demo) */}
      <div style={{ marginTop: 20, display: 'flex', gap: 10, justifyContent: 'center' }}>
        <button
          onClick={() => updateProgress(challenge.progress + challenge.target.value * 0.2)}
          style={{
            padding: '8px 16px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 10,
            color: 'rgba(255,255,255,0.5)',
            fontSize: 12,
            cursor: 'pointer',
          }}
        >
          סימולציה: התקדמות 20%
        </button>
        <button
          onClick={() => updateProgress(challenge.target.value)}
          style={{
            padding: '8px 16px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 10,
            color: 'rgba(255,255,255,0.5)',
            fontSize: 12,
            cursor: 'pointer',
          }}
        >
          סימולציה: השלם
        </button>
      </div>
    </div>
  );
}
