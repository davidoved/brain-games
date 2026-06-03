import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import SleepBrainBenefits from '../components/SleepBrainBenefits'
import BrainDreamJournal from '../components/BrainDreamJournal'

const FACTS = [
  { num: '7-9', label: '׳©׳¢׳•׳× ׳©׳™׳ ׳” ׳׳•׳₪׳˜׳™׳׳׳™׳•׳× ׳׳׳‘׳•׳’׳¨׳™׳', icon: 'נ˜´' },
  { num: '25%', label: '׳׳”׳©׳™׳ ׳” ׳¦׳¨׳™׳ ׳׳”׳™׳•׳× REM (׳—׳׳•׳׳•׳×)', icon: 'נ§ ' },
  { num: '40%', label: '׳™׳¨׳™׳“׳” ׳‘׳–׳™׳›׳¨׳•׳ ׳׳—׳¨׳™ ׳׳™׳׳” ׳׳׳ ׳©׳™׳ ׳”', icon: 'נ“‰' },
  { num: '700', label: '׳×׳׳™ ׳׳•׳— ׳—׳“׳©׳™׳ ׳ ׳•׳¦׳¨׳™׳ ׳‘׳׳™׳׳” ׳˜׳•׳‘', icon: 'ג¨' },
  { num: 'x10', label: '׳׳”׳™׳¨׳•׳× ׳ ׳™׳§׳•׳™ ׳¨׳¢׳׳ ׳™׳ ׳‘׳©׳™׳ ׳” ׳¢׳׳•׳§׳”', icon: 'נ§¹' },
  { num: '4-6', label: '׳׳—׳–׳•׳¨׳™ ׳©׳™׳ ׳” ׳׳׳׳™׳ ׳׳׳™׳׳” ׳׳•׳₪׳˜׳™׳׳׳™', icon: 'נ”„' },
  { num: '90 ׳“׳§׳•׳×', label: '׳׳•׳¨׳ ׳׳—׳–׳•׳¨ ׳©׳™׳ ׳” ׳׳׳•׳¦׳¢', icon: 'ג±ן¸' },
  { num: '20-40%', label: '׳©׳™׳₪׳•׳¨ ׳©׳׳™׳¨׳× ׳׳™׳“׳¢ ׳׳—׳¨׳™ ׳©׳™׳ ׳”', icon: 'נ“ˆ' },
  { num: '50%', label: '׳™׳¨׳™׳“׳” ׳‘-BDNF ׳׳—׳¨׳™ ׳׳™׳׳” ׳׳׳ ׳©׳™׳ ׳”', icon: 'נ“‰' },
  { num: '15%', label: '׳׳”׳׳•׳— ׳׳ ׳•׳§׳” ׳-radicals ׳‘׳©׳™׳ ׳”', icon: 'נ§¹' },
  { num: '3x', label: '׳¡׳™׳›׳•׳ ׳׳׳׳¦׳”׳™׳™׳׳¨ ׳¢׳ ׳—׳¡׳¨ ׳©׳™׳ ׳” ׳›׳¨׳•׳ ׳™', icon: 'ג ן¸' },
  { num: '1-2ֲ°C', label: '׳™׳¨׳™׳“׳× ׳˜׳׳₪׳¨׳˜׳•׳¨׳× ׳”׳׳•׳— ׳‘׳©׳™׳ ׳” ׳¢׳׳•׳§׳”', icon: 'נ¡ן¸' },
  { num: '95%', label: '׳׳”׳¡׳¨׳•׳˜׳•׳ ׳™׳ ׳׳™׳•׳¦׳¨ ׳‘׳׳¢׳™׳™׳ ג€” ׳׳•׳©׳₪׳¢ ׳׳©׳™׳ ׳”', icon: 'נ”¬' },
]

