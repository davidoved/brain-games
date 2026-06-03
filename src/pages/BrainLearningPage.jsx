import { useEffect, lazy, Suspense } from 'react'
const BrainLearning = lazy(() => import('../components/BrainLearning'))
const BrainLearningStrategies = lazy(() => import('../components/BrainLearningStrategies'))
const BrainLearningStyle = lazy(() => import('../components/BrainLearningStyle'))
const BrainCriticalPeriods = lazy(() => import('../components/BrainCriticalPeriods'))
const BrainSensitivePeriods = lazy(() => import('../components/BrainSensitivePeriods'))
const BrainNeuroplasticityTypes = lazy(() => import('../components/BrainNeuroplasticityTypes'))
const BrainNeuroplasticityMechanisms = lazy(() => import('../components/BrainNeuroplasticityMechanisms'))
const BrainNeuroplasticityTherapy = lazy(() => import('../components/BrainNeuroplasticityTherapy'))
const BrainExperiencePlasticity = lazy(() => import('../components/BrainExperiencePlasticity'))
const BrainHebbianLearning = lazy(() => import('../components/BrainHebbianLearning'))
const BrainSpikeTiming = lazy(() => import('../components/BrainSpikeTiming'))
const BrainSynapticPruning = lazy(() => import('../components/BrainSynapticPruning'))
const BrainSynapticPruningDetailed = lazy(() => import('../components/BrainSynapticPruningDetailed'))
const BrainMyelinationDevelopment = lazy(() => import('../components/BrainMyelinationDevelopment'))
const BrainMetacognition = lazy(() => import('../components/BrainMetacognition'))
const BrainGrowthMindset = lazy(() => import('../components/BrainGrowthMindset'))
const BrainTransferLearning = lazy(() => import('../components/BrainTransferLearning'))
const BrainInterleaving = lazy(() => import('../components/BrainInterleaving'))
const BrainChunking = lazy(() => import('../components/BrainChunking'))
const BrainSpacedRepetition = lazy(() => import('../components/BrainSpacedRepetition'))
const BrainRetrievalPractice = lazy(() => import('../components/BrainRetrievalPractice'))
const BrainTestingEffect = lazy(() => import('../components/BrainTestingEffect'))
const BrainLevelsOfProcessing = lazy(() => import('../components/BrainLevelsOfProcessing'))
const BrainStudyPlanner = lazy(() => import('../components/BrainStudyPlanner'))
const BrainSkillTree = lazy(() => import('../components/BrainSkillTree'))
const BrainNeuroHack = lazy(() => import('../components/BrainNeuroHack'))
const BrainNeuroHackCard = lazy(() => import('../components/BrainNeuroHackCard'))
import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import NeuralBackground from '../components/NeuralBackground'
import TiltCard from '../components/TiltCard'
import GlowText from '../components/GlowText'

