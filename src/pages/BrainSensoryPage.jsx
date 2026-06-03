import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import BrainVisualPathway from '../components/BrainVisualPathway'
import BrainAuditoryPathway from '../components/BrainAuditoryPathway'
import BrainOlfactoryPathway from '../components/BrainOlfactoryPathway'
import BrainSomatosensoryCortex from '../components/BrainSomatosensoryCortex'
import BrainPainPathway from '../components/BrainPainPathway'
import BrainVestibularSystem from '../components/BrainVestibularSystem'
import BrainProprioception from '../components/BrainProprioception'
import BrainSynesthesia from '../components/BrainSynesthesia'
import BrainOpticalIllusions from '../components/BrainOpticalIllusions'
import BrainSensoryPathways from '../components/BrainSensoryPathways'
import NeuralBackground from '../components/NeuralBackground'
import TiltCard from '../components/TiltCard'

function gridItem(title, desc, Component) {
  return (
    <TiltCard className="card spotlight-track hover-lift" style={{ padding: 20, borderRadius: 16 }}>
      <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>{title}</h3>
      <p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>{desc}</p>
      <Component />
    </TiltCard>
  )
}

export default function BrainSensoryPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div>
      <NeuralBackground />
      <section className="hero" style={{ minHeight: '50vh', padding: '160px 24px 80px', position: 'relative', overflow: 'hidden' }}>
        <BrainNetwork />
        <div className="aurora-bg" />
        <div className="floating-orb orb-1" />
        <div className="floating-orb orb-2" />
        <div className="floating-orb orb-3" />
        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳—׳™׳©׳” ׳•׳”׳׳•׳—</div>
        <h1 style={{ position: 'relative', zIndex: 2 }}>׳׳¢׳¨׳›׳•׳× ׳”׳—׳™׳©׳”<br/><strong className="shimmer-text neon-glow">׳•׳”׳¢׳™׳‘׳•׳“ ׳‘׳׳•׳—</strong></h1>
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          ׳¨׳׳™׳™׳”, ׳©׳׳™׳¢׳”, ׳׳™׳©׳•׳©, ׳¨׳™׳—, ׳˜׳¢׳, ׳›׳׳‘, ׳©׳™׳•׳•׳™ ׳׳©׳§׳ ׳•׳×׳—׳•׳©׳× ׳”׳’׳•׳£ ג€” ׳›׳ ׳׳” ׳©׳׳×׳” ׳׳¨׳’׳™׳©, ׳”׳׳•׳— ׳׳¢׳‘׳“.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24 }}>
          <Link to="/perception" className="hero-cta">׳׳×׳₪׳™׳¡׳” ׳•׳”׳׳•׳— ג</Link>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳—׳׳©׳× ׳”׳—׳•׳©׳™׳</div>
          <h2 className="section-headline">׳”׳׳¡׳׳•׳׳™׳ ׳”׳—׳•׳©׳™׳™׳ ׳”׳¨׳׳©׳™׳™׳</h2>
          <p className="section-lead">׳׳”׳§׳•׳׳˜׳ ׳•׳¢׳“ ׳”׳§׳׳™׳₪׳” ג€” ׳׳™׳ ׳”׳׳•׳— ׳׳₪׳¨׳© ׳׳× ׳”׳¢׳•׳׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1200, margin: '0 auto 40px' }}>
          {gridItem('׳׳¡׳׳•׳ ׳”׳¨׳׳™׳™׳”', '׳¨׳©׳×׳™׳× ג†’ ׳×׳׳׳•׳¡ ג†’ ׳§׳׳™׳₪׳” ׳¢׳•׳¨׳₪׳™׳×. 2 ׳׳™׳׳™׳•׳ ׳¡׳™׳‘׳™׳ ׳¢׳¦׳‘׳™׳™׳.', BrainVisualPathway)}
          {gridItem('׳׳¡׳׳•׳ ׳”׳©׳׳™׳¢׳”', '׳×׳׳×׳•׳ ג†’ ׳’׳¨׳¢׳™׳ ׳™ ׳©׳׳™׳¢׳” ג†’ ׳§׳•׳׳™׳§׳•׳׳•׳¡ ׳¢׳׳™׳•׳ ג†’ ׳§׳׳™׳₪׳” ׳¨׳§׳×׳™׳×.', BrainAuditoryPathway)}
          {gridItem('׳׳¡׳׳•׳ ׳”׳¨׳™׳—', '׳”׳¨׳₪׳” ג†’ ׳׳׳™׳’׳“׳׳”/׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ג†’ ׳§׳׳™׳₪׳× ׳¨׳™׳—. ׳׳׳ ׳×׳׳׳•׳¡!', BrainOlfactoryPathway)}
          {gridItem('׳׳™׳©׳•׳© ׳•׳›׳׳‘', '׳§׳•׳׳˜׳ ׳™ ׳¢׳•׳¨ ג†’ ׳—׳•׳˜ ׳©׳“׳¨׳” ג†’ ׳×׳׳׳•׳¡ ג†’ ׳§׳׳™׳₪׳” ׳¡׳•׳׳˜׳•׳¡׳ ׳¡׳•׳¨׳™׳×.', BrainSomatosensoryCortex)}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳—׳•׳©׳™׳ ׳ ׳•׳¡׳₪׳™׳</div>
          <h2 className="section-headline">׳›׳׳‘, ׳©׳™׳•׳•׳™ ׳׳©׳§׳, ׳×׳—׳•׳©׳× ׳’׳•׳£ ׳•׳¡׳™׳ ׳¡׳×׳–׳™׳”</h2>
          <p className="section-lead">׳”׳—׳•׳©׳™׳ ׳©׳׳¢׳‘׳¨ ׳׳—׳׳©׳× ׳”׳™׳“׳•׳¢׳™׳ ג€” ׳”׳׳•׳— ׳׳¢׳‘׳“ ׳”׳›׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1200, margin: '0 auto 40px' }}>
          {gridItem('׳׳¡׳׳•׳ ׳”׳›׳׳‘', 'A-delta ׳•-C fibers ג†’ ׳×׳׳׳•׳¡ ג†’ ACC/INSULA. ׳׳•׳“׳•׳׳¦׳™׳” descending.', BrainPainPathway)}
          {gridItem('׳׳¢׳¨׳›׳× ׳”׳•׳•׳¡׳˜׳™׳‘׳•׳׳¨׳™׳×', '׳¢׳¨׳•׳¥ ׳—׳¦׳™ ׳׳¢׳’׳׳™ ג†’ ׳’׳¨׳¢׳™׳ ׳•׳¡׳˜׳™׳‘׳•׳׳¨׳™ ג†’ ׳׳•׳— ׳§׳˜׳/׳¢׳™׳ ׳™׳™׳.', BrainVestibularSystem)}
          {gridItem('׳₪׳¨׳•׳₪׳¨׳™׳•׳¡׳₪׳¦׳™׳”', '׳×׳—׳•׳©׳× ׳׳™׳§׳•׳ ׳”׳’׳•׳£ ג€” ׳׳§׳‘׳׳™׳ ׳©׳¨׳™׳¨׳™׳ ׳•׳’׳™׳“׳™׳.', BrainProprioception)}
          {gridItem('׳¡׳™׳ ׳¡׳×׳–׳™׳”', '׳›׳׳©׳¨ ׳—׳•׳©׳™׳ ׳׳×׳׳–׳’׳™׳ ג€” ׳׳¡׳₪׳¨׳™׳ ׳¢׳ ׳¦׳‘׳¢׳™׳, ׳¦׳׳™׳׳™׳ ׳¢׳ ׳˜׳¢׳׳™׳.', BrainSynesthesia)}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳©׳׳™׳•׳×</div>
          <h2 className="section-headline">׳”׳׳©׳׳™׳•׳× ׳©׳”׳׳•׳— ׳™׳•׳¦׳¨</h2>
          <p className="section-lead">׳”׳׳•׳— ׳׳©׳׳™׳ ׳₪׳¢׳¨׳™׳, ׳׳₪׳¨׳© ׳׳—׳“׳© ׳•׳׳₪׳¢׳׳™׳ ׳׳©׳§׳¨.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <BrainOpticalIllusions />
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳¡׳׳•׳׳™׳</div>
          <h2 className="section-headline">׳׳¡׳׳•׳׳™׳ ׳—׳™׳©׳×׳™׳™׳ ׳׳”׳§׳¦׳” ׳׳§׳•׳¨׳˜׳§׳¡</h2>
          <p className="section-lead">Dorsal column, spinothalamic, visual, auditory, vestibular, taste, smell ג€” ׳׳•׳¨׳›׳‘׳•׳×, ׳׳”׳™׳¨׳•׳×, ׳©׳׳›׳× ׳׳—׳׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <BrainSensoryPathways />
        </div>
      </section>

      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>׳¨׳•׳¦׳” ׳׳׳׳ ׳׳× ׳”׳—׳•׳©׳™׳?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24, maxWidth: 500, margin: '0 auto 24px' }}>
          60+ ׳׳©׳—׳§׳™׳ ׳©׳׳—׳–׳§׳™׳ ׳¢׳™׳‘׳•׳“ ׳—׳•׳©׳™, ׳×׳₪׳™׳¡׳” ׳׳¨׳—׳‘׳™׳× ׳•׳§׳©׳‘.
        </p>
        <Link to="/games" className="hero-cta">׳׳›׳ ׳”׳׳©׳—׳§׳™׳ ג</Link>
      </section>
    </div>
  )
}
