import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import NeuralBackground from '../components/NeuralBackground'

const FEATURES = [
  { icon: 'נ“´', title: '׳¢׳•׳‘׳“ ׳׳’׳׳¨׳™ ׳׳•׳₪׳׳™׳™׳', desc: '׳›׳ 900+ ׳”׳׳•׳“׳•׳׳™׳, ׳”׳׳©׳—׳§׳™׳ ׳•׳”׳×׳•׳›׳ ג€” ׳‘׳׳™ ׳׳™׳ ׳˜׳¨׳ ׳˜.' },
  { icon: 'נ’¾', title: '׳ ׳×׳•׳ ׳™׳ ׳ ׳©׳׳¨׳™׳ ׳׳§׳•׳׳™׳×', desc: '׳”׳×׳§׳“׳׳•׳×, ׳ ׳§׳•׳“׳•׳×, ׳•׳”׳×׳—׳‘׳¨׳•׳× ׳ ׳©׳׳¨׳™׳ ׳‘׳׳—׳©׳‘ ׳©׳׳.' },
  { icon: 'נ®', title: '׳׳©׳—׳§׳™׳ ׳—׳¡׳•׳׳™׳ ג€” ׳ ׳₪׳×׳—׳™׳ ׳‘׳§׳׳•׳×', desc: '׳¦׳‘׳•׳¨ ׳ ׳§׳•׳“׳•׳× ׳׳׳©׳—׳§׳™׳ ׳—׳•׳₪׳©׳™׳™׳ ׳׳©׳¨ ׳—׳¡׳•׳ ׳©׳׳×׳” ׳¨׳•׳¦׳”, ׳׳• ׳§׳ ׳” ׳¨׳™׳©׳™׳•׳ ׳׳—׳“ ׳׳›׳•׳׳.' },
  { icon: 'נ‘₪', title: '׳ ׳©׳׳¨ ׳׳—׳•׳‘׳¨ ׳׳×׳׳™׳“', desc: '׳₪׳¢׳ ׳©׳ ׳›׳ ׳¡׳× ג€” ׳׳ ׳¦׳¨׳™׳ ׳׳”׳×׳—׳‘׳¨ ׳©׳•׳‘, ׳’׳ ׳‘׳׳™ ׳׳™׳ ׳˜׳¨׳ ׳˜.' },
  { icon: 'ג¡', title: '׳׳”׳™׳¨ ׳™׳•׳×׳¨', desc: '׳׳ ׳˜׳•׳¢׳ ׳׳”׳¨׳©׳× ג€” ׳”׳×׳•׳›׳ ׳׳•׳’׳“׳¨ ׳‘׳׳—׳©׳‘ ׳©׳׳.' },
  { icon: 'נ”’', title: '׳₪׳¨׳˜׳™ ׳™׳•׳×׳¨', desc: '׳”׳׳™׳“׳¢ ׳©׳׳ ׳ ׳©׳׳¨ ׳׳§׳•׳׳™׳×, ׳׳ ׳‘׳¢׳ ׳.' },
]

