import { useEffect, lazy, Suspense } from 'react'
const BrainRegionBadge = lazy(() => import('../components/BrainRegionBadge'))
const BrainActivityMap = lazy(() => import('../components/BrainActivityMap'))
const StreakCalendar = lazy(() => import('../components/StreakCalendar'))
const ProgressChart = lazy(() => import('../components/ProgressChart'))
const CognitiveScore = lazy(() => import('../components/CognitiveScore'))
const BrainAge = lazy(() => import('../components/BrainAge'))
const NeurotransmitterLevels = lazy(() => import('../components/NeurotransmitterLevels'))
const DailyBrainSummary = lazy(() => import('../components/DailyBrainSummary'))
const SynapticGrowth = lazy(() => import('../components/SynapticGrowth'))
const BrainStatsCounter = lazy(() => import('../components/BrainStatsCounter'))
const BrainComparison = lazy(() => import('../components/BrainComparison'))
const BrainTrendIndicator = lazy(() => import('../components/BrainTrendIndicator'))
const BrainGoalTracker = lazy(() => import('../components/BrainGoalTracker'))
const BrainSkillTree = lazy(() => import('../components/BrainSkillTree'))
const BrainCognitiveLoad = lazy(() => import('../components/BrainCognitiveLoad'))
const BrainLateralThinking = lazy(() => import('../components/BrainLateralThinking'))
const BrainVitaminTracker = lazy(() => import('../components/BrainVitaminTracker'))
const BrainAchievementWall = lazy(() => import('../components/BrainAchievementWall'))
const BrainChronotype = lazy(() => import('../components/BrainChronotype'))
const BrainScreenTime = lazy(() => import('../components/BrainScreenTime'))
import { Link } from 'react-router-dom'
import { useUser, computeLevel, xpForNextLevel } from '../context/UserContext'
import BrainNetwork from '../components/BrainNetwork'

