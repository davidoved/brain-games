import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import BrainNeurodegeneration from '../components/BrainNeurodegeneration'
import BrainNeurodegenerationTypes from '../components/BrainNeurodegenerationTypes'
import BrainAlzheimerMechanisms from '../components/BrainAlzheimerMechanisms'
import BrainParkinsonMechanisms from '../components/BrainParkinsonMechanisms'
import BrainAmyloidCascade from '../components/BrainAmyloidCascade'
import BrainTauPathology from '../components/BrainTauPathology'
import BrainSynucleinPathology from '../components/BrainSynucleinPathology'
import BrainStrokeRecovery from '../components/BrainStrokeRecovery'
import BrainTBIRecovery from '../components/BrainTBIRecovery'
import BrainConcussionEffects from '../components/BrainConcussionEffects'
import BrainAddictionMechanism from '../components/BrainAddictionMechanism'
import BrainMentalDisorders from '../components/BrainMentalDisorders'
import BrainNarcolepsy from '../components/BrainNarcolepsy'
import BrainInsomniaMechanisms from '../components/BrainInsomniaMechanisms'
import BrainSleepDisorders from '../components/BrainSleepDisorders'
import BrainAphasiaTypes from '../components/BrainAphasiaTypes'
import BrainAgnosia from '../components/BrainAgnosia'
import BrainApraxia from '../components/BrainApraxia'
import BrainProsopagnosia from '../components/BrainProsopagnosia'
import BrainHemineglect from '../components/BrainHemineglect'
import BrainPhantomLimb from '../components/BrainPhantomLimb'
import BrainSavantSyndrome from '../components/BrainSavantSyndrome'
import BrainCerebellarAtaxia from '../components/BrainCerebellarAtaxia'
import BrainSynesthesia from '../components/BrainSynesthesia'
import BrainSynesthesiaTypes from '../components/BrainSynesthesiaTypes'
import BrainNeurorehabilitation from '../components/BrainNeurorehabilitation'
import BrainNeuroimmuneSystem from '../components/BrainNeuroimmuneSystem'
import BrainTourette from '../components/BrainTourette'
import BrainAutismSpectrum from '../components/BrainAutismSpectrum'
import BrainADHD from '../components/BrainADHD'
import BrainBipolar from '../components/BrainBipolar'
import BrainSchizophrenia from '../components/BrainSchizophrenia'
import BrainMultipleSclerosis from '../components/BrainMultipleSclerosis'
import BrainHuntington from '../components/BrainHuntington'
import BrainEpilepsyTypes from '../components/BrainEpilepsyTypes'
import BrainDepression from '../components/BrainDepression'
import BrainAnxiety from '../components/BrainAnxiety'
import BrainGeriatricHealth from '../components/BrainGeriatricHealth'
import BrainOCD from '../components/BrainOCD'
import BrainPTSD from '../components/BrainPTSD'
import BrainVisualAgnosia from '../components/BrainVisualAgnosia'
import BrainAlexia from '../components/BrainAlexia'
import BrainAnosognosia from '../components/BrainAnosognosia'
import BrainAntonSyndrome from '../components/BrainAntonSyndrome'
import BrainWernickeKorsakoff from '../components/BrainWernickeKorsakoff'
import BrainCapgrasSyndrome from '../components/BrainCapgrasSyndrome'
import BrainCotardSyndrome from '../components/BrainCotardSyndrome'
import BrainAlienHand from '../components/BrainAlienHand'
import NeuralBackground from '../components/NeuralBackground'
import TiltCard from '../components/TiltCard'
import GlowText from '../components/GlowText'

