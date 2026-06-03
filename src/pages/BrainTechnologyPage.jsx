import { useEffect, lazy, Suspense } from 'react'
const BrainImaging = lazy(() => import('../components/BrainImaging'))
const BrainFMRI = lazy(() => import('../components/BrainFMRI'))
const BrainPET = lazy(() => import('../components/BrainPET'))
const BrainMEG = lazy(() => import('../components/BrainMEG'))
const BrainNeuroimagingMethods = lazy(() => import('../components/BrainNeuroimagingMethods'))
const BrainWaves = lazy(() => import('../components/BrainWaves'))
const BrainWaveVisualizer = lazy(() => import('../components/BrainWaveVisualizer'))
const BrainBrainWavesDetailed = lazy(() => import('../components/BrainBrainWavesDetailed'))
const BrainEEGWave = lazy(() => import('../components/EEGWave'))
const BrainOptogenetics = lazy(() => import('../components/BrainOptogenetics'))
const BrainBCI = lazy(() => import('../components/BrainBCI'))
const BrainNeuralinkDetailed = lazy(() => import('../components/BrainNeuralinkDetailed'))
const BrainNeuroprosthetics = lazy(() => import('../components/BrainNeuroprosthetics'))
const BrainDeepBrainStimulation = lazy(() => import('../components/BrainDeepBrainStimulation'))
const BrainTDCS = lazy(() => import('../components/BrainTDCS'))
const BrainTMS = lazy(() => import('../components/BrainTMS'))
const BrainUltrasoundStim = lazy(() => import('../components/BrainUltrasoundStim'))
const BrainNeurofeedback = lazy(() => import('../components/BrainNeurofeedback'))
const BrainWaveEntrainment = lazy(() => import('../components/BrainWaveEntrainment'))
const BrainBinauralBeats = lazy(() => import('../components/BrainBinauralBeats'))
const BrainCRISPRBrain = lazy(() => import('../components/BrainCRISPRBrain'))
const BrainOrganoids = lazy(() => import('../components/BrainOrganoids'))
const BrainNeuromorphic = lazy(() => import('../components/BrainNeuromorphic'))
const BrainCalciumImaging = lazy(() => import('../components/BrainCalciumImaging'))
const BrainSingleCellTranscriptomics = lazy(() => import('../components/BrainSingleCellTranscriptomics'))
const BrainFutureTech = lazy(() => import('../components/BrainFutureTech'))
import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import NeuralBackground from '../components/NeuralBackground'
import TiltCard from '../components/TiltCard'
import GlowText from '../components/GlowText'