function ProfilePage() {
  const { user, userData, isGuest, logout, loading, ensureGuest, userStats } = useUser()

  useEffect(() => {
    if (!loading && !userData) {
      ensureGuest()
    }
  }, [loading, userData, ensureGuest])

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 64px)' }}>
        <p style={{ color: 'var(--text-secondary)' }}>׳˜׳•׳¢׳...</p>
      </div>
    )
  }

  if (!userData) return null

  const displayName = userData.displayName || userData.display_name || '׳׳©׳×׳׳©'
  const points = userData.points ?? 0
  const totalGamesPlayed = userData.totalGamesPlayed ?? userData.total_games_played ?? 0
  const highScores = userData.highScores || userData.high_scores || {}
  const games = [
    { key: 'schulte', name: '׳©׳•׳׳˜׳” ׳˜׳™׳™׳‘׳' },
    { key: 'reaction', name: '׳׳”׳™׳¨׳•׳× ׳×׳’׳•׳‘׳”' },
    { key: 'sequence', name: '׳–׳™׳›׳¨׳•׳ ׳¡׳“׳¨' },
    { key: 'math', name: '׳—׳™׳©׳•׳‘ ׳׳”׳™׳¨' },
    { key: 'stroop', name: '׳׳‘׳—׳ ׳¡׳˜׳¨׳•׳₪' },
    { key: 'memory', name: '׳–׳™׳›׳¨׳•׳ ׳–׳•׳’׳•׳×' },
    { key: 'pattern', name: '׳–׳™׳›׳¨׳•׳ ׳×׳‘׳ ׳™׳•׳×' },
    { key: 'numbers', name: '׳–׳™׳›׳¨׳•׳ ׳׳¡׳₪׳¨׳™׳' },
    { key: 'typing', name: '׳”׳§׳׳“׳” ׳׳”׳™׳¨׳”' },
    { key: 'gridRecall', name: '׳–׳™׳›׳¨׳•׳ ׳¨׳©׳×' },
    { key: 'colorMatch', name: '׳”׳×׳׳׳× ׳¦׳‘׳¢׳™׳' },
    { key: 'aim', name: '׳׳™׳׳•׳ ׳׳™׳§׳•׳“' },
    { key: 'wordScramble', name: '׳₪׳™׳¢׳ ׳•׳— ׳׳™׳׳™׳' },
    { key: 'nBack', name: 'N-Back' },
    { key: 'chimp', name: '׳׳‘׳—׳ ׳”׳©׳™׳׳₪׳ ׳–׳”' },
    { key: 'oddOneOut', name: '׳׳¦׳ ׳׳× ׳”׳©׳•׳ ׳”' },
    { key: 'focusGrid', name: '׳¨׳©׳× ׳”׳§׳©׳‘' },
    { key: 'reflex', name: '׳׳×׳’׳¨ ׳”׳¨׳₪׳׳§׳¡׳™׳' },
    { key: 'speedMatch', name: '׳”׳×׳׳׳” ׳׳”׳™׳¨׳”' },
  ]

  return (
    <div>
      <section className="hero" style={{ minHeight: '40vh', padding: '140px 24px 60px', position: 'relative', overflow: 'hidden' }}>
        <BrainNetwork />
        <div className="aurora-bg" />
        <div className="floating-orb orb-2" />

        <div style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--primary), var(--accent))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 32,
              margin: '0 auto 16px',
              boxShadow: '0 0 40px rgba(46, 196, 182,0.25)',
              animation: 'brainPulse 3s ease-in-out infinite',
            }}
          >
            {displayName?.[0] || 'נ‘₪'}
          </div>
          <h2 className="shimmer-text neon-glow" style={{ fontSize: 32, fontWeight: 800, marginBottom: 4 }}>{displayName}</h2>
          {userData.email && <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>{userData.email}</p>}
          {isGuest && <p style={{ color: 'var(--warning)', fontSize: 13, marginTop: 4 }}>׳׳¦׳‘ ׳׳•׳¨׳— ג€” ׳”׳×׳—׳‘׳¨ ׳›׳“׳™ ׳׳©׳׳•׳¨ ׳ ׳×׳•׳ ׳™׳ ׳‘׳¢׳ ׳</p>}
        </div>
      </section>

      <div style={{ maxWidth: 700, margin: '0 auto', padding: '40px 24px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12, marginBottom: 32 }}>
        <div className="glass-premium hover-lift" style={{ padding: '20px', borderRadius: 16, textAlign: 'center' }}>
          <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 4 }}>׳ ׳§׳•׳“׳•׳×</p>
          <p className="shimmer-text" style={{ fontSize: 32, fontWeight: 800, background: 'linear-gradient(135deg, #2ec4b6, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{points}</p>
        </div>
        <div className="glass-premium hover-lift" style={{ padding: '20px', borderRadius: 16, textAlign: 'center' }}>
          <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 4 }}>׳׳©׳—׳§׳™׳</p>
          <p style={{ fontSize: 32, fontWeight: 800 }}>{totalGamesPlayed}</p>
        </div>
        <div className="glass-premium hover-lift" style={{ padding: '20px', borderRadius: 16, textAlign: 'center' }}>
          <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 4 }}>׳©׳™׳׳™׳</p>
          <p style={{ fontSize: 32, fontWeight: 800, color: 'var(--success)' }}>{Object.keys(highScores).length}</p>
        </div>
        {userStats && (
          <>
            <div className="glass-premium hover-lift" style={{ padding: '20px', borderRadius: 16, textAlign: 'center' }}>
              <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 4 }}>׳¨׳׳”</p>
              <p style={{ fontSize: 32, fontWeight: 800, color: 'var(--primary)' }}>{userStats.level || 1}</p>
            </div>
            <div className="glass-premium hover-lift" style={{ padding: '20px', borderRadius: 16, textAlign: 'center' }}>
              <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 4 }}>XP</p>
              <p style={{ fontSize: 32, fontWeight: 800, color: '#eab308' }}>{userStats.xp || 0}</p>
            </div>
            <div className="glass-premium hover-lift" style={{ padding: '20px', borderRadius: 16, textAlign: 'center' }}>
              <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 4 }}>׳¨׳¦׳£ ׳™׳•׳׳™</p>
              <p style={{ fontSize: 32, fontWeight: 800, color: '#ff6b35' }}>{userStats.streak || 0} נ”¥</p>
            </div>
            <div className="glass-premium hover-lift" style={{ padding: '20px', borderRadius: 16, textAlign: 'center' }}>
              <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 4 }}>׳”׳™׳©׳’׳™׳</p>
              <p style={{ fontSize: 32, fontWeight: 800, color: 'var(--accent)' }}>{(userStats.achievements || []).length}</p>
            </div>
          </>
        )}
      </div>

      {userStats && (
        <>
          <div style={{ marginBottom: 32 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-secondary)', marginBottom: 6 }}>
              <span>XP</span>
              <span>{userStats.xp || 0} / {xpForNextLevel((userStats.level || computeLevel(userStats.xp || 0)) + 1)}</span>
            </div>
            <div style={{ height: 6, borderRadius: 999, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
              <div style={{ width: `${Math.min(100, Math.round(((userStats.xp || 0) - xpForNextLevel((userStats.level || computeLevel(userStats.xp || 0)) - 1)) / (xpForNextLevel(userStats.level || computeLevel(userStats.xp || 0)) - xpForNextLevel((userStats.level || computeLevel(userStats.xp || 0)) - 1)) * 100))}%`, height: '100%', borderRadius: 999, background: 'linear-gradient(90deg, var(--primary), var(--accent))', transition: 'width 1.2s ease' }} />
            </div>
          </div>

          {(userStats.achievements || []).length > 0 && (
            <>
              <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>׳”׳™׳©׳’׳™׳</h3>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 32 }}>
                {(userStats.achievements || []).map(ach => (
                  <div key={ach.id} className="glass-premium" style={{ padding: '10px 16px', borderRadius: 12, display: 'flex', alignItems: 'center', gap: 8, fontSize: 14 }}>
                    <span style={{ fontSize: 20 }}>{ach.icon}</span>
                    <div>
                      <div style={{ fontWeight: 700 }}>{ach.title}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{ach.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16, marginBottom: 24 }}>
        <DailyBrainSummary />
      </div>

      <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16, marginTop: 8 }}>׳¡׳˜׳˜׳™׳¡׳˜׳™׳§׳•׳× ׳׳•׳—׳™׳•׳×</h3>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>
        ׳›׳ ׳׳©׳—׳§ ׳׳₪׳¢׳™׳ ׳׳™׳׳™׳•׳ ׳™ ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳•׳™׳•׳¦׳¨ ׳§׳©׳¨׳™׳ ׳—׳“׳©׳™׳.
      </p>
      <BrainStatsCounter />

      <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16, marginTop: 32 }}>׳¢׳•׳׳¡ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™</h3>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>
        ׳›׳׳” ׳¢׳׳•׳¡ ׳”׳׳•׳— ׳©׳׳ ׳”׳™׳•׳? ׳¢׳•׳׳¡ ׳’׳‘׳•׳” ׳™׳•׳×׳¨ = ׳™׳•׳×׳¨ ׳׳™׳׳•׳, ׳׳‘׳ ׳’׳ ׳¦׳•׳¨׳ ׳‘׳׳ ׳•׳—׳”.
      </p>
      <BrainCognitiveLoad />

      <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16, marginTop: 32 }}>׳™׳¢׳“׳™׳ ׳©׳‘׳•׳¢׳™׳™׳</h3>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>
        ׳”׳’׳“׳¨ ׳™׳¢׳“׳™׳ ׳׳•׳—׳™׳™׳ ׳©׳‘׳•׳¢׳™׳™׳ ׳•׳¢׳§׳•׳‘ ׳׳—׳¨ ׳”׳”׳×׳§׳“׳׳•׳×.
      </p>
      <BrainGoalTracker />

      <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16, marginTop: 32 }}>׳¢׳¥ ׳׳™׳•׳׳ ׳•׳™׳•׳×</h3>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>
        5 ׳¢׳ ׳₪׳™׳ ׳׳•׳—׳™׳™׳ ג€” ׳›׳ ׳׳—׳“ ׳¢׳ 4 ׳¨׳׳•׳× ׳”׳×׳§׳“׳׳•׳×. ׳”׳×׳׳׳ ׳‘׳׳’׳•׳•׳ ׳׳©׳—׳§׳™׳ ׳›׳“׳™ ׳׳₪׳×׳— ׳׳× ׳›׳ ׳”׳¢׳ ׳₪׳™׳.
      </p>
      <BrainSkillTree />

      <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16, marginTop: 32 }}>׳¨׳¦׳£ ׳™׳•׳׳™</h3>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>
        ׳›׳ ׳™׳•׳ ׳©׳׳×׳” ׳׳×׳׳׳ ג€” ׳”׳׳•׳— ׳©׳׳ ׳׳×׳—׳–׳§. ׳©׳׳•׳¨ ׳¢׳ ׳¨׳¦׳£ ׳§׳‘׳•׳¢ ׳›׳“׳™ ׳׳¨׳׳•׳× ׳©׳™׳₪׳•׳¨ ׳׳©׳׳¢׳•׳×׳™.
      </p>
      <StreakCalendar />

      <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16, marginTop: 32 }}>׳”׳×׳§׳“׳׳•׳× ׳‘׳×׳•׳¦׳׳•׳×</h3>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>
        ׳×׳¨׳©׳™׳ ׳”׳”׳×׳§׳“׳׳•׳× ׳׳¦׳™׳’ ׳׳× ׳”׳×׳•׳¦׳׳•׳× ׳”׳׳—׳¨׳•׳ ׳•׳× ׳©׳׳ ׳‘׳›׳ ׳”׳׳©׳—׳§׳™׳.
      </p>
      <ProgressChart />

      <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16, marginTop: 32 }}>׳׳’׳׳” ׳©׳‘׳•׳¢׳™׳×</h3>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>
        ׳”׳׳ ׳׳×׳” ׳׳×׳§׳“׳ ׳׳• ׳ ׳¡׳•׳’ ׳‘׳©׳‘׳•׳¢ ׳”׳׳—׳¨׳•׳?
      </p>
      <BrainTrendIndicator />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, marginTop: 32 }}>
        <div className="glass-premium" style={{ padding: '24px 20px', borderRadius: 20 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16, textAlign: 'center' }}>׳¦׳™׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™</h3>
          <CognitiveScore />
        </div>
        <div className="glass-premium" style={{ padding: '24px 20px', borderRadius: 20 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16, textAlign: 'center' }}>׳’׳™׳ ׳׳•׳—׳™ ׳׳©׳•׳¢׳¨</h3>
          <BrainAge />
        </div>
      </div>

      <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16, marginTop: 32 }}>׳’׳™׳“׳•׳ ׳¡׳™׳ ׳₪׳˜׳™</h3>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>
        ׳›׳ ׳׳©׳—׳§ ׳™׳•׳¦׳¨ ׳¡׳™׳ ׳₪׳¡׳•׳× ׳—׳“׳©׳•׳× ׳‘׳׳•׳—. ׳”׳×׳¨׳©׳™׳ ׳׳¦׳™׳’ ׳׳× ׳”׳§׳©׳¨׳™׳ ׳©׳ ׳•׳¦׳¨׳• ׳׳׳•׳¨׳ ׳–׳׳.
      </p>
      <SynapticGrowth />

      <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16, marginTop: 32 }}>׳׳₪׳× ׳׳™׳׳•׳ ׳׳•׳—׳™</h3>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>
        ׳›׳ ׳׳©׳—׳§ ׳׳׳׳ ׳׳–׳•׳¨׳™׳ ׳©׳•׳ ׳™׳ ׳‘׳׳•׳—. ׳©׳—׳§ ׳׳’׳•׳•׳ ׳׳©׳—׳§׳™׳ ׳›׳“׳™ ׳׳©׳׳•׳¨ ׳¢׳ ׳׳™׳–׳•׳ ׳•׳׳—׳–׳§ ׳׳× ׳›׳ ׳”׳׳–׳•׳¨׳™׳.
      </p>
      <BrainActivityMap plays={typeof window !== 'undefined' ? (() => { try { return JSON.parse(localStorage.getItem('mini_plays') || '{}') } catch { return {} } })() : {}} />

      <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16, marginTop: 32 }}>׳©׳™׳׳™׳ ׳׳₪׳™ ׳׳©׳—׳§</h3>
      <div style={{ display: 'grid', gap: 10, marginBottom: 32 }}>
        {games.map(g => (
          <div key={g.key} className="glass-premium hover-lift" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 20px', borderRadius: 12, flexWrap: 'wrap', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <span style={{ fontWeight: 600 }}>{g.name}</span>
              <BrainRegionBadge gameId={g.key} size="small" showSkill={false} />
            </div>
            <span style={{ fontWeight: 700, color: 'var(--primary)', fontSize: 18 }}>{highScores[g.key] || 0}</span>
          </div>
        ))}
      </div>

      <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16, marginTop: 32 }}>׳”׳©׳•׳•׳׳” ׳׳׳׳•׳¦׳¢</h3>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>
        ׳”׳™׳›׳ ׳׳×׳” ׳¢׳•׳׳“ ׳‘׳™׳—׳¡ ׳׳׳׳•׳¦׳¢ ׳”׳׳©׳×׳׳©׳™׳.
      </p>
      <BrainComparison />

      <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16, marginTop: 32 }}>׳—׳©׳™׳‘׳” ׳׳˜׳¨׳׳™׳×</h3>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>
        ׳—׳™׳“׳•׳× ׳©׳׳׳×׳’׳¨׳•׳× ׳׳× ׳”׳׳•׳— ׳׳—׳©׳•׳‘ ׳׳—׳•׳¥ ׳׳§׳•׳₪׳¡׳” ג€” ׳©׳•׳‘׳¨׳•׳× ׳”׳ ׳—׳•׳× ׳•׳׳₪׳×׳—׳•׳× ׳׳× ׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳§׳“׳׳™.
      </p>
      <BrainLateralThinking />

      <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16, marginTop: 32 }}>׳׳•׳׳™׳›׳™׳ ׳¢׳¦׳‘׳™׳™׳</h3>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>
        ׳”׳׳•׳— ׳׳©׳×׳׳© ׳‘׳׳•׳׳™׳›׳™׳ ׳¢׳¦׳‘׳™׳™׳ ׳›׳“׳™ ׳׳×׳§׳©׳¨. ׳›׳ ׳׳©׳—׳§ ׳׳©׳₪׳™׳¢ ׳¢׳ ׳¨׳׳•׳× ׳©׳•׳ ׳•׳× ׳©׳ ׳׳•׳׳™׳›׳™׳ ׳׳׳”.
      </p>
      <NeurotransmitterLevels />

      <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16, marginTop: 32 }}>׳›׳¨׳•׳ ׳•׳˜׳™׳™׳₪ ׳׳•׳—׳™</h3>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>
        ׳’׳׳” ׳׳ ׳׳×׳” ׳¦׳™׳₪׳•׳¨ ׳‘׳•׳§׳¨, ׳™׳ ׳©׳•׳£ ׳׳™׳׳”, ׳׳• ׳’׳׳™׳© ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ ג€” ׳•׳”׳×׳׳ ׳׳× ׳”׳׳™׳׳•׳ ׳™׳ ׳׳©׳¢׳•׳× ׳”׳›׳™ ׳˜׳•׳‘׳•׳× ׳©׳׳.
      </p>
      <BrainChronotype />

      <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16, marginTop: 32 }}>׳–׳׳ ׳׳¡׳</h3>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>
        ׳™׳•׳×׳¨ ׳׳“׳™ ׳–׳׳ ׳׳¡׳ ׳₪׳•׳’׳¢ ׳‘׳–׳™׳›׳¨׳•׳, ׳‘׳×׳©׳•׳׳× ׳”׳׳‘, ׳•׳‘׳׳™׳›׳•׳× ׳”׳©׳™׳ ׳”. ׳¢׳§׳•׳‘ ׳׳—׳¨ ׳”׳™׳•׳׳™ ׳©׳׳.
      </p>
      <BrainScreenTime />

      <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16, marginTop: 32 }}>׳•׳™׳˜׳׳™׳ ׳™׳ ׳™׳•׳׳™׳™׳</h3>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>
        ׳׳¢׳§׳‘ ׳׳—׳¨ ׳•׳™׳˜׳׳™׳ ׳™׳ ׳•׳׳™׳ ׳¨׳׳™׳ ׳—׳™׳•׳ ׳™׳™׳ ׳׳‘׳¨׳™׳׳•׳× ׳”׳׳•׳—.
      </p>
      <BrainVitaminTracker />

      <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16, marginTop: 32 }}>׳§׳™׳¨ ׳”׳™׳©׳’׳™׳</h3>
      <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>
        ׳›׳ ׳”׳™׳©׳’׳™ ׳”׳׳™׳׳•׳ ׳©׳׳ ג€” ׳”׳©׳׳ ׳׳•׳×׳ ׳›׳“׳™ ׳׳₪׳×׳•׳— ׳¢׳•׳“!
      </p>
      <BrainAchievementWall />

      {/* NEUROPLASTICITY TIPS */}
      <section style={{ marginTop: 32, padding: '32px 24px', background: 'linear-gradient(180deg, rgba(15,23,42,0.3) 0%, transparent 100%)', borderRadius: 20, border: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <div className="section-label">׳׳§׳¡׳™׳׳•׳ ׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×</div>
            <h2 className="section-headline" style={{ fontSize: 22 }}>׳׳™׳ ׳׳”׳₪׳™׳§ ׳׳× ׳”׳׳™׳˜׳‘ ׳׳”׳׳™׳׳•׳ ׳©׳׳</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
            {[
              { tip: '׳’׳™׳•׳•׳ = ׳׳₪׳×׳—', desc: '׳›׳ ׳׳©׳—׳§ ׳—׳“׳© ׳׳׳׳¥ ׳׳× ׳”׳׳•׳— ׳׳™׳¦׳•׳¨ ׳׳¡׳׳•׳׳™׳ ׳—׳“׳©׳™׳. ׳׳ ׳×׳™׳©׳׳¨ ׳¢׳ ׳׳•׳×׳• ׳׳©׳—׳§ ג€” ׳”׳—׳׳£ ׳›׳ 2-3 ׳™׳׳™׳.', icon: 'נ”„' },
              { tip: '׳׳×׳’׳¨ ׳׳×׳׳™׳', desc: '׳§׳ ׳׳“׳™ = ׳©׳¢׳׳•׳. ׳§׳©׳” ׳׳“׳™ = ׳×׳¡׳›׳•׳. ׳”׳׳₪׳×׳— ׳”׳•׳ "׳ ׳§׳•׳“׳× ׳”׳׳×׳’׳¨" ג€” 80% ׳”׳¦׳׳—׳”, 20% ׳›׳™׳©׳׳•׳.', icon: 'נ¯' },
              { tip: '׳©׳™׳ ׳” = ׳§׳•׳ ׳¡׳•׳׳™׳“׳¦׳™׳”', desc: '70% ׳׳”׳©׳™׳₪׳•׳¨ ׳§׳•׳¨׳” ׳‘׳©׳™׳ ׳”. ׳×׳ ׳׳׳•׳— 7-9 ׳©׳¢׳•׳× ׳›׳“׳™ ׳׳”׳¢׳‘׳™׳¨ ׳–׳™׳›׳¨׳•׳ ׳•׳× ׳׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳׳§׳•׳¨׳˜׳§׳¡.', icon: 'נ˜´' },
              { tip: '׳׳™׳׳•׳ ׳’׳•׳₪׳ ׳™ = BDNF', desc: '30 ׳“׳§׳•׳× ׳©׳ ׳”׳׳™׳›׳” ׳׳• ׳¨׳™׳¦׳” ׳׳’׳‘׳™׳¨׳•׳× BDNF ׳₪׳™ 2 ג€” "׳”׳“׳©׳ ׳©׳ ׳”׳׳•׳—". ׳¢׳©׳” ׳–׳׳× ׳׳₪׳ ׳™ ׳׳™׳׳•׳ ׳׳•׳—׳™.', icon: 'נƒ' },
              { tip: '׳×׳–׳•׳ ׳” = ׳“׳׳§', desc: '׳׳•׳׳’׳”-3, ׳₪׳•׳׳˜, ׳•׳™׳˜׳׳™׳ D, ׳•׳׳’׳ ׳–׳™׳•׳ ׳”׳ ׳”׳‘׳ ׳™׳™׳ ׳™׳ ׳©׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳. ׳×׳–׳•׳ ׳” ׳ ׳›׳•׳ ׳” = ׳׳•׳— ׳—׳–׳§.', icon: 'נ¥—' },
              { tip: '׳¨׳¦׳£ = ׳—׳™׳–׳•׳§ ׳¡׳™׳ ׳₪׳˜׳™', desc: '׳׳™׳׳•׳ ׳™׳•׳׳™, ׳׳₪׳™׳׳• 10 ׳“׳§׳•׳×, ׳—׳–׳§ ׳™׳•׳×׳¨ ׳׳׳™׳׳•׳ ׳©׳ ׳©׳¢׳” ׳₪׳¢׳ ׳‘׳©׳‘׳•׳¢. ׳”׳§׳©׳¨׳™׳ ׳”׳¡׳™׳ ׳₪׳˜׳™׳™׳ ׳¦׳¨׳™׳›׳™׳ ׳—׳™׳–׳•׳§ ׳§׳‘׳•׳¢.', icon: 'נ”¥' },
              { tip: '׳׳—׳¥ ׳׳‘׳•׳§׳¨ = ׳—׳™׳–׳•׳§', desc: '׳׳×׳’׳¨ ׳§׳¦׳¨ ׳•׳׳•׳¦׳׳— (eustress) ׳׳’׳‘׳™׳¨ BDNF ׳•׳׳—׳“׳“ ׳¨׳™׳›׳•׳–. ׳”׳׳•׳— ׳¦׳¨׳™׳ ׳׳×׳’׳¨, ׳׳ ׳ ׳•׳—׳•׳×.', icon: 'ג¡' },
              { tip: '׳—׳‘׳¨׳” ׳—׳‘׳¨׳×׳™׳× = ׳”׳’׳ ׳”', desc: '׳×׳—׳¨׳•׳× ׳‘׳¨׳™׳׳” ׳•׳׳׳™׳“׳” ׳‘׳§׳‘׳•׳¦׳” ׳׳’׳‘׳™׳¨׳•׳× ׳“׳•׳₪׳׳™׳ ׳•׳׳₪׳—׳™׳×׳•׳× ׳§׳•׳¨׳˜׳™׳–׳•׳. ׳”׳׳•׳— ׳₪׳•׳×׳— ׳׳¢׳‘׳•׳“ ׳‘׳—׳‘׳¨׳”.', icon: 'נ₪' },
              { tip: 'NSDR = ׳׳ ׳•׳—׳” ׳₪׳¢׳™׳׳”', desc: 'Non-Sleep Deep Rest ׳©׳ 10-20 ׳“׳§׳•׳× ׳׳—׳–׳§ ׳׳× ׳”׳׳•׳— ׳›׳׳• ׳©׳™׳ ׳” ׳§׳¦׳¨׳”. ׳׳•׳¨׳™׳“ ׳§׳•׳¨׳˜׳™׳–׳•׳ ׳•׳׳’׳‘׳™׳¨ ׳“׳•׳₪׳׳™׳.', icon: 'נ§˜' },
              { tip: '׳”׳₪׳¡׳§׳•׳× = ׳—׳™׳–׳•׳§', desc: '׳”׳׳•׳— ׳¦׳¨׳™׳ ׳–׳׳ "׳׳¢׳›׳". ׳׳׳—׳¨ 25 ׳“׳§׳•׳× ׳¨׳™׳›׳•׳–, ׳§׳— ׳”׳₪׳¡׳§׳” ׳©׳ 5 ׳“׳§׳•׳× ג€” ׳–׳” ׳׳’׳‘׳™׳¨ ׳׳× ׳”׳™׳¢׳™׳׳•׳× ׳‘-15%.', icon: 'ג¸ן¸' },
              { tip: '׳×׳–׳׳•׳ ׳׳•׳₪׳˜׳™׳׳׳™', desc: '׳”׳׳•׳— ׳¢׳¨׳ ׳™ ׳‘׳™׳•׳×׳¨ ׳‘-10:00-12:00 ׳•׳‘-16:00-18:00. ׳©׳—׳§ ׳‘׳©׳¢׳•׳× ׳”׳–׳”׳‘ ׳”׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳•׳× ׳׳×׳•׳¦׳׳•׳× ׳׳§׳¡׳™׳׳׳™׳•׳×.', icon: 'ג°' },
              { tip: '׳׳“׳™׳˜׳¦׳™׳” ׳׳©׳ ׳” ׳׳‘׳ ׳”', desc: '׳׳“׳™׳˜׳¦׳™׳” ׳©׳ 8 ׳©׳‘׳•׳¢׳•׳× ׳׳¢׳‘׳” ׳׳× ׳”-PFC ׳•׳׳›׳•׳•׳¦׳× ׳׳× ׳”׳׳׳™׳’׳“׳׳” ג€” ׳׳‘׳ ׳” ׳׳•׳—׳™ ׳׳©׳×׳ ׳” ׳¢׳ ׳™׳“׳™ ׳×׳¨׳’׳•׳.', icon: 'נ§˜' },
              { tip: '׳›׳׳‘ ׳©׳™׳ ׳•׳™ = ׳¦׳׳™׳—׳”', desc: '׳×׳—׳•׳©׳× ׳”׳§׳•׳©׳™ ׳‘׳©׳׳‘ ׳—׳“׳© ׳”׳™׳ ׳¡׳™׳׳ ׳׳₪׳׳¡׳˜׳™׳•׳×. ׳”׳׳•׳— "׳׳¨׳×׳™׳¢" ׳›׳™ ׳”׳•׳ ׳¦׳¨׳™׳ ׳׳‘׳ ׳•׳× ׳׳¡׳׳•׳׳™׳ ׳—׳“׳©׳™׳ ג€” ׳–׳” ׳˜׳•׳‘!', icon: 'נ’×' },
              { tip: '׳׳•׳¨ ׳‘׳•׳§׳¨ ׳׳¡׳ ׳›׳¨׳', desc: '10 ׳“׳§׳•׳× ׳©׳ ׳׳•׳¨ ׳‘׳•׳§׳¨ ׳׳¡׳ ׳›׳¨׳ ׳™׳ ׳׳× ׳”׳©׳¢׳•׳ ׳”׳‘׳™׳•׳׳•׳’׳™ (SCN) ׳•׳׳©׳₪׳¨׳™׳ ׳§׳©׳‘ ׳•׳׳¦׳‘ ׳¨׳•׳—.', icon: 'נ…' },
              { tip: '׳¦׳•׳ ׳׳¢׳•׳“׳“ ׳ ׳™׳§׳•׳™', desc: '׳¦׳•׳ ׳׳¡׳™׳¨׳•׳’׳™׳ ׳©׳ 16 ׳©׳¢׳•׳× ׳׳’׳‘׳™׳¨ ׳׳•׳˜׳•׳₪׳׳’׳™׳” ג€” ׳ ׳™׳§׳•׳™ ׳×׳׳™ ׳©׳׳¡׳™׳¨ ׳—׳׳‘׳•׳ ׳™׳ ׳₪׳’׳•׳׳™׳ ׳›׳׳• beta-amyloid.', icon: 'ג³' },
              { tip: '׳׳•׳–׳™׳§׳” ׳׳¡׳ ׳›׳¨׳ ׳×', desc: '׳׳•׳–׳™׳§׳” ׳‘׳§׳¦׳‘ 60 BPM ׳׳¡׳ ׳›׳¨׳ ׳× ׳’׳׳™ ׳׳׳₪׳ ׳•׳׳’׳‘׳™׳¨׳” ׳™׳¦׳™׳¨׳×׳™׳•׳× ׳•׳§׳©׳‘ ג€” ׳ ׳¡׳” ׳׳•׳¦׳¨׳˜ ׳׳• ׳׳•׳–׳™׳§׳× ׳˜׳‘׳¢.', icon: 'נµ' },
              { tip: '׳¨׳™׳—׳•׳× ׳׳¢׳•׳¨׳¨׳™׳ ׳–׳™׳›׳¨׳•׳', desc: '׳¨׳™׳—׳•׳× ׳׳—׳•׳‘׳¨׳™׳ ׳™׳©׳™׳¨׳•׳× ׳׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ג€” ׳׳™׳׳•׳ ׳–׳™׳”׳•׳™ ׳¨׳™׳—׳•׳× ׳׳—׳–׳§ ׳׳× ׳”׳–׳™׳›׳¨׳•׳ ׳•׳”׳ ׳™׳•׳•׳˜ ׳”׳׳¨׳—׳‘׳™.', icon: 'נ‘ƒ' },
              { tip: '׳×׳–׳•׳ ׳” ׳§׳˜׳•׳’׳ ׳™׳× = ׳“׳׳§ ׳—׳׳•׳₪׳™', desc: '׳§׳˜׳•׳ ׳™׳ ׳”׳ ׳“׳׳§ ׳—׳׳•׳₪׳™ ׳׳׳•׳—. ׳׳•׳¢׳™׳ ׳׳׳₪׳™׳׳₪׳¡׳™׳”, PTSD, ׳•׳׳•׳׳™ ׳׳׳¦׳”׳™׳™׳׳¨. ׳׳ ׳׳›׳•׳׳ ג€” ׳‘׳“׳•׳§ ׳¢׳ ׳¨׳•׳₪׳.', icon: 'נ¥‘' },
              { tip: '׳׳’׳ ׳–׳™׳•׳ = ׳׳ ׳•׳—׳” ׳׳•׳—׳™׳×', desc: '70% ׳—׳¡׳¨׳™׳ ׳׳’׳ ׳–׳™׳•׳. Magtein (threonate) ׳—׳•׳“׳¨ ׳׳׳•׳— ׳•׳׳©׳₪׳¨ ׳©׳™׳ ׳”, ׳₪׳׳¡׳˜׳™׳•׳×, ׳•׳—׳¨׳“׳”.', icon: 'נ§‚' },
              { tip: '׳¦׳—׳•׳§ = ׳×׳¨׳•׳₪׳” ׳˜׳‘׳¢׳™׳×', desc: '׳¦׳—׳•׳§ ׳׳¢׳׳” ׳׳ ׳“׳•׳¨׳₪׳™׳ ׳™׳ ׳•׳׳•׳¨׳™׳“ ׳§׳•׳¨׳˜׳™׳–׳•׳. ׳’׳ ׳¦׳—׳•׳§ ׳׳–׳•׳™׳£ ׳¢׳•׳‘׳“ ג€” facial feedback hypothesis.', icon: 'נ˜‚' },
              { tip: '׳™׳•׳׳ ׳”׳›׳¨׳× ׳×׳•׳“׳”', desc: '3 ׳“׳‘׳¨׳™׳ ׳˜׳•׳‘׳™׳ ׳‘׳›׳ ׳™׳•׳ = ׳©׳™׳ ׳•׳™ ׳׳‘׳ ׳™ ׳‘׳׳•׳—. ׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳§׳“׳-׳׳¦׳—׳™ ׳’׳“׳; ׳”׳׳׳™׳’׳“׳׳” ׳׳×׳›׳•׳•׳¦׳×.', icon: 'נ™' },
              { tip: '׳—׳©׳™׳₪׳” ׳׳§׳•׳¨ = ׳”׳×׳¢׳•׳¨׳¨׳•׳×', desc: '׳׳§׳׳—׳× ׳§׳¨׳” 1-3 ׳“׳§׳•׳× = ׳ ׳•׳¨׳׳“׳¨׳ ׳׳™׳ x5, ׳“׳•׳₪׳׳™׳ x2.5. ׳”׳©׳₪׳¢׳” ׳ ׳׳©׳›׳× ׳©׳¢׳•׳×.', icon: 'נ§' },
              { tip: '׳¡׳׳•׳ ׳” = ׳”׳’׳ ׳” ׳׳•׳—׳™׳×', desc: '20 ׳“׳§׳•׳× ׳‘׳¡׳׳•׳ ׳” = ׳—׳׳‘׳•׳ ׳™ ׳—׳•׳ (HSP) ׳׳’׳ ׳™׳ ׳¢׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳. ׳’׳ ׳©׳—׳¨׳•׳¨ ׳”׳•׳¨׳׳•׳ ׳’׳“׳™׳׳”.', icon: 'נ§–' },
              { tip: '׳“׳•-׳׳©׳•׳ ׳•׳× = ׳׳•׳— ׳¢׳‘׳” ׳™׳•׳×׳¨', desc: '׳׳“׳‘׳¨ ׳©׳×׳™ ׳©׳₪׳•׳× ׳׳¢׳‘׳” ׳׳× corpus callosum ׳•׳׳¢׳›׳‘ ׳“׳׳ ׳¦׳™׳” ׳‘-4-5 ׳©׳ ׳™׳.', icon: 'נ—£ן¸' },
              { tip: '׳›׳×׳™׳‘׳” ׳‘׳™׳“ = ׳¢׳™׳‘׳•׳“ ׳¢׳׳•׳§', desc: '׳›׳×׳™׳‘׳” ׳‘׳™׳“ ׳׳¢׳•׳¨׳¨׳× ׳׳–׳•׳¨׳™׳ ׳׳•׳—׳™׳™׳ ׳©׳•׳ ׳™׳ ׳׳”׳§׳׳“׳”. Mueller & Oppenheimer ג€” ׳׳—׳§׳¨ ׳׳•׳›׳—.', icon: 'גן¸' },
              { tip: '׳—׳™׳•׳× ׳׳—׳׳“ = ׳׳•׳§׳¡׳™׳˜׳•׳¦׳™׳', desc: '׳—׳™׳‘׳•׳§ ׳¢׳ ׳›׳׳‘/׳—׳×׳•׳ ׳׳¢׳׳” ׳׳•׳§׳¡׳™׳˜׳•׳¦׳™׳ ׳•׳׳•׳¨׳™׳“ ׳§׳•׳¨׳˜׳™׳–׳•׳. ׳’׳ ׳”׳׳™׳›׳” = ׳׳™׳¨׳•׳‘׳™.', icon: 'נ•' },
              { tip: 'Nature Bathing', desc: '20 ׳“׳§׳•׳× ׳‘׳˜׳‘׳¢ = ׳™׳¨׳™׳“׳” ׳©׳ 20% ׳‘׳§׳•׳¨׳˜׳™׳–׳•׳. Shinrin-yoku = ׳׳¨׳©׳ ׳¨׳•׳₪׳ ׳‘׳™׳₪׳.', icon: 'נ²' },
              { tip: 'Active Recall > Re-reading', desc: '׳©׳׳™׳₪׳” ׳׳—׳“׳© ׳׳₪׳ ׳™ ׳§׳¨׳™׳׳” = ׳”׳›׳™ ׳—׳–׳§ ׳׳–׳™׳›׳¨׳•׳. Testing effect = ׳׳•׳›׳— ׳׳“׳¢׳™׳×.', icon: 'נ¯' },
              { tip: 'Pomodoro = ׳׳ ׳™׳¢׳× ׳¢׳™׳™׳₪׳•׳×', desc: '25 ׳“׳§׳•׳× ׳¢׳‘׳•׳“׳” + 5 ׳“׳§׳•׳× ׳”׳₪׳¡׳§׳” = ׳׳•׳ ׳¢ ׳¢׳™׳™׳₪׳•׳× ׳׳•׳—׳™׳×. ׳”׳׳•׳— ׳¢׳•׳‘׳“ ׳‘׳׳—׳–׳•׳¨׳™׳.', icon: 'ג±ן¸' },
              { tip: 'Chunking = ׳–׳™׳›׳¨׳•׳ ׳˜׳•׳‘ ׳™׳•׳×׳¨', desc: '׳§׳™׳‘׳•׳¥ ׳׳™׳“׳¢ ׳׳™׳—׳™׳“׳•׳× ׳’׳“׳•׳׳•׳×. 123-456-7890 ׳‘׳׳§׳•׳ 10 ׳¡׳₪׳¨׳•׳× ׳‘׳•׳“׳“׳•׳×.', icon: 'נ§©' },
              { tip: 'Peak-End Rule', desc: '׳”׳׳•׳— ׳–׳•׳›׳¨ ׳׳× ׳”׳©׳™׳ ׳•׳׳× ׳”׳¡׳•׳£. ׳¡׳™׳™׳ ׳›׳ ׳׳™׳׳•׳ ׳‘׳—׳™׳•׳‘׳™ = ׳׳•׳˜׳™׳‘׳¦׳™׳” ׳’׳‘׳•׳”׳” ׳™׳•׳×׳¨.', icon: 'נ“ˆ' },
            ].map((t) => (
              <div key={t.tip} className="glass-premium hover-lift" style={{ padding: 18, borderRadius: 14, textAlign: 'right' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <span style={{ fontSize: 20 }}>{t.icon}</span>
                  <h4 style={{ fontSize: 14, fontWeight: 700, margin: 0 }}>{t.tip}</h4>
                </div>
                <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginTop: 32 }}>
        <Link to="/shop" className="restart-btn" style={{ textDecoration: 'none', display: 'inline-block', textAlign: 'center' }}>׳—׳ ׳•׳× ׳ ׳§׳•׳“׳•׳×</Link>
        <Link to="/games" className="restart-btn" style={{ textDecoration: 'none', display: 'inline-block', textAlign: 'center', background: 'var(--surface)', color: 'var(--text)' }}>׳׳׳©׳—׳§׳™׳</Link>
        {user && (
          <button className="restart-btn" onClick={logout} style={{ background: 'rgba(244,67,54,0.2)', color: '#ff8a80' }}>
            ׳”׳×׳ ׳×׳§
          </button>
        )}
      </div>
    </div>
    </div>
  )
}

export default ProfilePage