function BrainLearningPage() {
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

        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳׳׳™׳“׳”</div>
        <GlowText text="׳׳™׳ ׳”׳׳•׳— ׳׳•׳׳“" style={{ position: 'relative', zIndex: 2, fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }} />
        <h1 style={{ position: 'relative', zIndex: 2 }}><strong className="shimmer-text neon-glow">׳׳׳׳•׳“ ׳׳׳׳•׳“</strong></h1>
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          ׳”׳׳•׳— ׳׳©׳×׳ ׳” ׳›׳ ׳”׳–׳׳ ג€” ׳’׳׳” ׳׳× ׳”׳׳ ׳’׳ ׳•׳ ׳™׳ ׳©׳׳׳₪׳©׳¨׳™׳ ׳׳׳™׳“׳”, ׳•׳׳× ׳”׳׳¡׳˜׳¨׳˜׳’׳™׳•׳× ׳©׳™׳¢׳–׳¨׳• ׳׳ ׳׳׳׳•׳“ ׳׳”׳¨ ׳•׳¢׳׳•׳§ ׳™׳•׳×׳¨.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24 }}>
          <Link to="/training" className="hero-cta">׳׳׳™׳׳•׳ ׳׳׳™׳“׳” ג</Link>
        </div>
      </section>

      {/* PLASTICITY */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳©׳×׳ ׳” ׳›׳ ׳”׳–׳׳</h2>
          <p className="section-lead">׳”׳‘׳¡׳™׳¡ ׳”׳‘׳™׳•׳׳•׳’׳™ ׳©׳ ׳›׳ ׳׳׳™׳“׳” ג€” ׳׳™׳ ׳”׳׳•׳— ׳™׳•׳¦׳¨, ׳׳—׳–׳§ ׳•׳׳•׳—׳§ ׳§׳©׳¨׳™׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳׳׳™׳“׳” ׳•׳׳•׳—', 'Reinforcement, supervised, unsupervised ג€” ׳‘-AI ׳•׳‘׳׳•׳—.', BrainLearning)}
          {gridItem('׳¡׳•׳’׳™ ׳₪׳׳¡׳˜׳™׳•׳×', 'Structural, functional, synaptic ג€” ׳›׳ ׳¡׳•׳’ ׳¢׳•׳‘׳“ ׳׳—׳¨׳×.', BrainNeuroplasticityTypes)}
          {gridItem('׳׳ ׳’׳ ׳•׳ ׳™ ׳₪׳׳¡׳˜׳™׳•׳×', 'LTP, LTD, BDNF, dendritic growth ג€” ׳”׳¨׳©׳™׳׳” ׳”׳׳׳׳”.', BrainNeuroplasticityMechanisms)}
          {gridItem('׳₪׳׳¡׳˜׳™׳•׳× ׳‘׳˜׳™׳₪׳•׳', '׳©׳™׳§׳•׳ ׳׳—׳¨׳™ ׳©׳‘׳¥, PTSD, ׳—׳¨׳“׳”.', BrainNeuroplasticityTherapy)}
          {gridItem('׳׳׳™׳“׳” ׳׳ ׳™׳¡׳™׳•׳', 'Experience-dependent ג€” ׳”׳׳•׳— ׳׳×׳׳™׳ ׳׳¡׳‘׳™׳‘׳”.', BrainExperiencePlasticity)}
          {gridItem('׳—׳•׳§ ׳”׳™׳‘', '"Cells that fire together, wire together".', BrainHebbianLearning)}
          {gridItem('STDP', 'Spike-Timing Dependent Plasticity ג€” ׳×׳–׳׳•׳ ׳§׳•׳‘׳¢.', BrainSpikeTiming)}
          {gridItem('׳—׳™׳×׳•׳ ׳¡׳™׳ ׳₪׳˜׳™', 'Use it or lose it ג€” ׳”׳׳•׳— ׳׳ ׳§׳” ׳§׳©׳¨׳™׳.', BrainSynapticPruning)}
          {gridItem('׳—׳™׳×׳•׳ ׳¡׳™׳ ׳₪׳˜׳™ ג€” ׳₪׳™׳¨׳•׳˜', '׳’׳™׳׳׳™ ׳”׳—׳™׳×׳•׳ ׳•׳”׳©׳₪׳¢׳•׳×.', BrainSynapticPruningDetailed)}
          {gridItem('׳׳™׳׳׳™׳ ׳¦׳™׳”', '׳‘׳™׳“׳•׳“ ׳¡׳™׳‘׳™ ׳¢׳¦׳‘ ג€” ׳”׳׳”׳™׳¨׳•׳× ׳©׳ ׳”׳׳•׳—.', BrainMyelinationDevelopment)}
          {gridItem('׳×׳§׳•׳₪׳•׳× ׳§׳¨׳™׳˜׳™׳•׳×', '׳—׳׳•׳ ׳•׳× ׳–׳׳ ׳׳׳׳™׳“׳” ׳׳™׳˜׳‘׳™׳×.', BrainCriticalPeriods)}
          {gridItem('׳×׳§׳•׳₪׳•׳× ׳¨׳’׳™׳©׳•׳×', '׳—׳׳•׳ ׳•׳× ׳¨׳—׳‘׳™׳ ׳™׳•׳×׳¨ ׳©׳ ׳׳׳™׳“׳”.', BrainSensitivePeriods)}
        </div>
      </section>

      {/* LEARNING STRATEGIES */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳¡׳˜׳¨׳˜׳’׳™׳•׳× ׳׳׳™׳“׳”</div>
          <h2 className="section-headline">׳׳׳׳•׳“ ׳׳׳׳•׳“ ׳ ׳›׳•׳</h2>
          <p className="section-lead">׳˜׳›׳ ׳™׳§׳•׳× ׳׳•׳›׳—׳•׳× ׳׳—׳§׳¨׳™׳× ׳׳©׳™׳₪׳•׳¨ ׳§׳׳™׳˜׳”, ׳”׳‘׳ ׳” ׳•׳©׳׳™׳¨׳” ׳©׳ ׳׳™׳“׳¢.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳׳¡׳˜׳¨׳˜׳’׳™׳•׳× ׳׳׳™׳“׳”', 'Active recall, elaboration, interleaving.', BrainLearningStrategies)}
          {gridItem('׳¡׳’׳ ׳•׳ ׳׳׳™׳“׳”', '׳•׳™׳–׳•׳׳׳™, ׳׳•׳“׳™׳˜׳•׳¨׳™, ׳§׳™׳ ׳¡׳×׳˜׳™ ג€” ׳”׳‘׳•׳—׳.', BrainLearningStyle)}
          {gridItem('׳׳˜׳-׳§׳•׳’׳ ׳™׳¦׳™׳”', '׳׳—׳©׳•׳‘ ׳¢׳ ׳”׳—׳©׳™׳‘׳” ג€” ׳”׳›׳׳™ ׳”׳—׳–׳§ ׳‘׳™׳•׳×׳¨.', BrainMetacognition)}
          {gridItem('Growth Mindset', '׳׳•׳— ׳’׳׳™׳© = ׳™׳›׳•׳׳× ׳’׳“׳™׳׳” ׳׳™׳ ׳¡׳•׳₪׳™׳×.', BrainGrowthMindset)}
          {gridItem('Transfer Learning', '׳׳§׳—׳× ׳׳׳™׳“׳” ׳׳׳§׳•׳ ׳׳—׳“ ׳׳׳§׳•׳ ׳׳—׳¨.', BrainTransferLearning)}
          {gridItem('Interleaving', '׳¢׳¨׳‘׳•׳‘ ׳ ׳•׳©׳׳™׳ ג€” ׳׳׳™׳“׳” ׳¢׳׳•׳§׳” ׳™׳•׳×׳¨.', BrainInterleaving)}
          {gridItem('Chunking', '׳§׳™׳‘׳•׳¥ ׳׳™׳“׳¢ ג€” ׳׳›׳₪׳™׳ ׳׳× ׳”׳§׳™׳‘׳•׳׳×.', BrainChunking)}
          {gridItem('Spaced Repetition', '׳—׳–׳¨׳” ׳‘׳׳¨׳•׳•׳—׳™׳ ג€” ׳©׳׳™׳¨׳” ׳׳™׳¨׳‘׳™׳×.', BrainSpacedRepetition)}
          {gridItem('Retrieval Practice', '׳©׳׳™׳₪׳” ׳₪׳¢׳™׳׳” ג€” ׳׳׳™׳“׳” ׳—׳–׳§׳”.', BrainRetrievalPractice)}
          {gridItem('Testing Effect', '׳׳‘׳—׳ ׳™׳ ׳׳©׳₪׳¨׳™׳ ג€” ׳׳ ׳¨׳§ ׳׳•׳“׳“׳™׳.', BrainTestingEffect)}
          {gridItem('׳¨׳׳•׳× ׳¢׳™׳‘׳•׳“', '׳¢׳™׳‘׳•׳“ ׳¢׳׳•׳§ = ׳–׳™׳›׳¨׳•׳ ׳¢׳׳™׳“.', BrainLevelsOfProcessing)}
        </div>
      </section>

      {/* TOOLS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳›׳׳™׳</div>
          <h2 className="section-headline">׳›׳׳™׳ ׳׳™׳ ׳˜׳¨׳׳§׳˜׳™׳‘׳™׳™׳ ׳׳׳׳™׳“׳”</h2>
          <p className="section-lead">׳×׳›׳ ׳, ׳¢׳§׳•׳‘ ׳•׳©׳₪׳¨ ׳׳× ׳”׳׳׳™׳“׳” ׳©׳׳ ׳¢׳ ׳›׳׳™׳ ׳׳‘׳•׳¡׳¡׳™ ׳׳—׳§׳¨.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳׳×׳›׳ ׳ ׳׳™׳׳•׳“׳™׳', 'Pomodoro, time blocking, review schedule.', BrainStudyPlanner)}
          {gridItem('׳¢׳¥ ׳׳™׳•׳׳ ׳•׳™׳•׳×', '׳”׳×׳§׳“׳ ׳•׳₪׳×׳— ׳™׳›׳•׳׳•׳× ׳—׳“׳©׳•׳×.', BrainSkillTree)}
          {gridItem('׳ ׳™׳™׳¨׳•-׳”׳׳§׳™׳', '׳˜׳™׳₪׳™׳ ׳•׳˜׳¨׳™׳§׳™׳ ׳׳‘׳•׳¡׳¡׳™ ׳׳—׳§׳¨.', BrainNeuroHack)}
          {gridItem('׳›׳¨׳˜׳™׳¡ ׳ ׳™׳™׳¨׳•-׳”׳׳§', '׳”׳˜׳™׳₪ ׳”׳™׳•׳׳™ ׳׳©׳™׳₪׳•׳¨ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™.', BrainNeuroHackCard)}
        </div>
      </section>

      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>׳¨׳•׳¦׳” ׳׳׳׳ ׳׳× ׳”׳׳׳™׳“׳” ׳©׳׳?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24, maxWidth: 500, margin: '0 auto 24px' }}>
          ׳׳©׳—׳§׳™ Dual N-Back, ׳׳׳™׳“׳” ׳׳™׳ ׳˜׳¨׳׳§׳˜׳™׳‘׳™׳×, ׳׳×׳’׳¨׳™׳ ׳™׳•׳׳™׳™׳ ׳•׳¢׳•׳“.
        </p>
        <Link to="/training" className="hero-cta">׳׳׳™׳׳•׳ ג</Link>
      </section>
    </div>
  )
}

export default BrainLearningPage

