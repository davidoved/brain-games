import { useEffect, lazy, Suspense } from 'react'
const BrainMemory = lazy(() => import('../components/BrainMemory'))
const BrainMemoryTypesDetailed = lazy(() => import('../components/BrainMemoryTypesDetailed'))
const BrainWorkingMemory = lazy(() => import('../components/BrainWorkingMemory'))
const BrainWorkingMemoryDetailed = lazy(() => import('../components/BrainWorkingMemoryDetailed'))
const BrainMemoryConsolidation = lazy(() => import('../components/BrainMemoryConsolidation'))
const BrainMemoryReconsolidation = lazy(() => import('../components/BrainMemoryReconsolidation'))
const BrainMemoryTechniques = lazy(() => import('../components/BrainMemoryTechniques'))
const BrainMemoryPalace = lazy(() => import('../components/BrainMemoryPalace'))
const BrainMemoryPalaceBuilder = lazy(() => import('../components/BrainMemoryPalaceBuilder'))
const BrainLongTermPotentiation = lazy(() => import('../components/BrainLongTermPotentiation'))
const BrainSpacedRepetition = lazy(() => import('../components/BrainSpacedRepetition'))
const BrainChunking = lazy(() => import('../components/BrainChunking'))
const BrainMemoryHacks = lazy(() => import('../components/BrainMemoryHacks'))
const BrainInterleaving = lazy(() => import('../components/BrainInterleaving'))
const BrainRetrievalPractice = lazy(() => import('../components/BrainRetrievalPractice'))
const BrainTestingEffect = lazy(() => import('../components/BrainTestingEffect'))
const BrainLevelsOfProcessing = lazy(() => import('../components/BrainLevelsOfProcessing'))
const BrainEbbinghausForgetting = lazy(() => import('../components/BrainEbbinghausForgetting'))
const BrainEpisodicMemory = lazy(() => import('../components/BrainEpisodicMemory'))
const BrainSemanticMemory = lazy(() => import('../components/BrainSemanticMemory'))
const BrainProceduralMemory = lazy(() => import('../components/BrainProceduralMemory'))
const BrainImplicitMemory = lazy(() => import('../components/BrainImplicitMemory'))
const BrainFlashbulbMemory = lazy(() => import('../components/BrainFlashbulbMemory'))
const BrainFalseMemory = lazy(() => import('../components/BrainFalseMemory'))
const BrainEngramMemory = lazy(() => import('../components/BrainEngramMemory'))
const BrainDualNBack = lazy(() => import('../components/BrainDualNBack'))
const BrainNBackDetailed = lazy(() => import('../components/BrainNBackDetailed'))
const BrainCorsiBlocks = lazy(() => import('../components/BrainCorsiBlocks'))
const BrainDigitSpan = lazy(() => import('../components/BrainDigitSpan'))
import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import NeuralBackground from '../components/NeuralBackground'
import TiltCard from '../components/TiltCard'
import GlowText from '../components/GlowText'

