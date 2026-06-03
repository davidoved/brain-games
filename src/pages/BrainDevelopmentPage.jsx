import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import BrainFetalBrain from '../components/BrainFetalBrain'
import BrainChildDevelopment from '../components/BrainChildDevelopment'
import BrainAdolescentBrain from '../components/BrainAdolescentBrain'
import BrainAging from '../components/BrainAging'
import BrainAgingBrain from '../components/BrainAgingBrain'
import BrainAgingCortex from '../components/BrainAgingCortex'
import BrainNeuralDevelopment from '../components/BrainNeuralDevelopment'
import BrainNeuralTube from '../components/BrainNeuralTube'
import BrainNeuralMigration from '../components/BrainNeuralMigration'
import BrainNeuralPruning from '../components/BrainNeuralPruning'
import BrainSynapticPruning from '../components/BrainSynapticPruning'
import BrainSynapticPruningDetailed from '../components/BrainSynapticPruningDetailed'
import BrainMyelinationDevelopment from '../components/BrainMyelinationDevelopment'
import BrainCriticalPeriods from '../components/BrainCriticalPeriods'
import BrainSensitivePeriods from '../components/BrainSensitivePeriods'
import BrainExperiencePlasticity from '../components/BrainExperiencePlasticity'
import BrainNeurogenesisAdult from '../components/BrainNeurogenesisAdult'
import BrainNeurogenesisMechanisms from '../components/BrainNeurogenesisMechanisms'
import BrainNeurogenesisFactors from '../components/BrainNeurogenesisFactors'
import BrainNeuroplasticityAging from '../components/BrainNeuroplasticityAging'
import BrainCognitiveReserve from '../components/BrainCognitiveReserve'
import BrainCognitiveReserveBuilding from '../components/BrainCognitiveReserveBuilding'
import BrainCognitiveAging from '../components/BrainCognitiveAging'
import BrainDevelopmentTimeline from '../components/BrainDevelopmentTimeline'
import BrainNeurogenesisDetailed from '../components/BrainNeurogenesisDetailed'
import NeuralBackground from '../components/NeuralBackground'
import TiltCard from '../components/TiltCard'
import GlowText from '../components/GlowText'

function BrainDevelopmentPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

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
        <div className="aurora-bg" />
        <div className="floating-orb orb-1" />
        <div className="floating-orb orb-2" />
        <div className="floating-orb orb-3" />

        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳”׳×׳₪׳×׳—׳•׳×</div>
        <GlowText text="׳”׳׳•׳— ׳׳×׳₪׳×׳—" style={{ position: 'relative', zIndex: 2, fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }} />
        <h1 style={{ position: 'relative', zIndex: 2 }}><strong className="shimmer-text neon-glow">׳•׳׳–׳“׳§׳</strong></h1>
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          ׳׳”׳¢׳•׳‘׳¨ ׳•׳¢׳“ ׳”׳’׳™׳ ׳”׳©׳׳™׳©׳™ ג€” ׳’׳׳” ׳׳™׳ ׳”׳׳•׳— ׳ ׳‘׳ ׳”, ׳׳×׳₪׳×׳—, ׳׳©׳×׳ ׳” ׳•׳׳×׳׳•׳“׳“ ׳¢׳ ׳”׳–׳“׳§׳ ׳•׳×.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24 }}>
          <Link to="/atlas" className="hero-cta">׳׳׳˜׳׳¡ ׳”׳׳•׳— ג</Link>
        </div>
      </section>

      {/* EARLY DEVELOPMENT */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳”׳×׳₪׳×׳—׳•׳× ׳׳•׳§׳“׳׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳ ׳‘׳ ׳”</h2>
          <p className="section-lead">׳׳”׳”׳×׳—׳׳” ג€” ׳׳™׳ ׳”׳׳•׳— ׳׳×׳₪׳×׳— ׳׳”׳¢׳•׳‘׳¨ ׳•׳¢׳“ ׳”׳™׳׳“׳•׳× ׳”׳׳•׳§׳“׳׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳׳•׳— ׳”׳¢׳•׳‘׳¨', '׳×׳”׳׳™׳›׳™ ׳”׳”׳×׳—׳׳” ג€” Neural tube, neurogenesis.', BrainFetalBrain)}
          {gridItem('׳”׳×׳₪׳×׳—׳•׳× ׳”׳™׳׳“', 'Synaptogenesis, pruning, myelination ג€” ׳”׳©׳ ׳™׳ ׳”׳¨׳׳©׳•׳ ׳•׳×.', BrainChildDevelopment)}
          {gridItem('׳”׳×׳₪׳×׳—׳•׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳×', 'Neurogenesis, migration, differentiation.', BrainNeuralDevelopment)}
          {gridItem('׳¦׳™׳ ׳•׳¨ ׳¢׳¦׳‘׳™', 'Neural tube ג€” ׳”׳‘׳¡׳™׳¡ ׳©׳ ׳›׳ ׳”׳׳•׳—.', BrainNeuralTube)}
          {gridItem('׳ ׳“׳™׳“׳” ׳ ׳•׳™׳¨׳•׳ ׳™׳×', 'Neurons on the move ג€” ׳׳׳¦׳•׳ ׳׳× ׳׳§׳•׳׳.', BrainNeuralMigration)}
          {gridItem('׳—׳™׳×׳•׳ ׳ ׳•׳™׳¨׳•׳ ׳™', '׳׳™׳׳™׳׳¨׳“׳™׳ ׳ ׳•׳׳“׳™׳, ׳׳™׳׳™׳•׳ ׳™׳ ׳©׳•׳¨׳“׳™׳.', BrainNeuralPruning)}
          {gridItem('׳—׳™׳×׳•׳ ׳¡׳™׳ ׳₪׳˜׳™', 'Use it or lose it ג€” ׳”׳׳•׳— ׳׳ ׳§׳”.', BrainSynapticPruning)}
          {gridItem('׳—׳™׳×׳•׳ ׳¡׳™׳ ׳₪׳˜׳™ ג€” ׳₪׳™׳¨׳•׳˜', '׳’׳™׳׳׳™ ׳”׳—׳™׳×׳•׳ ׳•׳”׳©׳₪׳¢׳•׳×.', BrainSynapticPruningDetailed)}
          {gridItem('׳׳™׳׳׳™׳ ׳¦׳™׳”', '׳‘׳™׳“׳•׳“ ׳¡׳™׳‘׳™׳ ג€” ׳”׳׳”׳™׳¨׳•׳× ׳©׳ ׳”׳׳•׳—.', BrainMyelinationDevelopment)}
        </div>
      </section>

      {/* CRITICAL PERIODS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳×׳§׳•׳₪׳•׳× ׳׳₪׳×׳—</div>
          <h2 className="section-headline">׳—׳׳•׳ ׳•׳× ׳”׳–׳“׳׳ ׳•׳×</h2>
          <p className="section-lead">׳×׳§׳•׳₪׳•׳× ׳§׳¨׳™׳˜׳™׳•׳× ׳•׳¨׳’׳™׳©׳•׳× ג€” ׳׳ ׳׳ ׳¢׳›׳©׳™׳•, ׳׳×׳™?</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳×׳§׳•׳₪׳•׳× ׳§׳¨׳™׳˜׳™׳•׳×', '׳—׳׳•׳ ׳•׳× ׳©׳׳™ ׳׳₪׳©׳¨ ׳׳”׳—׳׳™׳¥.', BrainCriticalPeriods)}
          {gridItem('׳×׳§׳•׳₪׳•׳× ׳¨׳’׳™׳©׳•׳×', '׳—׳׳•׳ ׳•׳× ׳¨׳—׳‘׳™׳ ׳™׳•׳×׳¨ ג€” ׳׳‘׳ ׳¢׳“׳™׳™׳ ׳׳•׳’׳‘׳׳™׳.', BrainSensitivePeriods)}
          {gridItem('׳₪׳׳¡׳˜׳™׳•׳× ׳׳ ׳™׳¡׳™׳•׳', 'Experience shapes the brain.', BrainExperiencePlasticity)}
        </div>
      </section>

      {/* ADOLESCENCE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳”׳×׳‘׳’׳¨׳•׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳©׳ ׳”׳ ׳¢׳¨</h2>
          <p className="section-lead">׳׳” ׳§׳•׳¨׳” ׳‘׳׳•׳— ׳‘׳×׳§׳•׳₪׳× ׳”׳”׳×׳‘׳’׳¨׳•׳× ג€” ׳¡׳¢׳¨׳× ׳”׳•׳¨׳׳•׳ ׳™׳ ׳•׳₪׳׳¡׳˜׳™׳•׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳׳•׳— ׳”׳׳×׳‘׳’׳¨', 'Prefrontal cortex, dopamine, risk-taking.', BrainAdolescentBrain)}
        </div>
      </section>

      {/* AGING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳”׳–׳“׳§׳ ׳•׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳‘׳’׳™׳ ׳”׳©׳׳™׳©׳™</h2>
          <p className="section-lead">׳׳™׳ ׳”׳׳•׳— ׳׳×׳ ׳•׳•׳ ׳•׳׳™׳ ׳׳₪׳©׳¨ ׳׳©׳׳•׳¨ ׳¢׳׳™׳• ׳¦׳¢׳™׳¨ ג€” ׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳× ׳‘׳›׳ ׳’׳™׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳”׳–׳“׳§׳ ׳•׳×', '׳׳” ׳׳©׳×׳ ׳” ׳‘׳’׳™׳ ׳׳‘׳•׳’׳¨?', BrainAging)}
          {gridItem('׳׳•׳— ׳׳–׳“׳§׳', '׳”׳׳‘׳ ׳™׳ ׳©׳ ׳₪׳’׳¢׳™׳ ג€” ׳•׳”׳׳¡׳˜׳¨׳˜׳’׳™׳•׳× ׳׳©׳™׳׳•׳¨.', BrainAgingBrain)}
          {gridItem('׳”׳–׳“׳§׳ ׳•׳× ׳”׳§׳׳™׳₪׳”', 'Cortical thinning, white matter changes.', BrainAgingCortex)}
          {gridItem('׳₪׳׳¡׳˜׳™׳•׳× ׳‘׳–׳™׳§׳ ׳”', 'Old dogs CAN learn new tricks.', BrainNeuroplasticityAging)}
          {gridItem('׳ ׳•׳™׳¨׳•׳’׳ ׳–׳” ׳‘׳‘׳’׳¨׳•׳×', '׳×׳׳™׳ ׳—׳“׳©׳™׳ ׳’׳ ׳׳—׳¨׳™ 60.', BrainNeurogenesisAdult)}
          {gridItem('׳׳ ׳’׳ ׳•׳ ׳™ ׳ ׳•׳™׳¨׳•׳’׳ ׳–׳”', 'BDNF, exercise, enriched environment.', BrainNeurogenesisMechanisms)}
          {gridItem('׳’׳•׳¨׳׳™ ׳ ׳•׳™׳¨׳•׳’׳ ׳–׳”', '׳׳” ׳׳¢׳•׳“׳“ ׳•׳׳” ׳׳¢׳›׳‘.', BrainNeurogenesisFactors)}
          {gridItem('׳¢׳×׳•׳“׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×', 'Cognitive reserve ג€” ׳׳׳” ׳™׳© ׳׳׳™ ׳©׳׳׳“ ׳™׳•׳×׳¨ ׳™׳×׳¨׳•׳?', BrainCognitiveReserve)}
          {gridItem('׳‘׳ ׳™׳™׳× ׳¢׳×׳•׳“׳”', '׳׳™׳ ׳׳‘׳ ׳•׳× ׳¢׳×׳•׳“׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×.', BrainCognitiveReserveBuilding)}
          {gridItem('׳”׳–׳“׳§׳ ׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×', '׳׳™׳–׳” ׳™׳›׳•׳׳•׳× ׳ ׳©׳׳¨׳•׳× ׳•׳׳™׳׳• ׳ ׳¢׳׳׳•׳×?', BrainCognitiveAging)}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¦׳™׳¨ ׳–׳׳</div>
          <h2 className="section-headline">׳¦׳™׳¨ ׳”׳–׳׳ ׳©׳ ׳”׳×׳₪׳×׳—׳•׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">12 ׳©׳׳‘׳™׳ ג€” ׳׳”׳”׳×׳¢׳‘׳¨׳•׳× ׳•׳¢׳“ ׳”׳–׳™׳§׳ ׳”. ׳׳” ׳§׳•׳¨׳” ׳‘׳›׳ ׳©׳׳‘ ׳•׳׳™׳ ׳–׳” ׳׳©׳₪׳™׳¢ ׳¢׳׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <BrainDevelopmentTimeline />
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳ ׳•׳™׳¨׳•׳’׳ ׳–׳”</div>
          <h2 className="section-headline">׳ ׳•׳™׳¨׳•׳’׳ ׳–׳” ג€” ׳’׳•׳¨׳׳™׳ ׳׳©׳₪׳™׳¢׳™׳</h2>
          <p className="section-lead">12 ׳’׳•׳¨׳׳™׳ ג€” ׳׳”׳׳’׳‘׳™׳¨ (׳׳™׳¨׳•׳‘׳™, ׳©׳™׳ ׳”, ׳₪׳׳‘׳•׳ ׳•׳׳™׳“׳™׳) ׳׳׳“׳›׳ (׳¡׳˜׳¨׳¡, ׳׳׳›׳•׳”׳•׳, ׳’׳™׳).</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <BrainNeurogenesisDetailed />
        </div>
      </section>

      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>׳¨׳•׳¦׳” ׳׳©׳׳•׳¨ ׳¢׳ ׳׳•׳— ׳¦׳¢׳™׳¨?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24, maxWidth: 500, margin: '0 auto 24px' }}>
          ׳׳™׳׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™, ׳×׳–׳•׳ ׳”, ׳©׳™׳ ׳” ׳•׳₪׳¢׳™׳׳•׳× ׳’׳•׳₪׳ ׳™׳× ג€” ׳”׳›׳׳™׳ ׳׳©׳׳™׳¨׳” ׳¢׳ ׳׳•׳— ׳‘׳¨׳™׳ ׳‘׳›׳ ׳’׳™׳.
        </p>
        <Link to="/wellness" className="hero-cta">׳׳‘׳¨׳™׳׳•׳× ׳”׳׳•׳— ג</Link>
      </section>
    </div>
  )
}

export default BrainDevelopmentPage
