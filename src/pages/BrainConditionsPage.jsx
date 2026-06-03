import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import BrainAlzheimerMechanisms from '../components/BrainAlzheimerMechanisms'
import BrainParkinsonMechanisms from '../components/BrainParkinsonMechanisms'
import BrainStrokeTypes from '../components/BrainStrokeTypes'
import BrainEpilepsy from '../components/BrainEpilepsy'
import BrainMigraine from '../components/BrainMigraine'
import BrainTBIRecovery from '../components/BrainTBIRecovery'
import BrainConcussionEffects from '../components/BrainConcussionEffects'
import BrainMentalDisorders from '../components/BrainMentalDisorders'
import BrainNeurodegeneration from '../components/BrainNeurodegeneration'
import BrainNeuroinflammation from '../components/BrainNeuroinflammation'
import BrainPsychoactiveDrugs from '../components/BrainPsychoactiveDrugs'
import BrainHeadacheTypes from '../components/BrainHeadacheTypes'
import BrainNeurodegenerativeDetailed from '../components/BrainNeurodegenerativeDetailed'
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

export default function BrainConditionsPage() {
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
        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳׳—׳׳•׳× ׳•׳”׳₪׳¨׳¢׳•׳×</div>
        <h1 style={{ position: 'relative', zIndex: 2 }}>׳׳—׳׳•׳× ׳׳•׳—<br/><strong className="shimmer-text neon-glow">׳•׳”׳×׳₪׳×׳—׳•׳™׳•׳× ׳‘׳׳—׳§׳¨</strong></h1>
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          ׳׳׳¦׳”׳™׳™׳׳¨, ׳₪׳¨׳§׳™׳ ׳¡׳•׳, ׳©׳‘׳¥, ׳׳₪׳™׳׳₪׳¡׳™׳”, ׳׳™׳’׳¨׳ ׳”, TBI ׳•׳¢׳•׳“ ג€” ׳׳”׳§׳׳™׳ ׳™׳§׳” ׳•׳¢׳“ ׳”׳׳¢׳‘׳“׳”.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24 }}>
          <Link to="/disorders" className="hero-cta">׳׳׳—׳׳•׳× ׳ ׳•׳™׳¨׳•׳׳•׳’׳™׳•׳× ג</Link>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳ ׳•׳™׳¨׳•׳“׳’׳ ׳¨׳˜׳™׳‘׳™׳•׳×</div>
          <h2 className="section-headline">׳׳—׳׳•׳× ׳ ׳™׳•׳•׳ ׳™׳•׳× ׳©׳ ׳”׳׳•׳—</h2>
          <p className="section-lead">׳”׳™׳“׳¢ ׳”׳¢׳“׳›׳ ׳™ ׳‘׳™׳•׳×׳¨ ׳¢׳ ׳׳ ׳’׳ ׳•׳ ׳™׳, ׳׳‘׳—׳•׳ ׳•׳˜׳™׳₪׳•׳׳™׳ ׳׳×׳₪׳×׳—׳™׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1200, margin: '0 auto 40px' }}>
          {gridItem('׳׳—׳׳× ׳׳׳¦׳”׳™׳™׳׳¨', '׳₪׳׳§׳•׳× ׳׳׳™׳׳•׳׳™׳“, ׳¦׳‘׳¨׳™ ׳˜׳׳•, ׳׳˜׳¨׳•׳₪׳™׳” ׳”׳™׳₪׳•׳§׳׳₪׳׳™׳×.', BrainAlzheimerMechanisms)}
          {gridItem('׳׳—׳׳× ׳₪׳¨׳§׳™׳ ׳¡׳•׳', '׳׳•׳•׳× ׳“׳•׳₪׳׳™׳ ׳¨׳’׳™ ג€” substantia nigra. Lewy bodies.', BrainParkinsonMechanisms)}
          {gridItem('׳ ׳•׳™׳¨׳•׳“׳’׳ ׳¨׳¦׳™׳”', 'ALS, Huntington, FTD, MSA ג€” ׳¡׳§׳™׳¨׳” ׳׳§׳™׳₪׳”.', BrainNeurodegeneration)}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳©׳‘׳¥ ׳•׳˜׳¨׳׳•׳׳”</div>
          <h2 className="section-headline">׳₪׳’׳™׳¢׳•׳× ׳׳•׳—׳™׳•׳× ׳—׳׳•׳¨׳•׳×</h2>
          <p className="section-lead">FAST, ׳©׳™׳§׳•׳, ׳•׳׳” ׳—׳“׳© ׳‘׳˜׳™׳₪׳•׳ ׳‘-TBI ׳•׳©׳‘׳¥.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1200, margin: '0 auto 40px' }}>
          {gridItem('׳©׳‘׳¥ ׳׳•׳—׳™', '85% ׳׳™׳¡׳›׳׳™, 15% ׳”׳׳•׳¨׳’׳™ ג€” FAST ׳׳¦׳™׳ ׳—׳™׳™׳.', BrainStrokeTypes)}
          {gridItem('׳׳›׳× ׳׳•׳— (TBI)', ' concussion, contusion, diffuse axonal injury.', BrainConcussionEffects)}
          {gridItem('׳©׳™׳§׳•׳ TBI', '׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×, neurorehabilitation, ׳×׳•׳¦׳׳•׳×.', BrainTBIRecovery)}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳₪׳™׳׳₪׳¡׳™׳” ׳•׳›׳׳‘</div>
          <h2 className="section-headline">׳”׳₪׳¨׳¢׳•׳× ׳—׳©׳׳׳™׳•׳× ׳•׳›׳׳‘</h2>
          <p className="section-lead">׳₪׳¨׳›׳•׳¡׳™׳, ׳׳™׳’׳¨׳ ׳”, ׳•׳ ׳™׳”׳•׳ ׳›׳׳‘ ׳›׳¨׳•׳ ׳™.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1200, margin: '0 auto 40px' }}>
          {gridItem('׳׳₪׳™׳׳₪׳¡׳™׳”', '׳¡׳•׳’׳™ ׳₪׳¨׳›׳•׳¡׳™׳, ׳׳ ׳’׳ ׳•׳ ׳™׳, ׳×׳¨׳•׳₪׳•׳×, VNS, RNS.', BrainEpilepsy)}
          {gridItem('׳׳™׳’׳¨׳ ׳”', 'CGRP, aura, trigeminovascular system, ׳˜׳™׳₪׳•׳׳™׳ ׳—׳“׳©׳™׳.', BrainMigraine)}
          {gridItem('׳“׳׳§׳× ׳ ׳•׳™׳¨׳•', 'microglia, cytokines, BBB disruption, implications.', BrainNeuroinflammation)}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳‘׳¨׳™׳׳•׳× ׳ ׳₪׳©׳™׳×</div>
          <h2 className="section-headline">׳”׳₪׳¨׳¢׳•׳× ׳ ׳₪׳©׳™׳•׳× ׳•׳”׳׳•׳—</h2>
          <p className="section-lead">׳”׳§׳©׳¨ ׳‘׳™׳ ׳׳‘׳ ׳” ׳׳•׳—׳™, ׳ ׳•׳™׳¨׳•׳›׳™׳׳™׳” ׳•׳×׳¡׳׳™׳ ׳™׳ ׳ ׳₪׳©׳™׳™׳.</p>
        </div>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <BrainMentalDisorders />
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¡׳׳™׳ ׳•׳”׳׳•׳—</div>
          <h2 className="section-headline">׳¡׳׳™׳ ׳₪׳¡׳™׳›׳•׳׳§׳˜׳™׳‘׳™׳™׳ ׳•׳”׳©׳₪׳¢׳×׳ ׳¢׳ ׳”׳׳•׳—</h2>
          <p className="section-lead">Stimulants, depressants, opioids, psychedelics, cannabis, dissociatives ג€” ׳׳ ׳’׳ ׳•׳ ׳™׳ ׳•׳¡׳™׳›׳•׳ ׳™׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 900, margin: '0 auto 40px' }}>
          {gridItem('׳¡׳׳™׳ ׳•׳”׳׳•׳—', '6 ׳§׳˜׳’׳•׳¨׳™׳•׳× ג€” ׳׳ ׳’׳ ׳•׳ ׳™׳, ׳׳–׳•׳¨׳™׳, ׳”׳©׳₪׳¢׳•׳× ׳•׳¡׳™׳›׳•׳ ׳™׳.', BrainPsychoactiveDrugs)}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳›׳׳‘ ׳¨׳׳©</div>
          <h2 className="section-headline">8 ׳¡׳•׳’׳™ ׳›׳׳‘׳™ ׳¨׳׳© ג€” ׳׳–׳™׳”׳•׳™ ׳׳˜׳™׳₪׳•׳</h2>
          <p className="section-lead">Tension, migraine, cluster, sinus, rebound, thunderclap, caffeine withdrawal, exertional.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <BrainHeadacheTypes />
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳ ׳™׳•׳•׳</div>
          <h2 className="section-headline">8 ׳׳—׳׳•׳× ׳ ׳™׳•׳•׳ ׳™׳•׳× ׳׳₪׳•׳¨׳˜׳•׳×</h2>
          <p className="section-lead">Alzheimer, Parkinson, ALS, Huntington, MS, Frontotemporal, Lewy Body, Prion ג€” ׳’׳•׳¨׳, ׳©׳׳‘׳™׳, ׳˜׳™׳₪׳•׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <BrainNeurodegenerativeDetailed />
        </div>
      </section>

      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>׳¨׳•׳¦׳” ׳׳׳׳•׳“ ׳¢׳•׳“?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24, maxWidth: 500, margin: '0 auto 24px' }}>
          ׳’׳׳” ׳׳× ׳”׳׳˜׳׳¡ ׳”׳׳•׳—׳™ ׳”׳׳§׳™׳£ ג€” ׳׳‘׳ ׳™׳, ׳×׳׳™׳, ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳ ׳•׳¢׳•׳“.
        </p>
        <Link to="/atlas" className="hero-cta">׳׳׳˜׳׳¡ ׳”׳׳•׳— ג</Link>
      </section>
    </div>
  )
}
