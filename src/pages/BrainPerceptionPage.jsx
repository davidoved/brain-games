import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import BrainVisualPathway from '../components/BrainVisualPathway'
import BrainVisualSearch from '../components/BrainVisualSearch'
import BrainVisualImagery from '../components/BrainVisualImagery'
import BrainAuditoryPathway from '../components/BrainAuditoryPathway'
import BrainAuditoryMemory from '../components/BrainAuditoryMemory'
import BrainSensoryIntegration from '../components/BrainSensoryIntegration'
import BrainPainPathway from '../components/BrainPainPathway'
import BrainProprioception from '../components/BrainProprioception'
import BrainSynesthesia from '../components/BrainSynesthesia'
import BrainSynesthesiaTypes from '../components/BrainSynesthesiaTypes'
import BrainPhantomLimb from '../components/BrainPhantomLimb'
import NeuralBackground from '../components/NeuralBackground'
import TiltCard from '../components/TiltCard'
import GlowText from '../components/GlowText'

function BrainPerceptionPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  const gridItem = (title, desc, Component) => (
    <TiltCard className="card spotlight-track hover-lift" style={{ padding: 20, borderRadius: 16 }}>
      <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>{title}</h3>
      <p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>{desc}</p>
      <Component />
    </TiltCard>
  )
  return (
    <div>
      <NeuralBackground />
      <section className="hero" style={{ minHeight: '50vh', padding: '160px 24px 80px', position: 'relative', overflow: 'hidden' }}>
        <BrainNetwork />
        <div className="aurora-bg" /><div className="floating-orb orb-1" /><div className="floating-orb orb-2" /><div className="floating-orb orb-3" />
        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳—׳™׳©׳”</div>
        <GlowText text="׳”׳׳•׳— ׳©׳¨׳•׳׳”" style={{ position: 'relative', zIndex: 2, fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }} />
        <h1 style={{ position: 'relative', zIndex: 2 }}><strong className="shimmer-text neon-glow">׳©׳•׳׳¢ ׳•׳׳¨׳’׳™׳©</strong></h1>
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          ׳׳™׳ ׳”׳׳•׳— ׳׳¢׳‘׳“ ׳¨׳׳™׳™׳”, ׳©׳׳™׳¢׳”, ׳׳’׳¢, ׳›׳׳‘ ׳•׳×׳ ׳•׳¢׳”? ׳’׳׳” ׳׳× ׳”׳׳¢׳¨׳›׳•׳× ׳”׳—׳•׳©׳™׳•׳× ׳©׳׳—׳‘׳¨׳•׳× ׳׳•׳×׳ ׳• ׳׳¢׳•׳׳.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24 }}>
          <Link to="/atlas" className="hero-cta">׳׳׳˜׳׳¡ ׳”׳׳•׳— ג</Link>
        </div>
      </section>
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¨׳׳™׳™׳”</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳©׳¨׳•׳׳”</h2>
          <p className="section-lead">׳”׳¢׳™׳ ׳׳•׳¡׳₪׳× ׳׳•׳¨ ג€” ׳”׳׳•׳— ׳™׳•׳¦׳¨ ׳×׳׳•׳ ׳”. ׳׳” ׳§׳•׳¨׳” ׳‘׳“׳¨׳?</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳׳¡׳׳•׳ ׳¨׳׳™׳™׳”', 'Retina ג†’ LGN ג†’ V1 ג†’ IT ג€” ׳׳”׳¢׳™׳ ׳׳׳•׳—.', BrainVisualPathway)}
          {gridItem('׳—׳™׳₪׳•׳© ׳•׳™׳–׳•׳׳׳™', '׳׳™׳ ׳”׳׳•׳— ׳׳•׳¦׳ ׳“׳‘׳¨׳™׳ ׳‘׳¢׳™׳.', BrainVisualSearch)}
          {gridItem('׳“׳׳™׳•׳ ׳•׳™׳–׳•׳׳׳™', '׳׳¨׳׳•׳× ׳‘׳“׳׳™׳•׳ ג€” ׳”׳׳•׳— ׳™׳•׳¦׳¨ ׳×׳׳•׳ ׳•׳×.', BrainVisualImagery)}
        </div>
      </section>
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳©׳׳™׳¢׳”</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳©׳©׳•׳׳¢</h2>
          <p className="section-lead">׳¦׳׳™׳׳™׳, ׳׳™׳׳™׳, ׳׳•׳–׳™׳§׳” ג€” ׳׳™׳ ׳”׳׳•׳— ׳׳₪׳¨׳§ ׳’׳׳™׳ ׳׳׳•׳×׳•׳× ׳׳©׳׳¢׳•׳×׳™׳™׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳׳¡׳׳•׳ ׳©׳׳™׳¢׳”', 'Cochlea ג†’ auditory cortex ג€” ׳׳’׳ ׳׳׳©׳׳¢׳•׳×.', BrainAuditoryPathway)}
          {gridItem('׳–׳™׳›׳¨׳•׳ ׳©׳׳™׳¢׳×׳™', '׳׳™׳ ׳”׳׳•׳— ׳–׳•׳›׳¨ ׳¦׳׳™׳׳™׳ ׳•׳׳ ׳’׳™׳ ׳•׳×.', BrainAuditoryMemory)}
        </div>
      </section>
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳—׳™׳©׳” ׳׳•׳¨׳›׳‘׳×</div>
          <h2 className="section-headline">׳›׳©׳”׳—׳•׳©׳™׳ ׳׳×׳׳–׳’׳™׳</h2>
          <p className="section-lead">׳׳™׳ ׳˜׳’׳¨׳¦׳™׳” ׳—׳•׳©׳™׳×, ׳›׳׳‘, ׳×׳—׳•׳©׳× ׳”׳’׳•׳£ ׳•׳”׳×׳•׳₪׳¢׳•׳× ׳”׳׳™׳•׳—׳“׳•׳× ׳©׳ ׳”׳—׳™׳©׳”.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳׳™׳ ׳˜׳’׳¨׳¦׳™׳” ׳—׳•׳©׳™׳×', 'Multisensory integration ג€” ׳›׳©׳׳’׳¢ ׳₪׳•׳’׳© ׳©׳׳™׳¢׳”.', BrainSensoryIntegration)}
          {gridItem('׳׳¡׳׳•׳ ׳›׳׳‘', 'Nociception ג€” ׳׳§ receptor ׳׳׳•׳—.', BrainPainPathway)}
          {gridItem('׳₪׳¨׳•׳₪׳¨׳™׳•׳¡׳₪׳¦׳™׳”', '׳”׳×׳—׳•׳©׳” ׳©׳ ׳׳™׳§׳•׳ ׳”׳’׳•׳£ ג€” body schema.', BrainProprioception)}
          {gridItem('׳¡׳™׳ ׳¡׳×׳–׳™׳”', '׳—׳™׳©׳•׳‘ ׳—׳•׳©׳™׳ ג€” ׳¨׳•׳׳” ׳¦׳׳™׳׳™׳.', BrainSynesthesia)}
          {gridItem('׳¡׳•׳’׳™ ׳¡׳™׳ ׳¡׳×׳–׳™׳”', 'Grapheme-color, chromesthesia ׳•׳¢׳•׳“.', BrainSynesthesiaTypes)}
          {gridItem('׳’׳₪׳” ׳₪׳ ׳˜׳•׳', '׳×׳—׳•׳©׳” ׳‘׳’׳₪׳” ׳©׳׳™׳ ׳” ׳§׳™׳™׳׳×.', BrainPhantomLimb)}
        </div>
      </section>
      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>׳¨׳•׳¦׳” ׳׳—׳§׳•׳¨ ׳¢׳•׳“?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24, maxWidth: 500, margin: '0 auto 24px' }}>
          ׳”׳›׳ ׳¡ ׳׳׳˜׳׳¡ ׳”׳׳•׳— ג€” ׳׳–׳•׳¨׳™׳, ׳×׳׳™׳, ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳ ׳•׳¢׳•׳“.
        </p>
        <Link to="/atlas" className="hero-cta">׳׳׳˜׳׳¡ ׳”׳׳•׳— ג</Link>
      </section>
    </div>
  )
}
export default BrainPerceptionPage
