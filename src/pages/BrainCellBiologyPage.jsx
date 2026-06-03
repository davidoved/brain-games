import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import BrainCellTypes from '../components/BrainCellTypes'
import BrainAstrocytes from '../components/BrainAstrocytes'
import BrainOligodendrocytes from '../components/BrainOligodendrocytes'
import BrainMicroglia from '../components/BrainMicroglia'
import BrainMicrogliaFunction from '../components/BrainMicrogliaFunction'
import BrainEpendymalCells from '../components/BrainEpendymalCells'
import BrainRadialGlia from '../components/BrainRadialGlia'
import BrainSchwannCells from '../components/BrainSchwannCells'
import BrainGlialCells from '../components/BrainGlialCells'
import BrainMotorNeuron from '../components/BrainMotorNeuron'
import BrainSynapticTransmission from '../components/BrainSynapticTransmission'
import BrainSynapticVesicle from '../components/BrainSynapticVesicle'
import BrainAxonGrowth from '../components/BrainAxonGrowth'
import BrainMyelinationDevelopment from '../components/BrainMyelinationDevelopment'
import BrainSynaptogenesis from '../components/BrainSynaptogenesis'
import BrainNeurogenesisAdult from '../components/BrainNeurogenesisAdult'
import NeuralBackground from '../components/NeuralBackground'
import TiltCard from '../components/TiltCard'
import GlowText from '../components/GlowText'

