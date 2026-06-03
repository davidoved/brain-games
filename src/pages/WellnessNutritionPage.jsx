import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import BrainNutritionQuiz from '../components/BrainNutritionQuiz'
import BrainFoodGuide from '../components/BrainFoodGuide'
import BrainNutritionBrain from '../components/BrainNutritionBrain'
import BrainVitaminTracker from '../components/BrainVitaminTracker'
import BrainNootropicGuide from '../components/BrainNootropicGuide'
import BrainCaffeineTracker from '../components/BrainCaffeineTracker'
import BrainNutrientPathways from '../components/BrainNutrientPathways'
import BrainHydration from '../components/BrainHydration'
import BrainMagnesiumBrain from '../components/BrainMagnesiumBrain'
import NeuralBackground from '../components/NeuralBackground'
import GlowText from '../components/GlowText'
import KeyboardShortcuts from '../components/KeyboardShortcuts'

function WellnessNutritionPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  const gridItem = (title, desc, Component) => (
    <div className="card glass-card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
      <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>{title}</h3>
      <p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>{desc}</p>
      <Component />
    </div>
  )

  return (
    <div>
      <NeuralBackground />
      <KeyboardShortcuts />
      <section className="hero" style={{ minHeight: '40vh', padding: '140px 24px 60px', position: 'relative', overflow: 'hidden' }}>
        <BrainNetwork />
        <div className="aurora-bg" />
        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳‘׳¨׳™׳׳•׳× ׳”׳׳•׳—</div>
        <GlowText text="׳×׳–׳•׳ ׳” ׳׳׳•׳— ׳‘׳¨׳™׳" style={{ position: 'relative', zIndex: 2, fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }} />
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          ׳׳” ׳©׳׳×׳” ׳׳•׳›׳ ׳׳©׳₪׳™׳¢ ׳™׳©׳™׳¨׳•׳× ׳¢׳ ׳”׳‘׳™׳¦׳•׳¢׳™׳ ׳”׳׳•׳—׳™׳™׳ ׳©׳׳. ׳’׳׳” ׳׳™׳׳• ׳׳–׳•׳ ׳•׳× ׳׳’׳‘׳™׳¨׳™׳ ׳–׳™׳›׳¨׳•׳, ׳§׳©׳‘ ׳•׳—׳“׳•׳× ׳׳—׳©׳‘׳”.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24 }}>
          <Link to="/wellness" className="hero-cta">׳—׳–׳¨׳” ׳׳‘׳¨׳™׳׳•׳× ׳”׳׳•׳—</Link>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳×׳–׳•׳ ׳”</div>
          <h2 className="section-headline">׳׳–׳•׳ ׳׳׳•׳— ׳‘׳¨׳™׳</h2>
          <p className="section-lead">׳‘׳“׳•׳§ ׳׳× ׳”׳™׳“׳¢ ׳©׳׳, ׳¢׳§׳•׳‘ ׳׳—׳¨׳™ ׳•׳™׳˜׳׳™׳ ׳™׳ ׳•׳‘׳ ׳” ׳×׳₪׳¨׳™׳˜ ׳×׳•׳׳ ׳׳•׳—.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳‘׳•׳—׳ ׳×׳–׳•׳ ׳” ׳׳•׳—׳™׳×', '׳›׳׳” ׳׳×׳” ׳™׳•׳“׳¢ ׳¢׳ ׳׳” ׳©׳”׳׳•׳— ׳¦׳¨׳™׳ ׳׳׳›׳•׳?', BrainNutritionQuiz)}
          {gridItem('׳׳–׳•׳ ׳׳׳•׳—', '׳׳–׳•׳ ׳©׳׳—׳–׳§ ׳׳× ׳”׳׳•׳—.', BrainFoodGuide)}
          {gridItem('׳×׳–׳•׳ ׳” ׳׳•׳—׳™׳×', '׳׳–׳•׳ ׳©׳׳—׳–׳§ ׳׳× ׳”׳׳•׳—.', BrainNutritionBrain)}
          {gridItem('׳•׳™׳˜׳׳™׳ ׳™׳ ׳׳׳•׳—', '׳׳¢׳§׳‘ ׳׳—׳¨׳™ ׳×׳–׳•׳ ׳” ׳×׳•׳׳›׳×.', BrainVitaminTracker)}
          {gridItem('׳׳“׳¨׳™׳ ׳ ׳•׳˜׳¨׳•׳₪׳™׳', '׳×׳–׳•׳ ׳” ׳׳×׳׳™׳›׳” ׳׳•׳—׳™׳×.', BrainNootropicGuide)}
          {gridItem('׳›׳£ ׳§׳₪׳”', '׳׳¢׳§׳‘ ׳׳—׳¨׳™ ׳¦׳¨׳™׳›׳× ׳§׳₪׳׳™׳.', BrainCaffeineTracker)}
          {gridItem('׳׳¡׳׳•׳׳™ ׳—׳•׳׳¨׳™׳ ׳׳–׳™׳ ׳™׳', '׳׳™׳ ׳׳–׳•׳ ׳׳’׳™׳¢ ׳׳׳•׳—.', BrainNutrientPathways)}
        </div>
      </section>

      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳”׳™׳“׳¨׳¦׳™׳”</div>
          <h2 className="section-headline">׳׳™׳ = ׳“׳׳§ ׳׳׳•׳—</h2>
        </div>
        <div style={{ maxWidth: 800, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <BrainHydration />
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳™׳ ׳¨׳׳™׳</div>
          <h2 className="section-headline">׳׳’׳ ׳–׳™׳•׳ ׳•׳׳•׳—</h2>
        </div>
        <div style={{ maxWidth: 800, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <BrainMagnesiumBrain />
        </div>
      </section>
    </div>
  )
}

export default WellnessNutritionPage

