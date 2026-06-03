import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import BrainWorkingMemory from '../components/BrainWorkingMemory'
import BrainWorkingMemoryDetailed from '../components/BrainWorkingMemoryDetailed'
import BrainWorkingMemoryModel from '../components/BrainWorkingMemoryModel'
import BrainWorkingMemoryCapacity from '../components/BrainWorkingMemoryCapacity'
import BrainWorkingCapacity from '../components/BrainWorkingCapacity'
import BrainExecutiveFunction from '../components/BrainExecutiveFunction'
import BrainPrefrontalCortex from '../components/BrainPrefrontalCortex'
import BrainAttention from '../components/BrainAttention'
import NeuralBackground from '../components/NeuralBackground'
import TiltCard from '../components/TiltCard'
import GlowText from '../components/GlowText'

function BrainWorkingMemoryPage() {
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
        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”</div>
        <GlowText text="׳”׳׳•׳— ׳©׳׳—׳–׳™׳§" style={{ position: 'relative', zIndex: 2, fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }} />
        <h1 style={{ position: 'relative', zIndex: 2 }}><strong className="shimmer-text neon-glow">׳‘׳¨׳׳©</strong></h1>
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          ׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”, ׳₪׳•׳ ׳§׳¦׳™׳•׳× ׳׳ ׳”׳׳™׳•׳×, ׳§׳™׳‘׳•׳׳×, PFC ג€” ׳’׳׳” ׳׳™׳ ׳”׳׳•׳— ׳׳—׳–׳™׳§ ׳•׳׳¢׳‘׳“ ׳׳™׳“׳¢ ׳‘׳–׳׳ ׳׳׳×.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24 }}>
          <Link to="/attention" className="hero-cta">׳׳§׳©׳‘ ׳•׳¨׳™׳›׳•׳– ג</Link>
        </div>
      </section>
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳™׳¡׳•׳“׳•׳×</div>
          <h2 className="section-headline">׳׳™׳ ׳”׳׳•׳— ׳׳—׳–׳™׳§ ׳׳™׳“׳¢</h2>
          <p className="section-lead">׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳” ג€” ׳”׳©׳•׳׳—׳ ׳©׳ ׳”׳׳•׳—, ׳©׳ ׳׳¢׳‘׳“׳™׳ ׳׳™׳“׳¢ ׳‘׳–׳׳ ׳׳׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”', '׳׳׳’׳¨ ׳–׳׳ ׳™ ג€” ׳׳ ׳™׳₪׳•׳׳¦׳™׳” ׳•׳¢׳™׳‘׳•׳“.', BrainWorkingMemory)}
          {gridItem('׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳” ג€” ׳₪׳™׳¨׳•׳˜', 'Phonological loop, visuospatial sketchpad.', BrainWorkingMemoryDetailed)}
          {gridItem('׳׳•׳“׳ ׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”', 'Baddeley & Hitch ג€” ׳”׳׳•׳“׳ ׳”׳§׳׳׳¡׳™.', BrainWorkingMemoryModel)}
          {gridItem('׳§׳™׳‘׳•׳׳×', '7ֲ±2 ג€” ׳”׳׳’׳‘׳׳” ׳”׳׳₪׳•׳¨׳¡׳׳×.', BrainWorkingMemoryCapacity)}
          {gridItem('׳§׳™׳‘׳•׳׳× ׳׳•׳¨׳—׳‘׳×', 'Chunking, expertise ג€” ׳׳”׳×׳’׳‘׳¨ ׳¢׳ ׳”׳׳’׳‘׳׳”.', BrainWorkingCapacity)}
        </div>
      </section>
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳₪׳•׳ ׳§׳¦׳™׳•׳× ׳׳ ׳”׳׳™׳•׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳©׳׳ ׳”׳ ׳”׳›׳</h2>
          <p className="section-lead">Inhibition, shifting, updating ג€” ׳”׳™׳›׳•׳׳•׳× ׳”׳׳ ׳”׳׳™׳•׳× ׳©׳׳ ׳”׳׳•׳× ׳׳× ׳”׳—׳©׳™׳‘׳”.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳₪׳•׳ ׳§׳¦׳™׳•׳× ׳׳ ׳”׳׳™׳•׳×', 'Inhibition, shifting, updating ג€” ׳”׳׳™׳‘׳”.', BrainExecutiveFunction)}
          {gridItem('PFC', '׳”׳‘׳§׳¨׳” ׳©׳׳ ׳”׳׳× ׳׳× ׳”׳”׳—׳׳˜׳•׳×.', BrainPrefrontalCortex)}
          {gridItem('׳§׳©׳‘', 'Focused, sustained, divided, selective.', BrainAttention)}
        </div>
      </section>
      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>׳¨׳•׳¦׳” ׳׳׳׳ ׳׳× ׳”׳–׳™׳›׳¨׳•׳?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24, maxWidth: 500, margin: '0 auto 24px' }}>
          ׳׳©׳—׳§׳™ ׳–׳™׳›׳¨׳•׳, n-back ׳•׳׳×׳’׳¨׳™׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳™׳ ג€” ׳›׳׳™׳ ׳׳׳™׳׳•׳ ׳™׳•׳׳™׳•׳׳™.
        </p>
        <Link to="/training" className="hero-cta">׳׳׳™׳׳•׳ ג</Link>
      </section>
    </div>
  )
}
export default BrainWorkingMemoryPage
