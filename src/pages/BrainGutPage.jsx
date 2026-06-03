import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import BrainGutBrainAxis from '../components/BrainGutBrainAxis'
import BrainGutBrainDetailed from '../components/BrainGutBrainDetailed'
import BrainMicrobiomeStrains from '../components/BrainMicrobiomeStrains'
import BrainNutrition from '../components/BrainNutrition'
import BrainNutritionBrain from '../components/BrainNutritionBrain'
import BrainHydration from '../components/BrainHydration'
import BrainHomeostasis from '../components/BrainHomeostasis'
import NeuralBackground from '../components/NeuralBackground'
import TiltCard from '../components/TiltCard'
import GlowText from '../components/GlowText'

function BrainGutPage() {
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
        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳׳¢׳™</div>
        <GlowText text="׳”׳׳•׳— ׳”׳©׳ ׳™" style={{ position: 'relative', zIndex: 2, fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }} />
        <h1 style={{ position: 'relative', zIndex: 2 }}><strong className="shimmer-text neon-glow">׳‘׳‘׳˜׳</strong></h1>
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          ׳¦׳™׳¨ ׳׳•׳—-׳׳¢׳™, ׳׳™׳§׳¨׳•׳‘׳™׳•׳, ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳ ׳‘׳׳¢׳™ ג€” ׳’׳׳” ׳׳™׳ ׳”׳‘׳˜׳ ׳׳©׳₪׳™׳¢׳” ׳¢׳ ׳”׳׳•׳—.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24 }}>
          <Link to="/nutrition" className="hero-cta">׳׳×׳–׳•׳ ׳” ׳׳•׳—׳™׳× ג</Link>
        </div>
      </section>
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¦׳™׳¨ ׳׳•׳—-׳׳¢׳™</div>
          <h2 className="section-headline">׳”׳§׳©׳¨ ׳”׳‘׳׳×׳™ ׳ ׳¨׳׳”</h2>
          <p className="section-lead">׳׳™׳ ׳”׳׳¢׳™ ׳׳“׳‘׳¨ ׳¢׳ ׳”׳׳•׳—? Vagus nerve, serotonin, microbiome ג€” ׳”׳׳¡׳׳•׳׳™׳ ׳”׳¡׳•׳“׳™׳™׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳¦׳™׳¨ ׳׳•׳—-׳׳¢׳™', 'Gut-brain axis ג€” ׳”׳§׳©׳¨ ׳”׳‘׳™-directional.', BrainGutBrainAxis)}
          {gridItem('׳׳•׳—-׳׳¢׳™ ג€” ׳₪׳™׳¨׳•׳˜', 'Vagus nerve, immune signaling, metabolites.', BrainGutBrainDetailed)}
          {gridItem('׳׳™׳§׳¨׳•׳‘׳™׳•׳', 'Bacteria strains ג€” Lactobacillus, Bifidobacterium.', BrainMicrobiomeStrains)}
        </div>
      </section>
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳×׳–׳•׳ ׳”</div>
          <h2 className="section-headline">׳׳” ׳׳׳›׳•׳ ׳׳׳•׳—</h2>
          <p className="section-lead">׳—׳•׳׳¦׳•׳× ׳©׳•׳׳, ׳•׳™׳˜׳׳™׳ ׳™׳, ׳׳™׳ ׳¨׳׳™׳ ׳•׳”׳™׳“׳¨׳¦׳™׳” ג€” ׳”׳׳¨׳›׳™׳‘׳™׳ ׳©׳‘׳•׳ ׳™׳ ׳׳× ׳”׳׳•׳—.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳×׳–׳•׳ ׳” ׳׳•׳—׳™׳×', 'DHA, B12, antioxidants ג€” ׳”׳‘׳¡׳™׳¡.', BrainNutrition)}
          {gridItem('׳׳–׳•׳ ׳׳׳•׳—', '׳“׳™׳¨׳•׳’ ׳׳–׳•׳ ׳•׳× ג€” ׳׳™׳ ׳˜׳¨׳׳§׳˜׳™׳‘׳™.', BrainNutritionBrain)}
          {gridItem('׳”׳™׳“׳¨׳¦׳™׳”', '׳׳™׳ = ׳׳•׳— ׳¢׳•׳‘׳“.', BrainHydration)}
        </div>
      </section>
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳”׳•׳׳™׳׳•׳¡׳˜׳–׳™׳¡</div>
          <h2 className="section-headline">׳‘׳§׳¨׳” ׳₪׳ ׳™׳׳™׳× ג€” ׳”׳׳•׳— ׳›׳×׳¨׳׳•׳¡׳˜׳˜</h2>
          <p className="section-lead">׳˜׳׳₪׳¨׳˜׳•׳¨׳”, ׳¨׳¢׳‘, ׳¦׳׳, ׳׳—׳¥ ׳“׳, ׳ ׳©׳™׳׳” ׳•׳׳—׳–׳•׳¨ ׳©׳™׳ ׳” ג€” ׳”׳›׳ ׳׳‘׳•׳§׳¨ ׳׳”׳׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <BrainHomeostasis />
        </div>
      </section>
      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>׳¨׳•׳¦׳” ׳׳©׳₪׳¨ ׳׳× ׳”׳×׳–׳•׳ ׳” ׳©׳׳?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24, maxWidth: 500, margin: '0 auto 24px' }}>
          ׳׳“׳¨׳™׳›׳™ ׳׳–׳•׳, ׳‘׳•׳—׳ ׳™׳ ׳•׳›׳׳™׳ ׳׳×׳–׳•׳ ׳” ׳׳•׳₪׳˜׳™׳׳׳™׳× ׳׳׳•׳—.
        </p>
        <Link to="/nutrition" className="hero-cta">׳׳×׳–׳•׳ ׳” ג</Link>
      </section>
    </div>
  )
}
export default BrainGutPage