function BrainCellBiologyPage() {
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

        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳‘׳™׳•׳׳•׳’׳™׳” ׳×׳׳™׳×</div>
        <GlowText text="׳×׳׳™ ׳”׳׳•׳—" style={{ position: 'relative', zIndex: 2, fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }} />
        <h1 style={{ position: 'relative', zIndex: 2 }}><strong className="shimmer-text neon-glow">׳•׳”׳’׳׳™׳”</strong></h1>
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          86 ׳׳™׳׳™׳׳¨׳“ ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳•׳׳₪׳™׳׳• ׳™׳•׳×׳¨ ׳×׳׳™ ׳’׳׳™׳” ג€” ׳’׳׳” ׳׳× ׳”׳¡׳•׳’׳™׳, ׳”׳×׳₪׳§׳•׳“׳™׳ ׳•׳”׳§׳©׳¨׳™׳ ׳©׳‘׳•׳ ׳™׳ ׳׳× ׳”׳׳•׳—.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24 }}>
          <Link to="/atlas" className="hero-cta">׳׳׳˜׳׳¡ ׳”׳׳•׳— ג</Link>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¡׳§׳™׳¨׳” ׳›׳׳׳™׳×</div>
          <h2 className="section-headline">׳׳˜׳׳¡ ׳×׳׳™ ׳”׳׳•׳—</h2>
          <p className="section-lead">16 ׳¡׳•׳’׳™ ׳×׳׳™׳ ׳׳¨׳›׳–׳™׳™׳ ג€” ׳׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳₪׳™׳¨׳׳™׳“׳׳™׳™׳ ׳•׳¢׳“ ׳׳™׳§׳¨׳•׳’׳׳™׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px' }}>
          <BrainCellTypes />
        </div>
      </section>

      {/* GLIA */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳×׳׳™ ׳’׳׳™׳”</div>
          <h2 className="section-headline">׳”׳×׳•׳׳›׳™׳ ׳©׳ ׳”׳׳•׳—</h2>
          <p className="section-lead">׳×׳׳™ ׳’׳׳™׳” ׳׳”׳•׳•׳™׳ ׳™׳•׳×׳¨ ׳׳׳—׳¦׳™׳× ׳׳›׳׳ ׳×׳׳™ ׳”׳׳•׳— ג€” ׳•׳™׳© ׳׳”׳ ׳×׳₪׳§׳™׳“׳™׳ ׳§׳¨׳™׳˜׳™׳™׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳׳¡׳˜׳¨׳•׳¦׳™׳˜׳™׳', '׳×׳׳™ ׳›׳•׳›׳‘ ג€” ׳™׳•׳×׳¨ ׳׳ ׳•׳™׳¨׳•׳ ׳™׳!', BrainAstrocytes)}
          {gridItem('׳׳•׳׳™׳’׳•׳“׳ ׳“׳¨׳•׳¦׳™׳˜׳™׳', '׳׳™׳׳׳™׳ ג€” ׳”׳׳‘׳•׳“׳“׳™׳ ׳©׳ ׳”׳׳•׳—.', BrainOligodendrocytes)}
          {gridItem('׳׳™׳§׳¨׳•׳’׳׳™׳”', '׳×׳׳™ ׳׳¢׳¨׳›׳× ׳”׳—׳™׳¡׳•׳ ׳©׳ ׳”׳׳•׳—.', BrainMicroglia)}
          {gridItem('׳׳™׳§׳¨׳•׳’׳׳™׳” ג€” ׳×׳₪׳§׳•׳“׳™׳', '׳ ׳™׳§׳•׳™, ׳”׳’׳ ׳” ׳•׳×׳™׳§׳•׳.', BrainMicrogliaFunction)}
          {gridItem('׳×׳׳™ ׳׳₪׳ ׳“׳™׳', '׳ ׳•׳–׳ ׳׳•׳—׳™-׳©׳“׳¨׳×׳™ ׳•׳–׳¨׳™׳׳”.', BrainEpendymalCells)}
          {gridItem('׳’׳׳™׳” ׳¨׳“׳™׳׳׳™׳×', '׳׳¡׳׳•׳׳™ ׳ ׳“׳™׳“׳” ׳•׳”׳×׳₪׳×׳—׳•׳×.', BrainRadialGlia)}
          {gridItem('׳×׳׳™ ׳©׳•׳•׳׳', '׳™׳•׳¦׳¨׳™ ׳”׳׳™׳׳׳™׳ ׳‘-PNS.', BrainSchwannCells)}
          {gridItem('׳’׳׳™׳” ג€” ׳¡׳§׳™׳¨׳”', '׳›׳ ׳×׳׳™ ׳”׳×׳׳™׳›׳” ׳‘׳׳•׳—.', BrainGlialCells)}
        </div>
      </section>

      {/* NEURONS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳ ׳•׳™׳¨׳•׳ ׳™׳</div>
          <h2 className="section-headline">׳™׳—׳™׳“׳•׳× ׳”׳¢׳™׳‘׳•׳“ ׳©׳ ׳”׳׳•׳—</h2>
          <p className="section-lead">׳”׳×׳׳™׳ ׳©׳׳™׳™׳¦׳¨׳™׳, ׳׳¢׳‘׳™׳¨׳™׳ ׳•׳׳¢׳‘׳“׳™׳ ׳׳™׳“׳¢ ׳—׳©׳׳׳™.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳ ׳•׳™׳¨׳•׳ ׳׳•׳˜׳•׳¨׳™', '׳₪׳§׳•׳“׳•׳× ׳×׳ ׳•׳¢׳” ׳׳©׳¨׳™׳¨׳™׳.', BrainMotorNeuron)}
        </div>
      </section>

      {/* SYNAPSES & GROWTH */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¡׳™׳ ׳₪׳¡׳•׳× ׳•׳¦׳׳™׳—׳”</div>
          <h2 className="section-headline">׳׳™׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳׳×׳—׳‘׳¨׳™׳ ׳•׳’׳“׳׳™׳</h2>
          <p className="section-lead">׳”׳׳ ׳’׳ ׳•׳ ׳™׳ ׳©׳™׳•׳¦׳¨׳™׳, ׳׳—׳–׳§׳™׳ ׳•׳׳×׳§׳ ׳™׳ ׳׳× ׳”׳¨׳©׳×׳•׳× ׳”׳¢׳¦׳‘׳™׳•׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳׳¢׳‘׳¨ ׳¡׳™׳ ׳₪׳˜׳™', '׳׳™׳ ׳׳•׳×׳•׳× ׳¢׳•׳‘׳¨׳™׳ ׳‘׳™׳ ׳×׳׳™׳.', BrainSynapticTransmission)}
          {gridItem('׳©׳§׳™׳§׳™׳ ׳¡׳™׳ ׳₪׳˜׳™׳™׳', '׳׳—׳¡׳•׳ ׳•׳©׳—׳¨׳•׳¨ ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳.', BrainSynapticVesicle)}
          {gridItem('׳¦׳׳™׳—׳× ׳׳§׳¡׳•׳ ׳™׳', '׳׳™׳ ׳¡׳™׳‘׳™ ׳¢׳¦׳‘ ׳׳•׳¦׳׳™׳ ׳׳× ׳“׳¨׳›׳.', BrainAxonGrowth)}
          {gridItem('׳׳™׳׳׳™׳ ׳¦׳™׳” ג€” ׳”׳×׳₪׳×׳—׳•׳×', '׳‘׳™׳“׳•׳“ ׳¡׳™׳‘׳™׳ ׳‘׳׳”׳׳ ׳”׳—׳™׳™׳.', BrainMyelinationDevelopment)}
          {gridItem('׳¡׳™׳ ׳₪׳˜׳•׳’׳ ׳–׳”', '׳™׳¦׳™׳¨׳× ׳§׳©׳¨׳™׳ ׳—׳“׳©׳™׳.', BrainSynaptogenesis)}
          {gridItem('׳ ׳•׳™׳¨׳•׳’׳ ׳–׳” ׳‘׳‘׳’׳¨׳•׳×', '׳×׳׳™׳ ׳—׳“׳©׳™׳ ׳’׳ ׳׳—׳¨׳™ ׳’׳™׳ 20.', BrainNeurogenesisAdult)}
        </div>
      </section>

      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>׳¨׳•׳¦׳” ׳׳—׳§׳•׳¨ ׳¢׳•׳“?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24, maxWidth: 500, margin: '0 auto 24px' }}>
          ׳”׳›׳ ׳¡ ׳׳׳˜׳׳¡ ׳”׳׳•׳— ׳”׳׳§׳™׳£ ג€” ׳׳–׳•׳¨׳™׳, ׳×׳׳™׳, ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳ ׳•׳¢׳•׳“.
        </p>
        <Link to="/atlas" className="hero-cta">׳׳׳˜׳׳¡ ׳”׳׳•׳— ג</Link>
      </section>
    </div>
  )
}

export default BrainCellBiologyPage