export default function DownloadPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div style={{ position: 'relative' }}>
      <NeuralBackground />

      <section className="hero" style={{ minHeight: '50vh', padding: '160px 24px 80px', position: 'relative', overflow: 'hidden' }}>
        <div className="aurora-bg" />
        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳”׳•׳¨׳“׳”</div>
        <h1 style={{ position: 'relative', zIndex: 2, fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }}>
          <strong className="shimmer-text neon-glow">׳”׳•׳¨׳“ ׳׳× ׳“׳¢ ׳׳׳—׳©׳‘</strong>
        </h1>
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          ׳›׳ ׳”׳×׳•׳›׳, ׳›׳ ׳”׳׳©׳—׳§׳™׳, ׳”׳›׳ ׳׳•׳₪׳׳™׳™׳. ׳¦׳‘׳•׳¨ ׳ ׳§׳•׳“׳•׳× ׳׳• ׳§׳ ׳” ׳¨׳™׳©׳™׳•׳ ג€” ׳•׳₪׳×׳— ׳”׳›׳.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 32, display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
          <a href="/download/DaBrainSetup.exe" className="hero-cta" download>
            נ–¥ן¸ ׳”׳•׳¨׳“ ׳-Windows
          </a>
          <a href="/download/DaBrain.dmg" className="hero-cta" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }} download>
            נ ׳”׳•׳¨׳“ ׳-Mac
          </a>
        </div>
      </section>

      <section className="section" style={{ padding: '60px 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div className="section-header" style={{ marginBottom: 40 }}>
            <div className="section-label">׳™׳×׳¨׳•׳ ׳•׳×</div>
            <h2 className="section-headline">׳׳׳” ׳׳”׳•׳¨׳™׳“?</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
            {FEATURES.map((f) => (
              <div key={f.title} className="glass-premium" style={{ padding: 24, borderRadius: 16, textAlign: 'center' }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>{f.icon}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{f.title}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'rgba(46, 196, 182,0.03)' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div className="section-header">
            <div className="section-label">׳׳™׳ ׳–׳” ׳¢׳•׳‘׳“</div>
            <h2 className="section-headline">3 ׳“׳¨׳›׳™׳ ׳׳₪׳×׳•׳— ׳׳©׳—׳§׳™׳</h2>
          </div>
          <div style={{ display: 'grid', gap: 16 }}>
            <div className="glass-premium" style={{ padding: 20, borderRadius: 14, display: 'flex', gap: 16, alignItems: 'center' }}>
              <div style={{ fontSize: 32 }}>נ¯</div>
              <div style={{ textAlign: 'right' }}>
                <h3 style={{ fontSize: 16, fontWeight: 700 }}>1. ׳¦׳‘׳•׳¨ ׳ ׳§׳•׳“׳•׳×</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>׳©׳—׳§ ׳‘׳׳©׳—׳§׳™׳ ׳”׳—׳•׳₪׳©׳™׳™׳ ג€” ׳›׳ ׳׳©׳—׳§ ׳׳–׳›׳” ׳‘׳ ׳§׳•׳“׳•׳×. ׳›׳©׳™׳© ׳׳¡׳₪׳™׳§, ׳₪׳×׳— ׳׳©׳—׳§ ׳—׳¡׳•׳ ׳‘׳׳™ ׳׳©׳׳ ׳©׳§׳.</p>
              </div>
            </div>
            <div className="glass-premium" style={{ padding: 20, borderRadius: 14, display: 'flex', gap: 16, alignItems: 'center' }}>
              <div style={{ fontSize: 32 }}>נ’³</div>
              <div style={{ textAlign: 'right' }}>
                <h3 style={{ fontSize: 16, fontWeight: 700 }}>2. ׳§׳ ׳” ׳¨׳™׳©׳™׳•׳</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>׳§׳ ׳” ׳¨׳™׳©׳™׳•׳ ׳׳—׳“ ג€” ׳•׳₪׳×׳— ׳׳× ׳›׳ ׳”׳׳©׳—׳§׳™׳ ׳”׳—׳¡׳•׳׳™׳ ׳׳ ׳¦׳—. ׳׳׳ ׳׳ ׳•׳™ ׳—׳•׳“׳©׳™.</p>
              </div>
            </div>
            <div className="glass-premium" style={{ padding: 20, borderRadius: 14, display: 'flex', gap: 16, alignItems: 'center' }}>
              <div style={{ fontSize: 32 }}>נ</div>
              <div style={{ textAlign: 'right' }}>
                <h3 style={{ fontSize: 16, fontWeight: 700 }}>3. ׳¢׳‘׳•׳¨ ׳׳׳•׳₪׳׳™׳™׳</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>׳׳—׳¨׳™ ׳©׳₪׳×׳—׳× ג€” ׳”׳׳©׳—׳§ ׳ ׳©׳׳¨ ׳׳§׳•׳׳™׳×. ׳×׳•׳›׳ ׳׳©׳—׳§ ׳‘׳• ׳’׳ ׳‘׳׳™ ׳׳™׳ ׳˜׳¨׳ ׳˜, ׳׳ ׳¦׳—.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(46, 196, 182,0.03), transparent)' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div className="section-header" style={{ marginBottom: 40 }}>
            <div className="section-label">׳‘׳ ׳™׳™׳”</div>
            <h2 className="section-headline">׳‘׳ ׳” ׳׳× ׳”׳×׳•׳›׳ ׳” ׳‘׳¢׳¦׳׳</h2>
            <p className="section-lead">
              ׳”׳×׳•׳›׳ ׳” ׳‘׳ ׳•׳™׳” ׳¢׳ Electron ג€” ׳₪׳׳˜׳₪׳•׳¨׳׳” ׳—׳–׳§׳” ׳׳׳₪׳׳™׳§׳¦׳™׳•׳× Desktop. ׳‘׳ ׳” ׳‘-3 ׳¦׳¢׳“׳™׳ ׳₪׳©׳•׳˜׳™׳.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, marginBottom: 40 }}>
            {[
              { step: '1', title: 'Clone ׳׳• ׳”׳•׳¨׳“', desc: 'git clone ׳׳• ׳”׳•׳¨׳“ ׳׳× ׳”-zip ׳׳”-GitHub. ׳•׳“׳ ׳©׳™׳© Node.js 18+ ׳׳•׳×׳§׳.', cmd: 'git clone https://github.com/shopr/da-brain-app.git\ncd da-brain-app', os: '׳›׳ ׳׳¢׳¨׳›׳×' },
              { step: '2', title: '׳”׳×׳§׳ ׳×׳׳•׳™׳•׳×', desc: '׳”׳¨׳¥ npm install ׳›׳“׳™ ׳׳”׳×׳§׳™׳ ׳׳× ׳›׳ ׳”׳—׳‘׳™׳׳•׳× ׳”׳ ׳“׳¨׳©׳•׳×.', cmd: 'npm install', os: '׳›׳ ׳׳¢׳¨׳›׳×' },
              { step: '3', title: '׳‘׳ ׳” ׳•׳”׳×׳§׳', desc: '׳‘׳—׳¨ ׳׳× ׳”׳₪׳§׳•׳“׳” ׳׳׳¢׳¨׳›׳× ׳”׳”׳₪׳¢׳׳” ׳©׳׳. ׳”׳§׳•׳‘׳¥ ׳™׳•׳₪׳™׳¢ ׳‘׳×׳™׳§׳™׳™׳” release/.', cmd: 'Windows: npm run electron:build:win\nMac: npm run electron:build:mac\nLinux: npm run electron:build:linux', os: '׳‘׳—׳¨ ׳׳¢׳¨׳›׳×' },
            ].map(s => (
              <div key={s.step} className="glass-premium hover-lift" style={{ padding: 28, borderRadius: 20, position: 'relative', textAlign: 'right' }}>
                <div style={{
                  position: 'absolute', top: 16, left: 16,
                  width: 36, height: 36, borderRadius: '50%',
                  background: 'linear-gradient(135deg, #2ec4b6, #a855f7)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 14, fontWeight: 700, color: '#fff',
                }}>{s.step}</div>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8, marginTop: 8 }}>{s.title}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.6 }}>{s.desc}</p>
                <div style={{
                  background: 'rgba(0,0,0,0.3)',
                  borderRadius: 10,
                  padding: 12,
                  border: '1px solid rgba(255,255,255,0.06)',
                  fontFamily: 'ui-monospace, SFMono-Regular, monospace',
                  fontSize: 11,
                  color: '#2ec4b6',
                  lineHeight: 1.8,
                  whiteSpace: 'pre-wrap',
                  direction: 'ltr',
                  textAlign: 'left',
                }}>{s.cmd}</div>
                <div style={{ marginTop: 12, fontSize: 11, color: 'var(--text-muted)' }}>נ’» {s.os}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 16 }}>׳׳•׳›׳ ׳׳”׳×׳—׳™׳?</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>
            ׳‘׳ ׳” ׳׳× ׳”׳׳₪׳׳™׳§׳¦׳™׳” ׳•׳§׳‘׳ ׳’׳™׳©׳” ׳׳›׳ ׳”׳×׳•׳›׳ ג€” ׳’׳ ׳›׳©׳׳™׳ ׳׳™׳ ׳˜׳¨׳ ׳˜.
          </p>
          <Link to="/" className="hero-cta">׳—׳–׳¨׳” ׳׳“׳£ ׳”׳‘׳™׳× ג</Link>
        </div>
      </section>
    </div>
  )
}
