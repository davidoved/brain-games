import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import ExerciseBrainBoost from '../components/ExerciseBrainBoost'

const FACTS = [
  { num: '1', label: '׳׳™׳׳•׳ ׳’׳•׳₪׳ ׳™ ׳׳—׳“ ׳›׳‘׳¨ ׳׳©׳₪׳¨ ׳–׳™׳›׳¨׳•׳ ׳׳™׳™׳“׳™', icon: 'ג¡' },
  { num: '2x', label: '׳’׳“׳™׳׳” ׳©׳ BDNF ׳׳—׳¨׳™ ׳׳™׳׳•׳ ׳׳™׳¨׳•׳‘׳™', icon: 'נ§ ' },
  { num: '30%', label: '׳™׳¨׳™׳“׳” ׳‘׳¡׳™׳›׳•׳ ׳׳“׳׳ ׳¦׳™׳” ׳¢׳ ׳׳™׳׳•׳ ׳§׳‘׳•׳¢', icon: 'נ›¡ן¸' },
  { num: '150', label: '׳“׳§׳•׳× ׳©׳‘׳•׳¢׳™׳•׳× ׳׳•׳׳׳¦׳•׳× ׳׳׳™׳¨׳•׳‘׳™', icon: 'נƒ' },
  { num: '20%', label: '׳¢׳׳™׳™׳” ׳‘׳–׳¨׳™׳׳× ׳“׳ ׳׳׳•׳— ׳‘׳׳”׳׳ ׳׳™׳׳•׳', icon: 'נ©¸' },
  { num: '700+', label: '׳×׳׳™ ׳¢׳¦׳‘ ׳—׳“׳©׳™׳ ׳ ׳•׳¦׳¨׳™׳ ׳‘׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', icon: 'נ†•' },
  { num: 'x3', label: '׳”׳’׳‘׳¨׳× ׳™׳™׳¦׳•׳¨ ׳׳¦׳˜׳™׳׳›׳•׳׳™׳ ׳‘׳׳™׳׳•׳', icon: 'נ”¥' },
  { num: '10%', label: '׳”׳’׳“׳׳× ׳ ׳₪׳— ׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳׳—׳¨׳™ ׳©׳ ׳”', icon: 'נ“ˆ' },
  { num: '400%', label: '׳¢׳׳™׳™׳× BDNF ׳׳—׳¨׳™ HIIT ׳©׳ 20 ׳“׳§׳•׳×', icon: 'נ”¥' },
  { num: '27%', label: '׳¢׳׳™׳™׳× GABA ׳׳—׳¨׳™ ׳™׳•׳’׳” ׳©׳ ׳©׳¢׳”', icon: 'נ§˜' },
  { num: '20%', label: '׳¢׳׳™׳™׳× ׳–׳¨׳™׳׳× ׳“׳ ׳׳׳•׳— ׳‘׳׳™׳׳•׳ ׳׳×׳•׳', icon: 'נ©¸' },
  { num: '16%', label: '׳™׳¨׳™׳“׳× ׳§׳•׳¨׳˜׳™׳–׳•׳ ׳׳—׳¨׳™ ׳”׳׳™׳›׳” ׳‘׳˜׳‘׳¢', icon: 'נ²' },
  { num: '40%', label: '׳™׳¨׳™׳“׳” ׳‘׳¡׳™׳›׳•׳ ׳׳ ׳₪׳™׳׳•׳× ׳׳¦׳ ׳׳‘׳•׳’׳¨׳™׳ ׳‘׳׳™׳–׳•׳', icon: 'נ›¡ן¸' },
]

const VIDEOS = [
  { id: 'BHY0FxIe7FM', title: '׳”׳™׳×׳¨׳•׳ ׳•׳× ׳©׳׳©׳ ׳™׳ ׳׳× ׳”׳׳•׳—: ׳׳™׳׳•׳ ׳’׳•׳₪׳ ׳™', speaker: '׳“"׳¨ ׳•׳ ׳“׳™ ׳¡׳•׳–׳•׳§׳™', duration: '13:02' },
  { id: 'a-1LtximV6s', title: '׳—׳©׳™׳₪׳” ׳׳§׳•׳¨ ג€” ׳׳™׳ ׳–׳” ׳׳©׳₪׳™׳¢ ׳¢׳ ׳”׳׳•׳—', speaker: '׳“"׳¨ ׳׳ ׳“׳¨׳• ׳™׳•׳‘׳¨׳׳', duration: '1:29:00' },
]

