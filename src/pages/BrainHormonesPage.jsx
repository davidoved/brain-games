import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import BrainHormones from '../components/BrainHormones'
import BrainHormonesCognition from '../components/BrainHormonesCognition'
import BrainStressHormones from '../components/BrainStressHormones'
import BrainHPA from '../components/BrainHPA'
import BrainCortisol from '../components/BrainCortisol'
import BrainOxytocinDetailed from '../components/BrainOxytocinDetailed'
import BrainVasopressin from '../components/BrainVasopressin'
import BrainDopamineDetailed from '../components/BrainDopamineDetailed'
import BrainSerotoninDetailed from '../components/BrainSerotoninDetailed'
import BrainSerotoninSystem from '../components/BrainSerotoninSystem'
import BrainSerotoninMood from '../components/BrainSerotoninMood'
import BrainMelatoninMechanism from '../components/BrainMelatoninMechanism'
import NeuralBackground from '../components/NeuralBackground'
import TiltCard from '../components/TiltCard'
import GlowText from '../components/GlowText'

function BrainHormonesPage() {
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
        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳”׳•׳¨׳׳•׳ ׳™׳</div>
        <GlowText text="׳”׳׳•׳— ׳”׳›׳™׳׳™" style={{ position: 'relative', zIndex: 2, fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }} />
        <h1 style={{ position: 'relative', zIndex: 2 }}><strong className="shimmer-text neon-glow">׳©׳׳™׳˜׳” ׳”׳•׳¨׳׳•׳ ׳׳™׳×</strong></h1>
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          ׳“׳•׳₪׳׳™׳, ׳¡׳¨׳•׳˜׳•׳ ׳™׳, ׳§׳•׳¨׳˜׳™׳–׳•׳, ׳׳•׳§׳¡׳™׳˜׳•׳¦׳™׳, ׳׳׳˜׳•׳ ׳™׳ ג€” ׳’׳׳” ׳׳™׳ ׳”׳•׳¨׳׳•׳ ׳™׳ ׳©׳•׳׳˜׳™׳ ׳‘׳׳•׳—, ׳‘׳׳¦׳‘ ׳”׳¨׳•׳— ׳•׳‘׳”׳×׳ ׳”׳’׳•׳×.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24 }}>
          <Link to="/emotions" className="hero-cta">׳׳¢׳•׳׳ ׳”׳¨׳’׳©׳™ ג</Link>
        </div>
      </section>
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳™׳¡׳•׳“׳•׳×</div>
          <h2 className="section-headline">׳”׳•׳¨׳׳•׳ ׳™׳ ׳•׳”׳׳•׳—</h2>
          <p className="section-lead">׳׳™׳ ׳”׳•׳¨׳׳•׳ ׳™׳ ׳׳©׳₪׳™׳¢׳™׳ ׳¢׳ ׳§׳•׳’׳ ׳™׳¦׳™׳”, ׳¨׳’׳©׳•׳× ׳•׳”׳×׳ ׳”׳’׳•׳×?</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳”׳•׳¨׳׳•׳ ׳™׳', 'Steroids, peptides, amines ג€” ׳¡׳§׳™׳¨׳”.', BrainHormones)}
          {gridItem('׳”׳•׳¨׳׳•׳ ׳™׳ ׳•׳§׳•׳’׳ ׳™׳¦׳™׳”', '׳׳™׳ ׳”׳•׳¨׳׳•׳ ׳™׳ ׳׳©׳₪׳™׳¢׳™׳ ׳¢׳ ׳—׳©׳™׳‘׳”.', BrainHormonesCognition)}
        </div>
      </section>
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳“׳•׳₪׳׳™׳</div>
          <h2 className="section-headline">׳”׳׳•׳׳§׳•׳׳” ׳©׳ ׳”׳¨׳¦׳•׳</h2>
          <p className="section-lead">׳×׳’׳׳•׳, ׳׳•׳˜׳™׳‘׳¦׳™׳”, ׳×׳ ׳•׳¢׳”, ׳׳׳™׳“׳” ג€” ׳”׳›׳ ׳¢׳•׳‘׳¨ ׳“׳¨׳ ׳“׳•׳₪׳׳™׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳“׳•׳₪׳׳™׳ ג€” ׳₪׳™׳¨׳•׳˜', 'D1-D5 receptors, pathways, functions.', BrainDopamineDetailed)}
        </div>
      </section>
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¡׳¨׳•׳˜׳•׳ ׳™׳</div>
          <h2 className="section-headline">׳”׳׳•׳׳§׳•׳׳” ׳©׳ ׳”׳©׳§׳˜</h2>
          <p className="section-lead">׳׳¦׳‘ ׳¨׳•׳—, ׳©׳™׳ ׳”, ׳×׳™׳׳‘׳•׳, ׳—׳¨׳“׳” ג€” ׳¡׳¨׳•׳˜׳•׳ ׳™׳ ׳׳ ׳”׳ ׳”׳›׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳¡׳¨׳•׳˜׳•׳ ׳™׳ ג€” ׳₪׳™׳¨׳•׳˜', '5-HT receptors, raphe nuclei, function.', BrainSerotoninDetailed)}
          {gridItem('׳׳¢׳¨׳›׳× ׳¡׳¨׳•׳˜׳•׳ ׳™׳', 'Synthesis, reuptake, SSRIs.', BrainSerotoninSystem)}
          {gridItem('׳¡׳¨׳•׳˜׳•׳ ׳™׳ ׳•׳׳¦׳‘ ׳¨׳•׳—', 'Serotonin and mood regulation.', BrainSerotoninMood)}
        </div>
      </section>
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳—׳¥ ׳•׳§׳©׳¨</div>
          <h2 className="section-headline">׳”׳•׳¨׳׳•׳ ׳™ ׳׳—׳¥ ׳•׳׳”׳‘׳”</h2>
          <p className="section-lead">׳§׳•׳¨׳˜׳™׳–׳•׳, ׳׳•׳§׳¡׳™׳˜׳•׳¦׳™׳, ׳•׳–׳•׳₪׳¨׳¡׳™׳ ג€” ׳©׳ ׳™ ׳¦׳“׳™ ׳”׳׳˜׳‘׳¢.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳”׳•׳¨׳׳•׳ ׳™ ׳׳—׳¥', 'Cortisol, adrenaline, dopamine ג€” acute vs chronic.', BrainStressHormones)}
          {gridItem('׳¦׳™׳¨ HPA', 'Hypothalamus-Pituitary-Adrenal.', BrainHPA)}
          {gridItem('׳§׳•׳¨׳˜׳™׳–׳•׳', '׳”׳•׳¨׳׳•׳ ׳”׳׳—׳¥ ג€” ׳™׳“׳™׳“ ׳•׳׳•׳™׳‘.', BrainCortisol)}
          {gridItem('׳׳•׳§׳¡׳™׳˜׳•׳¦׳™׳', '׳”׳•׳¨׳׳•׳ ׳”׳׳”׳‘׳” ג€” ׳׳׳•׳, ׳§׳©׳¨, ׳׳׳₪׳×׳™׳”.', BrainOxytocinDetailed)}
          {gridItem('׳•׳–׳•׳₪׳¨׳¡׳™׳', 'Hormone of monogamy ג€” ׳׳׳•׳ ׳•׳©׳׳™׳¨׳”.', BrainVasopressin)}
          {gridItem('׳׳׳˜׳•׳ ׳™׳', '׳”׳•׳¨׳׳•׳ ׳”׳©׳™׳ ׳” ג€” ׳™׳™׳¦׳•׳¨ ׳•׳׳ ׳’׳ ׳•׳.', BrainMelatoninMechanism)}
        </div>
      </section>
      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>׳¨׳•׳¦׳” ׳׳׳–׳ ׳׳× ׳”׳”׳•׳¨׳׳•׳ ׳™׳ ׳©׳׳?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24, maxWidth: 500, margin: '0 auto 24px' }}>
          ׳©׳™׳ ׳”, ׳×׳–׳•׳ ׳”, ׳›׳•׳©׳¨ ׳•׳׳“׳™׳˜׳¦׳™׳” ג€” ׳”׳›׳׳™׳ ׳׳׳™׳–׳•׳ ׳”׳•׳¨׳׳•׳ ׳׳™.
        </p>
        <Link to="/wellness" className="hero-cta">׳׳‘׳¨׳™׳׳•׳× ׳”׳׳•׳— ג</Link>
      </section>
    </div>
  )
}
export default BrainHormonesPage
