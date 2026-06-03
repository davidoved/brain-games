import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import ExerciseBrainBoost from '../components/ExerciseBrainBoost'
import BrainNeuroFitness from '../components/BrainNeuroFitness'
import BrainNeuroBalance from '../components/BrainNeuroBalance'
import BrainCognitiveReserve from '../components/BrainCognitiveReserve'
import BrainNeuroGen from '../components/BrainNeuroGen'
import BrainBDNF from '../components/BrainBDNF'
import BrainNeurogenesisFactors from '../components/BrainNeurogenesisFactors'
import NeuralBackground from '../components/NeuralBackground'
import GlowText from '../components/GlowText'
import KeyboardShortcuts from '../components/KeyboardShortcuts'

function WellnessFitnessPage() {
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
        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>בריאות המוח</div>
        <GlowText text="כושר ומוח בריא" style={{ position: 'relative', zIndex: 2, fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }} />
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          גוף בריא = מוח בריא. כלים לבניית הרגלים יומיים שמחזקים את המוח.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24 }}>
          <Link to="/wellness" className="hero-cta">חזרה לבריאות המוח</Link>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">כושר</div>
          <h2 className="section-headline">גוף בריא = מוח בריא</h2>
          <p className="section-lead">כלים מוכחים מדעית לשיפור הלמידה, הזיכרון והבניה עצמית.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('אימון מוחי', 'דחיפת אנרגיה מוחית מספורט.', ExerciseBrainBoost)}
          {gridItem('כושר נוירולוגי', 'תרגילים שמחברים גוף ומוח.', BrainNeuroFitness)}
          {gridItem('איזון נוירולוגי', 'תרגילים לאיזון וקואורדינציה.', BrainNeuroBalance)}
          {gridItem('עתודה קוגניטיבית', 'בניית עתודה נגד דמנציה.', BrainCognitiveReserve)}
          {gridItem('נוירוגנזה', 'גורמים שמעודדים נוירונים חדשים.', BrainNeuroGen)}
          {gridItem('BDNF', 'גורם הגדילה של המוח.', BrainBDNF)}
          {gridItem('גורמי נוירוגנזה', 'מה מעודד יצירת נוירונים חדשים.', BrainNeurogenesisFactors)}
        </div>
      </section>
    </div>
  )
}

export default WellnessFitnessPage
