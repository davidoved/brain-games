import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function AboutPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '120px 24px 60px', textAlign: 'right', direction: 'rtl' }}>
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 24 }}>׳׳•׳“׳•׳× ג€” ׳“׳¢</h1>

      <div style={{ marginBottom: 32 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 16, color: 'var(--primary)' }}>׳׳”׳™ ׳“׳¢?</h2>
        <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          "׳“׳¢" ׳”׳™׳ ׳׳§׳“׳׳™׳™׳× ׳׳™׳׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ ׳׳§׳•׳•׳ ׳×. ׳”׳׳˜׳¨׳” ׳©׳׳ ׳• ׳”׳™׳ ׳׳”׳₪׳•׳ ׳׳× ׳”׳׳“׳¢ ׳”׳׳•׳—׳™ ׳׳ ׳’׳™׳©, ׳׳¢׳ ׳™׳™׳, ׳•׳©׳™׳׳•׳©׳™ ג€” ׳׳›׳ ׳׳—׳“ ׳•׳׳—׳×. ׳”׳׳×׳¨ ׳׳›׳™׳ ׳׳׳•׳× ׳¢׳׳•׳“׳™׳ ׳©׳ ׳×׳•׳›׳ ׳׳‘׳•׳¡׳¡ ׳׳—׳§׳¨ peer-reviewed, ׳׳©׳—׳§׳™׳ ׳׳™׳ ׳˜׳¨׳׳§׳˜׳™׳‘׳™׳™׳, ׳•׳›׳׳™׳ ׳׳¢׳©׳™׳™׳ ׳׳©׳™׳₪׳•׳¨ ׳”׳–׳™׳›׳¨׳•׳, ׳”׳§׳©׳‘, ׳•׳”׳—׳©׳™׳‘׳”.
        </p>
      </div>

      <div style={{ marginBottom: 32 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 16, color: 'var(--primary)' }}>׳׳” ׳×׳׳¦׳ ׳›׳׳?</h2>
        <ul style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.8 }}>
          <li><strong>900+ ׳׳•׳“׳•׳׳™׳</strong> ׳©׳ ׳×׳•׳›׳ ׳׳•׳—׳™ ג€” ׳׳ ׳˜׳•׳׳™׳”, ׳›׳™׳׳™׳”, ׳”׳×׳₪׳×׳—׳•׳×, ׳׳—׳׳•׳×, ׳•׳˜׳›׳ ׳•׳׳•׳’׳™׳”.</li>
          <li><strong>׳¨׳›׳™׳‘׳™׳ ׳׳™׳ ׳˜׳¨׳׳§׳˜׳™׳‘׳™׳™׳</strong> ג€” ׳₪׳•׳˜׳ ׳¦׳™׳׳ ׳₪׳¢׳•׳׳”, LTP/LTD, ׳”׳×׳׳׳× ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳.</li>
          <li><strong>׳—׳™׳“׳•׳ ׳™׳ ׳•׳׳©׳—׳§׳™׳</strong> ג€” ׳׳•׳׳“׳™׳ ׳‘׳›׳™׳£ ׳•׳ ׳©׳׳¨׳™׳ ׳׳¢׳•׳¨׳‘׳™׳.</li>
          <li><strong>׳׳™׳׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™</strong> ג€” ׳׳©׳—׳§׳™ N-Back, ׳׳‘׳•׳›׳™׳, ׳•׳׳×׳’׳¨׳™ ׳–׳™׳›׳¨׳•׳.</li>
          <li><strong>׳›׳׳™׳ ׳׳¢׳©׳™׳™׳</strong> ג€” ׳׳—׳©׳‘׳•׳ ׳™ ׳©׳™׳ ׳”, ׳˜׳™׳™׳׳¨׳™ ׳׳“׳™׳˜׳¦׳™׳”, ׳•׳™׳•׳׳ ׳™׳.</li>
        </ul>
      </div>

      <div style={{ marginBottom: 32 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 16, color: 'var(--primary)' }}>׳¦׳•׳•׳×</h2>
        <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          ׳”׳׳×׳¨ ׳ ׳‘׳ ׳” ׳¢׳ ׳™׳“׳™ ׳¦׳•׳•׳× ׳©׳ ׳—׳•׳‘׳‘׳™ ׳׳“׳¢ ׳׳•׳—׳™, ׳׳×׳›׳ ׳×׳™׳, ׳•׳׳¢׳¦׳‘׳™ UX. ׳”׳×׳•׳›׳ ׳ ׳‘׳“׳§ ׳•׳׳‘׳•׳¡׳¡ ׳¢׳ ׳׳§׳•׳¨׳•׳× ׳׳“׳¢׳™׳™׳ ג€” ׳׳׳׳¨׳™׳, ׳¡׳₪׳¨׳™ ׳׳™׳׳•׳“, ׳•׳׳—׳§׳¨׳™׳ ׳¢׳“׳›׳ ׳™׳™׳.
        </p>
      </div>

      <div style={{ marginBottom: 32 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 16, color: 'var(--primary)' }}>׳™׳¦׳™׳¨׳× ׳§׳©׳¨</h2>
        <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          ׳©׳׳׳•׳×? ׳”׳¦׳¢׳•׳×? ׳¨׳•׳¦׳” ׳׳©׳×׳£ ׳₪׳¢׳•׳׳”?<br/>
          <strong>׳׳™׳׳™׳™׳:</strong> daakademya@gmail.com
        </p>
      </div>

      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center', marginTop: 40 }}>
        <Link to="/privacy" style={{ color: 'var(--primary)', fontSize: 14 }}>׳׳“׳™׳ ׳™׳•׳× ׳₪׳¨׳˜׳™׳•׳×</Link>
        <Link to="/terms" style={{ color: 'var(--primary)', fontSize: 14 }}>׳×׳ ׳׳™ ׳©׳™׳׳•׳©</Link>
        <Link to="/" style={{ color: 'var(--primary)', fontSize: 14 }}>׳—׳–׳¨׳” ׳׳“׳£ ׳”׳‘׳™׳×</Link>
      </div>
    </div>
  )
}