const TIPS = [
  { title: '׳׳•׳¨ ׳‘׳•׳§׳¨', desc: '30 ׳“׳§׳•׳× ׳©׳ ׳׳•׳¨ ׳©׳׳© ׳™׳©׳™׳¨ ׳׳™׳“ ׳¢׳ ׳”׳”׳§׳׳” ג€” ׳׳¡׳ ׳›׳¨׳ ׳׳× ׳”׳©׳¢׳•׳ ׳”׳‘׳™׳•׳׳•׳’׳™ ׳•׳׳’׳‘׳™׳¨ ׳¢׳¨׳ ׳•׳× ׳“׳¨׳ ׳׳׳˜׳•׳ ׳™׳ ׳•׳§׳•׳¨׳˜׳™׳–׳•׳.', icon: 'ג˜€ן¸' },
  { title: '׳׳׳ ׳׳¡׳›׳™׳', desc: '׳׳¡׳›׳™׳ ׳׳₪׳—׳•׳× ׳©׳¢׳” ׳׳₪׳ ׳™ ׳©׳™׳ ׳” ג€” ׳׳•׳¨ ׳›׳—׳•׳ ׳“׳•׳׳ ׳׳׳˜׳•׳ ׳™׳ ׳“׳¨׳ ׳×׳׳™ ganglion ׳¨׳’׳™׳©׳™׳ ׳׳׳•׳¨. ׳”׳׳•׳— ׳¦׳¨׳™׳ ׳¡׳™׳’׳ ׳ ׳›׳”׳” ׳›׳“׳™ ׳׳”׳™׳›׳ ׳¡ ׳׳׳¦׳‘ ׳©׳™׳ ׳”.', icon: 'נ“µ' },
  { title: '׳˜׳׳₪׳¨׳˜׳•׳¨׳” ׳ ׳׳•׳›׳”', desc: '׳—׳“׳¨ ׳§׳¨׳™׳¨ ׳‘-18-19ֲ°C ׳׳¢׳׳” ׳׳× ׳™׳™׳¦׳•׳¨ ׳”׳׳׳˜׳•׳ ׳™׳ ׳•׳׳¢׳׳™׳§ ׳׳× ׳”׳©׳™׳ ׳” ׳”׳¢׳׳•׳§׳” (N3). ׳”׳˜׳׳₪׳¨׳˜׳•׳¨׳” ׳”׳§׳¨׳” ׳׳¡׳™׳™׳¢׳× ׳׳™׳¨׳™׳“׳” ׳‘׳§׳¦׳‘ ׳”׳׳‘ ׳•׳׳¨׳’׳™׳¢׳” ׳¢׳¦׳‘׳™׳×.', icon: 'ג„ן¸' },
  { title: 'NSDR', desc: 'Non-Sleep Deep Rest ג€” ׳׳“׳™׳˜׳¦׳™׳” ׳©׳ 10-30 ׳“׳§׳•׳× ׳‘׳©׳¢׳•׳× ׳׳—׳¨ ׳”׳¦׳”׳¨׳™׳™׳ ׳׳©׳—׳–׳¨׳× ׳׳× ׳”׳׳•׳— ׳›׳׳• ׳×׳ ׳•׳׳” ׳§׳¦׳¨׳”. ׳׳₪׳—׳™׳×׳” ׳§׳•׳¨׳˜׳™׳–׳•׳ ׳•׳׳’׳‘׳™׳¨׳” ׳“׳•׳₪׳׳™׳.', icon: 'נ§˜' },
  { title: '׳©׳¢׳•׳ ׳§׳‘׳•׳¢', desc: '׳׳§׳•׳ ׳•׳׳׳›׳× ׳׳™׳©׳•׳ ׳‘׳׳•׳×׳• ׳–׳׳ ׳›׳ ׳™׳•׳ ג€” ׳’׳ ׳‘׳¡׳•׳£ ׳©׳‘׳•׳¢. ׳”׳׳•׳— ׳׳•׳”׳‘ ׳¡׳“׳¨. ׳”׳©׳¢׳•׳ ׳”׳‘׳™׳•׳׳•׳’׳™ (circadian) ׳׳×׳׳ ׳׳× ׳›׳ ׳”׳׳¢׳¨׳›׳•׳×: ׳”׳•׳¨׳׳•׳ ׳™׳, ׳˜׳׳₪׳¨׳˜׳•׳¨׳”, ׳•׳§׳•׳’׳ ׳™׳¦׳™׳”.', icon: 'ג°' },
  { title: '׳׳׳ ׳§׳₪׳׳™׳ ׳׳—׳¨׳™ 14:00', desc: '׳׳—׳¦׳™׳× ׳”׳—׳™׳™׳ ׳©׳ ׳§׳₪׳׳™׳ ׳”׳™׳ 5-6 ׳©׳¢׳•׳×. ׳¦׳¨׳™׳›׳” ׳׳׳•׳—׳¨׳× ׳“׳•׳—׳” ׳׳× ׳”׳©׳¢׳•׳ ׳”׳‘׳™׳•׳׳•׳’׳™ ׳•׳׳₪׳¨׳™׳¢׳” ׳׳©׳׳‘ REM. ׳§׳₪׳׳™׳ ׳ ׳§׳©׳¨ ׳׳§׳•׳׳˜׳ ׳™ ׳׳“׳ ׳•׳–׳™׳ ׳•׳׳•׳ ׳¢ ׳¨׳’׳™׳¢׳”.', icon: 'ג˜•' },
  { title: '׳׳’׳‘׳™׳ ׳׳׳›׳•׳”׳•׳', desc: '׳׳׳›׳•׳”׳•׳ ׳׳₪׳¨׳™׳¢ ׳׳©׳׳‘ REM ׳•׳׳₪׳—׳™׳× ׳׳× ׳׳™׳›׳•׳× ׳”׳©׳™׳ ׳” ׳”׳¢׳׳•׳§׳”. ׳׳׳¨׳•׳× ׳©׳׳׳›׳•׳”׳•׳ ׳’׳•׳¨׳ ׳׳”׳™׳¨׳“׳׳•׳× ׳׳”׳™׳¨׳”, ׳”׳•׳ ׳©׳•׳‘׳¨ ׳׳× ׳׳—׳–׳•׳¨׳™ ׳”׳©׳™׳ ׳” ׳•׳׳₪׳—׳™׳× ׳׳× ׳”׳×׳—׳“׳©׳•׳× ׳”׳׳•׳—.', icon: 'נ·' },
  { title: '׳׳•׳›׳ ׳§׳ ׳׳¢׳¨׳‘', desc: '׳׳¨׳•׳—׳” ׳›׳‘׳“׳” ׳׳₪׳ ׳™ ׳©׳™׳ ׳” ׳׳¢׳׳™׳¡׳” ׳¢׳ ׳׳¢׳¨׳›׳× ׳”׳¢׳™׳›׳•׳ ׳•׳׳¢׳׳” ׳˜׳׳₪׳¨׳˜׳•׳¨׳× ׳”׳’׳•׳£ ג€” ׳©׳ ׳™׳”׳ ׳׳₪׳¨׳™׳¢׳™׳ ׳׳©׳™׳ ׳” ׳¢׳׳•׳§׳”. ׳˜׳¨׳™׳₪׳˜׳•׳₪׳ (׳‘׳—׳׳‘, ׳“׳’׳ ׳™׳ ׳׳׳׳™׳) ׳×׳•׳׳ ׳‘׳׳׳˜׳•׳ ׳™׳.', icon: 'נ½ן¸' },
  { title: '׳׳™׳˜׳× ׳©׳™׳ ׳” = ׳©׳™׳ ׳” ׳‘׳׳‘׳“', desc: '׳”׳׳•׳— ׳׳•׳׳“ ׳‘ו…³ט”. ׳׳ ׳¢׳•׳‘׳“׳™׳ ׳‘׳׳™׳˜׳”, ׳”׳׳•׳— ׳׳§׳©׳¨ ׳׳•׳×׳” ׳׳¢׳‘׳•׳“׳” ׳•׳׳׳—׳¥. ׳”׳©׳×׳׳©׳• ׳‘׳׳™׳˜׳” ׳¨׳§ ׳׳©׳™׳ ׳” ׳•׳׳™׳ ׳˜׳™׳׳™׳•׳× ג€” ׳”׳׳•׳— ׳™׳×׳¨׳’׳ ׳׳”׳™׳¨׳“׳ ׳׳”׳¨ ׳™׳•׳×׳¨.', icon: 'נ›ן¸' },
  { title: '׳×׳ ׳•׳׳” ׳§׳¦׳¨׳” (20 ׳“׳§׳•׳×)', desc: '׳×׳ ׳•׳׳× 20 ׳“׳§׳•׳× ׳‘׳©׳¢׳•׳× 13:00-15:00 ׳׳’׳‘׳™׳¨׳” ׳¢׳¨׳ ׳•׳×, ׳–׳™׳›׳¨׳•׳ ׳•׳™׳¦׳™׳¨׳×׳™׳•׳×. ׳™׳•׳×׳¨ ׳-30 ׳“׳§׳•׳× ׳¢׳׳•׳ ׳׳”׳•׳‘׳™׳ ׳"׳×׳§׳™׳¢׳•׳× ׳©׳™׳ ׳”" (sleep inertia).', icon: 'נ’₪' },
  { title: '׳׳’׳ ׳–׳™׳•׳ ׳׳¢׳¨׳‘', desc: '׳׳’׳ ׳–׳™׳•׳ L-threonate ׳—׳•׳“׳¨ ׳׳׳•׳— ׳•׳׳’׳‘׳™׳¨ GABA. ׳׳¡׳™׳™׳¢ ׳‘׳”׳™׳¨׳“׳׳•׳× ׳•׳‘׳©׳™׳ ׳” ׳¢׳׳•׳§׳” ׳™׳•׳×׳¨. ׳׳§׳•׳¨׳•׳×: ׳©׳§׳“׳™׳, ׳×׳¨׳“, ׳׳‘׳•׳§׳“׳•, ׳׳• ׳×׳•׳¡׳£.', icon: 'נ§‚' },
  { title: '׳—׳“׳¨ ׳—׳©׳•׳ ׳׳•׳—׳׳˜', desc: '׳׳₪׳™׳׳• ׳ ׳•׳¨׳™׳× LED ׳§׳˜׳ ׳” ׳׳₪׳—׳™׳×׳” ׳׳׳˜׳•׳ ׳™׳ ׳‘-50%. ׳”׳©׳×׳׳©׳• ׳‘׳׳¡׳›׳× ׳¢׳™׳ ׳™׳™׳ ׳׳• ׳”׳¡׳™׳¨׳• ׳›׳ ׳׳§׳•׳¨ ׳׳•׳¨ ׳׳”׳—׳“׳¨. ׳”׳׳•׳— ׳¨׳’׳™׳© ׳׳׳•׳¨ ׳׳₪׳™׳׳• ׳“׳¨׳ ׳”׳¢׳₪׳¢׳₪׳™׳™׳.', icon: 'נ‘' },
  { title: '׳©׳׳ ׳׳‘׳ ׳“׳¨', desc: '׳¨׳™׳— ׳׳‘׳ ׳“׳¨ ׳׳₪׳—׳™׳× ׳§׳¦׳‘ ׳׳‘ ׳•׳׳—׳¥ ׳“׳, ׳•׳׳¢׳׳” ׳׳× ׳׳™׳›׳•׳× ׳”׳©׳™׳ ׳” ׳”׳¢׳׳•׳§׳”. ׳׳—׳§׳¨׳™׳ ׳׳¨׳׳™׳ ׳©׳¨׳™׳— ׳׳‘׳ ׳“׳¨ ׳׳©׳₪׳¨ ׳’׳ ׳׳× ׳–׳™׳›׳¨׳•׳ ׳”׳¢׳‘׳•׳“׳” ׳׳׳—׳¨׳×.', icon: 'נ¸' },
  { title: '׳›׳¨׳•׳׳•׳×׳•׳׳₪׳™׳”', desc: '׳”׳¡׳™׳ ׳×׳–׳” ׳©׳ ׳׳׳˜׳•׳ ׳™׳ ׳׳•׳₪׳¢׳׳× ׳¢׳ ׳™׳“׳™ ׳’׳׳™ ׳׳•׳¨ ׳‘׳¦׳‘׳¢ ׳׳“׳•׳ (׳׳•׳¨ ׳©׳׳© ׳‘׳¢׳¨׳‘). ׳¦׳₪׳™׳™׳” ׳‘׳©׳§׳™׳¢׳” ׳׳›׳™׳ ׳” ׳׳× ׳”׳׳•׳— ׳׳©׳™׳ ׳” ג€” ׳׳ ׳¨׳§ ׳¨׳•׳׳ ׳˜׳™׳§׳”.', icon: 'נ…' },
]

const VIDEOS = [
  { id: 'WtGRY3bk6_E', title: '׳©׳™׳ ׳” ׳”׳™׳ ׳”׳×׳¨׳•׳₪׳” ׳”׳—׳–׳§׳” ׳‘׳™׳•׳×׳¨ ׳©׳׳', speaker: '׳“"׳¨ ׳׳׳˜ ׳•׳•׳§׳¨', duration: '19:18' },
  { id: 'v19waDweHo4', title: '׳׳™׳ ׳׳©׳₪׳¨ ׳׳× ׳”׳©׳™׳ ׳” ׳©׳׳ ג€” ׳׳“׳¢ ׳׳׳', speaker: '׳“"׳¨ ׳׳ ׳“׳¨׳• ׳™׳•׳‘׳¨׳׳', duration: '1:31:00' },
]

