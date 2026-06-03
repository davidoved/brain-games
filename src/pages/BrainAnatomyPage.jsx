import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import BrainCerebrospinalFluid from '../components/BrainCerebrospinalFluid'
import BrainWhiteMatter from '../components/BrainWhiteMatter'
import BrainGrayMatter from '../components/BrainGrayMatter'
import BrainBloodSupply from '../components/BrainBloodSupply'
import BrainStrokeTypes from '../components/BrainStrokeTypes'
import BrainCranialNerves from '../components/BrainCranialNerves'
import BrainVentricles from '../components/BrainVentricles'
import BrainMeninges from '../components/BrainMeninges'
import BrainReflexes from '../components/BrainReflexes'
import BrainNeuroimagingComparison from '../components/BrainNeuroimagingComparison'
import BrainSpinalCord from '../components/BrainSpinalCord'
import BrainNeuroanatomyQuiz from '../components/BrainNeuroanatomyQuiz'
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

export default function BrainAnatomyPage() {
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
        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳׳ ׳˜׳•׳׳™׳” ׳׳•׳—׳™׳×</div>
        <h1 style={{ position: 'relative', zIndex: 2 }}>׳׳ ׳˜׳•׳׳™׳”<br/><strong className="shimmer-text neon-glow">׳׳§׳™׳₪׳” ׳©׳ ׳”׳׳•׳—</strong></h1>
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          ׳—׳•׳׳¨ ׳׳₪׳•׳¨, ׳—׳•׳׳¨ ׳׳‘׳, ׳ ׳•׳–׳ ׳׳•׳—׳™, ׳׳¡׳₪׳§׳× ׳“׳, ׳¢׳•׳¨׳§׳™׳, ׳—׳–׳™׳×׳•׳× ׳•׳¢׳•׳“ ג€” ׳›׳ ׳׳” ׳©׳׳¨׳›׳™׳‘ ׳׳× ׳”׳׳•׳— ׳©׳׳.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24 }}>
          <Link to="/atlas" className="hero-cta">׳׳׳˜׳׳¡ ׳”׳׳•׳— ג</Link>
          <Link to="/deep-structures" className="hero-cta" style={{ background: 'transparent', border: '1px solid var(--primary)', marginRight: 12 }}>׳׳׳‘׳ ׳™׳ ׳¢׳׳•׳§׳™׳ ג</Link>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¨׳§׳׳•׳× ׳•׳ ׳•׳–׳׳™׳</div>
          <h2 className="section-headline">׳—׳•׳׳¨ ׳׳₪׳•׳¨, ׳—׳•׳׳¨ ׳׳‘׳ ׳•׳ ׳•׳–׳ ׳׳•׳—׳™</h2>
          <p className="section-lead">׳”׳¨׳§׳׳•׳× ׳”׳׳¨׳›׳™׳‘׳•׳× ׳׳× ׳”׳׳•׳— ׳•׳”׳ ׳•׳–׳ ׳©׳׳¨׳—׳™׳£ ׳•׳׳’׳ ׳¢׳׳™׳•.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1200, margin: '0 auto 40px' }}>
          {gridItem('׳—׳•׳׳¨ ׳׳₪׳•׳¨', '׳׳–׳•׳¨׳™ ׳¢׳™׳‘׳•׳“ ג€” ׳ ׳•׳™׳¨׳•׳ ׳™׳, ׳“׳ ׳“׳¨׳™׳˜׳™׳, ׳¡׳™׳ ׳₪׳¡׳•׳×.', BrainGrayMatter)}
          {gridItem('׳—׳•׳׳¨ ׳׳‘׳', '׳¡׳™׳‘׳™ ׳׳™׳׳׳™׳ ג€” ׳׳”׳™׳¨׳•׳× ׳”׳•׳׳›׳” ׳©׳ 120 ׳"/׳©.', BrainWhiteMatter)}
          {gridItem('׳ ׳•׳–׳ ׳׳•׳—׳™ ׳©׳“׳¨׳×׳™', '150 ׳"׳, ׳׳×׳—׳׳£ 4-5 ׳₪׳¢׳׳™׳ ׳‘׳™׳•׳.', BrainCerebrospinalFluid)}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳¡׳₪׳§׳× ׳“׳ ׳•׳©׳‘׳¥</div>
          <h2 className="section-headline">׳׳—׳–׳•׳¨ ׳”׳“׳ ׳”׳׳•׳—׳™ ׳•׳”׳₪׳¨׳¢׳•׳×׳™׳•</h2>
          <p className="section-lead">750 ׳"׳ ׳“׳ ׳‘׳“׳§׳”. 20% ׳׳¦׳¨׳™׳›׳× ׳”׳—׳׳¦׳. FAST ׳׳¦׳™׳ ׳—׳™׳™׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1200, margin: '0 auto 40px' }}>
          {gridItem('׳׳¡׳₪׳§׳× ׳“׳', 'ICA, MCA, PCA, Basilar ג€” ׳׳₪׳× ׳”׳¢׳•׳¨׳§׳™׳.', BrainBloodSupply)}
          {gridItem('׳©׳‘׳¥ ׳׳•׳—׳™', '׳׳™׳¡׳›׳׳™, ׳”׳׳•׳¨׳’׳™, TIA, Lacunar ג€” FAST.', BrainStrokeTypes)}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳§׳¨׳•׳׳™׳ ׳•׳—׳“׳¨׳™׳</div>
          <h2 className="section-headline">׳§׳¨׳•׳׳™ ׳”׳׳•׳— ׳•׳”׳—׳“׳¨׳™׳</h2>
          <p className="section-lead">3 ׳§׳¨׳•׳׳™ ׳”׳’׳ ׳” ׳•-4 ׳—׳“׳¨׳™׳ ׳©׳׳›׳™׳׳™׳ ׳ ׳•׳–׳ ׳׳•׳—׳™.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1200, margin: '0 auto 40px' }}>
          {gridItem('׳§׳¨׳•׳׳™ ׳”׳׳•׳—', 'Dura, Arachnoid, Pia ג€” ׳”׳’׳ ׳” ׳¨׳‘-׳©׳›׳‘׳×׳™׳×.', BrainMeninges)}
          {gridItem('׳—׳“׳¨׳™ ׳”׳׳•׳—', '4 ׳—׳“׳¨׳™׳ ג€” lateral, third, fourth. Choroid plexus.', BrainVentricles)}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¢׳¦׳‘׳™׳</div>
          <h2 className="section-headline">12 ׳¢׳¦׳‘׳™ ׳”׳’׳•׳׳’׳•׳׳×</h2>
          <p className="section-lead">׳׳¢׳¦׳‘ ׳”׳¨׳™׳— ׳•׳¢׳“ ׳¢׳¦׳‘ ׳”׳׳©׳•׳ ג€” ׳׳¢׳¨׳›׳•׳× ׳”׳—׳•׳©׳™׳ ׳•׳”׳×׳ ׳•׳¢׳”.</p>
        </div>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <BrainCranialNerves />
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳—׳•׳˜ ׳©׳“׳¨׳”</div>
          <h2 className="section-headline">׳—׳•׳˜ ׳”׳©׳“׳¨׳” ׳•׳׳¡׳׳•׳׳™׳•</h2>
          <p className="section-lead">31 ׳–׳•׳’׳•׳× ׳¢׳¦׳‘׳™׳, 4 ׳§׳˜׳¢׳™׳, corticospinal, spinothalamic, dorsal column.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 900, margin: '0 auto 40px' }}>
          {gridItem('׳—׳•׳˜ ׳”׳©׳“׳¨׳”', '4 ׳§׳˜׳¢׳™׳ ׳•-4 ׳׳¡׳׳•׳׳™׳ ׳¨׳׳©׳™׳™׳.', BrainSpinalCord)}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¨׳₪׳׳§׳¡׳™׳</div>
          <h2 className="section-headline">׳¨׳₪׳׳§׳¡׳™׳ ׳₪׳©׳•׳˜׳™׳ ׳•׳§׳©׳×׳•׳× ׳¢׳¦׳‘׳™׳•׳×</h2>
          <p className="section-lead">Patellar, Achilles, Biceps, Corneal, Gag, Plantar ג€” ׳׳‘׳—׳™׳ ׳” ׳§׳׳™׳ ׳™׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 900, margin: '0 auto 40px' }}>
          {gridItem('׳¨׳₪׳׳§׳¡׳™׳', '8 ׳¨׳₪׳׳§׳¡׳™׳ ג€” ׳§׳©׳×, ׳’׳™׳¨׳•׳™, ׳×׳’׳•׳‘׳”, ׳׳©׳׳¢׳•׳× ׳§׳׳™׳ ׳™׳×.', BrainReflexes)}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳“׳™׳׳•׳× ׳׳•׳—׳™</div>
          <h2 className="section-headline">׳©׳™׳˜׳•׳× ׳“׳™׳׳•׳× ׳׳•׳—׳™ ג€” ׳”׳©׳•׳•׳׳”</h2>
          <p className="section-lead">fMRI, EEG, MEG, PET, DTI, SPECT, NIRS, ECoG ג€” ׳™׳×׳¨׳•׳ ׳•׳× ׳•׳—׳¡׳¨׳•׳ ׳•׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 900, margin: '0 auto 40px' }}>
          {gridItem('׳“׳™׳׳•׳× ׳׳•׳—׳™', '8 ׳©׳™׳˜׳•׳× ג€” ׳¨׳–׳•׳׳•׳¦׳™׳” ׳׳¨׳—׳‘׳™׳×, ׳–׳׳ ׳™׳×, pros/cons.', BrainNeuroimagingComparison)}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳—׳™׳“׳•׳</div>
          <h2 className="section-headline">׳‘׳—׳ ׳׳× ׳”׳™׳“׳¢ ׳©׳׳ ׳‘׳׳ ׳˜׳•׳׳™׳” ׳׳•׳—׳™׳×</h2>
          <p className="section-lead">8 ׳©׳׳׳•׳× ג€” ׳ ׳•׳™׳¨׳•׳ ׳™׳, ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳, ׳׳–׳•׳¨׳™׳ ׳•׳׳•׳©׳’׳™׳.</p>
        </div>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <BrainNeuroanatomyQuiz />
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
