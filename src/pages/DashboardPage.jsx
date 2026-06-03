import { useEffect, useState } from 'react'
import { useUser } from '../context/UserContext'
import { supabase } from '../supabase'
import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'

function getBg(isMe, rank) {
  if (isMe) return 'rgba(255,107,53,0.1)'
  if (rank <= 3) return 'rgba(255,255,255,0.03)'
  return 'var(--surface)'
}
function getBorder(isMe) {
  if (isMe) return '1px solid rgba(255,107,53,0.3)'
  return '1px solid var(--border)'
}
function getMedalEmoji(rank) {
  if (rank === 1) return 'נ¥‡'
  if (rank === 2) return 'נ¥ˆ'
  if (rank === 3) return 'נ¥‰'
  return `#${rank}`
}
function getMedalColor(rank) {
  if (rank === 1) return 'linear-gradient(135deg, #FFD700, #FFA500)'
  if (rank === 2) return 'linear-gradient(135deg, #C0C0C0, #E8E8E8)'
  if (rank === 3) return 'linear-gradient(135deg, #CD7F32, #E8A87C)'
  return 'var(--surface)'
}
function getHighScoreTotal(highScores) {
  if (!highScores) return 0
  return Object.values(highScores).reduce((sum, s) => sum + (Number(s) || 0), 0)
}