function SleepPage() {
  return (
    <div>
      <section className="hero" style={{ minHeight: '55vh', padding: '140px 24px 60px', position: 'relative', overflow: 'hidden' }}>
        <BrainNetwork />
        <div className="aurora-bg" />
        <div className="floating-orb orb-1" />

        <h1 style={{ position: 'relative', zIndex: 2 }}>
          <span className="hero-line1" style={{ fontSize: 'clamp(32px, 5vw, 60px)' }}>׳©׳™׳ ׳” &</span>
          <span className="hero-line2 shimmer-text neon-glow" style={{ fontSize: 'clamp(40px, 7vw, 84px)' }}>׳׳•׳—</span>
        </h1>
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          ׳”׳©׳™׳ ׳” ׳”׳™׳ ׳”׳›׳׳™ ׳”׳—׳–׳§ ׳‘׳™׳•׳×׳¨ ׳׳©׳™׳₪׳•׳¨ ׳׳•׳—׳™ ג€” ׳–׳™׳›׳¨׳•׳, ׳™׳¦׳™׳¨׳×׳™׳•׳×, ׳׳¦׳‘ ׳¨׳•׳—, ׳•׳׳₪׳™׳׳• ׳׳¢׳¨׳›׳× ׳—׳™׳¡׳•׳ ׳™׳×.
          ׳›׳ ׳©׳¢׳× ׳©׳™׳ ׳” ׳—׳¡׳¨׳” ׳₪׳•׳’׳¢׳× ׳‘׳™׳›׳•׳׳× ׳”׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳× ׳©׳׳.
        </p>
      </section>

      {/* Stats */}
      <section style={{ padding: '0 24px 60px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16 }}>
          {FACTS.map((f) => (
            <div key={f.label} className="glass-premium hover-lift" style={{ borderRadius: 20, padding: 24, textAlign: 'center' }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>{f.icon}</div>
              <div className="shimmer-text" style={{ fontSize: 28, fontWeight: 800, marginBottom: 4, background: 'linear-gradient(135deg, #2ec4b6, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{f.num}</div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{f.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Science */}
      <section style={{ padding: '60px 24px', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div className="section-label">׳׳“׳¢ ׳”׳©׳™׳ ׳”</div>
          <h2 className="section-headline" style={{ marginBottom: 32 }}>׳׳׳” ׳”׳׳•׳— ׳–׳§׳•׳§ ׳׳©׳™׳ ׳”</h2>

          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>׳׳¢׳¨׳›׳× glymphatic ג€” ׳”׳ ׳™׳§׳™׳•׳ ׳”׳׳™׳׳™</h3>
            <p>׳‘׳׳”׳׳ ׳”׳©׳™׳ ׳” ׳”׳¢׳׳•׳§׳”, ׳”׳׳•׳— ׳׳₪׳¢׳™׳ ׳׳¢׳¨׳›׳× ׳ ׳™׳§׳•׳– ׳׳™׳•׳—׳“׳× (glymphatic system) ׳©׳׳ ׳§׳” ׳¨׳¢׳׳ ׳™׳ ׳•׳—׳׳‘׳•׳ ׳™׳ ׳׳™׳•׳×׳¨׳™׳ ג€” ׳›׳•׳׳ beta-amyloid, ׳©׳”׳¦׳˜׳‘׳¨׳•׳×׳• ׳§׳©׳•׳¨׳” ׳׳׳׳¦׳”׳™׳™׳׳¨. ׳”׳׳—׳§׳¨ ׳©׳ Maiken Nedergaard ׳-2012 ׳—׳©׳£ ׳©׳”׳׳•׳— ׳׳×׳ ׳§׳” ׳₪׳™ 10 ׳׳”׳¨ ׳™׳•׳×׳¨ ׳‘׳–׳׳ ׳©׳™׳ ׳”.</p>
          </div>

          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>׳§׳•׳ ׳¡׳•׳׳™׳“׳¦׳™׳” ׳©׳ ׳–׳™׳›׳¨׳•׳</h3>
            <p>׳‘׳©׳™׳ ׳× REM (׳”׳©׳׳‘ ׳©׳‘׳• ׳׳ ׳—׳ ׳• ׳—׳•׳׳׳™׳), ׳”׳׳•׳— ׳׳¢׳‘׳™׳¨ ׳׳™׳“׳¢ ׳׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ (׳–׳™׳›׳¨׳•׳ ׳׳˜׳•׳•׳— ׳§׳¦׳¨) ׳׳§׳•׳¨׳˜׳§׳¡ (׳–׳™׳›׳¨׳•׳ ׳׳˜׳•׳•׳— ׳׳¨׳•׳). ׳׳—׳§׳¨׳™׳ ׳׳¨׳׳™׳ ׳©׳©׳™׳ ׳” ׳׳׳—׳¨ ׳׳׳™׳“׳” ׳׳©׳₪׳¨׳× ׳©׳׳™׳¨׳× ׳׳™׳“׳¢ ׳‘-20-40%.</p>
          </div>

          <div className="blog-post">
            <h3 style={{ marginBottom: 12 }}>׳ ׳™׳•׳¨׳•׳’׳ ׳–׳” ג€” ׳×׳׳™׳ ׳—׳“׳©׳™׳ ׳‘׳׳™׳׳”</h3>
            <p>׳׳—׳§׳¨׳™׳ ׳¢׳ ׳‘׳¢׳׳™ ׳—׳™׳™׳ ׳׳¨׳׳™׳ ׳©׳©׳™׳ ׳” ׳׳¡׳™׳™׳¢׳× ׳׳™׳™׳¦׳•׳¨ ׳×׳׳™ ׳¢׳¦׳‘ ׳—׳“׳©׳™׳ ׳‘׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ג€” ׳׳–׳•׳¨ ׳”׳–׳™׳›׳¨׳•׳. ׳׳ ׳©׳™׳ ׳©׳™׳©׳ ׳™׳ 7-9 ׳©׳¢׳•׳× ׳׳¨׳׳™׳ ׳§׳©׳™׳¨׳•׳× ׳¡׳™׳ ׳₪׳˜׳™׳× ׳—׳–׳§׳” ׳™׳•׳×׳¨ ׳‘׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳‘׳”׳“׳׳™׳•׳× fMRI.</p>
          </div>
        </div>
      </section>

      {/* Tips */}
      <section style={{ padding: '60px 24px', background: 'linear-gradient(180deg, rgba(15,23,42,0.3) 0%, transparent 100%)' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="section-label">׳₪׳¨׳•׳˜׳•׳§׳•׳׳™׳ ׳׳¢׳©׳™׳™׳</div>
            <h2 className="section-headline">׳׳™׳ ׳׳©׳₪׳¨ ׳׳× ׳”׳©׳™׳ ׳” ׳”׳׳™׳׳”</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
            {TIPS.map((t) => (
              <div key={t.title} className="card-glow-hover" style={{ padding: 28, borderRadius: 20, border: '1px solid var(--border)', background: 'var(--surface)' }}>
                <div style={{ fontSize: 32, marginBottom: 12 }}>{t.icon}</div>
                <h4 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>{t.title}</h4>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SLEEP STAGES DEEP DIVE */}
      <section style={{ padding: '60px 24px', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="section-label">׳©׳׳‘׳™ ׳©׳™׳ ׳”</div>
            <h2 className="section-headline">׳׳” ׳§׳•׳¨׳” ׳‘׳׳•׳— ׳‘׳›׳ ׳©׳׳‘ ׳©׳™׳ ׳”</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
            {[
              { stage: 'N1 ג€” ׳”׳¨׳“׳׳•׳×', dur: '1-7 ׳“׳§׳•׳×', desc: '׳׳¢׳‘׳¨ ׳׳¢׳¨׳ ׳•׳× ׳׳©׳™׳ ׳”. ׳’׳׳™ ׳×׳˜׳ ׳׳×׳—׳™׳׳™׳ ׳׳”׳•׳₪׳™׳¢. ׳”׳׳•׳— ׳¢׳“׳™׳™׳ ׳׳•׳“׳¢ ׳׳¡׳‘׳™׳‘׳”. ׳©׳—׳¨׳•׳¨ ׳©׳ ׳׳׳˜׳•׳ ׳™׳ ׳’׳•׳‘׳”.', color: '#6366f1' },
              { stage: 'N2 ג€” ׳©׳™׳ ׳” ׳§׳׳”', dur: '10-25 ׳“׳§׳•׳×', desc: '60% ׳׳”׳©׳™׳ ׳”. ׳’׳׳™ ׳©׳™׳ ׳” ׳¢׳¦׳׳™׳™׳ (sleep spindles) ׳•-K-complexes ׳׳¡׳ ׳ ׳™׳ ׳¨׳¢׳©׳™׳ ׳—׳™׳¦׳•׳ ׳™׳™׳ ׳•׳׳’׳ ׳™׳ ׳¢׳ ׳”׳©׳™׳ ׳”. ׳”׳׳•׳— ׳׳×׳—׳™׳ ׳׳©׳—׳–׳¨ ׳–׳™׳›׳¨׳•׳ ׳•׳×.', color: '#8b5cf6' },
              { stage: 'N3 ג€” ׳©׳™׳ ׳” ׳¢׳׳•׳§׳”', dur: '20-40 ׳“׳§׳•׳×', desc: '׳’׳׳™ ׳“׳׳×׳ ׳׳™׳˜׳™׳™׳ ׳•׳¢׳׳•׳§׳™׳. ׳׳¢׳¨׳›׳× ׳”-glymphatic ׳׳ ׳§׳” ׳¨׳¢׳׳ ׳™׳ (׳‘׳˜׳-׳׳׳™׳׳•׳׳™׳“, ׳˜׳׳•). ׳©׳—׳¨׳•׳¨ ׳”׳•׳¨׳׳•׳ ׳”׳’׳“׳™׳׳” (HGH) ג€” ׳—׳™׳•׳ ׳™ ׳׳×׳™׳§׳•׳ tissues.', color: '#3b82f6' },
              { stage: 'REM ג€” ׳—׳׳•׳׳•׳×', dur: '10-60 ׳“׳§׳•׳×', desc: '׳₪׳¢׳™׳׳•׳× ׳׳•׳—׳™׳× ׳“׳•׳׳” ׳׳¢׳¨׳ ׳•׳×. ׳’׳׳™ ׳’׳׳ ׳“׳•׳׳™׳ ׳ ׳˜׳™׳™׳. ׳§׳•׳ ׳¡׳•׳׳™׳“׳¦׳™׳” ׳©׳ ׳–׳™׳›׳¨׳•׳ declarative ג€” ׳”׳¢׳‘׳¨׳” ׳׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳׳§׳•׳¨׳˜׳§׳¡. ׳—׳׳•׳׳•׳× ׳׳¢׳•׳‘׳“׳™׳ ׳¨׳’׳©׳•׳×.', color: '#ec4899' },
            ].map((s) => (
              <div key={s.stage} className="glass-premium hover-lift" style={{ padding: 28, borderRadius: 20, borderTop: `4px solid ${s.color}` }}>
                <h4 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4, color: s.color }}>{s.stage}</h4>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 10 }}>{s.dur}</div>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEMORY & SLEEP */}
      <section style={{ padding: '60px 24px', background: 'linear-gradient(180deg, rgba(15,23,42,0.3) 0%, transparent 100%)' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div className="section-label">׳–׳™׳›׳¨׳•׳ ׳•׳©׳™׳ ׳”</div>
          <h2 className="section-headline" style={{ marginBottom: 32 }}>׳׳™׳ ׳”׳©׳™׳ ׳” ׳׳—׳–׳§׳× ׳׳× ׳”׳–׳™׳›׳¨׳•׳</h2>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>׳§׳•׳ ׳¡׳•׳׳™׳“׳¦׳™׳” ׳“׳•-׳©׳׳‘׳™׳×</h3>
            <p>׳‘׳׳”׳׳ ׳”׳©׳™׳ ׳” ׳”׳¢׳׳•׳§׳” (N3), ׳–׳™׳›׳¨׳•׳ ׳•׳× ׳—׳“׳©׳™׳ ׳׳•׳¢׳‘׳¨׳™׳ ׳׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ (׳׳—׳¡׳ ׳–׳׳ ׳™) ׳׳§׳•׳¨׳˜׳§׳¡ (׳׳¨׳›׳™׳•׳ ׳׳˜׳•׳•׳— ׳׳¨׳•׳). ׳‘׳©׳׳‘ REM, ׳”׳׳•׳— ׳׳—׳‘׳¨ ׳‘׳™׳ ׳–׳™׳›׳¨׳•׳ ׳•׳× ׳©׳•׳ ׳™׳ ג€” ׳™׳•׳¦׳¨ "׳×׳•׳‘׳ ׳•׳×" ׳•׳₪׳×׳¨׳•׳ ׳•׳× ׳™׳¦׳™׳¨׳×׳™׳™׳. ׳׳—׳§׳¨׳™׳ ׳׳¨׳׳™׳ ׳©׳׳ ׳©׳™׳ ׳©׳™׳©׳ ׳• ׳׳™׳׳” ׳׳—׳¨׳™ ׳׳׳™׳“׳” ׳–׳›׳¨׳• 20-40% ׳™׳•׳×׳¨ ׳׳׳™ ׳©׳׳ ׳™׳©׳ ׳•.</p>
          </div>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳•׳©׳™׳ ׳× REM</h3>
            <p>׳‘׳©׳׳‘ REM, ׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ "׳׳ ׳’׳" ׳©׳•׳‘ ׳׳× ׳”׳—׳•׳•׳™׳•׳× ׳©׳ ׳”׳™׳•׳ ג€” ׳‘׳§׳¦׳‘׳™׳ ׳—׳©׳׳׳™׳™׳ ׳׳”׳™׳¨׳™׳ (ripples). ׳”׳§׳•׳¨׳˜׳§׳¡ "׳׳§׳©׳™׳‘" ׳•׳©׳•׳׳¨ ׳׳× ׳”׳׳™׳“׳¢. ׳׳—׳§׳¨׳™ fMRI ׳׳¨׳׳™׳ ׳©׳§׳©׳¨׳™׳•׳× ׳‘׳™׳ ׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳׳§׳•׳¨׳˜׳§׳¡ ׳׳•׳’׳‘׳¨׳× ׳׳—׳¨׳™ ׳©׳™׳ ׳” ׳˜׳•׳‘׳” ג€” ׳•׳₪׳•׳—׳×׳× ׳׳—׳¨׳™ ׳׳—׳¡׳•׳¨ ׳‘׳©׳™׳ ׳”.</p>
          </div>
          <div className="blog-post">
            <h3 style={{ marginBottom: 12 }}>׳׳—׳™׳§׳× ׳–׳™׳›׳¨׳•׳ ׳•׳× ג€” ׳›׳, ׳–׳” ׳—׳™׳•׳‘׳™</h3>
            <p>׳”׳׳•׳— ׳׳ ׳¨׳§ ׳©׳•׳׳¨ ׳–׳™׳›׳¨׳•׳ ׳•׳× ׳‘׳©׳™׳ ׳” ג€” ׳”׳•׳ ׳’׳ ׳׳•׳—׳§ ׳—׳׳§ ׳׳”׳. ׳–׳™׳›׳¨׳•׳ ׳•׳× ׳׳ ׳¨׳׳•׳•׳ ׳˜׳™׳™׳ ׳׳• ׳˜׳¨׳׳•׳׳˜׳™׳™׳ ׳ ׳—׳׳©׳™׳ ׳›׳“׳™ ׳׳₪׳ ׳•׳× ׳׳§׳•׳. ׳׳—׳§׳¨׳™׳ ׳׳¨׳׳™׳ ׳©׳—׳¡׳¨ ׳‘׳©׳™׳ ׳× REM ׳׳•׳‘׳™׳ ׳"׳¢׳•׳׳¡ ׳–׳™׳›׳¨׳•׳" ג€” ׳§׳•׳©׳™ ׳׳”׳‘׳“׳™׳ ׳‘׳™׳ ׳–׳™׳›׳¨׳•׳ ׳•׳× ׳—׳©׳•׳‘׳™׳ ׳׳©׳•׳׳™׳™׳.</p>
          </div>
        </div>
      </section>

      {/* CIRCADIAN RHYTHM */}
      <section style={{ padding: '60px 24px', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div className="section-label" style={{ textAlign: 'center' }}>׳׳§׳¦׳‘ ׳¦׳™׳¨׳§׳“׳™</div>
          <h2 className="section-headline" style={{ textAlign: 'center', marginBottom: 32 }}>׳”׳©׳¢׳•׳ ׳”׳‘׳™׳•׳׳•׳’׳™ ׳©׳ ׳”׳׳•׳—</h2>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>׳”Suprachiasmatic Nucleus ג€” ׳”׳׳˜׳•׳׳ ׳‘׳¢׳׳™׳™׳”</h3>
            <p>׳‘׳”׳™׳₪׳•׳×׳׳׳•׳¡ ׳™׳© ׳׳–׳•׳¨ ׳–׳¢׳™׳¨ ׳‘׳’׳•׳“׳ ׳’׳¨׳’׳™׳¨ ׳׳•׳¨׳– ג€” ׳”-SCN (Suprachiasmatic Nucleus). ׳–׳”׳• "׳©׳¢׳•׳ ׳”׳¨׳׳” ׳”׳׳¨׳›׳–׳™" ׳©׳ ׳”׳’׳•׳£. ׳”׳•׳ ׳׳§׳‘׳ ׳׳•׳×׳•׳× ׳׳•׳¨ ׳™׳©׳™׳¨ ׳׳”׳¨׳©׳×׳™׳™׳” (retina) ׳•׳׳¡׳ ׳›׳¨׳ ׳׳× ׳›׳ ׳©׳׳¨ ׳”׳©׳¢׳•׳ ׳™׳ ׳‘׳’׳•׳£: ׳˜׳׳₪׳¨׳˜׳•׳¨׳”, ׳”׳•׳¨׳׳•׳ ׳™׳, ׳׳˜׳‘׳•׳׳™׳–׳, ׳•׳§׳•׳’׳ ׳™׳¦׳™׳”. ׳-SCN ׳™׳© ׳׳—׳–׳•׳¨ ׳׳©׳׳• ׳©׳ ׳›-24.2 ׳©׳¢׳•׳× ג€” ׳•׳”׳׳•׳¨ ׳”׳‘׳•׳§׳¨ "׳׳×׳§׳" ׳׳•׳×׳• ׳-24 ׳©׳¢׳•׳× ׳׳“׳•׳™׳§׳•׳×.</p>
          </div>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>׳›׳¨׳•׳ ׳•׳˜׳™׳₪ ג€” ׳׳×׳” "׳¢׳•׳¨׳‘" ׳׳• "׳™׳ ׳©׳•׳£"?</h3>
            <p>׳׳›׳ ׳׳“׳ ׳™׳© "׳›׳¨׳•׳ ׳•׳˜׳™׳₪" ג€” ׳ ׳˜׳™׳™׳” ׳’׳ ׳˜׳™׳× ׳׳¢׳™׳¨׳ ׳•׳× ׳‘׳©׳¢׳•׳× ׳׳¡׳•׳™׳׳•׳×. ׳¢׳•׳¨׳‘׳™׳ (Morning Larks) ׳׳’׳™׳¢׳™׳ ׳׳©׳™׳ ׳¢׳™׳¨׳ ׳•׳× ׳‘׳‘׳•׳§׳¨; ׳™׳ ׳©׳•׳₪׳™׳ (Night Owls) ׳‘׳©׳¢׳•׳× ׳”׳¢׳¨׳‘. ׳׳—׳§׳¨׳™׳ ׳׳¨׳׳™׳ ׳©׳™׳ ׳©׳•׳₪׳™׳ ׳ ׳׳¦׳׳™׳ ׳‘׳¡׳™׳›׳•׳ ׳’׳‘׳•׳” ׳™׳•׳×׳¨ ׳׳“׳™׳›׳׳•׳ ׳•׳׳—׳׳•׳× ׳׳‘ ג€” ׳׳ ׳‘׳’׳׳ ׳”׳©׳¢׳•׳× ׳¢׳¦׳׳, ׳׳׳ ׳‘׳’׳׳ "׳׳—׳¡׳•׳¨ ׳—׳‘׳¨׳×׳™" (social jetlag) ג€” ׳”׳׳¨׳—׳§ ׳‘׳™׳ ׳©׳¢׳•׳ ׳”׳‘׳™׳•׳׳•׳’׳™ ׳׳©׳¢׳•׳ ׳”׳—׳‘׳¨׳×׳™. ׳”׳₪׳×׳¨׳•׳: ׳”׳×׳׳ ׳׳× ׳”׳©׳¢׳•׳× ׳”׳—׳‘׳¨׳×׳™׳•׳× ׳›׳›׳ ׳”׳׳₪׳©׳¨ ׳׳›׳¨׳•׳ ׳•׳˜׳™׳₪ ׳©׳׳.</p>
          </div>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>׳׳׳˜׳•׳ ׳™׳ ׳•׳§׳•׳¨׳˜׳™׳–׳•׳ ג€” ׳©׳ ׳™ ׳”׳•׳¨׳׳•׳ ׳™ ׳”׳–׳׳</h3>
            <p>׳׳׳˜׳•׳ ׳™׳ ׳׳©׳×׳—׳¨׳¨ ׳›׳©׳—׳©׳ (׳׳‘׳׳•׳˜׳× ׳”׳׳¦׳˜׳¨׳•׳‘׳) ׳•׳׳›׳™׳ ׳׳× ׳”׳’׳•׳£ ׳׳©׳™׳ ׳”. ׳§׳•׳¨׳˜׳™׳–׳•׳ ׳¢׳•׳׳” ׳‘׳‘׳•׳§׳¨ (׳§׳•׳¨׳˜׳™׳–׳•׳ ׳׳•׳•׳§׳™׳ ׳’ ׳¨׳¡׳₪׳•׳ ׳¡ ג€” CAR) ׳•׳׳›׳™׳ ׳׳× ׳”׳’׳•׳£ ׳׳¢׳¨׳ ׳•׳×. ׳©׳ ׳™ ׳”׳•׳¨׳׳•׳ ׳™׳ ׳׳׳” ׳‘׳™׳—׳“ ׳™׳•׳¦׳¨׳™׳ ׳׳× ׳”׳׳¨׳™׳ ׳” ׳©׳ ׳¢׳¨׳ ׳•׳× ׳׳׳•׳¨׳ ׳”׳™׳•׳: ׳¢׳¨׳ ׳•׳× ׳’׳‘׳•׳”׳” ׳‘׳‘׳•׳§׳¨, ׳™׳¨׳™׳“׳” ׳׳—׳¨ ׳”׳¦׳”׳¨׳™׳™׳, ׳•׳¢׳™׳™׳₪׳•׳× ׳‘׳¢׳¨׳‘. ׳”׳₪׳¨׳¢׳” ׳‘׳׳—׳“ ׳׳”׳ (׳׳׳©׳ ׳׳•׳¨ ׳›׳—׳•׳ ׳‘׳׳™׳׳”) ׳©׳•׳‘׳¨׳× ׳׳× ׳”׳©׳׳.</p>
          </div>
          <div className="blog-post">
            <h3 style={{ marginBottom: 12 }}>׳˜׳™׳₪׳™׳ ׳׳¡׳™׳ ׳›׳¨׳•׳ ׳”׳©׳¢׳•׳</h3>
            <p>1. ׳—׳©׳™׳₪׳” ׳׳׳•׳¨ ׳©׳׳© ׳™׳©׳™׳¨ ׳‘׳×׳•׳ 30 ׳“׳§׳•׳× ׳׳”׳”׳§׳׳” ג€” ׳׳›׳‘׳” ׳׳× ׳”׳׳׳˜׳•׳ ׳™׳ ׳•׳׳¢׳׳” ׳§׳•׳¨׳˜׳™׳–׳•׳. 2. ׳׳•׳›׳ ׳§׳‘׳•׳¢ ׳‘׳©׳¢׳•׳× ׳§׳‘׳•׳¢׳•׳× ג€” ׳׳¢׳¨׳›׳× ׳”׳¢׳™׳›׳•׳ ׳’׳ ׳›׳ ׳׳¡׳•׳ ׳›׳¨׳ ׳×. 3. ׳”׳×׳׳׳ ׳‘׳©׳¢׳” ׳§׳‘׳•׳¢׳” ג€” ׳׳™׳׳•׳ ׳׳׳•׳—׳¨ ׳׳¢׳׳” ׳˜׳׳₪׳¨׳˜׳•׳¨׳” ׳•׳׳₪׳¨׳™׳¢ ׳׳”׳™׳¨׳“׳׳•׳×. 4. ׳”׳™׳׳ ׳¢ ׳׳׳•׳¨ ׳›׳—׳•׳ ׳׳—׳¨׳™ 21:00 ג€” ׳׳©׳×׳׳© ׳‘-modes ׳—׳׳™׳ ׳‘׳׳¡׳›׳™׳. 5. ׳§׳•׳ ׳‘׳׳•׳×׳” ׳©׳¢׳” ׳›׳ ׳™׳•׳ ג€” ׳’׳ ׳‘׳¡׳•׳₪׳™ ׳©׳‘׳•׳¢. ׳”׳¡׳“׳™׳¨׳•׳× ׳—׳–׳§׳” ׳™׳•׳×׳¨ ׳׳›׳׳•׳× ׳”׳©׳™׳ ׳”.</p>
          </div>
        </div>
      </section>

      {/* Videos */}
      <section style={{ padding: '60px 24px', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="section-label">׳¡׳¨׳˜׳•׳ ׳™׳ ׳׳•׳׳׳¦׳™׳</div>
            <h2 className="section-headline">׳”׳¨׳¦׳׳•׳× ׳¢׳ ׳©׳™׳ ׳” ׳•׳׳•׳—</h2>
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
          <div className="section-label" style={{ textAlign: 'center' }}>׳”׳™׳’׳™׳™׳ ׳× ׳©׳™׳ ׳”</div>
          <h2 className="section-headline" style={{ textAlign: 'center', marginBottom: 32 }}>׳₪׳¨׳•׳˜׳•׳§׳•׳ 10-3-2-1 ׳׳©׳™׳ ׳” ׳׳™׳˜׳‘׳™׳×</h2>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>10 ׳©׳¢׳•׳× ׳׳₪׳ ׳™ ׳©׳™׳ ׳” ג€” ׳׳™׳ ׳§׳₪׳׳™׳</h3>
            <p>׳§׳₪׳׳™׳ ׳ ׳©׳׳¨ ׳‘׳’׳•׳£ ׳¢׳“ 10 ׳©׳¢׳•׳×. ׳׳₪׳™׳׳• ׳›׳•׳¡ ׳׳—׳× ׳׳—׳¨ ׳”׳¦׳”׳¨׳™׳™׳ ׳™׳›׳•׳׳” ׳׳“׳—׳•׳× ׳׳× ׳›׳ ׳™׳¡׳× ׳”׳©׳™׳ ׳” ׳”׳¢׳׳•׳§׳” ׳‘-40 ׳“׳§׳•׳×. ׳”׳§׳₪׳׳™׳ ׳—׳•׳¡׳ ׳§׳•׳׳˜׳ ׳™ ׳׳“׳ ׳•׳–׳™׳ ג€” ׳”׳׳•׳׳™׳ ׳©׳׳›׳™׳ ׳׳× ׳”׳’׳•׳£ ׳׳©׳™׳ ׳”. ׳”׳₪׳×׳¨׳•׳: ׳§׳₪׳׳™׳ ׳¨׳§ ׳¢׳“ 12:00 (׳׳• 14:00 ׳׳›׳ ׳”׳™׳•׳×׳¨).</p>
          </div>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>3 ׳©׳¢׳•׳× ׳׳₪׳ ׳™ ׳©׳™׳ ׳” ג€” ׳׳™׳ ׳׳¨׳•׳—׳•׳× ׳›׳‘׳“׳•׳×</h3>
            <p>׳׳¨׳•׳—׳” ׳›׳‘׳“׳” ׳׳¢׳׳” ׳׳× ׳”׳˜׳׳₪׳¨׳˜׳•׳¨׳” ׳”׳’׳•׳₪׳™׳× ׳•׳׳₪׳¢׳™׳׳” ׳׳× ׳׳¢׳¨׳›׳× ׳”׳¢׳™׳›׳•׳ ג€” ׳©׳×׳™ ׳×׳”׳׳™׳›׳™׳ ׳©׳׳₪׳¨׳™׳¢׳™׳ ׳׳”׳™׳¨׳“׳׳•׳×. ׳‘׳׳™׳•׳—׳“ ׳©׳•׳׳ ׳™׳ ׳•׳¡׳•׳›׳¨׳™׳ ׳’׳‘׳•׳”׳™׳. ׳׳ ׳¨׳¢׳‘׳™׳ ג€” ׳׳›׳•׳ ׳׳©׳”׳• ׳§׳: ׳‘׳ ׳ ׳”, ׳™׳•׳’׳•׳¨׳˜, ׳׳• ׳©׳§׳“׳™׳. ׳”׳˜׳¨׳™׳₪׳˜׳•׳₪׳ ׳‘׳‘׳ ׳ ׳” ׳׳¡׳™׳™׳¢ ׳׳™׳™׳¦׳•׳¨ ׳׳׳˜׳•׳ ׳™׳.</p>
          </div>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>2 ׳©׳¢׳•׳× ׳׳₪׳ ׳™ ׳©׳™׳ ׳” ג€” ׳׳™׳ ׳¢׳‘׳•׳“׳” ׳׳ ׳˜׳׳™׳×</h3>
            <p>׳¢׳‘׳•׳“׳” ׳׳ ׳˜׳׳™׳× ׳׳₪׳¢׳™׳׳” ׳׳× ׳”-PFC ׳•׳׳¢׳׳” ׳§׳•׳¨׳˜׳™׳–׳•׳. ׳”׳׳•׳— ׳¦׳¨׳™׳ ׳–׳׳ "׳׳¨׳“׳× ׳׳”׳’׳–". ׳”׳×׳—׳™׳׳• ׳¨׳™׳˜׳•׳׳ ׳׳¢׳‘׳¨: ׳׳§׳׳—׳× ׳—׳׳” (׳׳•׳¨׳™׳“׳” ׳˜׳׳₪׳¨׳˜׳•׳¨׳” ׳׳—׳¨׳™׳”), ׳§׳¨׳™׳׳” ׳§׳׳”, ׳׳• ׳ ׳©׳™׳׳•׳×. ׳”׳׳•׳— ׳¦׳¨׳™׳ ׳׳“׳¢׳× ׳©"׳”׳™׳•׳ ׳ ׳’׳׳¨".</p>
          </div>
          <div className="blog-post">
            <h3 style={{ marginBottom: 12 }}>1 ׳©׳¢׳” ׳׳₪׳ ׳™ ׳©׳™׳ ׳” ג€” ׳׳™׳ ׳׳¡׳›׳™׳</h3>
            <p>׳׳•׳¨ ׳›׳—׳•׳ (460-480 ׳ ׳ ׳•׳׳˜׳¨) ׳׳“׳›׳ ׳׳× ׳”׳₪׳¨׳©׳× ׳”׳׳׳˜׳•׳ ׳™׳ ׳‘-50%. ׳”׳׳•׳— ׳׳₪׳¨׳© ׳׳•׳¨ ׳›׳—׳•׳ ׳›"׳™׳•׳" ג€” ׳•׳׳¢׳›׳‘ ׳׳× ׳”׳©׳™׳ ׳”. ׳₪׳×׳¨׳•׳ ׳•׳×: ׳׳©׳§׳₪׳™ ׳›׳—׳•׳-׳׳¡׳ ׳, ׳׳¦׳‘׳™ ׳—׳•׳ ׳‘׳׳¡׳›׳™׳, ׳׳• ג€” ׳”׳›׳™ ׳˜׳•׳‘ ג€” ׳׳”׳ ׳™׳— ׳׳× ׳”׳˜׳׳₪׳•׳ ׳׳—׳•׳¥ ׳׳—׳“׳¨. ׳§׳— ׳¡׳₪׳¨.</p>
          </div>
        </div>
      </section>

      <section style={{ padding: '60px 24px', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div className="section-label" style={{ textAlign: 'center' }}>׳׳“׳¢ ׳”׳©׳™׳ ׳”</div>
          <h2 className="section-headline" style={{ textAlign: 'center', marginBottom: 32 }}>׳׳” ׳§׳•׳¨׳” ׳‘׳׳•׳— ׳‘׳›׳ ׳©׳׳‘ ׳©׳™׳ ׳”</h2>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>N1 ג€” ׳׳¢׳‘׳¨ ׳׳©׳™׳ ׳” (5-10 ׳“׳§׳•׳×)</h3>
            <p>׳”׳׳•׳— ׳¢׳•׳‘׳¨ ׳׳’׳׳™ ׳‘׳˜׳ (14-30 Hz, ׳¢׳¨׳ ׳•׳×) ׳׳×׳˜׳ (4-7 Hz, ׳¨׳’׳™׳¢׳”). ׳©׳¨׳™׳¨׳™׳ ׳׳×׳¨׳₪׳™׳, ׳×׳ ׳•׳¢׳× ׳¢׳™׳ ׳™׳™׳ ׳׳׳˜׳×. ׳¨׳‘׳™׳ ׳—׳•׳•׳™׳ "׳×׳—׳•׳©׳× ׳ ׳₪׳™׳׳”" (hypnic jerk) ג€” ׳×׳’׳•׳‘׳” ׳׳•׳˜׳•׳¨׳™׳× ׳׳ ׳׳‘׳•׳§׳¨׳× ׳›׳©׳”׳׳•׳— "׳‘׳•׳“׳§" ׳׳ ׳”׳’׳•׳£ ׳ ׳¢׳•׳. ׳׳ ׳׳¡׳₪׳™׳§ ׳׳§׳•׳ ׳¡׳•׳׳™׳“׳¦׳™׳” ׳©׳ ׳–׳™׳›׳¨׳•׳.</p>
          </div>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>N2 ג€” ׳©׳™׳ ׳” ׳§׳׳” (45-55% ׳׳”׳׳™׳׳”)</h3>
            <p>׳×׳—׳™׳׳× "sleep spindles" ג€” ׳’׳׳™ ׳׳•׳— ׳§׳¦׳¨׳™׳ (12-14 Hz) ׳©׳—׳•׳¡׳׳™׳ ׳’׳™׳¨׳•׳™׳™׳ ׳—׳™׳¦׳•׳ ׳™׳™׳ ׳•׳׳’׳ ׳™׳ ׳¢׳ ׳”׳©׳™׳ ׳”. ׳’׳ "K-complexes" ג€” ׳’׳׳™ ׳׳•׳— ׳’׳“׳•׳׳™׳ ׳©׳׳¢׳•׳¨׳¨׳™׳ ׳׳× ׳”׳׳–׳•׳¨׳™׳ ׳”׳§׳“׳-׳׳¦׳—׳™׳™׳ ׳•׳׳¡׳ ׳ ׳¨׳™׳ ׳¨׳¢׳©. ׳–׳” ׳©׳׳‘ "׳©׳׳™׳¨׳”" ג€” ׳”׳׳•׳— ׳ ׳¢׳•׳ ׳׳‘׳ ׳׳ ׳׳¢׳‘׳“ ׳–׳™׳›׳¨׳•׳ ׳•׳× ׳¢׳׳•׳§׳™׳.</p>
          </div>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>N3 ג€” ׳©׳™׳ ׳” ׳¢׳׳•׳§׳” (15-25% ׳׳”׳׳™׳׳”)</h3>
            <p>׳’׳׳™ ׳“׳׳×׳ (0.5-4 Hz) ג€” ׳”׳©׳™׳ ׳” ׳”׳¢׳׳•׳§׳” ׳‘׳™׳•׳×׳¨. ׳›׳׳ ׳׳×׳¨׳—׳©׳™׳: ׳×׳™׳§׳•׳ ׳¨׳§׳׳•׳×, ׳©׳—׳¨׳•׳¨ ׳”׳•׳¨׳׳•׳ ׳’׳“׳™׳׳”, ׳•׳׳¢׳¨׳›׳× ׳”-glymphatic ׳׳ ׳§׳” beta-amyloid ׳•-tau. ׳—׳¡׳¨ N3 = ׳׳•׳— "׳׳׳•׳›׳׳" ג€” ׳׳¦׳˜׳‘׳¨׳™׳ ׳¨׳¢׳׳ ׳™׳. ׳—׳©׳•׳‘ ׳׳׳•׳“: N3 ׳™׳•׳¨׳“׳× ׳¢׳ ׳”׳’׳™׳ ג€” ׳׳‘׳•׳’׳¨׳™׳ ׳¦׳¨׳™׳›׳™׳ ׳™׳•׳×׳¨ ׳©׳¢׳•׳× ׳›׳“׳™ ׳׳§׳‘׳ ׳׳•׳×׳” ׳›׳׳•׳× N3.</p>
          </div>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>REM ג€” ׳©׳™׳ ׳× ׳”׳—׳׳•׳׳•׳× (20-25% ׳׳”׳׳™׳׳”)</h3>
            <p>׳’׳׳™ ׳׳•׳— ׳“׳•׳׳™׳ ׳׳¢׳¨׳ ׳•׳×, ׳¢׳™׳ ׳™׳™׳ ׳–׳–׳•׳× ׳‘׳׳”׳™׳¨׳•׳×, ׳©׳¨׳™׳¨׳™׳ "׳׳©׳•׳×׳§׳™׳" (atonia) ׳׳׳ ׳•׳¢ ׳‘׳™׳¦׳•׳¢ ׳—׳׳•׳׳•׳×. REM ׳׳—׳¨׳׳™׳× ׳¢׳: ׳§׳•׳ ׳¡׳•׳׳™׳“׳¦׳™׳” ׳¨׳’׳©׳™׳×, ׳—׳™׳‘׳•׳¨ ׳¨׳¢׳™׳•׳ ׳•׳× ׳¨׳—׳•׳§׳™׳, ׳•׳™׳¦׳™׳¨׳×׳™׳•׳×. ׳—׳¡׳¨ REM = ׳¨׳’׳©׳•׳× ׳׳ ׳׳¢׳•׳‘׳“׳™׳, ׳—׳¨׳“׳”, ׳•׳™׳¨׳™׳“׳” ׳‘׳₪׳×׳¨׳•׳ ׳‘׳¢׳™׳•׳×.</p>
          </div>
          <div className="blog-post">
            <h3 style={{ marginBottom: 12 }}>׳”׳׳—׳–׳•׳¨׳™׳•׳× ׳©׳ ׳”׳©׳™׳ ׳”</h3>
            <p>׳›׳ ׳׳—׳–׳•׳¨ (N1ג†’N2ג†’N3ג†’REMג†’N2) ׳׳•׳¨׳ ׳›-90 ׳“׳§׳•׳×. ׳‘׳׳™׳׳” ׳׳׳ ׳™׳© 4-6 ׳׳—׳–׳•׳¨׳™׳. N3 ׳¨׳•׳‘׳” ׳‘׳¨׳׳© ׳”׳׳™׳׳”; REM ׳¨׳•׳‘׳” ׳‘׳¡׳•׳₪׳•. ׳׳›׳ ׳—׳¡׳¨ ׳©׳¢׳•׳× ׳¨׳׳©׳•׳ ׳•׳× = ׳—׳¡׳¨ N3 (׳ ׳™׳§׳•׳™); ׳—׳¡׳¨ ׳©׳¢׳•׳× ׳׳—׳¨׳•׳ ׳•׳× = ׳—׳¡׳¨ REM (׳¨׳’׳©׳•׳× ׳•׳™׳¦׳™׳¨׳×׳™׳•׳×). ׳©׳×׳™׳”׳ ׳—׳©׳•׳‘׳•׳×!</p>
          </div>
        </div>
      </section>

      <section style={{ padding: '60px 24px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: 28, fontWeight: 800, marginBottom: 8 }}>נ§  ׳”׳׳•׳— ׳‘׳©׳™׳ ׳”</h2>
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: 32, maxWidth: 520, margin: '0 auto 32px', lineHeight: 1.7 }}>
            ׳”׳׳•׳— ׳׳ "׳›׳‘׳”" ׳‘׳©׳™׳ ׳” ג€” ׳”׳•׳ ׳¢׳•׳‘׳“ ׳§׳©׳”. ׳‘׳—׳¨ ׳©׳׳‘ ׳›׳“׳™ ׳׳¨׳׳•׳× ׳׳” ׳§׳•׳¨׳” ׳‘׳›׳ ׳©׳׳‘.
          </p>
          <SleepBrainBenefits />
        </div>
      </section>

      {/* Dream Journal */}
      <section style={{ padding: '60px 24px' }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: 28, fontWeight: 800, marginBottom: 8 }}>נ™ ׳™׳•׳׳ ׳—׳׳•׳׳•׳×</h2>
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: 32, maxWidth: 520, margin: '0 auto 32px', lineHeight: 1.7 }}>
            ׳”׳—׳׳•׳׳•׳× ׳©׳׳ ׳”׳ ׳—׳׳•׳ ׳׳×׳×-׳׳•׳“׳¢. ׳×׳¢׳“ ׳׳•׳×׳ ג€” ׳”׳׳•׳— ׳™׳©׳×׳₪׳¨ ׳‘׳–׳™׳›׳¨׳•׳ ׳•׳™׳¦׳™׳¨׳×׳™׳•׳×.
          </p>
          <BrainDreamJournal />
        </div>
      </section>

      <section style={{ padding: '60px 24px', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div className="section-label" style={{ textAlign: 'center' }}>׳”׳₪׳¨׳¢׳•׳× ׳©׳™׳ ׳”</div>
          <h2 className="section-headline" style={{ textAlign: 'center', marginBottom: 32 }}>׳›׳©׳”׳©׳™׳ ׳” ׳ ׳₪׳’׳¢׳× ג€” ׳”׳׳•׳— ׳ ׳₪׳’׳¢</h2>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>׳ ׳“׳•׳“׳™ ׳©׳™׳ ׳” (Insomnia) ג€” ׳”׳₪׳¨׳¢׳” ׳”׳ ׳₪׳•׳¦׳” ׳‘׳™׳•׳×׳¨</h3>
            <p>30% ׳׳”׳׳•׳›׳׳•׳¡׳™׳™׳” ׳¡׳•׳‘׳׳™׳ ׳׳ ׳“׳•׳“׳™ ׳©׳™׳ ׳”; 10% ׳›׳¨׳•׳ ׳™׳™׳. ׳”׳¡׳™׳‘׳•׳×: ׳׳—׳¥, ׳׳•׳¨ ׳›׳—׳•׳, ׳§׳₪׳׳™׳, ׳׳׳›׳•׳”׳•׳, ׳•׳¨׳™׳˜׳•׳׳׳™׳ ׳׳ ׳ ׳›׳•׳ ׳™׳. ׳”׳˜׳™׳₪׳•׳: CBT-I (Cognitive Behavioral Therapy for Insomnia) ג€” ׳׳ ׳›׳“׳•׳¨׳™׳. CBT-I ׳›׳•׳׳׳×: ׳—׳™׳ ׳•׳ ׳©׳™׳ ׳”, ׳”׳’׳‘׳׳× ׳–׳׳ ׳‘׳׳™׳˜׳”, ׳”׳¨׳₪׳™׳”, ׳•׳©׳™׳ ׳•׳™ ׳“׳₪׳•׳¡׳™ ׳—׳©׳™׳‘׳” ׳¢׳ ׳©׳™׳ ׳”. ׳׳—׳§׳¨׳™׳ ׳׳¨׳׳™׳ ׳©-CBT-I ׳™׳¢׳™׳׳” ׳™׳•׳×׳¨ ׳׳¡׳“׳˜׳™׳‘׳™׳ ׳׳˜׳•׳•׳— ׳׳¨׳•׳.</p>
          </div>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>׳”׳™׳₪׳•׳₪׳ ׳™׳׳” (Sleep Apnea) ג€” ׳”׳¨׳•׳¦׳— ׳”׳©׳§׳˜</h3>
            <p>׳”׳™׳₪׳•׳₪׳ ׳™׳׳” ׳”׳™׳ ׳”׳₪׳¡׳§׳× ׳ ׳©׳™׳׳” ׳‘׳©׳™׳ ׳”. ׳’׳•׳¨׳׳× ׳׳™׳¨׳™׳“׳× ׳—׳׳¦׳ ׳‘׳׳•׳— ׳₪׳™ 10-20 ׳‘׳׳™׳׳”. ׳×׳¡׳׳™׳ ׳™׳: ׳ ׳—׳™׳¨׳•׳×, ׳¢׳™׳™׳₪׳•׳× ׳™׳•׳׳™׳×, ׳™׳¨׳™׳“׳” ׳‘׳§׳•׳’׳ ׳™׳¦׳™׳”, ׳•׳“׳™׳›׳׳•׳. ׳׳ ׳׳˜׳•׳₪׳׳×: ׳׳’׳‘׳™׳¨׳” ׳¡׳™׳›׳•׳ ׳׳“׳׳ ׳¦׳™׳” ׳₪׳™ 3! ׳”׳˜׳™׳₪׳•׳: CPAP (׳׳¡׳™׳›׳× ׳׳•׳•׳™׳¨) ג€” ׳׳©׳₪׳¨׳× ׳§׳•׳’׳ ׳™׳¦׳™׳” ׳×׳•׳ ׳©׳‘׳•׳¢׳•׳×.</p>
          </div>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>׳₪׳׳–׳™ ׳׳’ (Restless Legs Syndrome)</h3>
            <p>׳×׳—׳•׳©׳× ׳—׳•׳¡׳¨ ׳ ׳•׳—׳•׳× ׳‘׳¨׳’׳׳™׳™׳ ׳©׳׳—׳™׳™׳‘׳× ׳×׳ ׳•׳¢׳”. ׳׳₪׳¨׳™׳¢׳” ׳׳©׳™׳ ׳” ׳¢׳׳•׳§׳” ׳•-REM. ׳§׳©׳•׳¨׳” ׳׳—׳¡׳¨ ׳‘׳¨׳–׳ ׳•׳“׳•׳₪׳׳™׳. ׳˜׳™׳₪׳•׳: ׳‘׳¨׳–׳, ׳׳’׳ ׳–׳™׳•׳, ׳×׳¨׳’׳™׳׳™ ׳׳×׳™׳—׳”, ׳•׳׳¢׳×׳™׳ ׳×׳¨׳•׳₪׳•׳× ׳“׳•׳₪׳׳™׳ ׳¨׳’׳™׳•׳×.</p>
          </div>
          <div className="blog-post">
            <h3 style={{ marginBottom: 12 }}>׳©׳™׳ ׳” ׳׳₪׳•׳¨׳§׳× (Fragmented Sleep)</h3>
            <p>׳”׳×׳¢׳•׳¨׳¨׳•׳™׳•׳× ׳×׳›׳•׳₪׳•׳× ׳‘׳©׳™׳ ׳” (׳×׳™׳ ׳•׳§, ׳—׳™׳•׳× ׳׳—׳׳“, ׳©׳×׳™׳™׳”) ׳₪׳•׳’׳¢׳•׳× ׳‘׳׳—׳–׳•׳¨׳™׳•׳× ׳”׳©׳™׳ ׳”. ׳׳₪׳™׳׳• 5 ׳”׳×׳¢׳•׳¨׳¨׳•׳™׳•׳× ׳§׳¦׳¨׳•׳× ׳‘׳׳™׳׳” ׳׳₪׳—׳™׳×׳•׳× ׳׳× REM ׳‘-50%. ׳”׳׳₪׳×׳—: ׳©׳׳™׳¨׳” ׳¢׳ ׳¨׳¦׳£ ג€” ׳›׳ ׳¨׳¦׳£ ׳©׳ 90 ׳“׳§׳•׳× ׳—׳©׳•׳‘.</p>
          </div>
        </div>
      </section>

      {/* SLEEP ARCHITECTURE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(99,102,241,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳¨׳›׳™׳˜׳§׳˜׳•׳¨׳× ׳©׳™׳ ׳”</div>
          <h2 className="section-headline">׳׳” ׳§׳•׳¨׳” ׳‘׳׳•׳— ׳‘׳›׳ ׳©׳׳‘ ׳©׳™׳ ׳”</h2>
          <p className="section-lead">׳”׳©׳™׳ ׳” ׳׳ ׳׳—׳™׳“׳” ג€” ׳”׳™׳ ׳׳•׳¨׳›׳‘׳× ׳׳׳—׳–׳•׳¨׳™׳ ׳©׳ 90 ׳“׳§׳•׳×, ׳›׳ ׳׳—׳“ ׳¢׳ ׳×׳₪׳§׳™׳“ ׳׳•׳—׳™ ׳©׳•׳ ׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {[
              { stage: 'N1 (Light Sleep)', desc: '׳׳¢׳‘׳¨ ׳׳”׳™׳¨׳“׳׳•׳×. ׳×׳ ׳•׳¢׳•׳× ׳¢׳™׳ ׳™׳™׳ ׳׳™׳˜׳™׳•׳×. ׳”׳׳•׳— "׳׳ ׳×׳§" ׳׳”׳¡׳‘׳™׳‘׳”.', brain: 'Theta waves. Hypnic jerks = N1. Gateway to deeper stages. Easily awakened.', icon: 'נ…' },
              { stage: 'N2 (True Sleep)', desc: '50-60% ׳׳”׳©׳™׳ ׳”. spindles ׳•-K-complexes ג€” ׳—׳™׳–׳•׳§ ׳–׳™׳›׳¨׳•׳ ׳•׳—׳¡׳™׳׳× ׳¨׳¢׳©.', brain: 'Sleep spindles = memory consolidation. K-complexes = sensory gating. PFC disengages.', icon: 'נ™' },
              { stage: 'N3 (Deep Sleep)', desc: '׳©׳™׳ ׳” ׳¢׳׳•׳§׳” = ׳’׳׳™ ׳“׳׳×׳. ׳”׳ ׳™׳§׳•׳™ ׳”׳’׳“׳•׳ ג€” glymphatic system ׳₪׳¢׳™׳.', brain: 'Delta waves = 0.5-4 Hz. Glymphatic = 10x clearance. Growth hormone = released. Physical recovery.', icon: 'נ˜´' },
              { stage: 'REM (Dream Sleep)', desc: '20-25% ׳׳”׳©׳™׳ ׳”. ׳¢׳™׳ ׳™׳™׳ ׳–׳–׳•׳×, ׳©׳¨׳™׳¨׳™׳ ׳׳•׳©׳×׳§׳™׳. ׳”׳—׳׳•׳ = ׳¢׳™׳‘׳•׳“ ׳¨׳’׳©׳™.', brain: 'Brain = awake-like activity. Amygdala active = emotional processing. Procedural memory = consolidated.', icon: 'נ’­' },
              { stage: 'Sleep Cycles', desc: '׳׳—׳–׳•׳¨ = 90 ׳“׳§׳•׳×. N3 ׳™׳•׳¨׳“ ׳‘׳׳”׳׳ ׳”׳׳™׳׳”; REM ׳¢׳•׳׳”. 4-6 ׳׳—׳–׳•׳¨׳™׳ = ׳׳•׳₪׳˜׳™׳׳׳™.', brain: 'First half = more deep sleep. Second half = more REM. Architecture = not uniform.', icon: 'נ”„' },
              { stage: 'Sleep Pressure', desc: 'Adenosine ׳ ׳¦׳‘׳¨ ׳‘׳׳”׳׳ ׳”׳™׳•׳. ׳§׳₪׳׳™׳ ׳—׳•׳¡׳ ׳׳•׳×׳•. ׳׳—׳¥ ׳©׳™׳ ׳” = "׳¦׳•׳¨׳" ׳‘׳©׳™׳ ׳”.', brain: 'Homeostatic drive. Adenosine = sleep pressure molecule. Caffeine = blocks receptors.', icon: 'ג³' },
            ].map((item) => (
              <div key={item.stage} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.stage}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DREAMS & BRAIN */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳—׳׳•׳׳•׳× ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳׳׳” ׳׳ ׳—׳ ׳• ׳—׳•׳׳׳™׳ ג€” ׳•׳”׳׳•׳— ׳¨׳•׳•׳— ׳׳–׳”</h2>
          <p className="section-lead">׳—׳׳•׳׳•׳× ׳”׳ ׳׳ "׳‘׳–׳‘׳•׳– ׳–׳׳". ׳”׳ ׳×׳”׳׳™׳ ׳¢׳™׳‘׳•׳“ ׳§׳¨׳™׳˜׳™ ׳©׳ ׳¨׳’׳©׳•׳×, ׳–׳™׳›׳¨׳•׳ ׳•׳×, ׳•׳™׳¦׳™׳¨׳×׳™׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {[
              { dream: 'Emotional Processing', desc: '׳”׳׳׳™׳’׳“׳׳” ׳₪׳¢׳™׳׳” ׳‘-REM. ׳—׳׳•׳׳•׳× = "׳—׳©׳™׳₪׳”" ׳׳“׳•׳׳” ׳׳¨׳’׳©׳•׳× ׳§׳©׳™׳. ׳˜׳™׳₪׳•׳ ׳˜׳‘׳¢׳™.', brain: 'Fear extinction = amygdala + hippocampus replay. Dreams = safe emotional rehearsal. PTSD = disrupted.', icon: 'ג₪ן¸' },
              { dream: 'Memory Consolidation', desc: '׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ "׳׳“׳₪׳™׳¡" ׳׳§׳•׳¨׳˜׳§׳¡ ׳‘-REM. ׳׳” ׳©׳׳׳“׳×׳™ ׳”׳™׳•׳ = ׳ ׳©׳׳¨.', brain: 'Hippocampal-neocortical transfer. Replay at 20x speed. Integration = new knowledge becomes permanent.', icon: 'נ“' },
              { dream: 'Problem Solving', desc: '׳§׳”׳׳, ׳•׳׳˜׳¡׳•׳, ׳׳ ׳’׳׳” ג€” ׳›׳•׳׳ ׳—׳׳׳• ׳¢׳ ׳₪׳×׳¨׳•׳ ׳•׳×. ׳”׳׳•׳— ׳׳—׳‘׳¨ ׳¨׳¢׳™׳•׳ ׳•׳× ׳‘-REM.', brain: 'Associative processing = loose constraints. Weak connections = strengthened. Creativity = unrestricted.', icon: 'נ’¡' },
              { dream: 'Lucid Dreaming', desc: '"׳×׳•׳“׳¢׳”" ׳‘׳—׳׳•׳. ׳ ׳™׳×׳ ׳׳׳׳. ׳”׳׳•׳— ׳׳•׳׳“ ׳׳—׳׳•׳ ׳›׳׳™׳׳• ׳”׳•׳ ׳׳׳™׳×׳™.', brain: 'Dorsolateral PFC reactivates in REM. Normally offline. Training = conscious control. Motor practice = effective.', icon: 'נ‘ן¸' },
              { dream: 'Dream Journaling', desc: '׳›׳×׳™׳‘׳× ׳—׳׳•׳׳•׳× ׳׳©׳₪׳¨׳× recall ׳•׳™׳›׳•׳׳× ׳׳—׳׳•׳ ׳‘׳”׳§׳™׳¥. ׳”׳׳•׳— "׳׳×׳׳׳" ׳׳–׳›׳•׳¨.', brain: 'Intent = priming. Prospective memory = set before sleep. Journaling = strengthens dream recall circuits.', icon: 'נ“' },
              { dream: 'Nightmares', desc: '׳—׳׳•׳׳•׳× ׳¨׳¢׳™׳ = ׳¢׳™׳‘׳•׳“ ׳¨׳’׳©׳™ ׳©׳׳ ׳”׳¦׳׳™׳—. PTSD = ׳—׳׳•׳׳•׳× ׳—׳•׳–׳¨׳™׳. ׳˜׳™׳₪׳•׳ = Image Rehearsal.', brain: 'Failed fear extinction = nightmares. IRT = rewriting nightmare script. Rewires amygdala response.', icon: 'נ˜°' },
            ].map((item) => (
              <div key={item.dream} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.dream}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '60px 24px' }}>
        <div style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center' }}>
          <div className="cta-banner">
            <h2>׳”׳׳•׳— ׳©׳׳ ׳¦׳¨׳™׳ ׳©׳™׳ ׳” ׳›׳“׳™ ׳׳©׳—׳§ ׳˜׳•׳‘ ׳™׳•׳×׳¨</h2>
            <p>׳׳©׳—׳§׳™ ׳”׳׳™׳׳•׳ ׳©׳׳ ׳• ׳™׳¢׳™׳׳™׳ ׳™׳•׳×׳¨ ׳›׳©׳”׳׳•׳— ׳׳ ׳•׳— ׳•׳׳¡׳•׳ ׳›׳¨׳. ׳©׳₪׳¨ ׳׳× ׳”׳©׳™׳ ׳” ג€” ׳•׳©׳₪׳¨ ׳׳× ׳”׳×׳•׳¦׳׳•׳×.</p>
            <Link to="/games" className="hero-cta glow-pulse">׳”׳×׳—׳ ׳׳׳׳ ׳¢׳›׳©׳™׳• ג</Link>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p style={{ color: 'white', fontSize: 16, fontWeight: 600, marginBottom: 8 }}>׳“׳¢ ג€” ׳׳§׳“׳׳™׳™׳× ׳׳™׳׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™</p>
        <p>׳›׳ ׳”׳׳™׳“׳¢ ׳׳‘׳•׳¡׳¡ ׳¢׳ ׳׳—׳§׳¨׳™׳ ׳¢׳׳™׳×׳™׳ ׳׳•׳›׳—׳™׳ ׳•׳׳§׳•׳¨׳•׳× ׳׳“׳¢׳™׳™׳</p>
      </footer>
    </div>
  )
}

export default SleepPage
