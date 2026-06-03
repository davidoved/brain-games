import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import BrainNetwork from '../components/BrainNetwork'

function AuthPage() {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { register, login, loginWithGoogle, ensureGuest } = useUser()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      if (mode === 'register') {
        await register(email, password, displayName)
      } else {
        await login(email, password)
      }
      navigate('/profile')
    } catch (err) {
      setError(err.message || '׳©׳’׳™׳׳”. ׳ ׳¡׳” ׳©׳•׳‘.')
    } finally {
      setLoading(false)
    }
  }

  const handleGuest = () => {
    ensureGuest()
    navigate('/profile')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 64px)', padding: 24, position: 'relative', overflow: 'hidden' }}>
      <BrainNetwork />
      <div className="aurora-bg" />
      <div style={{ width: 'min(400px, 90vw)', position: 'relative', zIndex: 2 }}>
        <div className="glass-premium" style={{ padding: '40px 32px', borderRadius: 24, textAlign: 'center', marginBottom: 32 }}>
          <h2 className="shimmer-text neon-glow" style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>
            {mode === 'login' ? '׳”׳×׳—׳‘׳¨׳•׳×' : '׳”׳¨׳©׳׳”'}
          </h2>
          <p style={{ color: 'var(--text-secondary)' }}>
            {mode === 'login' ? '׳”׳×׳—׳‘׳¨ ׳›׳“׳™ ׳׳©׳׳•׳¨ ׳ ׳§׳•׳“׳•׳× ׳•׳׳”׳×׳§׳“׳' : '׳¦׳•׳¨ ׳—׳©׳‘׳•׳ ׳—׳“׳© ׳•׳”׳×׳—׳ ׳׳¦׳‘׳•׳¨ ׳ ׳§׳•׳“׳•׳×'}
          </p>
        </div>

        {error && (
          <div style={{ background: 'rgba(244,67,54,0.15)', border: '1px solid rgba(244,67,54,0.3)', borderRadius: 12, padding: '12px 16px', marginBottom: 16, color: '#ff8a80', fontSize: 14 }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {mode === 'register' && (
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 14, fontWeight: 600, marginBottom: 6, color: 'var(--text-secondary)' }}>׳©׳ ׳×׳¦׳•׳’׳”</label>
              <input
                type="text"
                value={displayName}
                onChange={e => setDisplayName(e.target.value)}
                placeholder="׳”׳©׳ ׳©׳׳ ׳‘׳׳©׳—׳§"
                style={{
                  width: '100%',
                  padding: '14px 18px',
                  borderRadius: 12,
                  border: '2px solid var(--border)',
                  background: 'var(--surface)',
                  color: 'var(--text)',
                  fontSize: 16,
                  fontFamily: 'inherit',
                  outline: 'none',
                }}
              />
            </div>
          )}

          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: 14, fontWeight: 600, marginBottom: 6, color: 'var(--text-secondary)' }}>׳׳™׳׳™׳™׳</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              style={{
                width: '100%',
                padding: '14px 18px',
                borderRadius: 12,
                border: '2px solid var(--border)',
                background: 'var(--surface)',
                color: 'var(--text)',
                fontSize: 16,
                fontFamily: 'inherit',
                outline: 'none',
                direction: 'ltr',
              }}
            />
          </div>

          <div style={{ marginBottom: 24 }}>
            <label style={{ display: 'block', fontSize: 14, fontWeight: 600, marginBottom: 6, color: 'var(--text-secondary)' }}>׳¡׳™׳¡׳׳”</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="׳׳₪׳—׳•׳× 6 ׳×׳•׳•׳™׳"
              required
              minLength={6}
              style={{
                width: '100%',
                padding: '14px 18px',
                borderRadius: 12,
                border: '2px solid var(--border)',
                background: 'var(--surface)',
                color: 'var(--text)',
                fontSize: 16,
                fontFamily: 'inherit',
                outline: 'none',
                direction: 'ltr',
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="restart-btn"
            style={{ width: '100%', fontSize: 16, padding: '14px 0', opacity: loading ? 0.6 : 1 }}
          >
            {loading ? '׳˜׳•׳¢׳...' : mode === 'login' ? '׳”׳×׳—׳‘׳¨' : '׳¦׳•׳¨ ׳—׳©׳‘׳•׳'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: 16 }}>
          <button
            type="button"
            onClick={async () => {
              try { await loginWithGoogle() } catch (err) { setError(err.message) }
            }}
            className="shimmer-btn"
            style={{
              width: '100%',
              padding: '13px 0',
              borderRadius: 14,
              border: '1px solid var(--border)',
              background: 'var(--surface-solid)',
              color: 'var(--text)',
              fontFamily: 'inherit',
              fontSize: 15,
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              transition: 'all 0.2s',
              boxShadow: 'var(--shadow)',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 48 48">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
              <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59L2.56 13.22C.93 16.36 0 20.04 0 24s.93 7.64 2.56 10.78l7.97-6.19z"/>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
            </svg>
            ׳”׳×׳—׳‘׳¨ ׳¢׳ Google
          </button>
        </div>

        <div style={{ textAlign: 'center', marginTop: 20 }}>
          <button
            type="button"
            onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError('') }}
            style={{ background: 'none', border: 'none', color: 'var(--secondary)', fontSize: 14, cursor: 'pointer', fontFamily: 'inherit' }}
          >
            {mode === 'login' ? '׳׳™׳ ׳—׳©׳‘׳•׳? ׳”׳™׳¨׳©׳' : '׳™׳© ׳—׳©׳‘׳•׳? ׳”׳×׳—׳‘׳¨'}
          </button>
        </div>

        <div style={{ textAlign: 'center', marginTop: 16 }}>
          <button
            type="button"
            onClick={handleGuest}
            style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', fontSize: 13, cursor: 'pointer', fontFamily: 'inherit' }}
          >
            ׳”׳׳©׳ ׳›׳׳•׳¨׳—
          </button>
        </div>

        {/* BRAIN SCIENCE OF TRACKING */}
        <div style={{ marginTop: 32, padding: 24, borderRadius: 16, border: '1px solid var(--border)', background: 'linear-gradient(135deg, rgba(99,102,241,0.05), rgba(139,92,246,0.05))' }}>
          <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12, textAlign: 'center' }}>נ§  ׳׳׳” ׳—׳©׳•׳‘ ׳׳©׳׳•׳¨ ׳ ׳×׳•׳ ׳™׳?</h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12 }}>
            {[
              { title: '׳“׳•׳₪׳׳™׳ ׳׳׳¢׳§׳‘', desc: '׳›׳©׳׳×׳” ׳¨׳•׳׳” ׳©׳™׳₪׳•׳¨ ג€” ׳”׳“׳•׳₪׳׳™׳ ׳¢׳•׳׳” ׳•׳׳—׳–׳§ ׳׳× ׳”׳׳•׳˜׳™׳‘׳¦׳™׳”.' },
              { title: '׳§׳•׳ ׳¡׳•׳׳™׳“׳¦׳™׳”', desc: '׳”׳׳•׳— "׳–׳•׳›׳¨" ׳˜׳•׳‘ ׳™׳•׳×׳¨ ׳›׳©׳™׳© ׳¨׳©׳•׳׳” ׳—׳™׳¦׳•׳ ׳™׳× ׳©׳ ׳”׳”׳×׳§׳“׳׳•׳×.' },
              { title: '׳׳©׳•׳‘ ׳׳™׳™׳“׳™', desc: '׳ ׳×׳•׳ ׳™׳ ׳׳׳₪׳©׳¨׳™׳ ׳׳׳•׳— ׳׳–׳”׳•׳× ׳׳” ׳¢׳•׳‘׳“ ׳•׳׳×׳§׳ ׳׳” ׳©׳׳.' },
              { title: '׳¨׳¦׳£ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™', desc: '׳׳¢׳§׳‘ ׳™׳•׳׳™ ׳™׳•׳¦׳¨ ׳”׳¨׳’׳ ׳׳•׳—׳™ ׳—׳–׳§ ׳™׳•׳×׳¨ ׳׳׳™׳׳•׳“ ׳׳₪׳•׳¡׳₪׳¡.' },
              { title: 'Hebbian Learning', desc: '׳§׳©׳¨׳™׳ ׳©׳׳•׳₪׳¢׳׳™׳ ׳™׳—׳“ ג€” ׳ ׳©׳׳¨׳™׳ ׳™׳—׳“. ׳¨׳¦׳£ ׳™׳•׳׳™ = ׳—׳™׳–׳•׳§ ׳¡׳™׳ ׳₪׳˜׳™ ׳׳×׳׳©׳.' },
              { title: 'Growth Mindset', desc: 'Dweck: ׳×׳™׳¢׳•׳“ ׳©׳™׳₪׳•׳¨ ׳׳—׳–׳§ ׳׳× ׳”׳׳׳•׳ ׳” ׳©׳”׳׳•׳— ׳ ׳™׳×׳ ׳׳׳™׳׳•׳ ג€” ׳׳ ׳§׳‘׳•׳¢.' },
              { title: 'Social Commitment', desc: '׳—׳©׳‘׳•׳ = ׳”׳×׳—׳™׳™׳‘׳•׳× ׳—׳‘׳¨׳×׳™׳×. ׳”׳׳•׳— ׳ ׳•׳˜׳” ׳™׳•׳×׳¨ ׳׳¢׳׳•׳“ ׳‘׳”׳×׳—׳™׳™׳‘׳•׳™׳•׳× ׳₪׳•׳׳‘׳™׳•׳×.' },
              { title: 'Baseline Calibration', desc: '׳ ׳×׳•׳ ׳™׳ ׳”׳™׳¡׳˜׳•׳¨׳™׳™׳ ׳׳׳₪׳©׳¨׳™׳ ׳׳׳•׳— ׳׳›׳™׳™׳ ׳׳× "׳§׳• ׳”׳‘׳¡׳™׳¡" ׳•׳׳–׳”׳•׳× ׳©׳™׳ ׳•׳™׳™׳.' },
            ].map((t) => (
              <div key={t.title} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>{t.title}</div>
                <p style={{ fontSize: 11, color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthPage
