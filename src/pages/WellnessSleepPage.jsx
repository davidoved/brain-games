import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import BrainSleepDebt from '../components/BrainSleepDebt'
import BrainSleepQuality from '../components/BrainSleepQuality'
import BrainSleepCalculator from '../components/BrainSleepCalculator'
import BrainSleepOptimization from '../components/BrainSleepOptimization'
import BrainSleepStages from '../components/BrainSleepStages'
import BrainGlymphaticSystem from '../components/BrainGlymphaticSystem'
import BrainSleep from '../components/BrainSleep'
import BrainSleepDisorders from '../components/BrainSleepDisorders'
import BrainInsomniaMechanisms from '../components/BrainInsomniaMechanisms'
import NeuralBackground from '../components/NeuralBackground'
import GlowText from '../components/GlowText'
import KeyboardShortcuts from '../components/KeyboardShortcuts'

function WellnessSleepPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  const gridItem = (title, desc, Component) => (
    <div className="card glass-card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
      <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>{title}</h3>
      <p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>{desc}</p>
      <Component />
    </div>
  )

  return (
    <div>
      <NeuralBackground />
      <KeyboardShortcuts />
      <section className="hero" style={{ minHeight: '40vh', padding: '140px 24px 60px', position: 'relative', overflow: 'hidden' }}>
        <BrainNetwork />
        <div className="aurora-bg" />
        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳‘׳¨׳™׳׳•׳× ׳”׳׳•׳—</div>
        <GlowText text="׳©׳™׳ ׳” ׳׳•׳©׳׳׳×" style={{ position: 'relative', zIndex: 2, fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }} />
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          ׳”׳׳•׳— ׳¦׳¨׳™׳ 7-9 ׳©׳¢׳•׳× ׳©׳™׳ ׳” ׳׳™׳›׳•׳×׳™׳× ׳›׳“׳™ ׳׳”׳×׳—׳“׳©, ׳׳ ׳§׳•׳× ׳¨׳¢׳׳™׳, ׳•׳׳©׳׳¨ ׳–׳™׳›׳¨׳•׳. ׳›׳ ׳׳” ׳©׳¦׳¨׳™׳ ׳׳“׳¢׳× ׳¢׳ ׳©׳™׳ ׳” ׳‘׳¨׳™׳׳”.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24 }}>
          <Link to="/wellness" className="hero-cta">׳—׳–׳¨׳” ׳׳‘׳¨׳™׳׳•׳× ׳”׳׳•׳—</Link>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳©׳™׳ ׳”</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳¦׳¨׳™׳ 7-9 ׳©׳¢׳•׳×</h2>
          <p className="section-lead">׳¢׳§׳•׳‘ ׳׳—׳¨׳™ ׳”׳©׳™׳ ׳”, ׳—׳©׳‘ ׳׳—׳“׳© ׳׳× ׳”׳©׳¢׳•׳×, ׳•׳©׳₪׳¨ ׳׳× ׳׳™׳›׳•׳× ׳”׳׳ ׳•׳—׳”.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳—׳•׳‘ ׳©׳™׳ ׳”', '׳”׳׳•׳— ׳¦׳¨׳™׳ 7-9 ׳©׳¢׳•׳× ׳›׳“׳™ ׳׳”׳×׳—׳“׳©.', BrainSleepDebt)}
          {gridItem('׳׳™׳›׳•׳× ׳©׳™׳ ׳”', '׳¢׳§׳•׳‘ ׳׳—׳¨׳™ ׳׳™׳›׳•׳× ׳”׳©׳™׳ ׳” ׳©׳׳.', BrainSleepQuality)}
          {gridItem('׳׳—׳©׳‘׳•׳ ׳©׳™׳ ׳”', '׳—׳©׳‘ ׳׳× ׳–׳׳ ׳™ ׳”׳©׳™׳ ׳” ׳”׳׳™׳“׳™׳׳׳™׳™׳.', BrainSleepCalculator)}
          {gridItem('׳׳•׳₪׳˜׳™׳׳™׳–׳¦׳™׳™׳× ׳©׳™׳ ׳”', '׳©׳₪׳¨ ׳׳× ׳׳™׳›׳•׳× ׳”׳©׳™׳ ׳” ׳©׳׳.', BrainSleepOptimization)}
          {gridItem('׳©׳׳‘׳™ ׳©׳™׳ ׳”', '׳”׳‘׳ ׳׳× ׳׳—׳–׳•׳¨׳™ ׳”׳©׳™׳ ׳” REM ׳•׳¢׳׳•׳§.', BrainSleepStages)}
          {gridItem('׳׳¢׳¨׳›׳× ׳’׳׳™׳׳₪׳˜׳™׳×', '׳ ׳™׳§׳•׳™ ׳”׳׳•׳— ׳‘׳©׳™׳ ׳”.', BrainGlymphaticSystem)}
        </div>
      </section>

      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(99,102,241,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳˜׳™׳₪׳™׳ ׳׳©׳™׳ ׳”</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳©׳׳ ׳–׳§׳•׳§ ׳׳׳ ׳•׳—׳”</h2>
        </div>
        <div style={{ maxWidth: 800, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <BrainSleep />
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳©׳’׳¨׳× ׳¢׳¨׳‘</div>
          <h2 className="section-headline">׳¡׳™׳™׳ ׳׳× ׳”׳™׳•׳ ׳ ׳›׳•׳</h2>
        </div>
        <div style={{ maxWidth: 800, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <BrainSleepDisorders />
        </div>
      </section>

      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(59,130,246,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳ ׳“׳•׳“׳™ ׳©׳™׳ ׳”</div>
          <h2 className="section-headline">׳₪׳×׳¨׳•׳ ׳•׳× ׳׳‘׳¢׳™׳•׳× ׳©׳™׳ ׳”</h2>
        </div>
        <div style={{ maxWidth: 800, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <BrainInsomniaMechanisms />
        </div>
      </section>
    </div>
  )
}

export default WellnessSleepPage

