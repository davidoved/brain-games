import { useEffect, lazy, Suspense } from 'react'
const BrainSleep = lazy(() => import('../components/BrainSleep'))
const BrainSleepStages = lazy(() => import('../components/BrainSleepStages'))
const BrainSleepArchitecture = lazy(() => import('../components/BrainSleepArchitecture'))
const BrainSleepSpindles = lazy(() => import('../components/BrainSleepSpindles'))
const BrainSleepMemory = lazy(() => import('../components/BrainSleepMemory'))
const BrainSleepMolecular = lazy(() => import('../components/BrainSleepMolecular'))
const BrainSleepDisorders = lazy(() => import('../components/BrainSleepDisorders'))
const BrainSleepApnea = lazy(() => import('../components/BrainSleepApnea'))
const BrainSleepDeprivation = lazy(() => import('../components/BrainSleepDeprivation'))
const BrainSleepDebt = lazy(() => import('../components/BrainSleepDebt'))
const BrainSleepHygiene = lazy(() => import('../components/BrainSleepHygiene'))
const BrainSleepOptimization = lazy(() => import('../components/BrainSleepOptimization'))
const BrainSleepCalculator = lazy(() => import('../components/BrainSleepCalculator'))
const BrainSleepQuality = lazy(() => import('../components/BrainSleepQuality'))
const BrainREMFunctions = lazy(() => import('../components/BrainREMFunctions'))
const BrainSleepStagesDetailed = lazy(() => import('../components/BrainSleepStagesDetailed'))
const BrainDreamFunctions = lazy(() => import('../components/BrainDreamFunctions'))
const BrainDreamMechanisms = lazy(() => import('../components/BrainDreamMechanisms'))
const BrainLucidDreaming = lazy(() => import('../components/BrainLucidDreaming'))
const BrainHypnagogia = lazy(() => import('../components/BrainHypnagogia'))
const BrainNapBenefits = lazy(() => import('../components/BrainNapBenefits'))
const BrainCircadianRhythm = lazy(() => import('../components/BrainCircadianRhythm'))
const BrainCircadianClock = lazy(() => import('../components/BrainCircadianClock'))
const BrainChronotype = lazy(() => import('../components/BrainChronotype'))
const BrainMelatoninMechanism = lazy(() => import('../components/BrainMelatoninMechanism'))
import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import NeuralBackground from '../components/NeuralBackground'
import TiltCard from '../components/TiltCard'
import GlowText from '../components/GlowText'

