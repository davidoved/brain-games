import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import BrainEmotions from '../components/BrainEmotions'
import BrainEmotionWheel from '../components/BrainEmotionWheel'
import BrainEmotionalRegulation from '../components/BrainEmotionalRegulation'
import BrainEmotionalIntelligence from '../components/BrainEmotionalIntelligence'
import BrainAmygdalaRole from '../components/BrainAmygdalaRole'
import BrainFearConditioning from '../components/BrainFearConditioning'
import BrainFearExtinction from '../components/BrainFearExtinction'
import BrainStressResponse from '../components/BrainStressResponse'
import BrainStressHormones from '../components/BrainStressHormones'
import BrainHPA from '../components/BrainHPA'
import BrainCortisol from '../components/BrainCortisol'
import BrainPleasureCircuit from '../components/BrainPleasureCircuit'
import BrainRewardPathway from '../components/BrainRewardPathway'
import BrainRewardPathways from '../components/BrainRewardPathways'
import BrainDopamineCycle from '../components/BrainDopamineCycle'
import BrainSerotoninMood from '../components/BrainSerotoninMood'
import BrainOxytocinDetailed from '../components/BrainOxytocinDetailed'
import BrainVasopressin from '../components/BrainVasopressin'
import BrainSocialCognition from '../components/BrainSocialCognition'
import BrainEmpathy from '../components/BrainEmpathy'
import BrainTheoryOfMind from '../components/BrainTheoryOfMind'
import BrainMirrorNeurons from '../components/BrainMirrorNeurons'
import BrainMirrorSystem from '../components/BrainMirrorSystem'
import NeuralBackground from '../components/NeuralBackground'
import TiltCard from '../components/TiltCard'
import GlowText from '../components/GlowText'