function DashboardPage() {
  const { sessionUser } = useUser()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [sortBy, setSortBy] = useState('points')
  const [error, setError] = useState('')

  useEffect(() => {
    fetchLeaderboard()
  }, [sortBy])

  async function fetchLeaderboard() {
    if (!supabase) {
      setError('Supabase not configured')
      setLoading(false)
      return
    }
    setLoading(true)
    setError('')
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, display_name, points, total_games_played, high_scores, created_at')
        .order(sortBy === 'points' ? 'points' : 'total_games_played', { ascending: false })
        .limit(100)

      if (error) throw error
      setUsers(data || [])
    } catch (err) {
      setError(err.message || 'Failed to load leaderboard')
    } finally {
      setLoading(false)
    }
  }

  const sortedUsers = [...users].sort((a, b) => {
    if (sortBy === 'points') return (b.points || 0) - (a.points || 0)
    if (sortBy === 'games') return (b.total_games_played || 0) - (a.total_games_played || 0)
    if (sortBy === 'highscore') return getHighScoreTotal(b.high_scores) - getHighScoreTotal(a.high_scores)
    return 0
  })

  const currentUserId = sessionUser?.id
  const myRank = sortedUsers.findIndex(u => u.id === currentUserId) + 1

  return (
    <div>
      <section className="hero" style={{ minHeight: '45vh', padding: '140px 24px 60px', position: 'relative', overflow: 'hidden' }}>
        <BrainNetwork />
        <div className="aurora-bg" />
        <div className="floating-orb orb-1" />

        <div style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
          <div className="section-label">׳×׳—׳¨׳•׳× ׳‘׳¨׳™׳׳”</div>
          <h1 style={{ fontSize: 'clamp(36px, 6vw, 64px)', fontWeight: 800, marginBottom: 12 }}>
            <span className="shimmer-text neon-glow">נ† ׳׳•׳— ׳”׳׳ ׳”׳™׳’׳™׳</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 16, maxWidth: 480, margin: '0 auto 16px' }}>
            ׳”׳©׳—׳§׳ ׳™׳ ׳”׳˜׳•׳‘׳™׳ ׳‘׳™׳•׳×׳¨ ׳‘׳“׳¢ ג€” ׳”׳×׳—׳¨׳• ׳¢׳ ׳—׳‘׳¨׳™׳ ׳•׳©׳₪׳¨׳• ׳׳× ׳”׳׳•׳—
          </p>
          {myRank > 0 && (
            <div className="glass-premium" style={{ display: 'inline-block', padding: '8px 20px', borderRadius: 14, marginTop: 8 }}>
              <span style={{ fontWeight: 700, color: 'var(--primary)' }}>נ”¥ ׳”׳“׳™׳¨׳•׳’ ׳©׳׳: #{myRank}</span>
            </div>
          )}
        </div>
      </section>

      <div style={{ padding: '40px 24px', maxWidth: 900, margin: '0 auto' }}>

      {/* Brain Science of Competition */}
      <div style={{ marginBottom: 40 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div className="section-label">׳׳“׳¢ ׳”׳×׳—׳¨׳•׳×</div>
          <h2 className="section-headline" style={{ marginBottom: 12 }}>׳׳׳” ׳×׳—׳¨׳•׳× ׳׳—׳–׳§׳× ׳׳× ׳”׳׳•׳—</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, maxWidth: 560, margin: '0 auto' }}>
            ׳×׳—׳¨׳•׳× ׳‘׳¨׳™׳׳” ׳׳₪׳¢׳™׳׳” ׳׳¢׳¨׳›׳× ׳”׳×׳’׳׳•׳ ׳‘׳׳•׳—, ׳׳’׳‘׳™׳¨׳” ׳“׳•׳₪׳׳™׳, ׳•׳׳—׳“׳“׳× ׳¨׳™׳›׳•׳–. ׳׳—׳§׳¨׳™׳ ׳׳¨׳׳™׳ ׳©׳׳ ׳©׳™׳ ׳©׳׳×׳׳׳ ׳™׳ ׳‘׳§׳‘׳•׳¦׳” ׳׳• ׳‘׳×׳—׳¨׳•׳× ׳׳©׳₪׳¨׳™׳ ׳‘׳™׳¦׳•׳¢׳™׳ ׳‘-20% ׳™׳•׳×׳¨ ׳׳׳׳• ׳©׳׳×׳׳׳ ׳™׳ ׳׳‘׳“.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 32 }}>
          {[
            { num: '+20%', label: '׳©׳™׳₪׳•׳¨ ׳‘׳™׳¦׳•׳¢׳™׳ ׳‘׳×׳—׳¨׳•׳× ׳§׳‘׳•׳¦׳×׳™׳×', desc: '׳׳₪׳§׳˜ ׳”׳§׳”׳ ׳”׳—׳‘׳¨׳×׳™ ׳׳’׳‘׳™׳¨ ׳¢׳¨׳ ׳•׳× ׳•׳׳•׳˜׳™׳‘׳¦׳™׳” ׳“׳¨׳ ׳׳¢׳¨׳›׳× ׳”׳×׳’׳׳•׳.', color: 'linear-gradient(135deg, #f59e0b, #fbbf24)' },
            { num: '2x', label: '׳“׳•׳₪׳׳™׳ ׳׳•׳’׳‘׳¨ ׳‘׳–׳׳ ׳׳©׳—׳§ ׳×׳—׳¨׳•׳×׳™', desc: '׳”׳¦׳₪׳” ׳‘׳“׳•׳₪׳׳™׳ ׳׳—׳–׳§׳× ׳׳× ׳”׳§׳©׳¨׳™׳ ׳”׳¡׳™׳ ׳₪׳˜׳™׳™׳ ׳•׳™׳•׳¦׳¨׳× "׳׳¡׳׳•׳׳™׳ ׳׳”׳™׳¨׳™׳" ׳׳׳™׳•׳׳ ׳•׳™׳•׳×.', color: 'linear-gradient(135deg, #ec4899, #f472b6)' },
            { num: 'PFC', label: '׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳₪׳¨׳”-׳₪׳¨׳•׳ ׳˜׳׳™ ׳׳×׳—׳–׳§', desc: '׳×׳—׳¨׳•׳× ׳“׳•׳¨׳©׳× ׳‘׳§׳¨׳” ׳¢׳¦׳׳™׳×, ׳×׳›׳ ׳•׳ ׳׳¡׳˜׳¨׳˜׳’׳™, ׳•׳§׳‘׳׳× ׳”׳—׳׳˜׳•׳× ג€” ׳›׳ ׳׳׳• ׳׳׳׳ ׳•׳× ׳׳× ׳”-PFC.', color: 'linear-gradient(135deg, #6366f1, #818cf8)' },
            { num: '-30%', label: '׳™׳¨׳™׳“׳” ׳‘׳“׳׳ ׳¦׳™׳” ׳¢׳ ׳—׳‘׳¨׳” ׳—׳‘׳¨׳×׳™׳×', desc: '׳×׳—׳¨׳•׳× ׳•׳—׳‘׳¨׳” ׳—׳‘׳¨׳×׳™׳× ׳׳’׳™׳ ׳•׳× ׳¢׳ ׳”׳׳•׳— ׳׳ ׳™׳•׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ ג€” ׳׳—׳§׳¨׳™׳ ׳׳•׳ ׳’׳™׳˜׳•׳“׳™׳ ׳׳™׳™׳ ׳׳•׳›׳™׳—׳™׳.', color: 'linear-gradient(135deg, #10b981, #34d399)' },
          ].map((stat) => (
            <div key={stat.label} className="glass-premium hover-lift" style={{ padding: 24, borderRadius: 20, textAlign: 'center' }}>
              <div className="shimmer-text" style={{ fontSize: 28, fontWeight: 800, marginBottom: 8, background: stat.color, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{stat.num}</div>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>{stat.label}</div>
              <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{stat.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {error && (
        <div style={{ background: 'rgba(244,67,54,0.15)', border: '1px solid rgba(244,67,54,0.3)', borderRadius: 12, padding: '12px 16px', marginBottom: 24, color: '#ff8a80', textAlign: 'center' }}>
          {error}
        </div>
      )}

      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 28, flexWrap: 'wrap' }}>
        {[
          { key: 'points', label: '׳ ׳§׳•׳“׳•׳×' },
          { key: 'games', label: '׳׳©׳—׳§׳™׳' },
          { key: 'highscore', label: '׳©׳™׳׳™׳' },
        ].map(opt => (
          <button
            key={opt.key}
            onClick={() => setSortBy(opt.key)}
            className={sortBy === opt.key ? 'cat-chip active' : 'cat-chip'}
            style={{
              padding: '8px 20px',
              borderRadius: 20,
              border: '1px solid var(--border)',
              background: sortBy === opt.key ? 'linear-gradient(135deg, var(--primary), var(--accent))' : 'var(--surface)',
              color: sortBy === opt.key ? 'white' : 'var(--text-secondary)',
              fontFamily: 'inherit',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 60 }}>
          <div className="shimmer" style={{ width: '100%', height: 60, marginBottom: 12 }} />
          <div className="shimmer" style={{ width: '100%', height: 60, marginBottom: 12 }} />
          <div className="shimmer" style={{ width: '100%', height: 60, marginBottom: 12 }} />
          <div className="shimmer" style={{ width: '100%', height: 60, marginBottom: 12 }} />
          <div className="shimmer" style={{ width: '100%', height: 60 }} />
        </div>
      ) : sortedUsers.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-secondary)' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>נ“</div>
          <h3>׳׳™׳ ׳¢׳“׳™׳™׳ ׳ ׳×׳•׳ ׳™׳</h3>
          <p>׳”׳™׳” ׳”׳¨׳׳©׳•׳ ׳׳©׳—׳§ ׳•׳׳”׳™׳›׳ ׳¡ ׳׳׳•׳—!</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {sortedUsers.slice(0, 50).map((u, idx) => {
            const rank = idx + 1
            const isMe = u.id === currentUserId
            const totalHs = getHighScoreTotal(u.high_scores)
            return (
              <div
                key={u.id}
                className={rank <= 3 ? 'glass-premium glow-border' : 'glass-premium'}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  padding: '14px 20px',
                  borderRadius: 16,
                  background: getBg(isMe, rank),
                  border: getBorder(isMe),
                  transition: 'all 0.2s',
                  animation: `fadeInUp 0.4s ease ${idx * 0.03}s both`,
                  boxShadow: rank === 1 ? '0 0 30px rgba(255,215,0,0.1)' : rank === 2 ? '0 0 25px rgba(192,192,192,0.1)' : rank === 3 ? '0 0 20px rgba(205,127,50,0.1)' : 'none',
                }}
              >
                <div style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  background: getMedalColor(rank),
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: rank <= 3 ? 20 : 13,
                  flexShrink: 0,
                  boxShadow: rank <= 3 ? '0 4px 16px rgba(0,0,0,0.3)' : 'none',
                }}>
                  {rank <= 3 ? getMedalEmoji(rank) : rank}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 2, display: 'flex', alignItems: 'center', gap: 6 }}>
                    {u.display_name || '׳׳©׳×׳׳©'}
                    {isMe && <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 10, background: 'var(--primary)', color: 'white', fontWeight: 700 }}>׳׳×׳”</span>}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                    {u.total_games_played || 0} ׳׳©׳—׳§׳™׳
                  </div>
                </div>

                <div style={{ textAlign: 'left', direction: 'ltr' }}>
                  <div style={{ fontWeight: 800, fontSize: 18, background: 'linear-gradient(135deg, var(--primary), var(--accent))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    {(u.points || 0).toLocaleString()}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>׳ ׳§׳•׳“׳•׳×</div>
                </div>

                <div style={{ textAlign: 'left', direction: 'ltr', minWidth: 60 }}>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{totalHs.toLocaleString()}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>׳©׳™׳</div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <section style={{ marginTop: 48, padding: '40px 24px', background: 'linear-gradient(180deg, rgba(15,23,42,0.3) 0%, transparent 100%)', borderRadius: 20, border: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <div className="section-label">׳׳“׳¢ ׳”׳×׳—׳¨׳•׳×</div>
            <h2 className="section-headline" style={{ fontSize: 22 }}>׳׳׳” ׳׳•׳— ׳”׳׳ ׳”׳™׳’׳™׳ ׳׳—׳–׳§ ׳׳× ׳”׳׳•׳—</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
            {[
              { title: '׳“׳•׳₪׳׳™׳ ׳—׳‘׳¨׳×׳™', desc: '׳›׳©׳׳ ׳• ׳¨׳•׳׳™׳ ׳׳× ׳¢׳¦׳׳ ׳• ׳‘׳׳•׳— ׳”׳׳ ׳”׳™׳’׳™׳, ׳”׳׳•׳— ׳׳©׳—׳¨׳¨ ׳“׳•׳₪׳׳™׳ ג€” ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨ ׳”׳׳׳™׳“׳” ׳•׳”׳׳•׳˜׳™׳‘׳¦׳™׳”. ׳–׳” ׳׳ "׳¨׳§ ׳׳©׳—׳§" ג€” ׳–׳” ׳—׳™׳–׳•׳§ ׳¡׳™׳ ׳₪׳˜׳™ ׳׳׳™׳×׳™.', icon: 'נ†' },
              { title: 'Social Baseline Theory', desc: '׳”׳׳•׳— ׳₪׳•׳×׳— ׳׳”׳×׳׳•׳“׳“׳•׳× ׳‘׳§׳‘׳•׳¦׳”. ׳›׳©׳׳ ׳• ׳׳×׳—׳¨׳™׳, ׳”׳׳•׳— ׳׳₪׳¨׳© ׳׳× ׳”׳׳×׳’׳¨ ׳›"׳—׳‘׳¨׳×׳™" ׳•׳׳ ׳›׳׳™׳•׳ ג€” ׳“׳•׳¨׳© ׳₪׳—׳•׳× ׳§׳•׳¨׳˜׳™׳–׳•׳ ׳•׳™׳•׳×׳¨ ׳“׳•׳₪׳׳™׳.', icon: 'נ₪' },
              { title: '׳”׳׳₪׳§׳˜ ׳©׳ ׳׳§׳•׳ 3', desc: '׳׳—׳§׳¨׳™׳ ׳׳¨׳׳™׳ ׳©׳“׳•׳₪׳׳™׳ ׳׳•׳©׳—׳¨׳¨ ׳—׳–׳§ ׳‘׳™׳•׳×׳¨ ׳›׳©׳׳ ׳• ׳‘׳׳§׳•׳ 3-5 ג€” "׳׳–׳•׳¨ ׳”׳¦׳׳™׳—׳”" ׳©׳ ׳”׳×׳—׳¨׳•׳×. ׳׳ ׳׳§׳•׳ 1 (׳׳—׳¥), ׳•׳׳ ׳׳§׳•׳ ׳׳—׳¨׳•׳ (׳™׳™׳׳•׳©).', icon: 'נ¥‰' },
              { title: '׳”׳™׳₪׳•׳×׳׳׳•׳¡ ׳•׳׳¢׳§׳‘', desc: '׳׳¢׳§׳‘ ׳׳—׳¨׳™ ׳”׳×׳§׳“׳׳•׳× (XP, ׳¨׳׳•׳×, ׳¨׳¦׳£) ׳׳₪׳¢׳™׳ ׳׳× ׳”hippocampus ׳•׳™׳•׳¦׳¨ "׳׳₪׳•׳× ׳׳ ׳˜׳׳™׳•׳×" ׳©׳ ׳”׳¦׳׳—׳”. ׳”׳׳•׳— ׳׳•׳”׳‘ ׳׳¨׳׳•׳× ׳׳¡׳₪׳¨׳™׳ ׳¢׳•׳׳™׳.', icon: 'נ“ˆ' },
              { title: '׳¨׳¦׳£ = ׳—׳™׳–׳•׳§ ׳¡׳™׳ ׳₪׳˜׳™', desc: '׳›׳ ׳™׳•׳ ׳¨׳¦׳•׳£ ׳©׳ ׳׳™׳׳•׳ ׳׳—׳–׳§ ׳׳× ׳”׳§׳©׳¨׳™׳ ׳”׳¡׳™׳ ׳₪׳˜׳™׳™׳ ׳“׳¨׳ "׳—׳•׳§ Hebbian". ׳”׳§׳©׳¨׳™׳ ׳©׳׳•׳₪׳¢׳׳™׳ ׳™׳—׳“ ג€” ׳ ׳©׳׳¨׳™׳ ׳™׳—׳“.', icon: 'נ”¥' },
              { title: '׳”׳©׳•׳•׳׳” ׳—׳‘׳¨׳×׳™׳× ׳‘׳¨׳™׳׳”', desc: '׳”׳׳•׳— ׳׳©׳×׳׳© ׳‘׳”׳©׳•׳•׳׳” ׳—׳‘׳¨׳×׳™׳× ׳›׳“׳™ ׳׳›׳™׳™׳ ׳׳× ׳”׳׳˜׳¨׳•׳× ׳©׳׳•. ׳¨׳׳™׳™׳× ׳׳™׳©׳”׳• ׳©׳׳§׳“׳™׳ ׳׳•׳×׳ ׳‘-10% ג€” ׳׳ ׳‘-300% ג€” ׳׳¢׳•׳¨׳¨׳× ׳׳•׳˜׳™׳‘׳¦׳™׳” ׳׳•׳₪׳˜׳™׳׳׳™׳×.', icon: 'נ¯' },
              { title: '׳”׳׳₪׳§׳˜ Zeigarnik', desc: '׳׳©׳™׳׳•׳× ׳©׳׳ ׳”׳•׳©׳׳׳• ׳ ׳©׳׳¨׳•׳× ׳‘׳–׳™׳›׳¨׳•׳ ׳˜׳•׳‘ ׳™׳•׳×׳¨ ׳׳”׳•׳©׳׳׳•׳×. "׳¨׳¦׳£" ׳©׳׳ ׳ ׳©׳‘׳¨ ג€” ׳”׳׳•׳— ׳™׳–׳›׳•׳¨ ׳׳•׳×׳• ׳•׳™׳“׳—׳£ ׳׳•׳×׳ ׳׳”׳׳©׳™׳. ׳–׳• ׳”׳¡׳™׳‘׳” ׳©׳¨׳¦׳£ ׳™׳•׳׳™ ׳›׳ ׳›׳ ׳—׳–׳§.', icon: 'נ§©' },
              { title: '׳§׳•׳¨׳˜׳™׳–׳•׳ ׳×׳—׳¨׳•׳×׳™', desc: '׳×׳—׳¨׳•׳× ׳§׳׳” (eustress) ׳׳¢׳׳” ׳§׳•׳¨׳˜׳™׳–׳•׳ ׳§׳¦׳¨ ג€” ׳׳” ׳©׳׳—׳“׳“ ׳§׳©׳‘ ׳•׳׳©׳₪׳¨ ׳–׳׳ ׳×׳’׳•׳‘׳”. ׳׳‘׳ ׳×׳—׳¨׳•׳× ׳›׳‘׳“׳” ׳׳“׳™ (distress) ׳׳›׳‘׳” ׳׳× ׳”-PFC ׳•׳׳₪׳—׳™׳×׳” ׳‘׳™׳¦׳•׳¢׳™׳.', icon: 'ג¡' },
              { title: ' mirror neurons ׳•׳×׳—׳¨׳•׳×', desc: '׳›׳©׳׳ ׳• ׳¨׳•׳׳™׳ ׳׳™׳©׳”׳• ׳׳¦׳׳™׳—, ׳ ׳•׳™׳¨׳•׳ ׳™ ׳”׳׳¨׳׳” ׳©׳׳ ׳• ׳׳×׳¢׳•׳¨׳¨׳™׳ ג€” ׳›׳׳™׳׳• ׳׳ ׳• ׳׳¦׳׳™׳—׳™׳ ׳‘׳¢׳¦׳׳ ׳•. ׳–׳• ׳”׳¡׳™׳‘׳” ׳©׳׳•׳— ׳”׳׳ ׳”׳™׳’׳™׳ ׳׳¢׳•׳¨׳¨ ׳”׳©׳¨׳׳”, ׳׳ ׳¨׳§ ׳§׳ ׳׳”.', icon: 'נ×' },
              { title: 'Growth Mindset ׳‘׳×׳—׳¨׳•׳×', desc: 'Dweck ׳”׳¨׳׳×׳” ׳©׳׳ ׳©׳™׳ ׳¢׳ "mindset ׳©׳ ׳¦׳׳™׳—׳”" ׳¨׳•׳׳™׳ ׳×׳—׳¨׳•׳× ׳›׳”׳–׳“׳׳ ׳•׳× ׳׳׳׳•׳“ ג€” ׳׳ ׳›׳׳™׳•׳. ׳”׳×׳•׳¦׳׳”: ׳™׳•׳×׳¨ ׳׳׳׳¥, ׳™׳•׳×׳¨ ׳©׳™׳₪׳•׳¨, ׳•׳™׳•׳×׳¨ ׳”׳ ׳׳”.', icon: 'נ±' },
              { title: 'Flow State ׳‘׳×׳—׳¨׳•׳×', desc: '׳›׳©׳”׳׳×׳‘׳¨ ׳©׳•׳•׳” ׳׳׳™׳•׳׳ ׳•׳× ג€” ׳ ׳›׳ ׳¡׳™׳ ׳-flow. ׳ ׳•׳¨׳׳“׳¨׳ ׳׳™׳ + ׳“׳•׳₪׳׳™׳ + ׳׳ ׳“׳•׳¨׳₪׳™׳ ׳™׳. ׳”׳–׳׳ "׳ ׳¢׳¦׳¨". ׳–׳”׳• ׳”׳׳¦׳‘ ׳”׳׳•׳₪׳˜׳™׳׳׳™ ׳׳׳׳™׳“׳”.', icon: 'נ' },
              { title: 'Habit Loop ׳©׳ ׳׳™׳׳•׳', desc: '׳¨׳׳– ג†’ ׳₪׳¢׳•׳׳” ג†’ ׳×׳’׳׳•׳. ׳”׳׳•׳— = ׳¨׳׳–. ׳”׳׳©׳—׳§ = ׳₪׳¢׳•׳׳”. ׳”׳ ׳§׳•׳“׳•׳× = ׳×׳’׳׳•׳. ׳”׳׳•׳— ׳™׳•׳¦׳¨ ׳”׳¨׳’׳ ׳׳•׳˜׳•׳׳˜׳™.', icon: 'נ”„' },
              { title: '׳ ׳•׳™׳¨׳•׳’׳ ׳–׳” ׳׳•׳×׳ ׳™׳×', desc: '׳׳™׳׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ ׳™׳•׳׳™ ׳׳¢׳׳” BDNF ׳•׳׳¢׳•׳“׳“ ׳ ׳•׳™׳¨׳•׳’׳ ׳–׳” ג€” ׳’׳ ׳‘׳’׳™׳ 90. ׳”׳׳•׳— ׳׳ ׳׳₪׳¡׳™׳§ ׳׳’׳“׳•׳.', icon: 'נ§ ' },
            ].map((item) => (
              <div key={item.title} className="glass-premium hover-lift" style={{ padding: 18, borderRadius: 14, textAlign: 'right' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <span style={{ fontSize: 20 }}>{item.icon}</span>
                  <h4 style={{ fontSize: 14, fontWeight: 700, margin: 0 }}>{item.title}</h4>
                </div>
                <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div style={{ textAlign: 'center', marginTop: 40 }}>
        <Link to="/games" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: 15 }}>
          ג† ׳—׳–׳¨׳” ׳׳׳©׳—׳§׳™׳
        </Link>
      </div>
    </div>
    </div>
  )
}

export default DashboardPage