function BrainSleepPage() {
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

        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳©׳™׳ ׳”</div>
        <GlowText text="׳”׳׳•׳— ׳©׳™׳™׳ ׳׳™׳©׳•׳" style={{ position: 'relative', zIndex: 2, fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }} />
        <h1 style={{ position: 'relative', zIndex: 2 }}><strong className="shimmer-text neon-glow">׳׳—׳™׳™׳ ׳˜׳•׳‘׳™׳</strong></h1>
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          ׳׳™׳ ׳”׳׳•׳— ׳ ׳›׳‘׳” ׳‘׳׳™׳׳”? ׳׳” ׳§׳•׳¨׳” ׳‘׳—׳׳•׳׳•׳×? ׳׳׳” ׳©׳™׳ ׳” ׳—׳©׳•׳‘׳” ׳׳–׳™׳›׳¨׳•׳? ׳’׳׳” ׳׳× ׳”׳׳“׳¢ ׳׳׳—׳•׳¨׳™ ׳”׳©׳™׳ ׳”.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24 }}>
          <Link to="/wellness" className="hero-cta">׳׳‘׳¨׳™׳׳•׳× ׳”׳©׳™׳ ׳” ג</Link>
        </div>
      </section>

      {/* SLEEP STAGES */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳©׳׳‘׳™ ׳©׳™׳ ׳”</div>
          <h2 className="section-headline">׳׳™׳ ׳”׳׳•׳— ׳׳×׳ ׳׳׳</h2>
          <p className="section-lead">׳׳”-N1 ׳•׳¢׳“ REM ג€” ׳”׳׳¡׳¢ ׳©׳¢׳•׳‘׳¨ ׳”׳׳•׳— ׳›׳ ׳׳™׳׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px' }}>
          <BrainSleep />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳©׳׳‘׳™ ׳©׳™׳ ׳”', 'N1-N3, REM ג€” ׳”׳׳¢׳‘׳¨׳™׳.', BrainSleepStages)}
          {gridItem('׳׳¨׳›׳™׳˜׳§׳˜׳•׳¨׳× ׳©׳™׳ ׳”', 'NREM vs REM ג€” ׳×׳₪׳§׳•׳“׳™׳.', BrainSleepArchitecture)}
          {gridItem('׳¡׳₪׳™׳ ׳“׳׳™׳', 'Sleep spindles ג€” ׳׳ ׳’׳ ׳•׳ ׳”׳’׳ ׳”.', BrainSleepSpindles)}
          {gridItem('׳×׳₪׳§׳•׳“׳™ REM', '׳—׳׳•׳׳•׳×, ׳§׳•׳ ׳¡׳•׳׳™׳“׳¦׳™׳”, ׳¨׳’׳©׳•׳×.', BrainREMFunctions)}
        </div>
      </section>

      {/* SLEEP & MEMORY */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳©׳™׳ ׳” ׳•׳–׳™׳›׳¨׳•׳</div>
          <h2 className="section-headline">׳”׳§׳©׳¨ ׳”׳§׳¨׳™׳˜׳™</h2>
          <p className="section-lead">׳׳׳” ׳©׳™׳ ׳” ׳”׳›׳¨׳—׳™׳× ׳׳–׳™׳›׳¨׳•׳? ׳׳” ׳§׳•׳¨׳” ׳‘׳׳•׳— ׳‘׳׳™׳׳” ׳©׳׳—׳–׳§ ׳׳× ׳׳” ׳©׳׳׳“׳×?</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳©׳™׳ ׳” ׳•׳–׳™׳›׳¨׳•׳', 'Consolidation, replay, pruning.', BrainSleepMemory)}
          {gridItem('׳©׳™׳ ׳” ׳׳•׳׳§׳•׳׳¨׳™׳×', 'Glymphatic system, adenosine.', BrainSleepMolecular)}
        </div>
      </section>

      {/* DREAMS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳—׳׳•׳׳•׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳©׳—׳•׳׳</h2>
          <p className="section-lead">׳׳” ׳§׳•׳¨׳” ׳›׳©׳׳×׳ ׳—׳•׳׳׳™׳? ׳׳” ׳”׳׳•׳— ׳¢׳•׳©׳” ׳‘-REM?</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳×׳₪׳§׳•׳“׳™ ׳—׳׳•׳׳•׳×', 'Memory, problem solving, threat simulation.', BrainDreamFunctions)}
          {gridItem('׳׳ ׳’׳ ׳•׳ ׳™ ׳—׳׳•׳׳•׳×', 'PGO waves, activation-synthesis.', BrainDreamMechanisms)}
          {gridItem('׳—׳׳•׳׳•׳× ׳¦׳׳•׳׳™׳', 'Lucid dreaming ג€” ׳©׳׳™׳˜׳” ׳‘׳—׳׳•׳.', BrainLucidDreaming)}
          {gridItem('׳”׳™׳₪׳ ׳’׳•׳’׳™׳”', '׳”׳–׳™׳•׳× ׳‘׳™׳ ׳¢׳¨׳•׳× ׳׳©׳™׳ ׳”.', BrainHypnagogia)}
        </div>
      </section>

      {/* CIRCADIAN */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳—׳–׳•׳¨׳™׳•׳×</div>
          <h2 className="section-headline">׳”׳©׳¢׳•׳ ׳”׳‘׳™׳•׳׳•׳’׳™</h2>
          <p className="section-lead">׳׳׳˜׳•׳ ׳™׳, ׳§׳¨׳•׳ ׳•׳˜׳™׳™׳₪ ׳•׳׳—׳–׳•׳¨ ׳”׳©׳™׳ ׳”-׳¢׳¨׳ ׳•׳× ׳”׳™׳•׳׳™.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳§׳¦׳‘ ׳¦׳™׳¨׳§׳“׳™', '24 ׳©׳¢׳•׳× ג€” Suprachiasmatic Nucleus.', BrainCircadianRhythm)}
          {gridItem('׳§׳¨׳•׳ ׳•׳˜׳™׳™׳₪', 'Lark ׳׳• Owl? ג€” ׳‘׳•׳—׳ ׳׳™׳ ׳˜׳¨׳׳§׳˜׳™׳‘׳™.', BrainChronotype)}
          {gridItem('׳׳׳˜׳•׳ ׳™׳', '׳”׳•׳¨׳׳•׳ ׳”׳©׳™׳ ׳” ג€” ׳™׳™׳¦׳•׳¨ ׳•׳׳ ׳’׳ ׳•׳.', BrainMelatoninMechanism)}
          {gridItem('׳×׳ ׳•׳׳•׳×', 'Power naps ג€” ׳׳×׳™ ׳•׳›׳׳”?', BrainNapBenefits)}
        </div>
      </section>

      {/* PROBLEMS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳‘׳¢׳™׳•׳× ׳©׳™׳ ׳”</div>
          <h2 className="section-headline">׳›׳©׳”׳©׳™׳ ׳” ׳׳×׳§׳׳§׳׳×</h2>
          <p className="section-lead">׳”׳₪׳¨׳¢׳•׳× ׳©׳™׳ ׳”, ׳—׳•׳‘ ׳©׳™׳ ׳”, ׳—׳•׳¡׳¨ ׳©׳™׳ ׳” ג€” ׳•׳”׳©׳׳›׳•׳× ׳¢׳ ׳”׳׳•׳—.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳”׳₪׳¨׳¢׳•׳× ׳©׳™׳ ׳”', 'Insomnia, apnea, parasomnia.', BrainSleepDisorders)}
          {gridItem('׳“׳•׳ ׳ ׳©׳™׳׳”', 'Apnea ג€” ׳×׳•׳¦׳׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳•׳×.', BrainSleepApnea)}
          {gridItem('׳—׳¡׳ ׳©׳™׳ ׳”', '׳׳” ׳§׳•׳¨׳” ׳›׳©׳׳ ׳™׳©׳ ׳™׳ ׳׳¡׳₪׳™׳§?', BrainSleepDeprivation)}
          {gridItem('׳—׳•׳‘ ׳©׳™׳ ׳”', '׳׳¢׳§׳‘ ׳׳™׳©׳™ ג€” ׳׳—׳©׳‘׳•׳.', BrainSleepDebt)}
        </div>
      </section>

      {/* TOOLS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳›׳׳™׳</div>
          <h2 className="section-headline">׳©׳₪׳¨ ׳׳× ׳”׳©׳™׳ ׳” ׳©׳׳</h2>
          <p className="section-lead">׳›׳׳™׳ ׳׳‘׳•׳¡׳¡׳™ ׳׳—׳§׳¨ ׳׳©׳™׳₪׳•׳¨ ׳׳™׳›׳•׳× ׳”׳©׳™׳ ׳”.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳”׳™׳’׳™׳™׳ ׳× ׳©׳™׳ ׳”', '׳˜׳™׳₪׳™׳ ׳׳•׳›׳—׳™׳ ג€” ׳›׳׳׳™׳ ׳•׳׳’׳‘׳׳•׳×.', BrainSleepHygiene)}
          {gridItem('׳׳•׳₪׳˜׳™׳׳™׳–׳¦׳™׳”', '׳¦׳³׳§׳׳™׳¡׳˜ ג€” ׳׳₪׳ ׳™ ׳”׳©׳™׳ ׳”.', BrainSleepOptimization)}
          {gridItem('׳׳—׳©׳‘׳•׳ ׳©׳™׳ ׳”', '׳׳×׳™ ׳׳׳›׳× ׳׳™׳©׳•׳ ׳•׳׳”׳×׳¢׳•׳¨׳¨?', BrainSleepCalculator)}
          {gridItem('׳׳™׳›׳•׳× ׳©׳™׳ ׳”', '׳׳¢׳§׳‘ ׳™׳•׳׳™ ג€” ׳“׳™׳¨׳•׳’ ׳•׳˜׳™׳₪׳™׳.', BrainSleepQuality)}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳₪׳•׳¨׳˜</div>
          <h2 className="section-headline">׳©׳׳‘׳™ ׳”׳©׳™׳ ׳” ג€” ׳₪׳™׳¨׳•׳˜ ׳׳׳</h2>
          <p className="section-lead">N1, N2, N3, REM ג€” ׳’׳׳™ ׳׳•׳—, ׳׳©׳, ׳×׳₪׳§׳•׳“, ׳•׳׳¨׳›׳™׳˜׳§׳˜׳•׳¨׳× ׳”׳׳™׳׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <BrainSleepStagesDetailed />
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳©׳¢׳•׳ ׳‘׳™׳•׳׳•׳’׳™</div>
          <h2 className="section-headline">׳”׳׳ ׳’׳ ׳•׳ ׳”׳׳•׳׳§׳•׳׳¨׳™ ׳©׳ ׳”׳©׳¢׳•׳ ׳”׳‘׳™׳•׳׳•׳’׳™</h2>
          <p className="section-lead">SCN, CLOCK, BMAL1, PER, CRY ג€” ׳׳™׳ ׳”׳׳•׳— ׳™׳•׳“׳¢ ׳׳” ׳”׳©׳¢׳” ׳•׳׳¡׳×׳ ׳›׳¨׳ ׳¢׳ ׳”׳¡׳‘׳™׳‘׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <BrainCircadianClock />
        </div>
      </section>

      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>׳¨׳•׳¦׳” ׳׳©׳₪׳¨ ׳׳× ׳”׳©׳™׳ ׳” ׳©׳׳?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24, maxWidth: 500, margin: '0 auto 24px' }}>
          ׳׳¢׳§׳‘ ׳©׳™׳ ׳”, ׳׳—׳©׳‘׳•׳ ׳™׳, ׳˜׳™׳™׳׳¨׳™׳ ׳•׳›׳׳™׳ ׳׳‘׳¨׳™׳׳•׳× ׳”׳׳•׳—.
        </p>
        <Link to="/wellness" className="hero-cta">׳׳‘׳¨׳™׳׳•׳× ׳”׳׳•׳— ג</Link>
      </section>
    </div>
  )
}

export default BrainSleepPage

