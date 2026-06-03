import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'

function NotFoundPage() {
  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px', textAlign: 'center' }}>
      <div style={{ maxWidth: 520, width: '100%' }}>
        <div style={{ width: 120, height: 120, margin: '0 auto 32px', position: 'relative' }}>
          <BrainNetwork width={120} height={120} animated={false} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48, fontWeight: 800 }}>
            ג“
          </div>
        </div>
        <h1 style={{ fontSize: 'clamp(48px, 10vw, 80px)', fontWeight: 800, marginBottom: 8, background: 'linear-gradient(135deg, var(--primary), var(--accent))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          404
        </h1>
        <p style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, color: 'var(--text)' }}>׳”׳“׳£ ׳׳ ׳ ׳׳¦׳</p>
        <p style={{ fontSize: 15, color: 'var(--text-secondary)', marginBottom: 32, lineHeight: 1.7 }}>
          ׳ ׳¨׳׳” ׳©׳—׳™׳₪׳©׳× ׳׳©׳”׳• ׳©׳׳ ׳§׳™׳™׳. ׳׳•׳׳™ ׳”׳×׳‘׳׳‘׳׳× ׳‘׳ ׳×׳™׳‘ ׳׳• ׳©׳–׳” ׳₪׳©׳•׳˜ ׳׳ ׳׳–׳•׳¨ ׳‘׳׳•׳— ׳©׳׳ ׳—׳ ׳• ׳׳›׳™׳¨׳™׳.
        </p>
        <div className="glass-premium" style={{ padding: 20, borderRadius: 16, marginBottom: 32, textAlign: 'right' }}>
          <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 8, color: 'var(--primary)' }}>נ§  ׳¢׳•׳‘׳“׳× ׳׳•׳— ׳‘׳“׳¨׳</h4>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
            ׳›׳©׳׳×׳” ׳׳‘׳¦׳¢ ׳˜׳¢׳•׳× ׳׳• ׳₪׳•׳ ׳” ׳׳›׳™׳•׳•׳ ׳©׳’׳•׳™ ג€” ׳”׳׳•׳— ׳©׳׳ ׳׳•׳׳“. ׳”-ACC (׳§׳•׳¨׳˜׳§׳¡ ׳§׳“׳-׳¦׳™׳ ׳’׳•׳׳˜׳™) ׳׳–׳”׳” ׳׳× ׳”׳˜׳¢׳•׳× ׳•׳׳©׳—׳¨׳¨ ׳׳•׳× ׳׳–׳”׳¨׳”. ׳›׳ ׳˜׳¢׳•׳× ׳”׳™׳ ׳”׳–׳“׳׳ ׳•׳× ׳׳©׳™׳₪׳•׳¨. ׳›׳ ׳’׳ ׳›׳׳ ג€” ׳ ׳•׳•׳˜ ׳׳—׳“׳© ׳•׳×׳׳¦׳ ׳׳× ׳”׳“׳¨׳.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/" className="restart-btn" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}>
            נ  ׳—׳–׳¨׳” ׳׳“׳£ ׳”׳‘׳™׳×
          </Link>
          <Link to="/games" className="game-ui-back" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', borderRadius: 14, padding: '12px 28px' }}>
            נ® ׳׳׳©׳—׳§׳™׳
          </Link>
          <Link to="/science" className="game-ui-back" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', borderRadius: 14, padding: '12px 28px', background: 'var(--surface)' }}>
            נ”¬ ׳׳׳“׳¢
          </Link>
        </div>
      </div>
    </div>
  )
}

export default NotFoundPage