function BrainDisordersPage() {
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

        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳׳—׳׳•׳× ׳•׳׳™׳§׳•׳™׳™׳</div>
        <GlowText text="׳”׳׳•׳— ׳”׳—׳•׳׳”" style={{ position: 'relative', zIndex: 2, fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }} />
        <h1 style={{ position: 'relative', zIndex: 2 }}><strong className="shimmer-text neon-glow">׳•׳׳×׳׳•׳©׳©</strong></h1>
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          ׳ ׳•׳™׳¨׳•׳“׳’׳ ׳¨׳¦׳™׳”, ׳׳—׳׳•׳× ׳ ׳₪׳©, ׳”׳₪׳¨׳¢׳•׳× ׳©׳™׳ ׳”, ׳₪׳’׳™׳¢׳•׳× ׳׳•׳—׳™׳•׳× ׳•׳©׳™׳§׳•׳ ג€” ׳”׳›׳ ׳¢׳ ׳׳™׳ ׳”׳׳•׳— ׳ ׳₪׳’׳¢ ׳•׳׳™׳ ׳”׳•׳ ׳׳×׳׳•׳©׳©.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24 }}>
          <Link to="/wellness" className="hero-cta">׳׳‘׳¨׳™׳׳•׳× ׳”׳׳•׳— ג</Link>
        </div>
      </section>

      {/* NEURODEGENERATION */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳ ׳•׳™׳¨׳•׳“׳’׳ ׳¨׳¦׳™׳”</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳©׳׳×׳“׳¨׳“׳¨</h2>
          <p className="section-lead">׳”׳׳—׳׳•׳× ׳©׳׳₪׳’׳¢׳•׳× ׳‘׳ ׳•׳™׳¨׳•׳ ׳™׳ ג€” ׳׳”׳׳ ׳’׳ ׳•׳ ׳™׳ ׳”׳׳•׳׳§׳•׳׳¨׳™׳™׳ ׳•׳¢׳“ ׳×׳¡׳׳™׳ ׳™׳ ׳§׳׳™׳ ׳™׳™׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳ ׳•׳™׳¨׳•׳“׳’׳ ׳¨׳¦׳™׳”', 'Alzheimer, Parkinson, ALS, Huntington ג€” ׳¡׳§׳™׳¨׳”.', BrainNeurodegeneration)}
          {gridItem('׳¡׳•׳’׳™ ׳ ׳•׳™׳¨׳•׳“׳’׳ ׳¨׳¦׳™׳”', 'Proteinopathies, vascular, mixed.', BrainNeurodegenerationTypes)}
          {gridItem('׳׳ ׳’׳ ׳•׳ ׳™ ׳׳׳¦׳”׳™׳™׳׳¨', 'Amyloid plaques, tau tangles, neuroinflammation.', BrainAlzheimerMechanisms)}
          {gridItem('׳׳ ׳’׳ ׳•׳ ׳™ ׳₪׳¨׳§׳™׳ ׳¡׳•׳', 'Dopamine loss, Lewy bodies, alpha-synuclein.', BrainParkinsonMechanisms)}
          {gridItem('׳׳“׳•׳¨ ׳׳׳™׳׳•׳׳™׳“', '׳”׳×׳”׳׳™׳ ׳©׳™׳•׳¦׳¨ ׳׳× ׳”׳₪׳׳׳§׳™׳.', BrainAmyloidCascade)}
          {gridItem('׳₪׳×׳•׳׳•׳’׳™׳™׳× ׳˜׳׳•', 'Neurofibrillary tangles ג€” ׳”׳¡׳™׳‘׳•׳×.', BrainTauPathology)}
          {gridItem('׳₪׳×׳•׳׳•׳’׳™׳™׳× ׳¡׳™׳ ׳•׳§׳׳׳™׳', 'Alpha-synuclein ג€” Parkinson, MSA, DLB.', BrainSynucleinPathology)}
        </div>
      </section>

      {/* BRAIN INJURY */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳₪׳’׳™׳¢׳•׳× ׳׳•׳—׳™׳•׳×</div>
          <h2 className="section-headline">׳›׳©׳”׳׳•׳— ׳ ׳₪׳’׳¢</h2>
          <p className="section-lead">׳©׳‘׳¥, ׳—׳‘׳׳”, ׳—׳‘׳˜׳× ׳׳•׳— ג€” ׳׳™׳ ׳₪׳’׳™׳¢׳•׳× ׳₪׳•׳’׳¢׳•׳× ׳•׳׳™׳ ׳”׳׳•׳— ׳׳×׳׳•׳©׳©.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳©׳™׳§׳•׳ ׳׳—׳¨׳™ ׳©׳‘׳¥', 'Neuroplasticity-based recovery strategies.', BrainStrokeRecovery)}
          {gridItem('׳©׳™׳§׳•׳ TBI', 'Traumatic Brain Injury ג€” ׳”׳“׳¨׳ ׳—׳–׳¨׳”.', BrainTBIRecovery)}
          {gridItem('׳”׳©׳₪׳¢׳•׳× ׳—׳‘׳˜׳× ׳׳•׳—', 'Concussion ג€” ׳׳” ׳§׳•׳¨׳” ׳‘׳׳•׳—?', BrainConcussionEffects)}
        </div>
      </section>

      {/* ADDICTION & MENTAL HEALTH */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳”׳×׳׳›׳¨׳•׳× ׳•׳‘׳¨׳™׳׳•׳× ׳ ׳₪׳©</div>
          <h2 className="section-headline">׳›׳©׳”׳׳•׳— ׳׳×׳§׳׳§׳</h2>
          <p className="section-lead">׳”׳×׳׳›׳¨׳•׳×, ׳”׳₪׳¨׳¢׳•׳× ׳ ׳₪׳© ׳•׳׳—׳׳•׳× ׳₪׳¡׳™׳›׳™׳׳˜׳¨׳™׳•׳× ג€” ׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳›׳ ׳׳—׳“ ׳׳”׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳׳ ׳’׳ ׳•׳ ׳”׳×׳׳›׳¨׳•׳×', 'Dopamine hijacking, craving, withdrawal.', BrainAddictionMechanism)}
          {gridItem('׳”׳₪׳¨׳¢׳•׳× ׳ ׳₪׳©', 'Schizophrenia, depression, bipolar, anxiety.', BrainMentalDisorders)}
          {gridItem('׳¡׳›׳™׳–׳•׳₪׳¨׳ ׳™׳”', '׳“׳•׳₪׳׳™׳, ׳’׳׳•׳˜׳׳˜ ׳•׳”allucinations.', BrainSchizophrenia)}
          {gridItem('׳”׳₪׳¨׳¢׳” ׳“׳•-׳§׳•׳˜׳‘׳™׳×', '׳׳׳ ׳™׳”, ׳“׳™׳›׳׳•׳ ׳•׳׳™׳×׳™׳•׳.', BrainBipolar)}
          {gridItem('׳“׳™׳›׳׳•׳ ׳§׳׳™׳ ׳™', '׳¡׳¨׳•׳˜׳•׳ ׳™׳, ׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳•DMN.', BrainDepression)}
          {gridItem('׳—׳¨׳“׳” ׳§׳׳™׳ ׳™׳×', '׳׳׳™׳’׳“׳׳”, GABA ׳•׳ ׳•׳¨׳׳₪׳™׳ ׳₪׳¨׳™׳.', BrainAnxiety)}
          {gridItem('OCD', '׳׳•׳׳׳•׳× ׳§׳•׳¨׳˜׳™׳§׳•-׳¡׳˜׳¨׳™׳׳˜׳׳™׳•׳× ׳•׳¡׳¨׳•׳˜׳•׳ ׳™׳.', BrainOCD)}
          {gridItem('Geriatric Brain Health', 'Preventing dementia and cognitive decline in older adults.', BrainGeriatricHealth)}
          {gridItem('PTSD', '׳׳׳™׳’׳“׳׳” ׳¨׳’׳™׳©׳” ׳•׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳§׳˜׳.', BrainPTSD)}
          {gridItem('׳׳׳›׳¡׳™׳”', '׳׳•׳‘׳“׳ ׳™׳›׳•׳׳× ׳”׳§׳¨׳™׳׳”.', BrainAlexia)}
          {gridItem('׳•׳¨׳ ׳™׳§׳”-׳§׳•׳¨׳¡׳§׳•׳£', '׳—׳¡׳¨ ׳×׳™׳׳׳™׳ B1.', BrainWernickeKorsakoff)}
        </div>
      </section>

      {/* SLEEP DISORDERS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳”׳₪׳¨׳¢׳•׳× ׳©׳™׳ ׳”</div>
          <h2 className="section-headline">׳›׳©׳”׳©׳™׳ ׳” ׳׳×׳§׳׳§׳׳×</h2>
          <p className="section-lead">׳׳™׳ ׳¡׳•׳׳ ׳™׳”, ׳ ׳¨׳§׳•׳׳₪׳¡׳™׳”, ׳”׳׳™׳›׳” ׳‘׳©׳™׳ ׳” ג€” ׳׳” ׳§׳•׳¨׳” ׳›׳©׳”׳׳•׳— ׳׳ ׳™׳›׳•׳ ׳׳™׳©׳•׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳ ׳¨׳§׳•׳׳₪׳¡׳™׳”', '׳”׳™׳₪׳¨׳¡׳•׳׳ ׳™׳” ג€” ׳׳×׳§׳₪׳•׳× ׳©׳™׳ ׳” ׳₪׳×׳׳•׳׳™׳•׳×.', BrainNarcolepsy)}
          {gridItem('׳׳ ׳’׳ ׳•׳ ׳™ ׳׳™׳ ׳¡׳•׳׳ ׳™׳”', '׳׳“׳•׳¢ ׳׳ ׳• ׳׳ ׳™׳›׳•׳׳™׳ ׳׳™׳©׳•׳?', BrainInsomniaMechanisms)}
          {gridItem('׳”׳₪׳¨׳¢׳•׳× ׳©׳™׳ ׳”', 'Apnea, parasomnia, restless legs.', BrainSleepDisorders)}
        </div>
      </section>

      {/* NEUROLOGICAL CONDITIONS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳×׳ ׳׳™׳ ׳ ׳•׳™׳¨׳•׳׳•׳’׳™׳™׳</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳©׳׳©׳×׳ ׳”</h2>
          <p className="section-lead">׳×׳¡׳׳•׳ ׳•׳× ׳ ׳•׳™׳¨׳•׳׳•׳’׳™׳•׳× ׳™׳™׳—׳•׳“׳™׳•׳× ג€” ׳—׳׳§׳ ׳׳’׳‘׳™׳׳•׳×, ׳—׳׳§׳ ׳׳“׳”׳™׳׳•׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳׳₪׳׳–׳™׳”', '׳׳•׳‘׳“׳ ׳©׳₪׳” ׳׳—׳¨׳™ ׳₪׳’׳™׳¢׳” ׳׳•׳—׳™׳×.', BrainAphasiaTypes)}
          {gridItem('׳׳’׳ ׳•׳–׳™׳”', '׳׳™ ׳™׳›׳•׳׳× ׳׳–׳”׳•׳× ׳—׳₪׳¦׳™׳.', BrainAgnosia)}
          {gridItem('׳׳₪׳¨׳§׳¡׳™׳”', '׳׳™ ׳™׳›׳•׳׳× ׳׳‘׳¦׳¢ ׳×׳ ׳•׳¢׳•׳× ׳׳›׳•׳•׳ ׳•׳×.', BrainApraxia)}
          {gridItem('׳₪׳¨׳•׳¡׳•׳₪׳’׳ ׳•׳–׳™׳”', '׳׳™ ׳™׳›׳•׳׳× ׳׳–׳”׳•׳× ׳₪׳ ׳™׳.', BrainProsopagnosia)}
          {gridItem('׳”׳׳™׳ ׳’׳׳§׳˜', '׳”׳×׳¢׳׳׳•׳× ׳׳¦׳“ ׳׳—׳“ ׳©׳ ׳”׳’׳•׳£.', BrainHemineglect)}
          {gridItem('׳’׳₪׳” ׳₪׳ ׳˜׳•׳', '׳›׳׳‘ ׳•׳×׳—׳•׳©׳” ׳‘׳’׳₪׳” ׳©׳׳™׳ ׳” ׳§׳™׳™׳׳×.', BrainPhantomLimb)}
          {gridItem('׳×׳¡׳׳•׳ ׳× ׳¡׳‘׳ ׳˜', '׳™׳›׳•׳׳•׳× ׳™׳•׳¦׳׳•׳× ׳“׳•׳₪׳ ׳׳—׳¨׳™ ׳₪׳’׳™׳¢׳”.', BrainSavantSyndrome)}
          {gridItem('׳׳˜׳§׳¡׳™׳” ׳׳•׳—׳™׳×', '׳׳•׳‘׳“׳ ׳×׳™׳׳•׳ ׳×׳ ׳•׳¢׳”.', BrainCerebellarAtaxia)}
          {gridItem('׳¡׳™׳ ׳¡׳×׳–׳™׳”', '׳—׳™׳©׳•׳‘ ׳—׳•׳©׳™׳ ג€” ׳¨׳•׳׳” ׳¦׳׳™׳׳™׳.', BrainSynesthesia)}
          {gridItem('׳¡׳•׳’׳™ ׳¡׳™׳ ׳¡׳×׳–׳™׳”', 'Grapheme-color, chromesthesia ׳•׳¢׳•׳“.', BrainSynesthesiaTypes)}
          {gridItem('׳×׳¡׳׳•׳ ׳× ׳˜׳•׳¨׳˜', '׳×׳™׳§׳™׳ ׳׳•׳˜׳•׳¨׳™׳™׳ ׳•׳§׳•׳׳™׳™׳.', BrainTourette)}
          {gridItem('׳¡׳₪׳§׳˜׳¨׳•׳ ׳׳•׳˜׳™׳–׳', '׳—׳™׳‘׳•׳¨׳™׳•׳× ׳׳•׳—׳™׳× ׳™׳™׳—׳•׳“׳™׳×.', BrainAutismSpectrum)}
          {gridItem('ADHD', '׳§׳©׳‘, ׳¨׳™׳›׳•׳– ׳•׳“׳•׳₪׳׳™׳.', BrainADHD)}
          {gridItem('׳˜׳¨׳©׳× ׳ ׳₪׳•׳¦׳”', '׳׳×׳§׳₪׳” ׳¢׳ ׳”׳׳™׳׳׳™׳.', BrainMultipleSclerosis)}
          {gridItem('׳׳—׳׳× ׳”׳ ׳˜׳™׳ ׳’׳˜׳•׳', '׳›׳•׳¨׳™׳׳”, ׳“׳׳ ׳¦׳™׳”, ׳’׳ ׳˜׳™׳§׳”.', BrainHuntington)}
          {gridItem('׳׳₪׳™׳׳₪׳¡׳™׳”', '׳₪׳¨׳›׳•׳¡׳™׳ ׳•׳”׳™׳₪׳¨-׳¢׳¨׳ ׳•׳×.', BrainEpilepsyTypes)}
          {gridItem('׳׳’׳ ׳•׳–׳™׳” ׳¨׳׳™׳™׳×׳™׳×', '׳׳™ ׳–׳™׳”׳•׳™ ׳—׳₪׳¦׳™׳ ׳‘׳¨׳׳™׳™׳”.', BrainVisualAgnosia)}
          {gridItem('׳׳ ׳•׳¡׳•׳’׳ ׳•׳–׳™׳”', '׳”׳›׳—׳©׳× ׳׳•׳’׳‘׳׳•׳×.', BrainAnosognosia)}
          {gridItem('׳×׳¡׳׳•׳ ׳× ׳׳ ׳˜׳•׳', '׳”׳›׳—׳©׳× ׳¢׳™׳•׳•׳¨׳•׳.', BrainAntonSyndrome)}
          {gridItem('׳×׳¡׳׳•׳ ׳× ׳§׳׳₪׳’׳¨׳”', '׳׳׳•׳ ׳× ׳”׳׳×׳—׳–׳™׳.', BrainCapgrasSyndrome)}
          {gridItem('׳×׳¡׳׳•׳ ׳× ׳§׳•׳˜׳׳¨', '׳׳׳•׳ ׳” ׳©׳”׳׳“׳ ׳׳×.', BrainCotardSyndrome)}
          {gridItem('׳™׳“ ׳–׳¨׳”', '׳™׳“ ׳₪׳•׳¢׳׳× ׳׳‘׳“.', BrainAlienHand)}
        </div>
      </section>

      {/* REHABILITATION */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳©׳™׳§׳•׳</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳×׳׳•׳©׳©</h2>
          <p className="section-lead">׳¢׳§׳¨׳•׳ ׳•׳× ׳©׳™׳§׳•׳ ׳׳‘׳•׳¡׳¡׳™ ׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳× ג€” ׳׳™׳ ׳׳¢׳–׳•׳¨ ׳׳׳•׳— ׳׳”׳—׳׳™׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳¢׳§׳¨׳•׳ ׳•׳× ׳©׳™׳§׳•׳', 'Neurorehabilitation ג€” ׳”׳×׳׳•׳©׳©׳•׳× ׳׳™׳˜׳‘׳™׳×.', BrainNeurorehabilitation)}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳—׳™׳¡׳•׳</div>
          <h2 className="section-headline">׳׳¢׳¨׳›׳× ׳”׳—׳™׳¡׳•׳ ׳‘׳׳•׳—</h2>
          <p className="section-lead">Microglia, astrocytes, BBB, meningeal lymphatics ג€” ׳”׳׳•׳— ׳”׳•׳ ׳׳™׳‘׳¨ ׳—׳™׳¡׳•׳ ׳™ ׳׳׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <BrainNeuroimmuneSystem />
        </div>
      </section>

      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>׳¨׳•׳¦׳” ׳׳©׳׳•׳¨ ׳¢׳ ׳‘׳¨׳™׳׳•׳× ׳”׳׳•׳—?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24, maxWidth: 500, margin: '0 auto 24px' }}>
          ׳©׳™׳ ׳”, ׳×׳–׳•׳ ׳”, ׳׳“׳™׳˜׳¦׳™׳”, ׳׳™׳׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ ׳•׳›׳׳™׳ ׳׳©׳׳™׳¨׳” ׳¢׳ ׳׳•׳— ׳‘׳¨׳™׳.
        </p>
        <Link to="/wellness" className="hero-cta">׳׳‘׳¨׳™׳׳•׳× ׳”׳׳•׳— ג</Link>
      </section>
    </div>
  )
}

export default BrainDisordersPage
