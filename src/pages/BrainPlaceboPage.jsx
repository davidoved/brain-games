import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import BrainPlaceboEffect from '../components/BrainPlaceboEffect'
import BrainPlaceboNocebo from '../components/BrainPlaceboNocebo'
import BrainPainPathway from '../components/BrainPainPathway'
import BrainStressResponse from '../components/BrainStressResponse'
import BrainStressRelief from '../components/BrainStressRelief'
import BrainStress from '../components/BrainStress'
import BrainCognitiveBias from '../components/BrainCognitiveBias'
import BrainCognitiveBiasTrainer from '../components/BrainCognitiveBiasTrainer'
import NeuralBackground from '../components/NeuralBackground'
import TiltCard from '../components/TiltCard'
import GlowText from '../components/GlowText'

function BrainPlaceboPage() {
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
        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳₪׳׳¦׳‘׳•</div>
        <GlowText text="׳”׳׳•׳— ׳©׳׳׳׳™׳" style={{ position: 'relative', zIndex: 2, fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }} />
        <h1 style={{ position: 'relative', zIndex: 2 }}><strong className="shimmer-text neon-glow">׳׳¨׳₪׳</strong></h1>
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          ׳׳₪׳§׳˜ ׳₪׳׳¦׳‘׳•, ׳ ׳•׳¦׳‘׳•, ׳¦׳™׳₪׳™׳™׳”, ׳›׳׳‘ ג€” ׳’׳׳” ׳׳™׳ ׳”׳׳•׳— ׳™׳›׳•׳ ׳׳”׳¨׳₪׳ ׳•׳׳₪׳’׳•׳¢ ׳“׳¨׳ ׳׳׳•׳ ׳” ׳•׳¦׳™׳₪׳™׳™׳”.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24 }}>
          <Link to="/disorders" className="hero-cta">׳׳׳—׳׳•׳× ׳•׳׳™׳§׳•׳™׳™׳ ג</Link>
        </div>
      </section>
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳₪׳׳¦׳‘׳•</div>
          <h2 className="section-headline">׳”׳›׳•׳— ׳©׳ ׳”׳׳׳•׳ ׳”</h2>
          <p className="section-lead">Placebo, nocebo, expectation ג€” ׳׳™׳ ׳”׳׳•׳— ׳׳©׳ ׳” ׳׳× ׳”׳’׳•׳£ ׳“׳¨׳ ׳׳׳•׳ ׳”.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳׳₪׳§׳˜ ׳₪׳׳¦׳‘׳•', '׳”׳›׳•׳— ׳©׳ ׳”׳׳׳•׳ ׳” ׳‘׳¨׳™׳₪׳•׳™.', BrainPlaceboEffect)}
          {gridItem('׳ ׳•׳¦׳‘׳•', '׳›׳©׳”׳׳׳•׳ ׳” ׳₪׳•׳’׳¢׳×.', BrainPlaceboNocebo)}
          {gridItem('׳”׳˜׳™׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳•׳×', 'Cognitive biases ג€” ׳”׳˜׳™׳•׳× ׳©׳׳©׳ ׳•׳× ׳×׳₪׳™׳¡׳”.', BrainCognitiveBias)}
        </div>
      </section>
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳›׳׳‘ ׳•׳’׳•׳£</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳©׳׳©׳ ׳” ׳׳× ׳”׳’׳•׳£</h2>
          <p className="section-lead">Pain modulation, mind-body, psychosomatic ג€” ׳”׳§׳©׳¨ ׳‘׳™׳ ׳׳•׳— ׳׳’׳•׳£.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳׳¡׳׳•׳ ׳›׳׳‘', 'Pain pathway ג€” ׳”׳׳•׳— ׳©׳׳¨׳’׳™׳© ׳›׳׳‘.', BrainPainPathway)}
          {gridItem('׳×׳’׳•׳‘׳× ׳׳—׳¥', 'Stress response ג€” ׳”׳׳•׳— ׳×׳—׳× ׳׳—׳¥.', BrainStressResponse)}
          {gridItem('׳”׳§׳׳” ׳¢׳ ׳׳—׳¥', 'Stress relief ג€” ׳”׳׳•׳— ׳©׳׳¨׳’׳™׳¢.', BrainStressRelief)}
          {gridItem('׳׳—׳¥', 'Stress ג€” ׳”׳׳•׳— ׳×׳—׳× ׳¢׳•׳׳¡.', BrainStress)}
          {gridItem('׳׳™׳׳•׳ ׳”׳˜׳™׳•׳×', 'Bias trainer ג€” ׳׳–׳”׳•׳× ׳”׳˜׳™׳•׳×.', BrainCognitiveBiasTrainer)}
        </div>
      </section>
      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>׳¨׳•׳¦׳” ׳׳—׳§׳•׳¨ ׳¢׳•׳“?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24, maxWidth: 500, margin: '0 auto 24px' }}>
          ׳”׳›׳ ׳¡ ׳׳‘׳¨׳™׳׳•׳× ׳”׳׳•׳— ג€” ׳×׳–׳•׳ ׳”, ׳›׳•׳©׳¨, ׳©׳™׳ ׳” ׳•׳׳—׳¥.
        </p>
        <Link to="/wellness" className="hero-cta">׳׳‘׳¨׳™׳׳•׳× ג</Link>
      </section>
    </div>
  )
}
export default BrainPlaceboPage