function BrainMemoryPage() {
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

        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳–׳™׳›׳¨׳•׳</div>
        <GlowText text="׳”׳–׳™׳›׳¨׳•׳ ׳”׳׳ ׳•׳©׳™" style={{ position: 'relative', zIndex: 2, fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }} />
        <h1 style={{ position: 'relative', zIndex: 2 }}><strong className="shimmer-text neon-glow">׳-A ׳¢׳“ Z</strong></h1>
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          ׳¡׳•׳’׳™ ׳–׳™׳›׳¨׳•׳, ׳׳ ׳’׳ ׳•׳ ׳™׳, ׳˜׳›׳ ׳™׳§׳•׳× ׳©׳™׳₪׳•׳¨, ׳—׳™׳–׳•׳§ ׳¡׳™׳ ׳₪׳˜׳™ ׳•׳›׳ ׳׳” ׳©׳¦׳¨׳™׳ ׳׳“׳¢׳× ׳¢׳ ׳׳™׳ ׳”׳׳•׳— ׳–׳•׳›׳¨, ׳©׳•׳›׳— ׳•׳׳•׳׳“.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24 }}>
          <Link to="/training" className="hero-cta">׳׳׳™׳׳•׳ ׳–׳™׳›׳¨׳•׳ ג</Link>
        </div>
      </section>

      {/* MEMORY TYPES */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¡׳•׳’׳™ ׳–׳™׳›׳¨׳•׳</div>
          <h2 className="section-headline">׳׳™׳ ׳”׳׳•׳— ׳׳•׳’׳¨ ׳׳™׳“׳¢</h2>
          <p className="section-lead">׳׳”׳–׳™׳›׳¨׳•׳ ׳”׳—׳•׳©׳™ ׳”׳׳™׳™׳“׳™ ׳•׳¢׳“ ׳”׳–׳™׳›׳¨׳•׳ ׳”׳׳₪׳™׳–׳•׳“׳™ ׳׳˜׳•׳•׳— ׳׳¨׳•׳ ג€” ׳›׳ ׳¡׳•׳’ ׳¢׳•׳‘׳“ ׳׳—׳¨׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳¡׳•׳’׳™ ׳–׳™׳›׳¨׳•׳', '׳—׳•׳©׳™, ׳§׳¦׳¨, ׳¢׳‘׳•׳“׳”, ׳׳¨׳•׳ ג€” ׳”׳‘׳¡׳™׳¡.', BrainMemory)}
          {gridItem('׳¡׳•׳’׳™ ׳–׳™׳›׳¨׳•׳ ג€” ׳₪׳™׳¨׳•׳˜', ' declarative, procedural, implicit ׳•׳¢׳•׳“.', BrainMemoryTypesDetailed)}
          {gridItem('׳–׳™׳›׳¨׳•׳ ׳׳₪׳™׳–׳•׳“׳™', '׳–׳™׳›׳¨׳•׳ ׳׳™׳¨׳•׳¢׳™׳ ׳•׳—׳•׳•׳™׳•׳× ׳׳™׳©׳™׳•׳×.', BrainEpisodicMemory)}
          {gridItem('׳–׳™׳›׳¨׳•׳ ׳¡׳׳ ׳˜׳™', '׳¢׳•׳‘׳“׳•׳×, ׳׳•׳©׳’׳™׳ ׳•׳™׳“׳¢ ׳›׳׳׳™.', BrainSemanticMemory)}
          {gridItem('׳–׳™׳›׳¨׳•׳ ׳₪׳¨׳•׳¦׳“׳•׳¨׳׳™', '׳׳™׳•׳׳ ׳•׳™׳•׳× ׳•׳×׳‘׳ ׳™׳•׳× ׳₪׳¢׳•׳׳”.', BrainProceduralMemory)}
          {gridItem('׳–׳™׳›׳¨׳•׳ ׳׳©׳×׳׳¢', '׳׳׳™׳“׳” ׳׳׳ ׳׳•׳“׳¢׳•׳× ג€” conditioned reflex.', BrainImplicitMemory)}
          {gridItem('׳–׳™׳›׳¨׳•׳ ׳₪׳׳׳©׳‘׳•׳׳‘', '׳׳™׳¨׳•׳¢׳™׳ ׳˜׳¨׳׳•׳׳˜׳™׳™׳ ׳׳• ׳׳©׳׳¢׳•׳×׳™׳™׳.', BrainFlashbulbMemory)}
          {gridItem('׳–׳™׳›׳¨׳•׳ ׳©׳§׳¨׳™', '׳׳™׳ ׳–׳™׳›׳¨׳•׳ ׳•׳× ׳™׳›׳•׳׳™׳ ׳׳”׳™׳•׳× ׳׳•׳׳¦׳׳™׳.', BrainFalseMemory)}
          {gridItem('׳׳ ׳’׳¨׳ ׳–׳™׳›׳¨׳•׳', '׳”׳‘׳¡׳™׳¡ ׳”׳₪׳™׳–׳™ ׳©׳ ׳–׳™׳›׳¨׳•׳.', BrainEngramMemory)}
        </div>
      </section>

      {/* WORKING MEMORY */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳”׳׳ ׳˜׳׳™ ׳©׳ ׳”׳׳•׳—</h2>
          <p className="section-lead">׳”׳™׳›׳•׳׳× ׳׳©׳׳•׳¨ ׳•׳׳×׳׳¨׳ ׳׳™׳“׳¢ ׳‘׳–׳׳ ׳׳׳× ג€” ׳”׳׳₪׳×׳— ׳׳‘׳™׳¦׳•׳¢׳™׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳™׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”', '׳”׳¡׳•׳’׳™׳ ׳•׳”׳§׳™׳‘׳•׳׳× ׳”׳׳•׳’׳‘׳׳×.', BrainWorkingMemory)}
          {gridItem('׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳” ג€” ׳₪׳™׳¨׳•׳˜', '׳׳•׳“׳ Baddeley, phonological loop, visuospatial sketchpad.', BrainWorkingMemoryDetailed)}
          {gridItem('N-Back ג€” ׳₪׳™׳¨׳•׳˜', '׳”׳׳©׳™׳׳” ׳”׳׳—׳§׳¨׳™׳× ׳׳—׳™׳–׳•׳§ ׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”.', BrainNBackDetailed)}
          {gridItem('Dual N-Back', '׳׳™׳׳•׳ ׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳” ׳׳™׳ ׳˜׳¨׳׳§׳˜׳™׳‘׳™.', BrainDualNBack)}
          {gridItem('Corsi Blocks', '׳‘׳“׳™׳§׳× ׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™ ג€” ׳“׳™׳’׳™׳˜ ׳¦׳•׳₪׳™.', BrainCorsiBlocks)}
          {gridItem('Digit Span', '׳‘׳“׳™׳§׳× ׳–׳™׳›׳¨׳•׳ ׳“׳™׳’׳™׳˜׳׳™ ג€” ׳§׳™׳‘׳•׳׳× ׳׳¡׳₪׳¨׳™׳×.', BrainDigitSpan)}
        </div>
      </section>

      {/* CONSOLIDATION & BIOLOGY */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳‘׳™׳•׳׳•׳’׳™׳” ׳©׳ ׳–׳™׳›׳¨׳•׳</div>
          <h2 className="section-headline">׳׳™׳ ׳–׳™׳›׳¨׳•׳ ׳ ׳•׳¦׳¨ ׳•׳ ׳©׳׳¨</h2>
          <p className="section-lead">׳”׳׳ ׳’׳ ׳•׳ ׳™׳ ׳”׳׳•׳׳§׳•׳׳¨׳™׳™׳ ׳•׳”׳¡׳™׳ ׳₪׳˜׳™׳™׳ ׳©׳׳׳₪׳©׳¨׳™׳ ׳–׳™׳›׳¨׳•׳ ׳׳˜׳•׳•׳— ׳׳¨׳•׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳§׳•׳ ׳¡׳•׳׳™׳“׳¦׳™׳”', '׳׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳׳§׳•׳¨׳˜׳§׳¡ ג€” ׳”׳׳¢׳‘׳¨ ׳׳–׳™׳›׳¨׳•׳ ׳׳¨׳•׳.', BrainMemoryConsolidation)}
          {gridItem('׳¨׳§׳•׳ ׳¡׳•׳׳™׳“׳¦׳™׳”', '׳–׳™׳›׳¨׳•׳ ׳•׳× ׳׳©׳×׳ ׳™׳ ׳‘׳›׳ ׳©׳׳™׳₪׳” ג€” ׳˜׳™׳₪׳•׳ ׳‘-PTSD.', BrainMemoryReconsolidation)}
          {gridItem('LTP', 'Long-Term Potentiation ג€” ׳”׳‘׳¡׳™׳¡ ׳”׳‘׳™׳•׳׳•׳’׳™ ׳©׳ ׳׳׳™׳“׳”.', BrainLongTermPotentiation)}
        </div>
      </section>

      {/* TECHNIQUES */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳˜׳›׳ ׳™׳§׳•׳× ׳©׳™׳₪׳•׳¨</div>
          <h2 className="section-headline">׳׳™׳ ׳׳–׳›׳•׳¨ ׳™׳•׳×׳¨ ׳•׳˜׳•׳‘ ׳™׳•׳×׳¨</h2>
          <p className="section-lead">׳׳¡׳˜׳¨׳˜׳’׳™׳•׳× ׳׳‘׳•׳¡׳¡׳•׳× ׳׳—׳§׳¨ ׳׳©׳™׳₪׳•׳¨ ׳–׳™׳›׳¨׳•׳ ג€” ׳׳׳§׳“׳©׳™ ׳–׳™׳›׳¨׳•׳ ׳•׳¢׳“ ׳׳™׳ ׳˜׳¨׳׳™׳‘׳™׳ ׳’.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳˜׳›׳ ׳™׳§׳•׳× ׳–׳™׳›׳¨׳•׳', '׳׳ ׳׳•׳ ׳™׳§׳”, ׳¡׳˜׳•׳¨׳™׳–, method of loci.', BrainMemoryTechniques)}
          {gridItem('׳׳¨׳׳•׳ ׳–׳™׳›׳¨׳•׳', 'Method of Loci ג€” ׳”׳׳§׳•׳ ׳”׳›׳™ ׳—׳–׳§ ׳‘׳׳•׳—.', BrainMemoryPalace)}
          {gridItem('׳‘׳•׳ ׳” ׳”׳׳¨׳׳•׳ ׳•׳×', '׳‘׳ ׳” ׳׳¨׳׳•׳ ׳–׳™׳›׳¨׳•׳ ׳׳™׳©׳™ ׳׳™׳ ׳˜׳¨׳׳§׳˜׳™׳‘׳™.', BrainMemoryPalaceBuilder)}
          {gridItem('Spaced Repetition', '׳—׳–׳¨׳” ׳‘׳׳¨׳•׳•׳—׳™׳ ג€” ׳§׳¨׳•׳‘ ׳-100% ׳©׳׳™׳¨׳”.', BrainSpacedRepetition)}
          {gridItem('Chunking', '׳§׳™׳‘׳•׳¥ ׳׳™׳“׳¢ ג€” ׳׳›׳₪׳™׳ ׳׳× ׳”׳§׳™׳‘׳•׳׳×.', BrainChunking)}
          {gridItem('Interleaving', '׳¢׳¨׳‘׳•׳‘ ׳ ׳•׳©׳׳™׳ ג€” ׳׳׳™׳“׳” ׳¢׳׳•׳§׳” ׳™׳•׳×׳¨.', BrainInterleaving)}
          {gridItem('Retrieval Practice', '׳©׳׳™׳₪׳” ׳₪׳¢׳™׳׳” ג€” ׳—׳–׳§׳” ׳™׳•׳×׳¨ ׳׳§׳¨׳™׳׳”.', BrainRetrievalPractice)}
          {gridItem('Testing Effect', '׳׳‘׳—׳ ׳™׳ ׳׳©׳₪׳¨׳™׳ ׳׳׳™׳“׳” ג€” ׳׳ ׳¨׳§ ׳׳•׳“׳“׳™׳.', BrainTestingEffect)}
          {gridItem('׳¨׳׳•׳× ׳¢׳™׳‘׳•׳“', '׳¢׳™׳‘׳•׳“ ׳¢׳׳•׳§ = ׳–׳™׳›׳¨׳•׳ ׳¢׳׳™׳“ ׳™׳•׳×׳¨.', BrainLevelsOfProcessing)}
          {gridItem('׳¢׳§׳•׳׳× ׳©׳›׳—׳”', '׳׳™׳ ׳•׳׳׳” ׳׳ ׳• ׳©׳•׳›׳—׳™׳ ג€” ׳—׳•׳§ ׳׳‘׳™׳ ׳’׳”׳׳•׳¡.', BrainEbbinghausForgetting)}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳”׳׳§׳™׳</div>
          <h2 className="section-headline">8 ׳”׳׳§׳™׳ ׳׳–׳™׳›׳¨׳•׳ ׳©׳׳ ׳׳™׳׳“׳• ׳׳•׳×׳ ׳‘׳‘׳™׳× ׳¡׳₪׳¨</h2>
          <p className="section-lead">Method of Loci, Chunking, Peg System, Spaced Repetition, Elaborative Encoding ׳•׳¢׳•׳“.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <BrainMemoryHacks />
        </div>
      </section>

      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>׳¨׳•׳¦׳” ׳׳׳׳ ׳׳× ׳”׳–׳™׳›׳¨׳•׳ ׳©׳׳?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24, maxWidth: 500, margin: '0 auto 24px' }}>
          ׳׳©׳—׳§׳™ ׳–׳™׳›׳¨׳•׳, N-Back, ׳׳‘׳•׳›׳™׳ ׳•׳¢׳•׳“ ג€” ׳›׳׳™׳ ׳׳׳™׳׳•׳ ׳™׳•׳׳™׳•׳׳™ ׳©׳ ׳”׳–׳™׳›׳¨׳•׳.
        </p>
        <Link to="/training" className="hero-cta">׳׳׳™׳׳•׳ ג</Link>
      </section>
    </div>
  )
}

export default BrainMemoryPage

