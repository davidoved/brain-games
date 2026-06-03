import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import BrainEvolutionTree from '../components/BrainEvolutionTree'
import BrainEvolutionBrain from '../components/BrainEvolutionBrain'
import BrainEvolutionTimeline from '../components/BrainEvolutionTimeline'
import BrainComparativeAnatomy from '../components/BrainComparativeAnatomy'
import BrainNeuralDevelopment from '../components/BrainNeuralDevelopment'
import BrainNeuralTube from '../components/BrainNeuralTube'
import BrainNeuralMigration from '../components/BrainNeuralMigration'
import BrainNeuralPruning from '../components/BrainNeuralPruning'
import BrainNeurogenesisAdult from '../components/BrainNeurogenesisAdult'
import BrainAnimalIntelligence from '../components/BrainAnimalIntelligence'
import NeuralBackground from '../components/NeuralBackground'
import TiltCard from '../components/TiltCard'
import GlowText from '../components/GlowText'

function BrainEvolutionPage() {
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
        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳׳‘׳•׳׳•׳¦׳™׳”</div>
        <GlowText text="׳”׳׳•׳— ׳׳×׳₪׳×׳—" style={{ position: 'relative', zIndex: 2, fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }} />
        <h1 style={{ position: 'relative', zIndex: 2 }}><strong className="shimmer-text neon-glow">500 ׳׳™׳׳™׳•׳ ׳©׳ ׳”</strong></h1>
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          ׳׳”׳×׳•׳׳¢׳× C. elegans ׳•׳¢׳“ ׳”׳׳“׳ ג€” ׳’׳׳” ׳׳™׳ ׳”׳׳•׳— ׳”׳×׳₪׳×׳— ׳׳׳•׳¨׳ 500 ׳׳™׳׳™׳•׳ ׳©׳ ׳•׳× ׳׳‘׳•׳׳•׳¦׳™׳”.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24 }}>
          <Link to="/development" className="hero-cta">׳׳”׳×׳₪׳×׳—׳•׳× ׳•׳–׳“׳§׳ ׳•׳× ג</Link>
        </div>
      </section>
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¢׳¥ ׳׳‘׳•׳׳•׳¦׳™׳•׳ ׳™</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳‘׳›׳ ׳”׳׳™׳ ׳™׳</h2>
          <p className="section-lead">׳”׳©׳•׳•׳׳” ׳‘׳™׳ ׳׳•׳—׳•׳× ׳©׳ 10 ׳׳™׳ ׳™׳ ג€” ׳-302 ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳•׳¢׳“ 86 ׳׳™׳׳™׳׳¨׳“.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳¢׳¥ ׳׳‘׳•׳׳•׳¦׳™׳”', '10 ׳׳™׳ ׳™׳ ג€” ׳-C. elegans ׳•׳¢׳“ ׳”׳׳“׳.', BrainEvolutionTree)}
          {gridItem('׳׳‘׳•׳׳•׳¦׳™׳” ׳׳•׳—׳™׳×', 'Encephalization quotient, brain size.', BrainEvolutionBrain)}
          {gridItem('׳¦׳™׳¨ ׳–׳׳', '׳”׳׳‘׳•׳׳•׳¦׳™׳” ׳©׳ ׳”׳׳•׳— ׳׳׳•׳¨׳ ׳–׳׳.', BrainEvolutionTimeline)}
          {gridItem('׳׳ ׳˜׳•׳׳™׳” ׳”׳©׳•׳•׳׳×׳™׳×', '׳׳‘׳ ׳” ׳׳•׳—׳™ ׳‘׳׳™׳ ׳™׳ ׳©׳•׳ ׳™׳.', BrainComparativeAnatomy)}
        </div>
      </section>
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳”׳×׳₪׳×׳—׳•׳× ׳׳•׳—׳™׳×</div>
          <h2 className="section-headline">׳׳™׳ ׳”׳׳•׳— ׳ ׳‘׳ ׳”</h2>
          <p className="section-lead">Neurogenesis, migration, pruning ג€” ׳”׳×׳”׳׳™׳›׳™׳ ׳©׳™׳•׳¦׳¨׳™׳ ׳׳× ׳”׳׳•׳—.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳”׳×׳₪׳×׳—׳•׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳×', 'Neurogenesis, migration, differentiation.', BrainNeuralDevelopment)}
          {gridItem('׳¦׳™׳ ׳•׳¨ ׳¢׳¦׳‘׳™', 'Neural tube ג€” ׳”׳‘׳¡׳™׳¡ ׳©׳ ׳›׳ ׳”׳׳•׳—.', BrainNeuralTube)}
          {gridItem('׳ ׳“׳™׳“׳” ׳ ׳•׳™׳¨׳•׳ ׳™׳×', 'Neurons on the move ג€” ׳׳׳¦׳•׳ ׳׳× ׳׳§׳•׳׳.', BrainNeuralMigration)}
          {gridItem('׳—׳™׳×׳•׳ ׳ ׳•׳™׳¨׳•׳ ׳™', '׳׳™׳׳™׳׳¨׳“׳™׳ ׳ ׳•׳׳“׳™׳, ׳׳™׳׳™׳•׳ ׳™׳ ׳©׳•׳¨׳“׳™׳.', BrainNeuralPruning)}
          {gridItem('׳ ׳•׳™׳¨׳•׳’׳ ׳–׳” ׳‘׳‘׳’׳¨׳•׳×', '׳×׳׳™׳ ׳—׳“׳©׳™׳ ׳’׳ ׳׳—׳¨׳™ 60.', BrainNeurogenesisAdult)}
        </div>
      </section>
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳”׳©׳•׳•׳׳”</div>
          <h2 className="section-headline">׳׳™׳ ׳˜׳׳™׳’׳ ׳¦׳™׳” ׳‘׳׳׳׳›׳× ׳”׳—׳™׳•׳×</h2>
          <p className="section-lead">׳׳“׳, ׳“׳•׳׳₪׳™׳, ׳₪׳™׳, ׳©׳™׳׳₪׳ ׳–׳”, ׳¢׳•׳¨׳‘, ׳›׳׳‘, ׳—׳×׳•׳, ׳×׳׳ ׳•׳, C. elegans ג€” ׳”׳©׳•׳•׳׳” ׳׳§׳™׳₪׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <BrainAnimalIntelligence />
        </div>
      </section>
      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>׳¨׳•׳¦׳” ׳׳—׳§׳•׳¨ ׳¢׳•׳“?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24, maxWidth: 500, margin: '0 auto 24px' }}>
          ׳”׳›׳ ׳¡ ׳׳”׳×׳₪׳×׳—׳•׳× ׳•׳–׳“׳§׳ ׳•׳× ג€” ׳׳•׳— ׳”׳¢׳•׳‘׳¨, ׳”׳×׳‘׳’׳¨׳•׳× ׳•׳–׳“׳§׳ ׳•׳×.
        </p>
        <Link to="/development" className="hero-cta">׳׳”׳×׳₪׳×׳—׳•׳× ג</Link>
      </section>
    </div>
  )
}
export default BrainEvolutionPage