function BrainEmotionsPage() {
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

        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳¨׳’׳©׳•׳×</div>
        <GlowText text="׳”׳¢׳•׳׳ ׳”׳¨׳’׳©׳™" style={{ position: 'relative', zIndex: 2, fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }} />
        <h1 style={{ position: 'relative', zIndex: 2 }}><strong className="shimmer-text neon-glow">׳©׳ ׳”׳׳•׳—</strong></h1>
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          ׳׳™׳ ׳”׳׳•׳— ׳™׳•׳¦׳¨ ׳¨׳’׳©׳•׳×? ׳׳” ׳–׳” ׳₪׳—׳“, ׳©׳׳—׳”, ׳׳׳₪׳×׳™׳”? ׳’׳׳” ׳׳× ׳”׳׳¢׳’׳׳™׳ ׳”׳ ׳•׳™׳¨׳•׳ ׳™׳™׳ ׳©׳׳™׳™׳¦׳¨׳™׳ ׳׳× ׳›׳ ׳׳” ׳©׳׳×׳” ׳׳¨׳’׳™׳©.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24 }}>
          <Link to="/wellness" className="hero-cta">׳׳‘׳¨׳™׳׳•׳× ׳ ׳₪׳©׳™׳× ג</Link>
        </div>
      </section>

      {/* EMOTION FUNDAMENTALS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳™׳¡׳•׳“׳•׳× ׳”׳¨׳’׳©</div>
          <h2 className="section-headline">׳׳™׳ ׳”׳׳•׳— ׳™׳•׳¦׳¨ ׳¨׳’׳©׳•׳×</h2>
          <p className="section-lead">׳”׳׳‘׳ ׳™׳, ׳”׳׳¡׳׳•׳׳™׳ ׳•׳”׳”׳•׳¨׳׳•׳ ׳™׳ ׳©׳׳™׳™׳¦׳¨׳™׳ ׳›׳ ׳¨׳’׳© ׳©׳׳×׳” ׳—׳•׳•׳”.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳׳’׳•׳•׳ ׳¨׳’׳©׳•׳×', '׳₪׳—׳“, ׳©׳׳—׳”, ׳›׳¢׳¡, ׳׳”׳‘׳” ג€” ׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳›׳ ׳׳—׳“.', BrainEmotions)}
          {gridItem('׳’׳׳’׳ ׳”׳¨׳’׳©׳•׳×', '׳—׳•׳•׳™׳” ׳׳™׳ ׳˜׳¨׳׳§׳˜׳™׳‘׳™׳× ׳©׳ 24 ׳¨׳’׳©׳•׳×.', BrainEmotionWheel)}
          {gridItem('׳”׳׳׳™׳’׳“׳׳”', '׳”׳׳¨׳›׳– ׳׳₪׳—׳“ ׳•׳¨׳’׳©׳•׳×.', BrainAmygdalaRole)}
          {gridItem('׳׳¢׳’׳ ׳”׳×׳’׳׳•׳', '׳”׳ ׳×׳™׳‘ ׳©׳™׳•׳¦׳¨ ׳”׳ ׳׳” ׳•׳”׳×׳׳›׳¨׳•׳×.', BrainRewardPathway)}
          {gridItem('׳׳¢׳’׳׳™ ׳×׳’׳׳•׳', 'Dopamine, Opioids, Endocannabinoids.', BrainRewardPathways)}
          {gridItem('׳׳¢׳’׳ ׳”׳”׳ ׳׳”', '׳”׳ ׳×׳™׳‘ ׳”׳§׳“׳׳™ ׳©׳ ׳”׳×׳’׳׳•׳.', BrainPleasureCircuit)}
        </div>
      </section>

      {/* REGULATION */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¨׳’׳•׳׳¦׳™׳” ׳¨׳’׳©׳™׳×</div>
          <h2 className="section-headline">׳׳™׳ ׳׳©׳׳•׳˜ ׳‘׳¨׳’׳©׳•׳×</h2>
          <p className="section-lead">׳׳¡׳˜׳¨׳˜׳’׳™׳•׳× ׳׳‘׳•׳¡׳¡׳•׳× ׳׳—׳§׳¨ ׳׳ ׳™׳”׳•׳ ׳¨׳’׳©׳•׳× ג€” ׳׳”׳׳׳™׳’׳“׳׳” ׳•׳¢׳“ ׳§׳׳™׳₪׳× ׳”׳׳•׳— ׳”׳§׳“׳-׳׳¦׳—׳™׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳׳¡׳˜׳¨׳˜׳’׳™׳•׳× ׳¨׳’׳•׳׳¦׳™׳”', 'Reappraisal, Suppression, Mindfulness.', BrainEmotionalRegulation)}
          {gridItem('׳׳™׳ ׳˜׳׳™׳’׳ ׳¦׳™׳” ׳¨׳’׳©׳™׳×', '׳‘׳•׳—׳ ׳׳™׳ ׳˜׳¨׳׳§׳˜׳™׳‘׳™ ג€” ׳¢׳“ ׳›׳׳” ׳׳×׳” ׳׳‘׳™׳ ׳¨׳’׳©׳•׳×?', BrainEmotionalIntelligence)}
          {gridItem('׳׳™׳¨roring ׳ ׳•׳™׳¨׳•׳ ׳™׳', '׳׳™׳ ׳׳ ׳• ׳׳¨׳’׳™׳©׳™׳ ׳׳× ׳׳” ׳©׳׳—׳¨׳™׳ ׳׳¨׳’׳™׳©׳™׳.', BrainMirrorNeurons)}
          {gridItem('׳׳¢׳¨׳›׳× ׳”׳׳¨׳׳”', '׳”׳‘׳¡׳™׳¡ ׳”׳‘׳™׳•׳׳•׳’׳™ ׳©׳ ׳׳׳₪׳×׳™׳”.', BrainMirrorSystem)}
        </div>
      </section>

      {/* STRESS & ANXIETY */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳—׳¥ ׳•׳—׳¨׳“׳”</div>
          <h2 className="section-headline">׳”׳¦׳“ ׳”׳׳₪׳ ׳©׳ ׳”׳¨׳’׳©</h2>
          <p className="section-lead">׳”׳׳ ׳’׳ ׳•׳ ׳™׳ ׳”׳‘׳™׳•׳׳•׳’׳™׳™׳ ׳©׳ ׳׳—׳¥, ׳—׳¨׳“׳”, ׳₪׳—׳“ ׳•׳“׳™׳›׳׳•׳ ג€” ׳•׳׳™׳ ׳׳”׳×׳׳•׳“׳“ ׳׳™׳×׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳×׳’׳•׳‘׳× ׳׳—׳¥', 'Fight, flight, freeze ג€” ׳”׳׳•׳— ׳‘׳¡׳›׳ ׳”.', BrainStressResponse)}
          {gridItem('׳”׳•׳¨׳׳•׳ ׳™ ׳׳—׳¥', 'Cortisol, Adrenaline ג€” ׳™׳×׳¨׳•׳ ׳•׳× ׳•׳¡׳›׳ ׳•׳×.', BrainStressHormones)}
          {gridItem('׳¦׳™׳¨ HPA', 'Hypothalamus-Pituitary-Adrenal ג€” ׳”׳‘׳§׳¨׳”.', BrainHPA)}
          {gridItem('׳§׳•׳¨׳˜׳™׳–׳•׳', '׳”׳•׳¨׳׳•׳ ׳”׳׳—׳¥ ג€” ׳™׳“׳™׳“ ׳•׳׳•׳™׳‘.', BrainCortisol)}
          {gridItem('׳§׳™׳“׳•׳“ ׳₪׳—׳“', '׳׳™׳ ׳”׳׳•׳— ׳׳•׳׳“ ׳׳₪׳—׳“.', BrainFearConditioning)}
          {gridItem('׳›׳™׳‘׳•׳™ ׳₪׳—׳“', 'Extinction ג€” ׳׳™׳ ׳׳”׳₪׳¡׳™׳§ ׳׳₪׳—׳“.', BrainFearExtinction)}
          {gridItem('׳׳—׳–׳•׳¨ ׳”׳“׳•׳₪׳׳™׳', '׳”׳¢׳׳™׳•׳× ׳•׳”׳™׳¨׳™׳“׳•׳× ׳©׳ ׳׳•׳˜׳™׳‘׳¦׳™׳”.', BrainDopamineCycle)}
          {gridItem('׳¡׳¨׳•׳˜׳•׳ ׳™׳ ׳•׳׳¦׳‘ ׳¨׳•׳—', '׳”׳§׳©׳¨ ׳”׳™׳©׳™׳¨ ׳‘׳™׳ ׳›׳™׳׳™׳§׳ ׳׳¨׳’׳©.', BrainSerotoninMood)}
        </div>
      </section>

      {/* SOCIAL EMOTIONS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¨׳’׳©׳•׳× ׳—׳‘׳¨׳×׳™׳™׳</div>
          <h2 className="section-headline">׳׳׳₪׳×׳™׳”, ׳§׳©׳¨ ׳•׳׳׳•׳</h2>
          <p className="section-lead">׳”׳¨׳’׳©׳•׳× ׳©׳׳—׳‘׳¨׳™׳ ׳‘׳™׳ ׳™׳ ׳• ג€” ׳׳•׳§׳¡׳™׳˜׳•׳¦׳™׳, ׳׳׳₪׳×׳™׳”, ׳×׳™׳׳•׳¨׳™׳” ׳©׳ ׳×׳•׳“׳¢׳”.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳§׳•׳’׳ ׳™׳¦׳™׳” ׳—׳‘׳¨׳×׳™׳×', '׳׳™׳ ׳”׳׳•׳— ׳׳‘׳™׳ ׳׳ ׳©׳™׳ ׳׳—׳¨׳™׳.', BrainSocialCognition)}
          {gridItem('׳׳׳₪׳×׳™׳”', '׳”׳™׳›׳•׳׳× ׳׳—׳•׳© ׳׳× ׳׳” ׳©׳׳—׳¨׳™׳ ׳—׳©׳™׳.', BrainEmpathy)}
          {gridItem('׳×׳™׳׳•׳¨׳™׳” ׳©׳ ׳×׳•׳“׳¢׳”', '׳׳”׳‘׳™׳ ׳׳” ׳׳—׳¨׳™׳ ׳—׳•׳©׳‘׳™׳.', BrainTheoryOfMind)}
          {gridItem('׳׳•׳§׳¡׳™׳˜׳•׳¦׳™׳', '׳”׳•׳¨׳׳•׳ ׳”׳׳”׳‘׳” ׳•׳”׳׳׳•׳.', BrainOxytocinDetailed)}
          {gridItem('׳•׳¡׳•׳₪׳¨׳¡׳™׳', '׳”׳•׳¨׳׳•׳ ׳”׳–׳•׳’׳™׳•׳× ׳•׳”׳”׳’׳ ׳”.', BrainVasopressin)}
        </div>
      </section>

      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>׳¨׳•׳¦׳” ׳׳©׳₪׳¨ ׳׳× ׳”׳¨׳’׳©׳•׳× ׳©׳׳?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24, maxWidth: 500, margin: '0 auto 24px' }}>
          ׳׳“׳™׳˜׳¦׳™׳”, ׳׳¢׳§׳‘ ׳׳¦׳‘ ׳¨׳•׳—, ׳׳¡׳˜׳¨׳˜׳’׳™׳•׳× ׳¨׳’׳•׳׳¦׳™׳” ׳•׳¢׳•׳“ ג€” ׳›׳׳™׳ ׳׳‘׳¨׳™׳׳•׳× ׳ ׳₪׳©׳™׳× ׳™׳•׳׳™׳•׳׳™׳×.
        </p>
        <Link to="/wellness" className="hero-cta">׳׳‘׳¨׳™׳׳•׳× ׳”׳ ׳₪׳© ג</Link>
      </section>
    </div>
  )
}

export default BrainEmotionsPage