function BrainTechnologyPage() {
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

        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳˜׳›׳ ׳•׳׳•׳’׳™׳”</div>
        <GlowText text="׳”׳׳•׳— ׳”׳“׳™׳’׳™׳˜׳׳™" style={{ position: 'relative', zIndex: 2, fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }} />
        <h1 style={{ position: 'relative', zIndex: 2 }}><strong className="shimmer-text neon-glow">׳•׳׳›׳©׳™׳¨׳™׳•</strong></h1>
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          fMRI, Neuralink, Optogenetics, BCI, CRISPR ג€” ׳”׳˜׳›׳ ׳•׳׳•׳’׳™׳•׳× ׳©׳§׳•׳¨׳׳•׳×, ׳›׳•׳×׳‘׳•׳× ׳•׳׳×׳§׳ ׳•׳× ׳׳× ׳”׳׳•׳—.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24 }}>
          <Link to="/lab" className="hero-cta">׳׳׳¢׳‘׳“׳” ג</Link>
        </div>
      </section>

      {/* IMAGING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳“׳™׳׳•׳× ׳׳•׳—׳™</div>
          <h2 className="section-headline">׳׳¨׳׳•׳× ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">׳”׳˜׳›׳ ׳•׳׳•׳’׳™׳•׳× ׳©׳׳׳₪׳©׳¨׳•׳× ׳׳ ׳• ׳׳¦׳₪׳•׳× ׳‘׳׳•׳— ׳‘׳₪׳¢׳•׳׳” ג€” fMRI, PET, MEG ׳•׳¢׳•׳“.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳“׳™׳׳•׳× ׳׳•׳—׳™', 'MRI, fMRI, PET, SPECT, EEG, MEG ג€” ׳¡׳§׳™׳¨׳”.', BrainImaging)}
          {gridItem('fMRI', 'Functional MRI ג€” ׳₪׳¢׳™׳׳•׳× ׳“׳ = ׳₪׳¢׳™׳׳•׳× ׳׳•׳—.', BrainFMRI)}
          {gridItem('PET', 'Positron Emission Tomography ג€” ׳׳˜׳‘׳•׳׳™׳–׳ ׳•׳¨׳¦׳₪׳˜׳•׳¨׳™׳.', BrainPET)}
          {gridItem('MEG', 'Magnetoencephalography ג€” ׳”׳©׳“׳•׳× ׳”׳׳’׳ ׳˜׳™׳™׳ ׳©׳ ׳”׳׳•׳—.', BrainMEG)}
          {gridItem('׳©׳™׳˜׳•׳× ׳“׳™׳׳•׳×', 'Strengths, weaknesses, and future directions.', BrainNeuroimagingMethods)}
          {gridItem('׳“׳™׳׳•׳× ׳¡׳™׳“׳', 'Calcium imaging ג€” ׳¨׳׳™׳™׳× ׳₪׳¢׳™׳׳•׳× ׳×׳׳™׳×.', BrainCalciumImaging)}
          {gridItem('׳×׳™׳¢׳×׳•׳§ ׳×׳׳™ ׳™׳—׳™׳“', 'Single-cell transcriptomics ג€” ׳׳™ ׳׳ ׳™?', BrainSingleCellTranscriptomics)}
        </div>
      </section>

      {/* BRAIN WAVES */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳’׳׳™ ׳׳•׳—</div>
          <h2 className="section-headline">׳”׳׳•׳¡׳¦׳™׳׳¦׳™׳•׳× ׳”׳—׳©׳׳׳™׳•׳×</h2>
          <p className="section-lead">Delta, Theta, Alpha, Beta, Gamma ג€” ׳׳” ׳›׳ ׳’׳ ׳׳•׳׳¨ ׳¢׳ ׳׳¦׳‘ ׳”׳׳•׳—?</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳’׳׳™ ׳׳•׳—', 'Alpha, Beta, Gamma, Delta, Theta ג€” ׳”׳‘׳¡׳™׳¡.', BrainWaves)}
          {gridItem('׳•׳™׳–׳•׳׳׳™׳–׳¦׳™׳™׳× ׳’׳׳™ ׳׳•׳—', '׳¦׳₪׳” ׳‘׳’׳׳™׳ ׳‘׳–׳׳ ׳׳׳×.', BrainWaveVisualizer)}
          {gridItem('׳’׳׳™ ׳׳•׳— ג€” ׳₪׳™׳¨׳•׳˜', '׳×׳“׳¨׳™׳, ׳׳׳₪׳׳™׳˜׳•׳“׳•׳×, ׳₪׳•׳ ׳§׳¦׳™׳•׳×.', BrainBrainWavesDetailed)}
          {gridItem('EEG', 'Electroencephalography ג€” ׳”׳©׳™׳׳™׳ ׳•׳”׳©׳§׳¢׳™׳.', BrainEEGWave)}
        </div>
      </section>

      {/* BCI & NEURALINK */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳׳©׳§׳™ ׳׳•׳—-׳׳—׳©׳‘</div>
          <h2 className="section-headline">׳›׳©׳”׳׳•׳— ׳₪׳•׳’׳© ׳׳× ׳”׳׳›׳•׳ ׳”</h2>
          <p className="section-lead">BCI, Neuralink, Neuroprosthetics ג€” ׳”׳˜׳›׳ ׳•׳׳•׳’׳™׳” ׳©׳׳—׳‘׳¨׳× ׳׳•׳— ׳•׳׳—׳©׳‘.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('BCI', 'Brain-Computer Interface ג€” ׳׳—׳©׳‘׳” = ׳₪׳§׳•׳“׳”.', BrainBCI)}
          {gridItem('Neuralink', '׳¦׳³׳™׳₪ ׳‘׳׳•׳— ג€” ׳¨׳•׳—׳‘ ׳₪׳¡ ׳¢׳¦׳•׳.', BrainNeuralinkDetailed)}
          {gridItem('׳ ׳•׳™׳¨׳•-׳₪׳¨׳•׳¡׳×׳˜׳™׳§׳”', '׳₪׳¨׳•׳˜׳–׳•׳× ׳¢׳¦׳‘׳™׳•׳× ג€” ׳’׳₪׳™׳™׳ ׳—׳©׳׳׳™׳™׳.', BrainNeuroprosthetics)}
        </div>
      </section>

      {/* STIMULATION */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳’׳¨׳™׳•׳ ׳׳•׳—׳™</div>
          <h2 className="section-headline">׳׳¢׳•׳¨׳¨ ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">׳˜׳›׳ ׳•׳׳•׳’׳™׳•׳× ׳©׳׳’׳¨׳•׳× ׳׳× ׳”׳׳•׳— ג€” ׳׳˜׳™׳₪׳•׳, ׳©׳™׳₪׳•׳¨ ׳•׳׳—׳§׳¨.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('DBS', 'Deep Brain Stimulation ג€” ׳₪׳§׳•׳“׳•׳× ׳—׳©׳׳׳™׳•׳× ׳¢׳׳•׳§׳•׳×.', BrainDeepBrainStimulation)}
          {gridItem('tDCS', 'Transcranial Direct Current Stimulation ג€” ׳–׳¨׳ ׳§׳‘׳•׳¢.', BrainTDCS)}
          {gridItem('TMS', 'Transcranial Magnetic Stimulation ג€” ׳©׳“׳” ׳׳’׳ ׳˜׳™.', BrainTMS)}
          {gridItem('׳׳•׳׳˜׳¨׳¡׳׳•׳ ׳“', 'Ultrasound stimulation ג€” ׳’׳׳™׳ ׳§׳•׳׳™׳™׳.', BrainUltrasoundStim)}
          {gridItem('Optogenetics', '׳׳•׳¨ ׳©׳•׳׳˜ ׳‘׳ ׳•׳™׳¨׳•׳ ׳™׳ ג€” ChR2.', BrainOptogenetics)}
          {gridItem('׳ ׳•׳™׳¨׳•-׳₪׳™׳“׳‘׳§', '׳׳׳“ ׳׳©׳׳•׳˜ ׳‘׳’׳׳™׳ ׳©׳׳.', BrainNeurofeedback)}
          {gridItem('Wave Entrainment', '׳¡׳ ׳›׳¨׳•׳ ׳’׳׳™ ׳׳•׳— ג€” audio/visual.', BrainWaveEntrainment)}
          {gridItem('Binaural Beats', '׳§׳¦׳‘׳™ ׳׳•׳— ׳׳•׳₪׳§׳™׳ ׳׳©׳׳™׳¢׳”.', BrainBinauralBeats)}
        </div>
      </section>

      {/* FUTURE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¢׳×׳™׳“</div>
          <h2 className="section-headline">׳”׳“׳•׳¨ ׳”׳‘׳ ׳©׳ ׳”׳ ׳•׳™׳¨׳•-׳˜׳›׳ ׳•׳׳•׳’׳™׳”</h2>
          <p className="section-lead">CRISPR, Organoids, Neuromorphic Computing ג€” ׳׳” ׳׳—׳›׳” ׳׳ ׳• ׳‘׳¢׳©׳•׳¨ ׳”׳§׳¨׳•׳‘?</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('CRISPR', '׳¢׳¨׳™׳›׳× ׳’׳ ׳™׳ ׳‘׳׳•׳— ג€” ׳׳—׳׳•׳× ׳•׳©׳™׳₪׳•׳¨׳™׳.', BrainCRISPRBrain)}
          {gridItem('Organoids', '׳׳•׳—׳•׳× ׳׳™׳ ׳™ ׳‘׳׳¢׳‘׳“׳” ג€” ׳׳•׳“׳׳™׳ ׳—׳“׳©׳™׳.', BrainOrganoids)}
          {gridItem('Neuromorphic', '׳׳—׳©׳‘׳™׳ ׳‘׳”׳©׳¨׳׳× ׳”׳׳•׳— ג€” Spiking Neural Networks.', BrainNeuromorphic)}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¢׳×׳™׳“</div>
          <h2 className="section-headline">׳¢׳×׳™׳“ ׳”׳˜׳›׳ ׳•׳׳•׳’׳™׳” ׳”׳׳•׳—׳™׳×</h2>
          <p className="section-lead">Neuralink, closed-loop BCI, optogenetics, brain organoids, AI decoding ׳•׳¢׳•׳“.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <BrainFutureTech />
        </div>
      </section>

      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>׳¨׳•׳¦׳” ׳׳—׳§׳•׳¨ ׳¢׳•׳“?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24, maxWidth: 500, margin: '0 auto 24px' }}>
          ׳”׳›׳ ׳¡ ׳׳׳¢׳‘׳“׳” ׳”׳ ׳•׳™׳¨׳•׳׳•׳’׳™׳× ג€” ׳׳ ׳˜׳•׳׳™׳”, ׳›׳™׳׳™׳” ׳׳•׳—׳™׳×, ׳’׳׳™ ׳׳•׳— ׳•׳›׳ ׳”׳™׳“׳¢ ׳”׳׳“׳¢׳™.
        </p>
        <Link to="/lab" className="hero-cta">׳׳׳¢׳‘׳“׳” ג</Link>
      </section>
    </div>
  )
}

export default BrainTechnologyPage

