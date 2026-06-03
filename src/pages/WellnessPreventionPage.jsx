import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import BrainStrokeRecovery from '../components/BrainStrokeRecovery'
import BrainNeurodegeneration from '../components/BrainNeurodegeneration'
import BrainNeuroinflammation from '../components/BrainNeuroinflammation'
import BrainGlymphaticSystem from '../components/BrainGlymphaticSystem'
import BrainDementiaPrevention from '../components/BrainDementiaPrevention'
import BrainCognitiveAging from '../components/BrainCognitiveAging'
import BrainResilience from '../components/BrainResilience'
import BrainVagusNerve from '../components/BrainVagusNerve'
import NeuralBackground from '../components/NeuralBackground'
import GlowText from '../components/GlowText'
import KeyboardShortcuts from '../components/KeyboardShortcuts'

function WellnessPreventionPage() {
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
        <GlowText text="מניעה ושיקום" style={{ position: 'relative', zIndex: 2, fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }} />
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          כלים להתמודדות עם שבץ מוחי, מניעת ניוון מוחי ומחזוקת המוח לאורך זמן.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24 }}>
          <Link to="/wellness" className="hero-cta">חזרה לבריאות המוח</Link>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">שיקום ומניעה</div>
          <h2 className="section-headline">הגן על המוח לאורך זמן</h2>
          <p className="section-lead">כלים להתמודדות עם שבץ מוחי, מניעת ניוון מוחי ומחזוקת המוח.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('שיקום לאחר שבץ', 'תרגילים לשיקום קוגניטיבי.', BrainStrokeRecovery)}
          {gridItem('מניעת ניוון', 'גורמים שמאטים ניוון מוחי.', BrainNeurodegeneration)}
          {gridItem('דלקת נוירולוגית', 'הבן דלקות במערכת העצבים.', BrainNeuroinflammation)}
          {gridItem('יתרונות שינה', 'למה המוח זקוק למנוחה איכותית.', BrainGlymphaticSystem)}
          {gridItem('Dementia Prevention', 'אסטרטגיות מבוססות מחקר למניעת ירידה קוגניטיבית.', BrainDementiaPrevention)}
          {gridItem('הזדקנות קוגניטיבית', 'איך המוח מתבגר.', BrainCognitiveAging)}
          {gridItem('חוסן מוחי', 'בנה עמידות נפשית.', BrainResilience)}
          {gridItem('עצב התרדמה', 'העצב ה-10 והקשר לרוגע.', BrainVagusNerve)}
        </div>
      </section>
    </div>
  )
}

export default WellnessPreventionPage