function ExercisePage() {
  return (
    <div>
      <section className="hero" style={{ minHeight: '55vh', padding: '140px 24px 60px', position: 'relative', overflow: 'hidden' }}>
        <BrainNetwork />
        <div className="aurora-bg" />
        <div className="floating-orb orb-1" />

        <h1 style={{ position: 'relative', zIndex: 2 }}>
          <span className="hero-line1" style={{ fontSize: 'clamp(32px, 5vw, 60px)' }}>׳׳™׳׳•׳ ׳’׳•׳₪׳ ׳™ &</span>
          <span className="hero-line2 shimmer-text neon-glow" style={{ fontSize: 'clamp(40px, 7vw, 84px)' }}>׳׳•׳—</span>
        </h1>
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          ׳׳™׳׳•׳ ׳’׳•׳₪׳ ׳™ ׳”׳•׳ ׳”׳“׳©׳ ׳”׳—׳–׳§ ׳‘׳™׳•׳×׳¨ ׳׳׳•׳— ג€” ׳”׳•׳ ׳׳’׳‘׳™׳¨ BDNF, ׳׳©׳₪׳¨ ׳–׳¨׳™׳׳× ׳“׳, ׳׳’׳‘׳™׳¨ ׳ ׳•׳™׳¨׳•׳’׳ ׳–׳”, ׳•׳׳₪׳—׳™׳× ׳“׳׳§׳×. ׳›׳ ׳–׳” ׳׳×׳¨׳—׳© ׳׳™׳™׳“׳™׳×.
        </p>
      </section>

      <section style={{ padding: '0 24px 60px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16 }}>
          {FACTS.map((f) => (
            <div key={f.label} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, padding: 24, textAlign: 'center' }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>{f.icon}</div>
              <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--primary)', marginBottom: 4 }}>{f.num}</div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{f.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* EXERCISE TYPES */}
      <section style={{ padding: '60px 24px', background: 'linear-gradient(180deg, rgba(15,23,42,0.3) 0%, transparent 100%)' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="section-label">׳¡׳•׳’׳™ ׳׳™׳׳•׳</div>
            <h2 className="section-headline">׳׳™׳–׳” ׳׳™׳׳•׳ ׳”׳›׳™ ׳˜׳•׳‘ ׳׳׳•׳—</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
            {[
              { type: '׳׳™׳¨׳•׳‘׳™ (׳¨׳™׳¦׳”, ׳©׳—׳™׳™׳”, ׳¨׳›׳™׳‘׳”)', brain: 'BDNF, ׳ ׳•׳™׳¨׳•׳’׳ ׳–׳”, ׳–׳¨׳™׳׳× ׳“׳', desc: '׳”׳›׳™ ׳׳•׳›׳— ׳׳“׳¢׳™׳×. 30 ׳“׳§׳•׳× ׳©׳ ׳¨׳™׳¦׳” ׳׳’׳‘׳™׳¨׳•׳× BDNF ׳₪׳™ 2, ׳׳’׳‘׳™׳¨׳•׳× ׳ ׳₪׳— ׳”׳™׳₪׳•׳§׳׳₪׳•׳¡, ׳•׳׳©׳₪׳¨׳•׳× ׳–׳™׳›׳¨׳•׳. ׳׳™׳׳•׳ ׳׳™׳¨׳•׳‘׳™ ׳’׳ ׳׳₪׳—׳™׳× ׳“׳׳§׳× ׳׳•׳—׳™׳×.', icon: 'נƒ', color: '#10b981' },
              { type: 'HIIT (׳׳™׳׳•׳ ׳™ ׳₪׳•׳׳¡)', brain: '׳“׳•׳₪׳׳™׳, ׳ ׳•׳¨׳׳“׳¨׳ ׳׳™׳, BDNF', desc: '׳׳™׳׳•׳ ׳™׳ ׳§׳¦׳¨׳™׳ ׳•׳׳™׳ ׳˜׳ ׳¡׳™׳‘׳™׳™׳ (4x4 ׳“׳§׳•׳×) ׳׳’׳‘׳™׳¨׳™׳ BDNF ׳™׳•׳×׳¨ ׳׳׳™׳׳•׳ ׳׳×׳•׳. HIIT ׳’׳ ׳׳©׳₪׳¨ ׳₪׳׳¡׳˜׳™׳•׳× ׳¡׳™׳ ׳₪׳˜׳™׳× ׳•׳׳’׳‘׳™׳¨ ׳¨׳™׳›׳•׳–.', icon: 'ג¡', color: '#f59e0b' },
              { type: '׳׳©׳§׳•׳׳•׳× / ׳”׳¨׳׳× ׳׳©׳§׳', brain: '׳׳™׳׳׳™׳ ׳¦׳™׳”, IGF-1, ׳”׳’׳ ׳” ׳¢׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳', desc: '׳׳™׳׳•׳ ׳›׳•׳— ׳׳¢׳׳” IGF-1 (׳—׳׳‘׳•׳ ׳¦׳׳™׳—׳”) ׳©׳׳’׳ ׳¢׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳•׳׳¢׳•׳“׳“ ׳׳™׳׳׳™׳ ׳¦׳™׳”. ׳’׳ ׳׳’׳‘׳™׳¨ ׳˜׳¡׳˜׳•׳¡׳˜׳¨׳•׳ ג€” ׳”׳•׳¨׳׳•׳ ׳©׳×׳•׳׳ ׳‘׳§׳•׳’׳ ׳™׳¦׳™׳”.', icon: 'נ‹ן¸', color: '#ec4899' },
              { type: '׳™׳•׳’׳” / ׳˜׳׳™ ׳¦\'׳™', brain: 'GABA, ׳”׳™׳₪׳•׳§׳׳₪׳•׳¡, ׳¨׳©׳× DMN', desc: '׳™׳•׳’׳” ׳׳’׳‘׳™׳¨׳” GABA (׳”׳׳•׳׳™׳ ׳”׳׳¢׳›׳‘) ׳‘-27%, ׳׳₪׳—׳™׳×׳” ׳—׳¨׳“׳”, ׳•׳׳©׳₪׳¨׳× ׳׳•׳“׳¢׳•׳× ׳’׳•׳₪׳ ׳™׳×. ׳˜׳׳™ ׳¦\'׳™ ׳׳•׳›׳— ׳׳©׳™׳₪׳•׳¨ ׳™׳¦׳™׳‘׳” ׳•׳–׳™׳›׳¨׳•׳ ׳׳¦׳ ׳׳‘׳•׳’׳¨׳™׳.', icon: 'נ§˜', color: '#8b5cf6' },
              { type: '׳¨׳™׳§׳•׳“ / ׳׳•׳׳ ׳•׳™׳•׳× ׳׳—׳™׳׳”', brain: '׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳”, ׳×׳–׳׳•׳, ׳§׳©׳‘ ׳׳¨׳—׳‘׳™', desc: '׳¨׳™׳§׳•׳“ ׳“׳•׳¨׳© ׳¡׳™׳ ׳›׳¨׳•׳ ׳׳•׳¨׳›׳‘ ׳©׳ ׳§׳¦׳‘, ׳×׳ ׳•׳¢׳”, ׳•׳–׳™׳›׳¨׳•׳ ג€” ׳׳׳׳ ׳׳× ׳”׳׳•׳— ׳”׳§׳˜׳, ׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳¨׳§׳×׳™, ׳•׳”׳׳¢׳¨׳›׳× ׳”׳׳™׳׳‘׳™׳×. ׳׳•׳›׳— ׳׳”׳₪׳—׳×׳× ׳¡׳™׳›׳•׳ ׳׳“׳׳ ׳¦׳™׳”.', icon: 'נ’ƒ', color: '#06b6d4' },
              { type: '׳”׳׳™׳›׳” ׳‘׳˜׳‘׳¢', brain: '׳”׳×׳₪׳—׳׳•׳×, ׳¢׳¨׳ ׳•׳×, ׳™׳¦׳™׳¨׳×׳™׳•׳×', desc: '׳”׳׳™׳›׳” ׳‘׳˜׳‘׳¢ (forest bathing) ׳׳₪׳—׳™׳×׳” ׳§׳•׳¨׳˜׳™׳–׳•׳ ׳‘-16%, ׳׳•׳¨׳™׳“׳” ׳“׳•׳₪׳§, ׳•׳׳’׳‘׳™׳¨׳” ׳™׳¦׳™׳¨׳×׳™׳•׳×. ׳”׳’׳™׳¨׳•׳™ ׳”׳˜׳‘׳¢׳™ ג€” ׳׳ ׳¡׳™׳׳˜׳¨׳™ ג€” ׳׳¨׳’׳™׳¢ ׳׳× ׳”׳׳•׳—.', icon: 'נ²', color: '#22c55e' },
            ].map((ex) => (
              <div key={ex.type} className="glass-premium hover-lift" style={{ padding: 24, borderRadius: 20, borderRight: `4px solid ${ex.color}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <span style={{ fontSize: 24 }}>{ex.icon}</span>
                  <h4 style={{ fontSize: 15, fontWeight: 700, margin: 0 }}>{ex.type}</h4>
                </div>
                <div style={{ fontSize: 12, color: ex.color, fontWeight: 600, marginBottom: 6 }}>{ex.brain}</div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{ex.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '60px 24px', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div className="section-label">׳׳“׳¢ ׳”׳׳™׳׳•׳</div>
          <h2 className="section-headline" style={{ marginBottom: 32 }}>׳׳™׳ ׳×׳ ׳•׳¢׳” ׳׳©׳ ׳” ׳׳× ׳”׳׳•׳—</h2>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>BDNF ג€” ׳”׳“׳©׳ ׳©׳ ׳”׳׳•׳—</h3>
            <p>׳׳™׳׳•׳ ׳׳™׳¨׳•׳‘׳™ ׳׳’׳‘׳™׳¨ ׳₪׳™ 2 ׳׳× ׳¨׳׳•׳× BDNF (Brain-Derived Neurotrophic Factor), ׳—׳׳‘׳•׳ ׳©׳׳¢׳•׳“׳“ ׳¦׳׳™׳—׳” ׳•׳§׳©׳™׳¨׳•׳× ׳¡׳™׳ ׳₪׳˜׳™׳×. BDNF ׳ ׳—׳©׳‘ ׳׳׳—׳“ ׳”׳’׳•׳¨׳׳™׳ ׳”׳—׳©׳•׳‘׳™׳ ׳‘׳™׳•׳×׳¨ ׳׳₪׳׳¡׳˜׳™׳•׳× ׳׳•׳—׳™׳× ׳•׳׳©׳׳™׳¨׳” ׳¢׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳. ׳¨׳׳•׳× BDNF ׳’׳‘׳•׳”׳•׳× ׳§׳©׳•׳¨׳•׳× ׳׳–׳™׳›׳¨׳•׳ ׳˜׳•׳‘ ׳™׳•׳×׳¨, ׳׳׳™׳“׳” ׳׳”׳™׳¨׳” ׳™׳•׳×׳¨, ׳•׳¡׳™׳›׳•׳ ׳ ׳׳•׳ ׳™׳•׳×׳¨ ׳׳“׳׳ ׳¦׳™׳”. ׳׳₪׳™׳׳• ׳”׳׳™׳›׳” ׳©׳ 30 ׳“׳§׳•׳× ׳׳¡׳₪׳™׳§׳” ׳׳”׳¢׳׳•׳× BDNF.</p>
          </div>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳’׳“׳</h3>
            <p>׳׳—׳§׳¨׳™ MRI ׳׳¨׳׳™׳ ׳©׳׳ ׳©׳™׳ ׳©׳׳×׳׳׳ ׳™׳ ׳‘׳׳•׳₪׳ ׳§׳‘׳•׳¢ ׳׳¨׳׳™׳ ׳ ׳₪׳— ׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳’׳“׳•׳ ׳™׳•׳×׳¨ ג€” ׳׳–׳•׳¨ ׳”׳–׳™׳›׳¨׳•׳ ׳•׳”׳׳׳™׳“׳”. ׳׳₪׳§׳˜ ׳–׳” ׳ ׳¦׳₪׳” ׳’׳ ׳‘׳’׳™׳׳׳™ 60+, ׳׳” ׳©׳׳•׳›׳™׳— ׳©׳׳•׳— ׳׳‘׳•׳’׳¨ ׳¢׳“׳™׳™׳ ׳™׳›׳•׳ ׳׳’׳“׳•׳. ׳׳—׳§׳¨ ׳©׳ Erickson et al. (2011) ׳‘-PNAS ׳”׳¨׳׳” ׳”׳’׳“׳׳” ׳©׳ 2% ׳‘׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳׳—׳¨׳™ ׳©׳ ׳” ׳©׳ ׳”׳׳™׳›׳” ׳׳™׳¨׳•׳‘׳™׳× ג€” ׳‘׳–׳׳ ׳©׳§׳‘׳•׳¦׳× ׳”׳‘׳™׳§׳•׳¨׳× ׳”׳¨׳׳” ׳”׳×׳›׳•׳•׳¦׳•׳× ׳˜׳‘׳¢׳™׳× ׳©׳ 1.4%.</p>
          </div>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>׳–׳¨׳™׳׳× ׳“׳ ׳׳•׳’׳‘׳¨׳× = ׳—׳׳¦׳ ׳׳›׳ ׳”׳×׳׳™׳</h3>
            <p>׳‘׳׳”׳׳ ׳׳™׳׳•׳, ׳–׳¨׳™׳׳× ׳”׳“׳ ׳׳׳•׳— ׳¢׳•׳׳” ׳‘-20-30%. ׳–׳” ׳׳¡׳₪׳§ ׳™׳•׳×׳¨ ׳—׳׳¦׳ ׳•׳’׳׳•׳§׳•׳– ׳׳×׳׳™ ׳”׳¢׳¦׳‘, ׳׳©׳₪׳¨ ׳”׳¡׳¨׳× ׳₪׳¡׳•׳׳×, ׳•׳׳’׳‘׳™׳¨ ׳׳× ׳”׳₪׳¢׳™׳׳•׳× ׳©׳ ׳׳•׳׳™׳›׳™׳ ׳¢׳¦׳‘׳™׳™׳ ׳—׳©׳•׳‘׳™׳. ׳׳‘׳ ׳”׳™׳×׳¨׳•׳ ׳”׳’׳“׳•׳ ׳‘׳׳׳× ׳”׳•׳ ׳׳˜׳•׳•׳— ׳׳¨׳•׳: ׳׳™׳׳•׳ ׳§׳‘׳•׳¢ ׳׳’׳‘׳™׳¨ ׳׳× ׳׳¡׳₪׳¨ ׳›׳׳™ ׳”׳“׳ ׳‘׳׳•׳— (angiogenesis), ׳׳’׳“׳™׳ ׳׳× ׳ ׳₪׳— ׳”׳׳₪׳•׳¨׳”, ׳•׳׳—׳–׳§ ׳׳× ׳—׳•׳׳¨׳” ׳”׳׳‘׳ ׳”.</p>
          </div>
          <div className="blog-post">
            <h3 style={{ marginBottom: 12 }}>IL-6 ג€” ׳”׳”׳•׳¨׳׳•׳ ׳”׳“׳׳§׳×׳™ ׳©׳׳—׳׳™׳£ ׳¦׳“׳“׳™׳</h3>
            <p>׳‘׳–׳׳ ׳׳™׳׳•׳, ׳”׳©׳¨׳™׳¨׳™׳ ׳׳₪׳¨׳™׳©׳™׳ IL-6 ג€” ׳¦׳™׳˜׳•׳§׳™׳ ׳“׳׳§׳×׳™. ׳ ׳©׳׳¢ ׳¨׳¢? ׳׳. IL-6 ׳"׳©׳¨׳™׳¨׳™׳" ׳₪׳•׳¢׳ ׳׳—׳¨׳× ׳-IL-6 ׳"׳“׳׳§׳×". ׳”׳•׳ ׳׳’׳™׳¢ ׳׳׳•׳— ׳•׳׳’׳‘׳™׳¨ ׳׳× BDNF, ׳׳× ׳”׳™׳₪׳•׳§׳׳₪׳•׳¡, ׳•׳׳× ׳”׳₪׳׳¡׳˜׳™׳•׳× ׳”׳¡׳™׳ ׳₪׳˜׳™׳×. ׳–׳•׳”׳™ ׳“׳•׳’׳׳” ׳"׳”׳•׳¨׳׳•׳ ׳˜׳•׳‘" ׳©׳׳©׳ ׳” ׳×׳₪׳§׳™׳“ ׳׳₪׳™ ׳”׳׳§׳•׳¨.</p>
          </div>
        </div>
      </section>

      <section style={{ padding: '60px 24px', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div className="section-label" style={{ textAlign: 'center' }}>׳×׳–׳׳•׳ ׳•׳›׳™׳׳™׳”</div>
          <h2 className="section-headline" style={{ textAlign: 'center', marginBottom: 32 }}>׳׳×׳™ ׳׳”׳×׳׳׳ ג€” ׳•׳׳” ׳§׳•׳¨׳” ׳‘׳׳•׳—</h2>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>׳”׳©׳¢׳•׳ ׳”׳˜׳•׳‘ ׳‘׳™׳•׳×׳¨: ׳‘׳•׳§׳¨ ׳׳• ׳׳—׳¨ ׳”׳¦׳”׳¨׳™׳™׳</h3>
            <p>׳׳™׳׳•׳ ׳‘׳‘׳•׳§׳¨ (06:00-10:00) ׳׳¢׳׳” ׳§׳•׳¨׳˜׳™׳–׳•׳ ׳‘׳׳•׳₪׳ ׳˜׳‘׳¢׳™ ׳•׳׳¡׳ ׳›׳¨׳ ׳׳× ׳”׳©׳¢׳•׳ ׳”׳‘׳™׳•׳׳•׳’׳™. ׳”׳•׳ ׳’׳ ׳׳©׳₪׳¨ ׳׳× ׳”׳¢׳¨׳ ׳•׳× ׳׳©׳׳¨ ׳”׳™׳•׳. ׳׳™׳׳•׳ ׳׳—׳¨ ׳”׳¦׳”׳¨׳™׳™׳ (16:00-18:00) ׳ ׳׳¦׳ ׳›׳™׳¢׳™׳ ׳™׳•׳×׳¨ ׳׳‘׳™׳¦׳•׳¢׳™׳ ׳₪׳™׳–׳™׳™׳ ג€” ׳”׳˜׳׳₪׳¨׳˜׳•׳¨׳” ׳”׳’׳•׳₪׳™׳× ׳‘׳©׳™׳׳”, ׳”׳©׳¨׳™׳¨׳™׳ ׳—׳׳™׳, ׳•׳”׳“׳•׳₪׳׳™׳ ׳–׳•׳¨׳. ׳׳—׳§׳¨׳™׳ ׳׳¨׳׳™׳ ׳©׳׳™׳׳•׳ ׳׳—׳¨ ׳”׳¦׳”׳¨׳™׳™׳ ׳׳’׳‘׳™׳¨ BDNF ׳™׳•׳×׳¨ ׳׳׳™׳׳•׳ ׳‘׳‘׳•׳§׳¨ ג€” ׳׳ ׳׳™׳׳•׳ ׳‘׳‘׳•׳§׳¨ ׳׳©׳₪׳¨ ׳׳¦׳‘ ׳¨׳•׳— ׳•׳§׳•׳’׳ ׳™׳¦׳™׳” ׳™׳•׳×׳¨.</p>
          </div>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>Endocannabinoids ג€” ׳”"׳§׳ ׳׳‘׳™׳¡ ׳”׳₪׳ ׳™׳׳™" ׳©׳ ׳”׳׳™׳׳•׳</h3>
            <p>׳‘׳׳”׳׳ ׳׳™׳׳•׳, ׳”׳©׳¨׳™׳¨׳™׳ ׳•׳”׳›׳‘׳“ ׳׳™׳™׳¦׳¨׳™׳ endocannabinoids ג€” ׳—׳•׳׳¨׳™׳ ׳“׳׳•׳™׳™ THC ׳©׳׳§׳•׳©׳¨׳™׳ ׳׳×׳—׳•׳©׳× "runner's high". ׳׳ ׳ ׳“׳׳™׳“ (anandamide) ׳•-2-AG ׳׳₪׳—׳™׳×׳™׳ ׳›׳׳‘, ׳׳•׳¨׳™׳“׳™׳ ׳—׳¨׳“׳”, ׳׳©׳₪׳¨׳™׳ ׳׳¦׳‘ ׳¨׳•׳—, ׳•׳׳’׳‘׳™׳¨׳™׳ ׳₪׳׳¡׳˜׳™׳•׳× ׳¡׳™׳ ׳₪׳˜׳™׳×. ׳–׳” ׳׳ ׳¨׳§ "׳×׳—׳•׳©׳” ׳˜׳•׳‘׳”" ג€” ׳–׳” ׳©׳™׳ ׳•׳™ ׳›׳™׳׳™ ׳׳•׳—׳™ ׳׳׳™׳×׳™.</p>
          </div>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>׳׳§׳˜׳˜ ׳•-BDNF ג€” ׳”׳§׳©׳¨ ׳”׳™׳©׳™׳¨</h3>
            <p>׳׳™׳׳•׳ ׳׳™׳¨׳•׳‘׳™ ׳׳¢׳׳” ׳¨׳׳•׳× ׳—׳•׳׳¦׳× ׳—׳׳‘ (lactate). ׳‘׳¢׳‘׳¨ ׳—׳©׳‘׳• ׳©׳–׳” ׳¨׳¢ ג€” ׳”׳™׳•׳ ׳™׳•׳“׳¢׳™׳ ׳©׳–׳” ׳˜׳•׳‘. ׳׳§׳˜׳˜ ׳—׳•׳“׳¨ ׳׳׳•׳— ׳•׳׳’׳¨׳” ׳׳× ׳₪׳¨׳™׳©׳× BDNF ׳“׳¨׳ astrocytes (׳×׳׳™ ׳×׳׳ ׳‘׳׳•׳—). ׳›׳›׳ ׳©׳׳™׳׳•׳ ׳׳׳•׳׳¥ ׳™׳•׳×׳¨ ג€” ׳›׳ ׳™׳•׳×׳¨ ׳׳§׳˜׳˜ ג€” ׳•׳™׳•׳×׳¨ BDNF. ׳–׳• ׳”׳¡׳™׳‘׳” ׳©׳׳™׳׳•׳ HIIT ׳׳•׳¢׳™׳ ׳™׳•׳×׳¨ ׳׳׳•׳— ׳׳׳™׳׳•׳ ׳׳×׳•׳.</p>
          </div>
          <div className="blog-post">
            <h3 style={{ marginBottom: 12 }}>׳”׳₪׳¨׳“׳” ׳‘׳™׳ ׳׳™׳׳•׳ ׳׳׳©׳—׳§ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™</h3>
            <p>׳׳—׳§׳¨׳™׳ ׳׳¨׳׳™׳ ׳©׳׳™׳׳•׳ ׳’׳•׳₪׳ ׳™ <strong>׳׳₪׳ ׳™</strong> ׳׳™׳׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ ׳׳’׳‘׳™׳¨ ׳׳× ׳”׳™׳¢׳™׳׳•׳× ׳©׳ ׳©׳ ׳™׳”׳. ׳”׳¡׳™׳‘׳”: BDNF ׳׳•׳’׳‘׳¨ ׳•׳”׳׳•׳— "׳¨׳¢׳‘" ׳׳׳׳™׳“׳”. ׳׳‘׳ ׳™׳© ׳¦׳•׳¨׳ ׳‘׳¨׳•׳•׳— ׳©׳ 20-30 ׳“׳§׳•׳× ׳‘׳™׳ ׳”׳׳™׳׳•׳ ׳”׳’׳•׳₪׳ ׳™ ׳׳׳©׳—׳§ ג€” ׳›׳“׳™ ׳©׳”׳§׳•׳¨׳˜׳™׳–׳•׳ ׳™׳©׳§׳¢ ׳•׳“׳•׳₪׳׳™׳ ׳™׳×׳™׳™׳¦׳‘. ׳₪׳¨׳•׳˜׳•׳§׳•׳ ׳׳™׳“׳™׳׳׳™: 30 ׳“׳§׳•׳× ׳׳™׳¨׳•׳‘׳™ ג†’ 20 ׳“׳§׳•׳× ׳׳ ׳•׳—׳” ג†’ 15 ׳“׳§׳•׳× ׳׳©׳—׳§ ׳׳•׳—׳™.</p>
          </div>
        </div>
      </section>

      <section style={{ padding: '60px 24px', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="section-label">׳¡׳¨׳˜׳•׳ ׳™׳ ׳׳•׳׳׳¦׳™׳</div>
            <h2 className="section-headline">׳׳™׳׳•׳ ׳’׳•׳₪׳ ׳™ ׳•׳׳•׳—</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
            {VIDEOS.map((v) => (
              <a key={v.id} href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="card-glow-hover" style={{ borderRadius: 20, overflow: 'hidden', border: '1px solid var(--border)', background: 'var(--surface)' }}>
                  <div style={{ position: 'relative', paddingTop: '56.25%' }}>
                    <img src={`https://img.youtube.com/vi/${v.id}/mqdefault.jpg`} alt={v.title} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{ position: 'absolute', bottom: 8, left: 8, background: 'rgba(0,0,0,0.75)', color: '#fff', padding: '2px 8px', borderRadius: 4, fontSize: 12, fontWeight: 600 }}>{v.duration}</div>
                  </div>
                  <div style={{ padding: 20 }}>
                    <h4 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>{v.title}</h4>
                    <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{v.speaker}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '60px 24px', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div className="section-label" style={{ textAlign: 'center' }}>׳₪׳¨׳•׳˜׳•׳§׳•׳׳™׳</div>
          <h2 className="section-headline" style={{ textAlign: 'center', marginBottom: 32 }}>׳×׳•׳›׳ ׳™׳•׳× ׳׳™׳׳•׳ ׳©׳׳•׳›׳—׳•׳× ׳׳—׳§׳¨׳™׳× ׳׳׳•׳—</h2>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>HIIT ג€” 20 ׳“׳§׳•׳× ׳©׳׳©׳ ׳•׳× ׳׳× ׳”׳׳•׳—</h3>
            <p>HIIT (High-Intensity Interval Training) ׳”׳•׳ ׳”׳׳™׳׳•׳ ׳”׳™׳¢׳™׳ ׳‘׳™׳•׳×׳¨ ׳׳׳•׳—. ׳׳—׳§׳¨ ׳-2020 (Gibbons et al.) ׳׳¦׳ ׳©-6 ׳¡׳˜׳™׳ ׳©׳ 1 ׳“׳§׳× ׳¨׳™׳¦׳” ׳‘׳׳”׳™׳¨׳•׳× ׳׳§׳¡׳™׳׳׳™׳× + 1 ׳“׳§׳× ׳׳ ׳•׳—׳”, ׳₪׳¢׳׳™׳™׳ ׳‘׳©׳‘׳•׳¢, ׳׳’׳‘׳™׳¨׳™׳ BDNF ׳‘-400%! ׳₪׳¨׳•׳˜׳•׳§׳•׳ ׳₪׳©׳•׳˜: 5 ׳“׳§׳•׳× ׳—׳™׳׳•׳ ג†’ 8 ׳¡׳˜׳™׳ ׳©׳ (30 ׳©׳ ׳™׳•׳× ׳¡׳₪׳¨׳™׳ ׳˜ + 90 ׳©׳ ׳™׳•׳× ׳”׳׳™׳›׳”) ג†’ 5 ׳“׳§׳•׳× ׳§׳™׳¨׳•׳¨. ׳׳¡׳₪׳™׳§ ׳₪׳¢׳׳™׳™׳ ׳‘׳©׳‘׳•׳¢.</p>
          </div>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>׳׳™׳׳•׳ ׳›׳•׳— + ׳§׳•׳’׳ ׳™׳¦׳™׳” (Dual-Task)</h3>
            <p>׳׳™׳׳•׳ ׳©׳׳©׳׳‘ ׳×׳¨׳’׳™׳׳™ ׳›׳•׳— ׳¢׳ ׳׳©׳™׳׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳•׳× (׳׳׳©׳: ׳׳©׳§׳•׳׳•׳× + ׳—׳©׳‘׳•׳ ׳‘׳¨׳׳©) ׳׳—׳–׳§ ׳׳× ׳”׳§׳©׳¨ ׳‘׳™׳ ׳§׳•׳¨׳˜׳§׳¡ ׳׳•׳˜׳•׳¨׳™ ׳-PFC. ׳׳—׳§׳¨׳™׳ ׳׳¨׳׳™׳ ׳©-Dual-Task ׳׳©׳₪׳¨ ׳×׳₪׳§׳•׳“ ׳ ׳™׳”׳•׳׳™ (executive function) ׳™׳•׳×׳¨ ׳׳›׳ ׳׳—׳“ ׳׳”׳ ׳‘׳ ׳₪׳¨׳“. ׳“׳•׳’׳׳”: 3 ׳¡׳˜׳™׳ ׳©׳ 10 ׳¡׳§׳•׳•׳׳˜׳™׳, ׳›׳©׳‘׳™׳ ׳›׳ ׳¡׳˜ ׳₪׳•׳×׳¨׳™׳ 5 ׳׳©׳•׳•׳׳•׳× ׳׳×׳׳˜׳™׳•׳×.</p>
          </div>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>׳™׳•׳’׳” ׳•׳׳•׳— ג€” ׳׳ ׳¨׳§ ׳’׳׳™׳©׳•׳×</h3>
            <p>׳™׳•׳’׳” ׳׳©׳₪׳¨׳× ׳׳× ׳”׳™׳›׳•׳׳× ׳©׳ ׳”׳’׳•׳£ ׳׳•׳•׳¡׳× ׳׳× ׳׳¢׳¨׳›׳× ׳”׳¢׳¦׳‘׳™׳ ׳”׳׳•׳˜׳•׳ ׳•׳׳™׳× ג€” ׳¢׳•׳‘׳¨׳× ׳-sympathetic (׳׳—׳¥) ׳-parasympathetic (׳¨׳’׳™׳¢׳”). ׳׳—׳§׳¨ MRI ׳׳¨׳׳” ׳©-8 ׳©׳‘׳•׳¢׳•׳× ׳©׳ ׳™׳•׳’׳” ׳׳’׳“׳™׳׳™׳ ׳׳× ׳ ׳₪׳— ׳”׳׳׳™׳’׳“׳׳” ׳•׳׳₪׳—׳™׳×׳™׳ ׳₪׳¢׳™׳׳•׳× ׳‘׳§׳•׳¨׳˜׳§׳¡ ׳˜׳¨׳ ׳¡׳˜׳•׳¨׳™ (׳׳–׳•׳¨ ׳”׳›׳׳‘). ׳™׳•׳’׳” ׳’׳ ׳׳’׳‘׳™׳¨׳” GABA ג€” ׳”׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨ ׳”׳׳¨׳’׳™׳¢.</p>
          </div>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>׳”׳׳™׳›׳” ׳‘׳˜׳‘׳¢ (Forest Bathing / Shinrin-yoku)</h3>
            <p>׳”׳׳™׳›׳” ׳©׳ 20 ׳“׳§׳•׳× ׳‘׳™׳¢׳¨ (׳׳• ׳₪׳׳¨׳§ ׳¢׳©׳™׳¨ ׳‘׳¦׳׳—׳™׳™׳”) ׳׳₪׳—׳™׳×׳” ׳§׳•׳¨׳˜׳™׳–׳•׳ ׳‘-15%, ׳׳•׳¨׳™׳“׳” ׳׳—׳¥ ׳“׳, ׳•׳׳’׳‘׳™׳¨׳” NK cells (׳×׳׳™ ׳—׳™׳¡׳•׳). ׳”׳׳₪׳×׳—: ׳׳ ׳¨׳§ "׳׳׳›׳×" ג€” ׳׳׳ ׳׳”׳™׳•׳× ׳ ׳•׳›׳— (mindful), ׳׳”׳‘׳™׳˜, ׳׳©׳׳•׳¢, ׳׳”׳¨׳™׳—. ׳׳—׳§׳¨׳™׳ ׳׳¨׳׳™׳ ׳©׳’׳ ׳×׳¦׳₪׳™׳× ׳‘׳˜׳‘׳¢ (׳—׳׳•׳ ׳¢׳ ׳ ׳•׳£ ׳™׳¨׳•׳§) ׳׳©׳₪׳¨׳× ׳¨׳™׳›׳•׳–.</p>
          </div>
          <div className="blog-post">
            <h3 style={{ marginBottom: 12 }}>׳¨׳™׳§׳•׳“ ג€” ׳”׳©׳™׳׳•׳‘ ׳”׳׳•׳©׳׳</h3>
            <p>׳¨׳™׳§׳•׳“ ׳׳©׳׳‘: ׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳”, ׳–׳™׳›׳¨׳•׳ ׳¨׳¦׳₪׳™׳, ׳׳•׳–׳™׳§׳”, ׳—׳‘׳¨׳”, ׳•׳×׳ ׳•׳¢׳”. ׳׳—׳§׳¨׳™׳ ׳׳¨׳׳™׳ ׳©׳¨׳§׳“׳ ׳™׳ ׳׳‘׳•׳’׳¨׳™׳ ׳׳₪׳×׳—׳™׳ ׳“׳׳ ׳¦׳™׳” ׳₪׳—׳•׳× ׳׳›׳ ׳§׳‘׳•׳¦׳” ׳׳—׳¨׳× ג€” ׳₪׳—׳•׳× ׳׳₪׳™׳׳• ׳׳׳×׳¢׳׳׳™ ׳—׳“׳¨ ׳›׳•׳©׳¨! ׳”׳¡׳™׳‘׳”: ׳¨׳™׳§׳•׳“ ׳“׳•׳¨׳© ׳§׳©׳‘ ׳׳₪׳•׳–׳¨, ׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™, ׳•׳—׳™׳–׳•׳™ ג€” ׳›׳ ׳”׳™׳›׳•׳׳•׳× ׳”׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳•׳× ׳”׳—׳©׳•׳‘׳•׳× ׳‘׳™׳•׳×׳¨.</p>
          </div>
        </div>
      </section>

      <section style={{ padding: '60px 24px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: 28, fontWeight: 800, marginBottom: 8 }}>נƒ ׳׳™׳׳•׳ = ׳׳•׳— ׳—׳–׳§</h2>
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: 32, maxWidth: 520, margin: '0 auto 32px', lineHeight: 1.7 }}>
            ׳׳™׳׳•׳ ׳’׳•׳₪׳ ׳™ ׳׳ ׳¨׳§ ׳׳—׳–׳§ ׳׳× ׳”׳’׳•׳£ ג€” ׳”׳•׳ ׳׳©׳ ׳” ׳׳× ׳”׳׳•׳— ׳׳‘׳₪׳ ׳™׳.
          </p>
          <ExerciseBrainBoost />
        </div>
      </section>

      <section style={{ padding: '60px 24px', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div className="section-label" style={{ textAlign: 'center' }}>׳׳×׳’׳¨ ׳›׳₪׳•׳</div>
          <h2 className="section-headline" style={{ textAlign: 'center', marginBottom: 32 }}>׳׳™׳׳•׳ Dual-Task ג€” ׳›׳©׳”׳’׳•׳£ ׳•׳”׳׳•׳— ׳¢׳•׳‘׳“׳™׳ ׳™׳—׳“</h2>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>׳׳׳” ׳׳™׳׳•׳ ׳›׳₪׳•׳ ׳׳—׳–׳§ ׳׳× ׳”׳׳•׳—</h3>
            <p>Dual-task training ׳”׳•׳ ׳׳™׳׳•׳ ׳©׳‘׳• ׳”׳’׳•׳£ ׳•׳”׳׳•׳— ׳¢׳•׳‘׳“׳™׳ ׳‘׳•-׳–׳׳ ׳™׳× ג€” ׳׳׳©׳, ׳”׳׳™׳›׳” ׳׳”׳™׳¨׳” ׳×׳•׳ ׳›׳“׳™ ׳—׳™׳©׳•׳‘ ׳׳×׳׳˜׳™, ׳׳• ׳¨׳›׳™׳‘׳” ׳¢׳ ׳׳•׳₪׳ ׳™׳™׳ ׳×׳•׳ ׳›׳“׳™ ׳–׳™׳”׳•׳™ ׳¦׳‘׳¢׳™׳. ׳׳—׳§׳¨׳™׳ ׳׳¨׳׳™׳ ׳©׳׳™׳׳•׳ ׳›׳₪׳•׳ ׳׳’׳‘׳™׳¨ ׳׳× ׳”׳₪׳¢׳™׳׳•׳× ׳‘-PFC, ׳‘-cerebellum, ׳•׳‘-corpus callosum (׳”׳’׳©׳¨ ׳‘׳™׳ ׳©׳ ׳™ ׳—׳¦׳׳™ ׳”׳׳•׳—) ג€” ׳™׳•׳×׳¨ ׳׳›׳ ׳׳—׳“ ׳׳”׳ ׳‘׳ ׳₪׳¨׳“.</p>
          </div>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>׳׳™׳׳•׳ ׳™ ׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳” ׳׳׳•׳—</h3>
            <p>׳×׳¨׳’׳™׳׳™ ׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳” (׳›׳׳• ׳˜׳׳™ ׳¦'׳™, ׳¨׳™׳§׳•׳“, ׳׳•׳׳ ׳•׳™׳•׳× ׳׳—׳™׳׳”, ׳׳• ׳׳₪׳™׳׳• ׳§׳₪׳™׳¦׳” ׳¢׳ ׳—׳‘׳) ׳“׳•׳¨׳©׳™׳ ׳¡׳™׳ ׳›׳¨׳•׳ ׳׳•׳¨׳›׳‘ ׳©׳ ׳×׳ ׳•׳¢׳”, ׳§׳¦׳‘ ׳•׳×׳–׳׳•׳. ׳”׳ ׳׳—׳–׳§׳™׳ ׳׳× ׳”׳׳•׳— ׳”׳§׳˜׳ (cerebellum), ׳׳× ׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳׳•׳˜׳•׳¨׳™, ׳•׳׳× ׳”׳׳¢׳¨׳›׳× ׳”׳₪׳¨׳•׳₪׳¨׳™׳•׳¦׳₪׳˜׳™׳‘׳™׳× (׳׳¢׳¨׳›׳× "׳”׳×׳—׳•׳©׳” ׳”׳₪׳ ׳™׳׳™׳×"). ׳׳—׳§׳¨׳™׳ ׳׳¨׳׳™׳ ׳©׳׳ ׳©׳™׳ ׳©׳׳×׳׳׳ ׳™׳ ׳‘׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳” ׳ ׳”׳ ׳™׳ ׳׳©׳™׳₪׳•׳¨ ׳©׳ 20-30% ׳‘׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”.</p>
          </div>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>׳׳™׳–׳•׳ ׳•׳׳•׳— ג€” ׳”׳§׳©׳¨ ׳”׳׳₪׳×׳™׳¢</h3>
            <p>׳×׳¨׳’׳™׳׳™ ׳׳™׳–׳•׳ (׳¢׳׳™׳“׳” ׳¢׳ ׳¨׳’׳ ׳׳—׳×, ׳”׳׳™׳›׳” ׳¢׳ ׳§׳•, ׳₪׳׳ ׳§) ׳׳—׳–׳§׳™׳ ׳׳× ׳”׳׳•׳— ׳”׳§׳˜׳ ׳•׳׳× ׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳§׳“׳-׳׳¦׳—׳™. ׳”׳¡׳™׳‘׳”: ׳׳™׳–׳•׳ ׳“׳•׳¨׳© ׳×׳›׳ ׳•׳ ׳§׳“׳, ׳×׳™׳§׳•׳ ׳©׳’׳™׳׳•׳× ׳‘׳–׳׳ ׳׳׳×, ׳•׳©׳׳™׳˜׳” ׳׳•׳˜׳•׳¨׳™׳× ׳¢׳“׳™׳ ׳” ג€” ׳›׳ ׳׳׳” ׳׳•׳₪׳¢׳׳™׳ ׳¢׳ ׳™׳“׳™ ׳”-PFC. ׳׳‘׳•׳’׳¨׳™׳ ׳©׳׳×׳׳׳ ׳™׳ ׳‘׳׳™׳–׳•׳ ׳׳¨׳׳™׳ ׳™׳¨׳™׳“׳” ׳©׳ 40% ׳‘׳¡׳™׳›׳•׳ ׳׳ ׳₪׳™׳׳•׳× ג€” ׳•׳’׳ ׳©׳™׳₪׳•׳¨ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ ׳׳©׳׳¢׳•׳×׳™.</p>
          </div>
          <div className="blog-post">
            <h3 style={{ marginBottom: 12 }}>׳₪׳¨׳•׳˜׳•׳§׳•׳ Dual-Task ׳©׳‘׳•׳¢׳™</h3>
            <p>1. <strong>׳™׳•׳ 1</strong> ג€” ׳׳™׳׳•׳ ׳׳™׳¨׳•׳‘׳™ 20 ׳“׳§׳•׳× + ׳׳©׳—׳§ N-Back ׳׳™׳™׳“ ׳׳—׳¨׳™׳• (10 ׳“׳§׳•׳×). 2. <strong>׳™׳•׳ 2</strong> ג€” ׳™׳•׳’׳” ׳׳• ׳˜׳׳™ ׳¦'׳™ (30 ׳“׳§׳•׳×) ג€” ׳׳™׳–׳•׳, ׳ ׳©׳™׳׳” ׳•׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳”. 3. <strong>׳™׳•׳ 3</strong> ג€” HIIT 15 ׳“׳§׳•׳× + ׳׳©׳—׳§ ׳–׳™׳›׳¨׳•׳ (10 ׳“׳§׳•׳×). 4. <strong>׳™׳•׳ 4</strong> ג€” ׳׳ ׳•׳—׳” ׳׳• ׳”׳׳™׳›׳” ׳§׳׳”. ׳—׳–׳•׳¨ ׳¢׳ ׳”׳׳—׳–׳•׳¨. ׳”׳©׳™׳׳•׳‘ ׳©׳ BDNF ׳׳•׳’׳‘׳¨ (׳׳׳™׳׳•׳ ׳’׳•׳₪׳ ׳™) ׳¢׳ ׳׳×׳’׳¨ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ ׳׳™׳™׳“׳™ ׳™׳•׳¦׳¨ ׳׳× ׳”׳×׳ ׳׳™׳ ׳”׳׳•׳₪׳˜׳™׳׳׳™׳™׳ ׳׳₪׳׳¡׳˜׳™׳•׳× ׳¡׳™׳ ׳₪׳˜׳™׳×.</p>
          </div>
        </div>
      </section>

      <section style={{ padding: '60px 24px', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div className="section-label" style={{ textAlign: 'center' }}>׳׳“׳¢ ׳”׳׳™׳׳•׳</div>
          <h2 className="section-headline" style={{ textAlign: 'center', marginBottom: 32 }}>׳׳™׳ ׳׳™׳׳•׳ ׳’׳•׳₪׳ ׳™ ׳׳©׳ ׳” ׳׳× ׳”׳׳•׳— ׳׳‘׳₪׳ ׳™׳</h2>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>BDNF ג€” ׳”׳“׳©׳ ׳©׳׳•׳’׳‘׳¨ ׳₪׳™ 2</h3>
            <p>׳׳™׳׳•׳ ׳׳™׳¨׳•׳‘׳™ (׳¨׳™׳¦׳”, ׳¨׳›׳™׳‘׳”, ׳©׳—׳™׳™׳”) ׳׳’׳‘׳™׳¨ BDNF (Brain-Derived Neurotrophic Factor) ׳₪׳™ 2-3. BDNF ׳׳¢׳•׳“׳“ ׳ ׳•׳™׳¨׳•׳’׳ ׳–׳” ׳‘׳”׳™׳₪׳•׳§׳׳₪׳•׳¡, ׳׳—׳–׳§ ׳¡׳™׳ ׳₪׳¡׳•׳×, ׳•׳׳’׳ ׳¢׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳. ׳”׳©׳₪׳¢׳” ׳–׳• ׳׳×׳—׳™׳׳” ׳׳—׳¨׳™ 20 ׳“׳§׳•׳× ׳©׳ ׳׳™׳׳•׳ ׳•׳׳׳©׳™׳›׳” 24-48 ׳©׳¢׳•׳×. ׳”׳׳₪׳×׳—: ׳׳™׳׳•׳ ׳§׳‘׳•׳¢ ג€” ׳׳ ׳¨׳§ ׳₪׳¢׳ ׳‘׳—׳•׳“׳©.</p>
          </div>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>׳׳™׳¨׳•׳‘׳™ vs. ׳׳™׳׳•׳ ׳›׳•׳— ג€” ׳׳” ׳˜׳•׳‘ ׳™׳•׳×׳¨ ׳׳׳•׳—?</h3>
            <p>׳©׳ ׳™׳”׳ ׳˜׳•׳‘׳™׳, ׳׳‘׳ ׳׳—׳¨׳×. ׳׳™׳¨׳•׳‘׳™ ׳׳’׳‘׳™׳¨ BDNF, IGF-1, ׳•׳–׳¨׳™׳׳× ׳“׳ ׳׳׳•׳— ג€” ׳׳•׳©׳׳ ׳׳–׳™׳›׳¨׳•׳ ׳•׳׳׳™׳“׳”. ׳׳™׳׳•׳ ׳›׳•׳— ׳׳’׳‘׳™׳¨ IGF-1, ׳˜׳¡׳˜׳•׳¡׳˜׳¨׳•׳, ׳•׳©׳—׳¨׳•׳¨ ׳”׳•׳¨׳׳•׳ ׳’׳“׳™׳׳” ג€” ׳׳•׳©׳׳ ׳׳©׳׳™׳¨׳× ׳׳¡׳× ׳׳•׳— ׳•׳׳׳™׳׳׳™׳ ׳¦׳™׳”. ׳”׳׳׳¦׳”: ׳©׳™׳׳•׳‘ ׳©׳ 3 ׳׳™׳׳•׳ ׳™ ׳׳™׳¨׳•׳‘׳™ + 2 ׳׳™׳׳•׳ ׳™ ׳›׳•׳— ׳‘׳©׳‘׳•׳¢.</p>
          </div>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>HIIT ג€” ׳”׳׳™׳׳•׳ ׳”׳׳”׳™׳¨ ׳׳׳•׳—</h3>
            <p>HIIT (High-Intensity Interval Training) ג€” ׳₪׳¢׳™׳׳•׳× ׳§׳¦׳¨׳•׳× ׳©׳ ׳׳׳׳¥ ׳׳¨׳‘׳™ (׳׳׳©׳ 30 ׳©׳ ׳™׳•׳× ׳¡׳₪׳¨׳™׳ ׳˜ + 30 ׳©׳ ׳™׳•׳× ׳׳ ׳•׳—׳” x 10). HIIT ׳׳¢׳׳” ׳§׳˜׳›׳•׳׳׳׳™׳ ׳™׳ (׳׳“׳¨׳ ׳׳™׳, ׳ ׳•׳¨׳׳“׳¨׳ ׳׳™׳) ׳•-BDNF ׳™׳•׳×׳¨ ׳׳׳™׳׳•׳ ׳׳×׳•׳. ׳׳—׳§׳¨׳™׳ ׳׳¨׳׳™׳ ׳©-15 ׳“׳§׳•׳× HIIT = 45 ׳“׳§׳•׳× ׳׳™׳¨׳•׳‘׳™ ׳׳×׳•׳ ׳׳‘׳—׳™׳ ׳× ׳”׳©׳₪׳¢׳” ׳¢׳ ׳”׳׳•׳—. ׳׳–׳”׳¨׳”: ׳׳ ׳׳׳×׳—׳™׳׳™׳.</p>
          </div>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>׳׳™׳׳•׳ ׳•׳–׳¨׳™׳׳× ׳“׳ ׳׳׳•׳—</h3>
            <p>׳‘׳׳ ׳•׳—׳”, ׳”׳׳•׳— ׳׳§׳‘׳ 15% ׳׳–׳¨׳™׳׳× ׳”׳“׳ ׳”׳›׳׳׳™׳×. ׳‘׳׳™׳׳•׳ ׳׳™׳¨׳•׳‘׳™ ׳׳×׳•׳, ׳–׳¨׳™׳׳× ׳”׳“׳ ׳׳׳•׳— ׳¢׳•׳׳” ׳‘-20-30%. ׳–׳” ׳׳©׳₪׳¨ ׳׳¡׳₪׳§׳× ׳—׳׳¦׳, ׳’׳׳•׳§׳•׳–, ׳•׳—׳•׳׳¦׳•׳× ׳©׳•׳׳. ׳׳‘׳ ׳‘׳׳™׳׳•׳ ׳׳™׳ ׳˜׳ ׳¡׳™׳‘׳™ ׳׳“׳™, ׳”׳“׳ "׳ ׳©׳׳‘" ׳׳©׳¨׳™׳¨׳™׳ ׳•׳”׳׳•׳— ׳׳§׳‘׳ ׳₪׳—׳•׳× ג€” ׳׳›׳ ׳׳™׳׳•׳ ׳׳×׳•׳-׳‘׳™׳ ׳•׳ ׳™ ׳”׳•׳ ׳”׳׳•׳₪׳˜׳™׳׳׳™ ׳׳׳•׳—.</p>
          </div>
          <div className="blog-post">
            <h3 style={{ marginBottom: 12 }}>׳׳™׳׳•׳ ׳›׳•׳— ׳•׳”׳•׳¨׳׳•׳ ׳™׳ ׳׳•׳—׳™׳™׳</h3>
            <p>׳׳™׳׳•׳ ׳›׳•׳— ׳׳¢׳׳” ׳˜׳¡׳˜׳•׳¡׳˜׳¨׳•׳ ׳•-IGF-1 ג€” ׳©׳ ׳™׳”׳ ׳׳’׳ ׳™׳ ׳¢׳ ׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳•׳׳¢׳•׳“׳“׳™׳ ׳׳™׳׳׳™׳ ׳¦׳™׳”. ׳׳¦׳ ׳ ׳©׳™׳ ׳׳—׳¨׳™ ׳’׳™׳ ׳”׳׳¢׳‘׳¨, ׳׳™׳׳•׳ ׳›׳•׳— ׳׳’׳‘׳™׳ ׳׳× ׳™׳¨׳™׳“׳× ׳”׳׳¡׳˜׳¨׳•׳’׳ ׳•׳׳’׳ ׳¢׳ ׳”׳׳•׳—. ׳׳¦׳ ׳’׳‘׳¨׳™׳ ׳‘׳’׳™׳ ׳׳¢׳‘׳¨, ׳”׳•׳ ׳׳’׳‘׳™׳ ׳׳× ׳™׳¨׳™׳“׳× ׳”׳˜׳¡׳˜׳•׳¡׳˜׳¨׳•׳ ג€” ׳”׳•׳¨׳׳•׳ ׳©׳׳’׳ ׳¢׳ ׳”-PFC.</p>
          </div>
        </div>
      </section>

      <section style={{ padding: '60px 24px', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div className="section-label" style={{ textAlign: 'center' }}>׳׳•׳— ׳•׳×׳ ׳•׳¢׳”</div>
          <h2 className="section-headline" style={{ textAlign: 'center', marginBottom: 32 }}>׳׳™׳ ׳›׳ ׳¡׳•׳’ ׳׳™׳׳•׳ ׳׳©׳ ׳” ׳׳–׳•׳¨׳™׳ ׳©׳•׳ ׳™׳ ׳‘׳׳•׳—</h2>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>׳¨׳™׳¦׳” ׳׳™׳¨׳•׳‘׳™׳× ג€” ׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳•-BDNF</h3>
            <p>׳¨׳™׳¦׳” ׳©׳ 30 ׳“׳§׳•׳× ׳׳’׳‘׳™׳¨׳” BDNF ׳₪׳™ 2-3 ׳•-VGF (Vascular Endothelial Growth Factor) ג€” ׳©׳ ׳™׳”׳ ׳׳¢׳•׳“׳“׳™׳ ׳ ׳•׳™׳¨׳•׳’׳ ׳–׳” ׳‘׳”׳™׳₪׳•׳§׳׳₪׳•׳¡. ׳¨׳¦׳™׳ ׳§׳‘׳•׳¢׳™׳ ׳׳₪׳×׳—׳™׳ ׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳’׳“׳•׳ ׳™׳•׳×׳¨ ׳•׳–׳™׳›׳¨׳•׳ ׳˜׳•׳‘ ׳™׳•׳×׳¨. ׳׳‘׳: ׳¨׳™׳¦׳” ׳׳•׳₪׳¨׳–׳× (׳׳¨׳×׳•׳) ׳¢׳׳•׳׳” ׳׳’׳¨׳•׳ ׳"׳“׳׳§׳× ׳¡׳™׳¡׳˜׳׳™׳×" ׳–׳׳ ׳™׳× ג€” ׳©׳₪׳•׳’׳¢׳× ׳‘׳׳•׳—.</p>
          </div>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>׳©׳—׳™׳™׳” ג€” ׳”׳׳•׳— ׳”׳§׳˜׳ ׳•׳”׳×׳™׳׳•׳</h3>
            <p>׳©׳—׳™׳™׳” ׳׳₪׳¢׳™׳׳” ׳׳× ׳”׳׳•׳— ׳”׳§׳˜׳ (cerebellum) ׳‘׳¦׳•׳¨׳” ׳׳™׳ ׳˜׳ ׳¡׳™׳‘׳™׳× ג€” ׳×׳™׳׳•׳ ׳™׳“׳™׳™׳-׳¨׳’׳׳™׳™׳, ׳ ׳©׳™׳׳”, ׳•׳©׳™׳•׳•׳™ ׳׳©׳§׳. ׳”-cerebellum ׳׳—׳¨׳׳™ ׳׳ ׳¨׳§ ׳¢׳ ׳×׳™׳׳•׳ ׳׳׳ ׳’׳ ׳¢׳ ׳§׳•׳’׳ ׳™׳¦׳™׳”, ׳¨׳’׳©׳•׳× ׳•׳©׳₪׳”. ׳©׳—׳™׳™׳ ׳™׳ ׳׳₪׳×׳—׳™׳ cerebellum ׳’׳“׳•׳ ׳™׳•׳×׳¨ ׳•׳™׳›׳•׳׳× ׳¨׳™׳‘׳•׳™ ׳׳©׳™׳׳•׳× ׳˜׳•׳‘׳” ׳™׳•׳×׳¨.</p>
          </div>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>׳׳™׳׳•׳ ׳›׳•׳— ג€” IGF-1 ׳•׳׳™׳׳׳™׳ ׳¦׳™׳”</h3>
            <p>׳׳™׳׳•׳ ׳›׳•׳— ׳׳¢׳׳” IGF-1 (Insulin-Like Growth Factor 1) ג€” ׳”׳•׳¨׳׳•׳ ׳©׳׳¢׳•׳“׳“ ׳׳™׳׳׳™׳ ׳¦׳™׳” (׳”׳¦׳׳—׳× ׳׳¢׳˜׳₪׳× ׳”׳׳™׳׳׳™׳ ׳¡׳‘׳™׳‘ ׳¡׳™׳‘׳™ ׳¢׳¦׳‘). ׳׳™׳׳׳™׳ ׳¢׳‘׳” = ׳׳•׳×׳•׳× ׳—׳©׳׳׳™׳™׳ ׳׳”׳™׳¨׳™׳ ׳™׳•׳×׳¨ = ׳—׳©׳™׳‘׳” ׳׳”׳™׳¨׳” ׳™׳•׳×׳¨. ׳׳™׳׳•׳ ׳›׳•׳— ׳’׳ ׳׳’׳‘׳™׳¨ ׳˜׳¡׳˜׳•׳¡׳˜׳¨׳•׳ ג€” ׳”׳•׳¨׳׳•׳ ׳©׳׳’׳ ׳¢׳ ׳”-PFC.</p>
          </div>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>׳™׳•׳’׳” ג€” GABA ׳•׳¢׳¦׳‘ ׳”-vagus</h3>
            <p>׳™׳•׳’׳” ׳׳¢׳׳” GABA (׳”׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨ ׳”׳׳¢׳›׳‘ ׳”׳׳¨׳›׳–׳™) ׳‘-27% ג€” ׳™׳•׳×׳¨ ׳׳›׳ ׳₪׳¢׳™׳׳•׳× ׳׳—׳¨׳×. ׳”׳™׳ ׳’׳ ׳׳₪׳¢׳™׳׳” ׳׳× ׳¢׳¦׳‘ ׳”-vagus ג€” ׳”׳¢׳¦׳‘ ׳”׳₪׳¨׳”-׳¡׳™׳׳₪׳˜׳˜׳™ ׳©׳׳•׳¨׳™׳“ ׳§׳•׳¨׳˜׳™׳–׳•׳ ׳•׳׳׳˜ ׳׳× ׳§׳¦׳‘ ׳”׳׳‘. ׳׳—׳§׳¨׳™׳ ׳׳¨׳׳™׳ ׳©-12 ׳©׳‘׳•׳¢׳•׳× ׳©׳ ׳™׳•׳’׳” ׳׳©׳ ׳™׳ ׳׳× ׳׳‘׳ ׳” ׳”׳׳•׳— ג€” ׳׳’׳“׳™׳׳™׳ ׳׳× ׳”׳׳₪׳•׳¨׳™׳× ׳‘׳§׳׳ ׳“׳¨׳•׳׳” ׳”׳§׳“׳-׳׳¦׳—׳™׳×.</p>
          </div>
          <div className="blog-post">
            <h3 style={{ marginBottom: 12 }}>׳¨׳™׳§׳•׳“ ג€” ׳”׳§׳•׳¨׳₪׳•׳¡ ׳§׳׳•׳–׳•׳ ׳•׳”׳™׳¦׳™׳¨׳×׳™׳•׳×</h3>
            <p>׳¨׳™׳§׳•׳“ ׳׳—׳™׳™׳‘ ׳¡׳™׳ ׳›׳¨׳•׳ ׳‘׳™׳ ׳—׳¦׳™ ׳”׳׳•׳— ׳”׳©׳׳׳׳™ (׳§׳¦׳‘, ׳׳•׳’׳™׳§׳”) ׳׳™׳׳ ׳™ (׳™׳¦׳™׳¨׳×׳™׳•׳×, ׳×׳ ׳•׳¢׳”). ׳”׳•׳ ׳׳—׳–׳§ ׳׳× ׳”׳§׳•׳¨׳₪׳•׳¡ ׳§׳׳•׳–׳•׳ ג€” "׳”׳’׳©׳¨" ׳‘׳™׳ ׳—׳¦׳׳™ ׳”׳׳•׳—. ׳¨׳§׳“׳ ׳™׳ ׳׳§׳¦׳•׳¢׳™׳™׳ ׳׳¨׳׳™׳ ׳™׳›׳•׳׳× ׳¨׳™׳‘׳•׳™ ׳׳©׳™׳׳•׳× ׳˜׳•׳‘׳” ׳™׳•׳×׳¨, ׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™ ׳—׳–׳§ ׳™׳•׳×׳¨, ׳•׳׳£ ׳“׳—׳™׳™׳× ׳×׳’׳׳•׳ ׳˜׳•׳‘׳” ׳™׳•׳×׳¨ (׳™׳›׳•׳׳× "׳׳—׳›׳•׳×").</p>
          </div>
        </div>
      </section>

      {/* EXERCISE TYPES & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(34,197,94,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳¡׳•׳’׳™ ׳׳™׳׳•׳ ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳׳ ׳›׳ ׳׳™׳׳•׳ ׳©׳•׳•׳” ׳׳׳•׳—</h2>
          <p className="section-lead">׳׳™׳¨׳•׳‘׳™, ׳›׳•׳—, ׳’׳׳™׳©׳•׳×, ׳•-HIIT ג€” ׳›׳ ׳׳—׳“ ׳׳©׳₪׳™׳¢ ׳׳—׳¨׳× ׳¢׳ ׳”׳׳•׳—. ׳”׳ ׳” ׳”׳׳“׳¨׳™׳ ׳”׳©׳׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {[
              { type: 'Aerobic', desc: '׳¨׳™׳¦׳”, ׳©׳—׳™׳™׳”, ׳¨׳›׳™׳‘׳” ג€” ׳׳¢׳׳” BDNF, ׳–׳¨׳™׳׳× ׳“׳, ׳•׳ ׳•׳™׳¨׳•׳’׳ ׳–׳”. ׳”׳›׳™ ׳׳•׳›׳— ׳׳׳•׳—.', brain: 'BDNF ג†‘, VEGF ג†‘, IGF-1 ג†‘. Hippocampal growth. 150 min/week = optimal dose.', icon: 'נƒ' },
              { type: 'Strength Training', desc: '׳׳™׳׳•׳ ׳›׳•׳— = IGF-1 + ׳׳™׳׳׳™׳ ׳¦׳™׳”. ׳׳’׳ ׳¢׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳•׳׳—׳–׳§ ׳׳× ׳”-white matter.', brain: 'IGF-1 from muscle = neuroprotective. Myelin repair. Also = executive function boost.', icon: 'נ’×' },
              { type: 'HIIT', desc: '׳׳™׳׳•׳ ׳׳™׳ ׳˜׳¨׳•׳•׳׳™׳ = catecholamine surge + BDNF spike. ׳§׳¦׳¨ ׳•׳׳₪׳§׳˜׳™׳‘׳™.', brain: 'Brief high intensity = larger BDNF response. Time-efficient. But = more stress. Balance.', icon: 'ג¡' },
              { type: 'Coordination', desc: '׳¨׳™׳§׳•׳“, ׳™׳•׳’׳”, ׳׳•׳׳ ׳•׳™׳•׳× ׳׳—׳™׳׳” = ׳©׳™׳׳•׳‘ ׳’׳•׳£-׳׳•׳—. ׳׳—׳–׳§ ׳§׳©׳¨׳™׳ ׳¡׳™׳ ׳₪׳˜׳™׳™׳.', brain: 'Cerebellum + motor cortex + PFC. Complex movement = cognitive demand. Dual task = brain training.', icon: 'נ₪¸' },
              { type: 'Flexibility / Mobility', desc: '׳×׳ ׳•׳¢׳” ׳—׳•׳₪׳©׳™׳× = ׳©׳™׳₪׳•׳¨ proprioception. ׳”׳׳•׳— "׳™׳•׳“׳¢" ׳™׳•׳×׳¨ ׳¢׳ ׳”׳’׳•׳£.', brain: 'Proprioceptive cortex = parietal lobe. Body map = cognitive map. Flexibility = sensory enrichment.', icon: 'נ§˜' },
              { type: 'NEAT', desc: 'Non-Exercise Activity Thermogenesis ג€” ׳”׳׳™׳›׳”, ׳׳“׳¨׳’׳•׳×, ׳¢׳׳™׳“׳”. ׳’׳ ׳–׳” ׳ ׳—׳©׳‘.', brain: 'Low-grade movement = blood flow, lymphatic, glucose. Sedentary = brain fog. Move often.', icon: 'נ¶' },
            ].map((item) => (
              <div key={item.type} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.type}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COLD & HEAT EXPOSURE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳§׳•׳¨ ׳•׳—׳•׳ ׳›׳׳™׳׳•׳ ׳׳•׳—׳™</div>
          <h2 className="section-headline">׳”׳׳ ׳˜׳׳₪׳¨׳˜׳•׳¨׳” = ׳”׳׳ ׳׳•׳—׳™</h2>
          <p className="section-lead">׳—׳©׳™׳₪׳” ׳׳‘׳•׳§׳¨׳× ׳׳§׳•׳¨ ׳•׳׳—׳•׳ ׳”׳™׳ ׳׳™׳׳•׳ ׳”׳•׳¨׳׳•׳ ׳׳™ ׳©׳׳—׳–׳§ ׳׳× ׳”׳׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {[
              { exposure: 'Cold Shower', desc: '׳׳§׳׳—׳× ׳§׳¨׳” 1-3 ׳“׳§׳•׳× = ׳ ׳•׳¨׳׳“׳¨׳ ׳׳™׳ x5, ׳“׳•׳₪׳׳™׳ x2.5. ׳”׳׳•׳— "׳׳×׳¢׳•׳¨׳¨".', brain: 'Cold shock = sympathetic activation. Noradrenaline = alertness. Dopamine = mood. Lasts hours.', icon: 'נ§' },
              { exposure: 'Brown Fat Activation', desc: '׳—׳•׳ ׳’׳•׳¨׳ ׳׳©׳•׳׳ ׳—׳•׳ ׳׳©׳¨׳•׳£ ׳§׳׳•׳¨׳™׳•׳× ׳•׳׳™׳™׳¦׳¨ ׳—׳•׳. ׳©׳•׳׳ ׳—׳•׳ = ׳‘׳¨׳™׳.', brain: 'Brown adipose tissue (BAT). Cold exposure = BAT activation. Metabolic + brain benefits.', icon: 'נ”¥' },
              { exposure: 'Sauna', desc: '20 ׳“׳§׳•׳× ׳‘׳¡׳׳•׳ ׳” = HSP (׳—׳׳‘׳•׳ ׳™ ׳—׳•׳) ׳׳’׳ ׳™׳ ׳¢׳ ׳׳•׳—. ׳’׳ ׳׳©׳₪׳¨׳™׳ ׳׳¦׳‘ ׳¨׳•׳—.', brain: 'Heat shock proteins = neuroprotective. Also = growth hormone release. Cardiovascular = brain benefit.', icon: 'נ§–' },
              { exposure: 'Hormesis', desc: '׳׳—׳¥ ׳§׳ = ׳—׳™׳–׳•׳§. ׳§׳•׳¨ ׳•׳—׳•׳ = hormesis ג€” ׳”׳׳•׳— ׳׳×׳—׳–׳§ ׳׳”׳׳—׳¥.', brain: 'Hormetic stress = adaptive response. Mitochondrial biogenesis. Resilience = trained.', icon: 'ג–ן¸' },
              { exposure: 'Breathing in Cold', desc: 'Wim Hof method ג€” ׳ ׳©׳™׳׳” + ׳§׳•׳¨ = ׳©׳׳™׳˜׳” ׳¢׳¦׳‘׳™׳× ׳׳•׳˜׳•׳ ׳•׳׳™׳×.', brain: 'Voluntary influence over autonomic nervous system. Previously thought impossible. Now proven.', icon: 'נ¬ן¸' },
              { exposure: 'Safety', desc: '׳׳ ׳׳›׳ ׳׳—׳“. ׳׳‘, ׳׳—׳¥ ׳“׳, ׳”׳¨׳™׳•׳ = ׳™׳™׳¢׳•׳¥ ׳¨׳₪׳•׳׳™.', brain: 'Contraindications exist. Start gradual. Listen to body. No heroics needed.', icon: 'ג ן¸' },
            ].map((item) => (
              <div key={item.exposure} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.exposure}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '60px 24px' }}>
        <div style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center' }}>
          <div className="cta-banner">
            <h2>׳”׳©׳™׳׳•׳‘ ׳”׳׳•׳©׳׳: ׳׳™׳׳•׳ ׳’׳•׳₪׳ ׳™ + ׳׳™׳׳•׳ ׳׳•׳—׳™</h2>
            <p>׳”׳׳•׳— ׳©׳׳ ׳¦׳¨׳™׳ ׳׳× ׳©׳ ׳™׳”׳. ׳”׳×׳—׳ ׳¢׳ ׳׳©׳—׳§׳™ ׳”׳§׳•׳’׳ ׳™׳¦׳™׳” ׳©׳׳ ׳•.</p>
            <Link to="/games" className="hero-cta glow-pulse">׳”׳×׳—׳ ׳׳׳׳ ג</Link>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p style={{ color: 'white', fontSize: 16, fontWeight: 600, marginBottom: 8 }}>׳“׳¢ ג€” ׳׳§׳“׳׳™׳™׳× ׳׳™׳׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™</p>
        <p>׳›׳ ׳”׳׳™׳“׳¢ ׳׳‘׳•׳¡׳¡ ׳¢׳ ׳׳—׳§׳¨׳™׳ ׳¢׳׳™׳×׳™׳ ׳׳•׳›׳—׳™׳</p>
      </footer>
    </div>
  )
}

export default ExercisePage
