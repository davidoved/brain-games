import { useEffect, lazy, Suspense } from 'react'
import { trainingSection1, trainingSection2, trainingSection3, trainingSection4, trainingSection5, trainingSection6, trainingSection7, trainingSection8, trainingSection9, trainingSection10, trainingSection11, trainingSection12, trainingSection13, trainingSection14, trainingSection15, trainingSection16, trainingSection17, trainingSection18, trainingSection19, trainingSection20, trainingSection21, trainingSection22, trainingSection23, trainingSection24, trainingSection25, trainingSection26, trainingSection27, trainingSection28, trainingSection29, trainingSection30, trainingSection31, trainingSection32, trainingSection33, trainingSection34, trainingSection35, trainingSection36, trainingSection37, trainingSection38, trainingSection39, trainingSection40, trainingSection41, trainingSection42, trainingSection43, trainingSection44, trainingSection45, trainingSection46, trainingSection47, trainingSection48, trainingSection49, trainingSection50, trainingSection51, trainingSection52, trainingSection53, trainingSection54, trainingSection55, trainingSection56, trainingSection57, trainingSection58, trainingSection59, trainingSection60, trainingSection61, trainingSection62, trainingSection63, trainingSection64, trainingSection65, trainingSection66, trainingSection67, trainingSection68, trainingSection69, trainingSection70, trainingSection71, trainingSection72, trainingSection73, trainingSection74, trainingSection75, trainingSection76, trainingSection77, trainingSection78, trainingSection79, trainingSection80, trainingSection81, trainingSection82, trainingSection83, trainingSection84, trainingSection85, trainingSection86, trainingSection87, trainingSection88, trainingSection89, trainingSection90, trainingSection91, trainingSection92, trainingSection93, trainingSection94, trainingSection95, trainingSection96, trainingSection97 } from '../data/brainTrainingData'
import { BrainReactionTime, BrainMemoryPalace, BrainWorkingMemory, BrainPatternMatch, BrainBrainAge, BrainHemisphere, BrainCognitiveBias, BrainNootropicStack, BrainMentalMath, BrainColorStroop, BrainFocusGrid, BrainNeuroTrivia, BrainDualNBack, BrainAnagramSolver, BrainSequenceLogic, BrainMirrorTracing, BrainReactionColors, BrainEmotionWheel, BrainCortexExplorer, BrainNeuroHack, BrainWordChain, BrainVocabularyBuilder, BrainAuditoryMemory, BrainVisualSearch, BrainTimePerception, BrainCoordination, BrainDualTask, BrainStrategyGame, BrainLogicPuzzle, BrainReactionVariations, BrainMusicPattern, BrainVerbalFluency, BrainNumberSense, BrainNavigationMaze, BrainMindMaze, BrainCognitiveFlexGame, BrainWorkingCapacity, BrainTaskPrioritizer, BrainSpatialRotation, BrainPatternRecognition, BrainMentalMathSpeed, BrainIntervalTraining, BrainMemoryAssociation, BrainProspectiveMemory, BrainSelectiveAttention, BrainSemanticMemory, BrainProceduralMemory, BrainCorticalExplorer, BrainLanguageAreas, BrainNeuroGenesisTracker, BrainPeakPerformance, BrainCreativityBoost, BrainDecisionTrainer, BrainRiskIQ, BrainLateralThinking, BrainAttentionSpan, BrainProcessingSpeed, BrainInhibitionControl, BrainSocialCognition, BrainEmotionalIntelligence, BrainAngerManagement, BrainPeripheralVision, BrainOlfactoryMemory, BrainIntuition, BrainResilience, BrainSynapticSpeed, BrainOpticalIllusions, BrainTimeDilation, BrainDejaVu, BrainSplitBrain, ShareResult, Confetti } from './brainTrainingImports'

import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import TiltCard from '../components/TiltCard'
import NeuralBackground from '../components/NeuralBackground'
import KeyboardShortcuts from '../components/KeyboardShortcuts'

function BrainTrainingPage() {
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
      <KeyboardShortcuts />
      <section className="hero" style={{ minHeight: '50vh', padding: '160px 24px 80px', position: 'relative', overflow: 'hidden' }}>
        <BrainNetwork />
        <div className="aurora-bg" />
        <div className="floating-orb orb-1" />
        <div className="floating-orb orb-2" />
        <div className="floating-orb orb-3" />

        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳׳™׳׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™</div>
        <h1 style={{ position: 'relative', zIndex: 2 }}>׳׳׳ ׳׳× ׳”׳׳•׳—<br/><strong className="shimmer-text neon-glow">׳‘׳›׳ ׳׳™׳•׳׳ ׳•׳×</strong></h1>
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          60+ ׳׳©׳—׳§׳™׳ ׳•׳׳×׳’׳¨׳™׳ ׳׳‘׳•׳¡׳¡׳™ ׳׳—׳§׳¨ ׳׳—׳™׳–׳•׳§ ׳–׳™׳›׳¨׳•׳, ׳§׳©׳‘, ׳׳”׳™׳¨׳•׳× ׳×׳’׳•׳‘׳”, ׳׳•׳’׳™׳§׳” ׳•׳—׳©׳™׳‘׳” ׳™׳¦׳™׳¨׳×׳™׳×.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24 }}>
          <Link to="/games" className="hero-cta">׳׳›׳ ׳”׳׳©׳—׳§׳™׳ ג</Link>
        </div>
      </section>

      {/* MEMORY */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳–׳™׳›׳¨׳•׳</div>
          <h2 className="section-headline">׳—׳–׳§ ׳׳× ׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡</h2>
          <p className="section-lead">׳׳׳ ׳׳× ׳–׳™׳›׳¨׳•׳ ׳”׳¢׳‘׳•׳“׳”, ׳”׳׳˜׳•׳•׳— ׳׳¨׳•׳ ׳•׳”׳׳¨׳—׳‘׳™ ׳©׳׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”', '׳–׳›׳•׳¨ ׳¡׳“׳¨׳•׳× ׳¡׳₪׳¨׳•׳× ׳”׳•׳׳›׳•׳× ׳•׳’׳“׳׳•׳×.', BrainWorkingMemory)}
          {gridItem('׳׳¨׳׳•׳ ׳–׳™׳›׳¨׳•׳', '׳©׳™׳˜׳× ׳׳•׳§׳™ ׳׳–׳™׳›׳¨׳•׳ ׳׳•׳©׳׳.', BrainMemoryPalace)}
          {gridItem('׳–׳™׳”׳•׳™ ׳“׳₪׳•׳¡׳™׳', '׳–׳›׳•׳¨ ׳“׳₪׳•׳¡׳™ ׳¦׳‘׳¢׳™׳ ׳•׳¦׳•׳¨׳•׳×.', BrainPatternMatch)}
          {gridItem('Dual N-Back', '׳”׳׳™׳׳•׳ ׳”׳›׳™ ׳׳•׳›׳— ׳׳׳•׳— ג€” ׳–׳›׳•׳¨ N ׳©׳׳‘׳™׳ ׳׳—׳•׳¨׳”.', BrainDualNBack)}
          {gridItem('׳–׳™׳›׳¨׳•׳ ׳₪׳¨׳•׳¡׳₪׳§׳˜׳™׳‘׳™', '׳–׳›׳•׳¨ ׳׳‘׳¦׳¢ ׳׳©׳™׳׳” ׳›׳©׳׳•׳₪׳™׳¢ ׳¡׳™׳׳.', BrainProspectiveMemory)}
          {gridItem('׳–׳™׳›׳¨׳•׳ ׳¡׳׳ ׳˜׳™', '׳™׳“׳¢ ׳›׳׳׳™ ׳¢׳ ׳”׳¢׳•׳׳.', BrainSemanticMemory)}
          {gridItem('׳–׳™׳›׳¨׳•׳ ׳₪׳¨׳•׳¦׳“׳•׳¨׳׳™', '׳׳׳“ ׳¡׳“׳¨׳•׳× ׳׳•׳˜׳•׳¨׳™׳•׳×.', BrainProceduralMemory)}
          {gridItem('׳–׳™׳›׳¨׳•׳ ׳׳¡׳•׳¦׳™׳׳˜׳™׳‘׳™', '׳—׳‘׳¨ ׳₪׳¨׳™׳˜׳™׳ ׳׳§׳©׳¨׳™׳ ׳©׳׳”׳.', BrainMemoryAssociation)}
        </div>
      </section>

      {/* SPEED & ATTENTION */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳”׳™׳¨׳•׳× ׳•׳§׳©׳‘</div>
          <h2 className="section-headline">׳”׳׳–׳•׳¨׳™׳ ׳”׳׳”׳™׳¨׳™׳ ׳‘׳׳•׳—</h2>
          <p className="section-lead">׳©׳₪׳¨ ׳׳× ׳–׳׳ ׳”׳×׳’׳•׳‘׳”, ׳”׳§׳©׳‘ ׳”׳¡׳׳§׳˜׳™׳‘׳™ ׳•׳”׳™׳›׳•׳׳× ׳׳”׳×׳׳§׳“.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳׳”׳™׳¨׳•׳× ׳×׳’׳•׳‘׳”', '׳‘׳“׳•׳§ ׳׳× ׳–׳׳ ׳”׳×׳’׳•׳‘׳” ׳©׳׳.', BrainReactionTime)}
          {gridItem('׳§׳©׳‘ ׳¡׳׳§׳˜׳™׳‘׳™', '׳׳¦׳ ׳׳× ׳”׳׳•׳× ׳”׳׳‘׳•׳§׳©׳× ׳‘׳™׳ ׳׳₪׳¨׳™׳¢׳™׳.', BrainSelectiveAttention)}
          {gridItem('׳׳₪׳§׳˜ ׳¡׳˜׳¨׳•׳₪', '׳׳—׳¥ ׳¢׳ ׳¦׳‘׳¢ ׳”׳˜׳§׳¡׳˜, ׳׳ ׳”׳׳™׳׳”.', BrainColorStroop)}
          {gridItem('׳׳”׳™׳¨׳•׳× ׳¡׳™׳ ׳₪׳˜׳™׳×', '׳‘׳“׳•׳§ ׳׳× ׳׳”׳™׳¨׳•׳× ׳”׳׳•׳×׳•׳× ׳‘׳׳•׳—.', BrainSynapticSpeed)}
          {gridItem('׳¨׳©׳× ׳¨׳™׳›׳•׳–', '׳–׳›׳•׳¨ ׳׳™׳§׳•׳ ׳•׳׳¦׳ ׳׳•׳×׳• ׳׳—׳“׳©.', BrainFocusGrid)}
          {gridItem('׳×׳’׳•׳‘׳” ׳׳¦׳‘׳¢', '׳׳—׳¥ ׳¢׳ ׳”׳¦׳‘׳¢ ׳”׳׳•׳₪׳™׳¢ ׳‘׳׳”׳™׳¨׳•׳×.', BrainReactionColors)}
          {gridItem('׳׳¢׳§׳‘ ׳׳¨׳׳”', '׳₪׳’׳¢ ׳‘׳׳˜׳¨׳” ׳”׳–׳–׳” ג€” ׳×׳™׳׳•׳ ׳™׳“-׳¢׳™׳.', BrainMirrorTracing)}
          {gridItem('׳×׳™׳׳•׳ ׳™׳“-׳¢׳™׳', '׳₪׳’׳¢ ׳‘׳׳˜׳¨׳•׳× ׳”׳ ׳¢׳•׳× ׳‘׳׳”׳™׳¨׳•׳×.', BrainCoordination)}
        </div>
      </section>

      {/* LOGIC & MATH */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳•׳’׳™׳§׳” ׳•׳—׳©׳‘׳•׳</div>
          <h2 className="section-headline">׳—׳–׳§ ׳׳× ׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳₪׳¨׳”-׳₪׳¨׳•׳ ׳˜׳׳™</h2>
          <p className="section-lead">׳₪׳×׳•׳¨ ׳‘׳¢׳™׳•׳×, ׳–׳”׳” ׳“׳₪׳•׳¡׳™׳ ׳•׳—׳©׳‘ ׳‘׳׳”׳™׳¨׳•׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳—׳©׳‘׳•׳ ׳׳”׳™׳¨', '׳₪׳×׳•׳¨ ׳×׳¨׳’׳™׳׳™׳ ׳‘׳׳”׳™׳¨׳•׳×.', BrainMentalMath)}
          {gridItem('׳—׳©׳‘׳•׳ ׳׳”׳™׳¨ 2', '׳₪׳×׳•׳¨ ׳×׳¨׳’׳™׳׳™׳ ׳‘׳׳”׳™׳¨׳•׳× ג€” ׳’׳¨׳¡׳” ׳׳×׳§׳“׳׳×.', BrainMentalMathSpeed)}
          {gridItem('׳׳•׳’׳™׳§׳× ׳“׳₪׳•׳¡׳™׳', '׳–׳”׳” ׳׳× ׳”׳“׳₪׳•׳¡ ׳•׳”׳©׳׳ ׳׳× ׳”׳—׳¡׳¨.', BrainSequenceLogic)}
          {gridItem('׳׳©׳—׳§ ׳׳¡׳˜׳¨׳˜׳’׳™׳”', '׳§׳— ׳׳× ׳”׳׳‘׳ ׳”׳׳—׳¨׳•׳ ׳” ׳•׳ ׳¦׳—.', BrainStrategyGame)}
          {gridItem('׳—׳™׳“׳•׳× ׳׳•׳’׳™׳§׳”', '׳₪׳×׳•׳¨ ׳—׳™׳“׳•׳× ׳©׳׳׳×׳’׳¨׳•׳× ׳׳× ׳”׳׳•׳’׳™׳§׳”.', BrainLogicPuzzle)}
          {gridItem('׳•׳¨׳™׳׳¦׳™׳•׳× ׳×׳’׳•׳‘׳”', '׳׳—׳¥ ׳¢׳ ׳”׳¦׳‘׳¢ ׳”׳ ׳›׳•׳ ׳‘׳׳”׳™׳¨׳•׳×.', BrainReactionVariations)}
          {gridItem('׳–׳™׳”׳•׳™ ׳“׳₪׳•׳¡׳™׳', '׳׳¦׳ ׳׳× ׳”׳“׳₪׳•׳¡ ׳•׳”׳©׳׳ ׳׳•׳×׳•.', BrainPatternRecognition)}
          {gridItem('׳¡׳“׳¨ ׳¢׳“׳™׳₪׳•׳™׳•׳×', '׳¡׳“׳¨ ׳׳©׳™׳׳•׳× ׳׳₪׳™ ׳—׳©׳™׳‘׳•׳×.', BrainTaskPrioritizer)}
        </div>
      </section>

      {/* LANGUAGE & MUSIC */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳©׳₪׳” ׳•׳׳•׳–׳™׳§׳”</div>
          <h2 className="section-headline">׳׳–׳•׳¨׳™ ׳©׳₪׳” ׳•׳׳•׳–׳™׳§׳”</h2>
          <p className="section-lead">׳—׳–׳§ ׳׳× ׳׳–׳•׳¨׳™ ׳‘׳¨׳•׳§׳” ׳•׳•׳¨׳ ׳™׳§׳” ׳¢׳ ׳׳×׳’׳¨׳™׳ ׳׳™׳׳•׳׳™׳™׳ ׳•׳׳•׳–׳™׳§׳׳™׳™׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳׳•׳¦׳¨ ׳׳™׳׳™׳', '׳׳׳•׳“ ׳׳™׳׳™׳ ׳—׳“׳©׳•׳× ׳›׳ ׳™׳•׳.', BrainVocabularyBuilder)}
          {gridItem('׳©׳¨׳©׳¨׳× ׳׳™׳׳™׳', '׳—׳‘׳¨ ׳׳™׳׳™׳ ׳׳₪׳™ ׳§׳©׳¨׳™׳ ׳¡׳׳ ׳˜׳™׳™׳.', BrainWordChain)}
          {gridItem('׳׳ ׳’׳¨׳׳•׳×', '׳¡׳“׳¨ ׳׳—׳“׳© ׳׳× ׳”׳׳•׳×׳™׳•׳× ׳׳™׳¦׳™׳¨׳× ׳׳™׳׳”.', BrainAnagramSolver)}
          {gridItem('׳–׳¨׳™׳׳” ׳׳™׳׳•׳׳™׳×', '׳¨׳©׳•׳ ׳›׳׳” ׳©׳™׳•׳×׳¨ ׳׳™׳׳™׳ ׳‘׳§׳˜׳’׳•׳¨׳™׳”.', BrainVerbalFluency)}
          {gridItem('׳—׳•׳© ׳׳¡׳₪׳¨׳™', '׳”׳¢׳¨׳ ׳›׳׳•׳™׳•׳× ׳‘׳׳™ ׳׳¡׳₪׳•׳¨.', BrainNumberSense)}
          {gridItem('׳“׳₪׳•׳¡׳™ ׳׳•׳–׳™׳§׳”', '׳–׳›׳•׳¨ ׳׳× ׳”׳׳ ׳’׳™׳ ׳” ׳•׳©׳—׳–׳¨ ׳׳•׳×׳”.', BrainMusicPattern)}
          {gridItem('׳–׳™׳›׳¨׳•׳ ׳©׳׳™׳¢׳×׳™', '׳©׳׳•׳¨ ׳¡׳“׳¨ ׳×׳•׳•׳™׳ ׳•׳©׳—׳–׳¨ ׳׳•׳×׳.', BrainAuditoryMemory)}
          {gridItem('׳׳–׳•׳¨׳™ ׳©׳₪׳”', 'Broca, Wernicke ׳•׳¢׳•׳“.', BrainLanguageAreas)}
        </div>
      </section>

      {/* SPATIAL & NAVIGATION */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳¨׳—׳‘ ׳•׳ ׳™׳•׳•׳˜</div>
          <h2 className="section-headline">׳—׳©׳™׳‘׳” ׳׳¨׳—׳‘׳™׳×</h2>
          <p className="section-lead">׳׳׳ ׳׳× ׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳•׳”׳§׳•׳¨׳˜׳§׳¡ ׳”׳₪׳¨׳™׳˜׳׳™ ג€” ׳׳–׳•׳¨׳™ ׳”׳ ׳™׳•׳•׳˜ ׳‘׳׳•׳—.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳׳‘׳•׳ ׳ ׳™׳•׳•׳˜', '׳ ׳•׳•׳˜ ׳‘׳׳‘׳•׳ ׳¢׳ ׳”׳—׳¦׳™׳.', BrainNavigationMaze)}
          {gridItem('׳׳‘׳•׳ ׳”׳׳•׳—', '׳–׳›׳•׳¨ ׳¡׳“׳¨ ׳•׳©׳—׳–׳¨ ׳׳•׳×׳•.', BrainMindMaze)}
          {gridItem('׳¡׳™׳‘׳•׳‘ ׳׳¨׳—׳‘׳™', '׳“׳׳™׳™׳ ׳¦׳•׳¨׳•׳× ׳‘׳¡׳™׳‘׳•׳‘.', BrainSpatialRotation)}
          {gridItem('׳—׳™׳₪׳•׳© ׳•׳™׳–׳•׳׳׳™', '׳׳¦׳ ׳׳× ׳”׳׳˜׳¨׳” ׳‘׳™׳ ׳׳₪׳¨׳™׳¢׳™׳.', BrainVisualSearch)}
          {gridItem('׳×׳₪׳™׳¡׳× ׳–׳׳', '׳ ׳¡׳” ׳׳¢׳¦׳•׳¨ ׳‘׳“׳™׳•׳§ ׳‘׳–׳׳ ׳”׳™׳¢׳“.', BrainTimePerception)}
          {gridItem('׳׳©׳™׳׳” ׳›׳₪׳•׳׳”', '׳¢׳©׳” ׳©׳ ׳™ ׳“׳‘׳¨׳™׳ ׳‘׳•-׳–׳׳ ׳™׳×.', BrainDualTask)}
          {gridItem('׳§׳™׳‘׳•׳׳× ׳¢׳‘׳•׳“׳”', '׳–׳›׳•׳¨ ׳¡׳“׳¨׳•׳× ׳”׳•׳׳›׳•׳× ׳•׳’׳“׳׳•׳×.', BrainWorkingCapacity)}
          {gridItem('׳’׳׳™׳©׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×', '׳¢׳§׳•׳‘ ׳׳—׳¨׳™ ׳”׳•׳¨׳׳•׳× ׳׳©׳×׳ ׳•׳×.', BrainCognitiveFlexGame)}
        </div>
      </section>

      {/* SELF AWARENESS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳”׳›׳¨׳” ׳¢׳¦׳׳™׳×</div>
          <h2 className="section-headline">׳”׳›׳¨ ׳׳× ׳”׳׳•׳— ׳©׳׳</h2>
          <p className="section-lead">׳‘׳“׳•׳§ ׳׳× ׳’׳™׳ ׳”׳׳•׳—, ׳”׳“׳•׳׳™׳ ׳ ׳˜׳™׳•׳× ׳”׳׳™׳¡׳₪׳¨׳™׳× ׳•׳”׳”׳˜׳™׳•׳× ׳”׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳•׳× ׳©׳׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳’׳™׳ ׳”׳׳•׳—', '׳‘׳“׳•׳§ ׳׳× ׳–׳׳ ׳”׳×׳’׳•׳‘׳” ׳©׳׳ ׳›׳“׳™ ׳׳”׳¢׳¨׳™׳ ׳׳× ׳’׳™׳ ׳”׳׳•׳—.', BrainBrainAge)}
          {gridItem('׳“׳•׳׳™׳ ׳ ׳˜׳™׳•׳× ׳׳•׳—׳™׳×', '׳’׳׳” ׳׳™׳–׳• ׳׳™׳¡׳₪׳¨׳” ׳©׳•׳׳˜׳× ׳‘׳׳•׳— ׳©׳׳.', BrainHemisphere)}
          {gridItem('׳”׳˜׳™׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳•׳×', '׳׳׳“ ׳׳–׳”׳•׳× ׳”׳˜׳™׳•׳× ׳׳—׳©׳‘׳”.', BrainCognitiveBias)}
          {gridItem('׳’׳׳’׳ ׳¨׳’׳©׳•׳×', '׳‘׳—׳¨ ׳׳× ׳”׳¨׳’׳© ׳©׳׳ ׳•׳’׳׳” ׳׳” ׳”׳׳•׳— ׳¢׳•׳©׳” ׳׳™׳×׳•.', BrainEmotionWheel)}
          {gridItem('׳׳₪׳× ׳§׳•׳¨׳˜׳§׳¡', '׳—׳§׳•׳¨ ׳׳–׳•׳¨׳™ ׳§׳•׳¨׳˜׳§׳¡ ׳©׳•׳ ׳™׳.', BrainCorticalExplorer)}
          {gridItem('׳׳–׳¨׳– ׳ ׳•׳™׳¨׳•׳׳•׳’׳™', '׳˜׳™׳₪׳™׳ ׳׳‘׳•׳¡׳¡׳™ ׳׳—׳§׳¨ ׳׳׳׳™׳“׳” ׳׳”׳™׳¨׳”.', BrainNeuroHack)}
          {gridItem('׳ ׳•׳™׳¨׳•׳’׳ ׳–׳”', '׳¢׳§׳•׳‘ ׳׳—׳¨׳™ ׳™׳¦׳™׳¨׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳—׳“׳©׳™׳.', BrainNeuroGenesisTracker)}
          {gridItem('׳‘׳™׳¦׳•׳¢׳™׳ ׳₪׳¡׳’׳™׳™׳', '׳”׳¢׳¨׳ ׳׳× ׳׳¦׳‘ ׳”׳‘׳™׳¦׳•׳¢׳™׳ ׳©׳׳.', BrainPeakPerformance)}
          {gridItem('׳׳•׳— ׳׳₪׳•׳¦׳', '׳—׳§׳•׳¨ ׳׳× ׳”׳—׳¦׳™׳™׳” ׳‘׳™׳ ׳”׳׳™׳¡׳₪׳¨׳•׳×.', BrainSplitBrain)}
          {gridItem('׳¢׳¨׳™׳׳× ׳ ׳•׳˜׳¨׳•׳₪׳™׳', '׳‘׳ ׳” ׳©׳™׳׳•׳‘ ׳×׳•׳¡׳₪׳™׳ ׳׳™׳©׳™.', BrainNootropicStack)}
          {gridItem('׳׳—׳§׳¨׳•׳ ׳ ׳•׳™׳¨׳•', '׳‘׳“׳•׳§ ׳׳× ׳”׳™׳“׳¢ ׳©׳׳ ׳‘׳׳“׳¢׳™ ׳”׳׳•׳—.', BrainNeuroTrivia)}
          {gridItem('׳¡׳™׳•׳¨ ׳‘׳§׳•׳¨׳˜׳§׳¡', '׳—׳§׳•׳¨ ׳׳× ׳©׳›׳‘׳•׳× ׳”׳§׳•׳¨׳˜׳§׳¡.', BrainCortexExplorer)}
        </div>
      </section>

      {/* CREATIVITY & THINKING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳™׳¦׳™׳¨׳×׳™׳•׳× ׳•׳—׳©׳™׳‘׳”</div>
          <h2 className="section-headline">׳—׳©׳•׳‘ ׳׳—׳•׳¥ ׳׳§׳•׳₪׳¡׳”</h2>
          <p className="section-lead">׳₪׳×׳•׳¨ ׳‘׳¢׳™׳•׳×, ׳§׳— ׳”׳—׳׳˜׳•׳×, ׳–׳”׳” ׳¡׳™׳›׳•׳ ׳™׳ ׳•׳₪׳×׳— ׳—׳©׳™׳‘׳” ׳™׳¦׳™׳¨׳×׳™׳× ׳•׳׳˜׳¨׳׳™׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳—׳©׳™׳‘׳” ׳™׳¦׳™׳¨׳×׳™׳×', '׳×׳¨׳’׳™׳׳™׳ ׳׳¢׳™׳“׳•׳“ ׳™׳¦׳™׳¨׳×׳™׳•׳× ׳׳•׳—׳™׳×.', BrainCreativityBoost)}
          {gridItem('׳׳™׳׳•׳ ׳”׳—׳׳˜׳•׳×', '׳‘׳ ׳” ׳™׳›׳•׳׳× ׳§׳‘׳׳× ׳”׳—׳׳˜׳•׳× ׳˜׳•׳‘׳” ׳™׳•׳×׳¨.', BrainDecisionTrainer)}
          {gridItem('׳׳•׳“׳™׳¢׳™׳ ׳¡׳™׳›׳•׳ ׳™׳', '׳”׳¢׳¨׳ ׳¡׳™׳›׳•׳ ׳™׳ ׳‘׳¦׳•׳¨׳” ׳—׳›׳׳” ׳™׳•׳×׳¨.', BrainRiskIQ)}
          {gridItem('׳—׳©׳™׳‘׳” ׳׳˜׳¨׳׳™׳×', '׳₪׳×׳•׳¨ ׳‘׳¢׳™׳•׳× ׳׳–׳•׳•׳™׳•׳× ׳׳ ׳©׳’׳¨׳×׳™׳•׳×.', BrainLateralThinking)}
          {gridItem('׳׳™׳ ׳˜׳•׳׳™׳¦׳™׳”', '׳₪׳×׳— ׳׳× ׳”׳›׳•׳— ׳©׳ ׳”׳׳™׳ ׳˜׳•׳׳™׳¦׳™׳” ׳”׳׳•׳—׳™׳×.', BrainIntuition)}
          {gridItem('׳—׳•׳¡׳ ׳׳•׳—׳™', '׳‘׳ ׳” ׳¢׳׳™׳“׳•׳× ׳ ׳₪׳©׳™׳× ׳•׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×.', BrainResilience)}
        </div>
      </section>

      {/* PROCESSING SPEED */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳”׳™׳¨׳•׳× ׳¢׳™׳‘׳•׳“</div>
          <h2 className="section-headline">׳”׳׳¥ ׳׳× ׳”׳§׳¦׳‘ ׳”׳׳ ׳˜׳׳™</h2>
          <p className="section-lead">׳©׳₪׳¨ ׳׳× ׳׳”׳™׳¨׳•׳× ׳”׳¢׳™׳‘׳•׳“, ׳˜׳•׳•׳— ׳”׳§׳©׳‘ ׳•׳™׳›׳•׳׳× ׳”׳”׳‘׳׳¢׳” ׳©׳ ׳”׳׳•׳—.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳˜׳•׳•׳— ׳§׳©׳‘', '׳‘׳“׳•׳§ ׳›׳׳” ׳–׳׳ ׳׳×׳” ׳™׳›׳•׳ ׳׳”׳×׳׳§׳“.', BrainAttentionSpan)}
          {gridItem('׳׳”׳™׳¨׳•׳× ׳¢׳™׳‘׳•׳“', '׳”׳׳¥ ׳׳× ׳§׳¦׳‘ ׳”׳¢׳™׳‘׳•׳“ ׳”׳׳•׳—׳™ ׳©׳׳.', BrainProcessingSpeed)}
          {gridItem('׳‘׳§׳¨׳× ׳”׳‘׳׳¢׳”', '׳׳׳“ ׳׳¢׳¦׳•׳¨ ׳×׳’׳•׳‘׳•׳× ׳׳•׳˜׳•׳׳˜׳™׳•׳×.', BrainInhibitionControl)}
          {gridItem('׳¨׳׳™׳™׳” ׳₪׳¨׳™׳₪׳¨׳™׳×', '׳”׳¨׳—׳‘ ׳׳× ׳©׳“׳” ׳”׳¨׳׳™׳™׳” ׳©׳׳.', BrainPeripheralVision)}
          {gridItem('׳–׳™׳›׳¨׳•׳ ׳¨׳™׳—', '׳—׳§׳•׳¨ ׳׳× ׳”׳§׳©׳¨ ׳‘׳™׳ ׳¨׳™׳— ׳׳–׳™׳›׳¨׳•׳.', BrainOlfactoryMemory)}
          {gridItem('׳׳™׳׳•׳ ׳׳¨׳•׳•׳—', '׳׳׳ ׳‘׳׳¨׳•׳•׳—׳™ ׳–׳׳ ׳׳©׳×׳ ׳™׳.', BrainIntervalTraining)}
        </div>
      </section>

      {/* SOCIAL & EMOTIONAL */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳§׳•׳’׳ ׳™׳¦׳™׳” ׳—׳‘׳¨׳×׳™׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳”׳—׳‘׳¨׳×׳™</h2>
          <p className="section-lead">׳—׳–׳§ ׳׳× ׳”׳™׳›׳•׳׳•׳× ׳”׳—׳‘׳¨׳×׳™׳•׳× ׳•׳”׳¨׳’׳©׳™׳•׳× ׳©׳ ׳”׳׳•׳— ג€” ׳׳׳₪׳×׳™׳”, ׳×׳§׳©׳•׳¨׳× ׳•׳•׳™׳¡׳•׳× ׳¨׳’׳©׳™.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳§׳•׳’׳ ׳™׳¦׳™׳” ׳—׳‘׳¨׳×׳™׳×', '׳”׳‘׳ ׳׳× ׳”׳׳•׳— ׳”׳—׳‘׳¨׳×׳™ ׳©׳׳.', BrainSocialCognition)}
          {gridItem('׳׳™׳ ׳˜׳׳™׳’׳ ׳¦׳™׳” ׳¨׳’׳©׳™׳×', '׳₪׳×׳— ׳׳•׳“׳¢׳•׳× ׳¨׳’׳©׳™׳× ׳•׳׳׳₪׳×׳™׳”.', BrainEmotionalIntelligence)}
          {gridItem('׳ ׳™׳”׳•׳ ׳›׳¢׳¡׳™׳', '׳׳׳“ ׳׳•׳•׳¡׳× ׳›׳¢׳¡׳™׳ ׳‘׳¦׳•׳¨׳” ׳‘׳¨׳™׳׳”.', BrainAngerManagement)}
        </div>
      </section>

      {/* PERCEPTION */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳×׳₪׳™׳¡׳”</div>
          <h2 className="section-headline">׳—׳•׳©׳™׳ ׳•׳׳©׳׳™׳•׳×</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳™׳ ׳”׳׳•׳— ׳׳₪׳¨׳© ׳׳× ׳”׳¢׳•׳׳ ג€” ׳¨׳׳™׳™׳”, ׳–׳׳, ׳–׳™׳›׳¨׳•׳ ׳•׳׳©׳׳™׳•׳× ׳—׳•׳©׳ ׳™׳•׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳׳©׳׳™׳•׳× ׳׳•׳₪׳˜׳™׳•׳×', '׳’׳׳” ׳׳™׳ ׳”׳׳•׳— ׳ fooled ׳׳× ׳”׳¢׳™׳ ׳™׳™׳.', BrainOpticalIllusions)}
          {gridItem('׳׳×׳™׳—׳•׳× ׳–׳׳', '׳”׳׳ ׳”׳–׳׳ ׳ ׳¢ ׳׳”׳¨ ׳׳• ׳׳׳˜?', BrainTimeDilation)}
          {gridItem('׳“׳–\'׳׳” ׳•׳•', '׳׳׳” ׳”׳׳•׳— ׳׳¨׳’׳™׳© ׳©׳›׳‘׳¨ ׳¨׳׳” ׳׳× ׳–׳”.', BrainDejaVu)}
        </div>
      </section>

      {/* SHARE RESULTS */}
      <section className="section" style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.05), rgba(236,72,153,0.05))' }}>
        <div className="section-header">
          <div className="section-label">׳©׳™׳×׳•׳£</div>
          <h2 className="section-headline">׳©׳×׳£ ׳׳× ׳”׳”׳×׳§׳“׳׳•׳× ׳©׳׳</h2>
          <p className="section-lead">׳”׳¨׳׳” ׳׳—׳‘׳¨׳™׳ ׳׳™׳ ׳”׳׳•׳— ׳©׳׳ ׳׳×׳₪׳×׳—.</p>
        </div>
        <div style={{ maxWidth: 600, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <ShareResult />
        </div>
      </section>

      {/* NEUROPLASTICITY EXPLAINED */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(16,185,129,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳“׳¢</div>
          <h2 className="section-headline">׳׳™׳ ׳׳™׳׳•׳ ׳׳•׳—׳™ ׳¢׳•׳‘׳“</h2>
          <p className="section-lead">׳”׳׳•׳— ׳©׳׳ ׳’׳׳™׳© ג€” ׳›׳ ׳׳™׳׳•׳ ׳׳©׳ ׳” ׳׳× ׳”׳׳‘׳ ׳” ׳”׳¡׳™׳ ׳₪׳˜׳™ ׳©׳׳•.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>נ§ </div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×</h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                ׳”׳׳•׳— ׳™׳›׳•׳ ׳׳™׳¦׳•׳¨ ׳§׳©׳¨׳™׳ ׳¡׳™׳ ׳₪׳˜׳™׳™׳ ׳—׳“׳©׳™׳ ׳׳׳•׳¨׳ ׳›׳ ׳”׳—׳™׳™׳. ׳›׳ ׳₪׳¢׳ ׳©׳׳×׳” ׳׳•׳׳“ ׳׳©׳”׳• ׳—׳“׳©,
                ׳”׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳©׳׳ ׳™׳•׳¦׳¨׳™׳ ׳׳¡׳׳•׳׳™׳ ׳—׳“׳©׳™׳ ג€” ׳›׳׳• ׳©׳‘׳™׳׳™׳ ׳‘׳™׳¢׳¨ ׳©׳ ׳”׳™׳™׳ ׳¨׳—׳‘׳™׳ ׳™׳•׳×׳¨ ׳¢׳ ׳›׳ ׳©׳™׳׳•׳©.
              </p>
            </div>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>ג¡</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>LTP ג€” ׳—׳™׳–׳•׳§ ׳¡׳™׳ ׳₪׳˜׳™</h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                Long-Term Potentiation ׳”׳•׳ ׳”׳׳ ׳’׳ ׳•׳ ׳”׳‘׳™׳•׳׳•׳’׳™ ׳©׳ ׳–׳™׳›׳¨׳•׳. ׳›׳©׳©׳ ׳™ ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳₪׳•׳¢׳׳™׳ ׳™׳—׳“
                ׳©׳•׳‘ ׳•׳©׳•׳‘, ׳”׳—׳™׳‘׳•׳¨ ׳‘׳™׳ ׳™׳”׳ ׳׳×׳—׳–׳§ ג€” ׳›׳׳• ׳©׳¨׳™׳¨ ׳©׳׳×׳—׳–׳§ ׳‘׳׳™׳׳•׳.
              </p>
            </div>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>נ¯</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>׳—׳׳•׳ ׳•׳× ׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×</h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                ׳™׳© ׳–׳׳ ׳™׳ ׳׳•׳¢׳“׳™׳ ׳׳׳׳™׳“׳”: ׳׳—׳¨׳™ ׳׳™׳׳•׳ ׳’׳•׳₪׳ ׳™, ׳‘׳©׳¢׳•׳× ׳”׳‘׳•׳§׳¨, ׳•׳׳—׳¨׳™ ׳©׳™׳ ׳” ׳˜׳•׳‘׳”.
                ׳”׳׳•׳— ׳ ׳׳¦׳ ׳‘׳׳¦׳‘ " receptivo" ׳•׳§׳׳•׳˜ ׳™׳•׳×׳¨ ׳׳©׳™׳ ׳•׳™׳™׳.
              </p>
            </div>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>נ”</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>׳—׳–׳¨׳•׳× ׳׳¨׳•׳•׳—׳•׳×</h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                ׳׳—׳§׳¨׳™׳ ׳׳¨׳׳™׳ ׳©׳—׳–׳¨׳” ׳‘׳₪׳¨׳§׳™ ׳–׳׳ ׳’׳“׳׳™׳ (spaced repetition) ׳™׳¢׳™׳׳” ׳₪׳™ 2-3 ׳׳—׳–׳¨׳” ׳¨׳¦׳•׳₪׳”.
                ׳”׳׳•׳— ׳¦׳¨׳™׳ ׳–׳׳ "׳׳¢׳›׳" ׳›׳“׳™ ׳׳”׳¢׳‘׳™׳¨ ׳׳™׳“׳¢ ׳׳–׳™׳›׳¨׳•׳ ׳׳˜׳•׳•׳— ׳׳¨׳•׳.
              </p>
            </div>
          </div>
        </div>
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <Confetti />
        </div>
      </section>

      {/* ROADMAP */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(139,92,246,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳₪׳× ׳“׳¨׳›׳™׳</div>
          <h2 className="section-headline">׳׳¡׳׳•׳ ׳”׳׳™׳׳•׳ ׳”׳׳•׳—׳™</h2>
          <p className="section-lead">׳”׳×׳§׳“׳ ׳‘׳©׳׳‘׳™׳ ג€” ׳׳”׳‘׳¡׳™׳¡ ׳•׳¢׳“ ׳׳׳•׳׳—׳™׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center' }}>
            {trainingSection1.map((s) => (
              <div key={s.step} className="card hover-lift" style={{ flex: '1 1 160px', maxWidth: 200, padding: 24, borderRadius: 16, textAlign: 'center', borderTop: `4px solid ${s.color}` }}>
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: s.color, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 18, margin: '0 auto 12px' }}>{s.step}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{s.title}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCIENTIFIC EVIDENCE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳—׳§׳¨</div>
          <h2 className="section-headline">׳”׳¨׳׳™׳•׳× ׳”׳׳“׳¢׳™׳•׳×</h2>
          <p className="section-lead">׳׳—׳§׳¨׳™׳ ׳©׳׳•׳›׳™׳—׳™׳ ׳©׳׳™׳׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ ׳‘׳׳׳× ׳¢׳•׳‘׳“.</p>
        </div>
        <div style={{ maxWidth: 800, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div className="card glass-card" style={{ padding: 24, borderRadius: 16, marginBottom: 16 }}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <div style={{ fontSize: 24 }}>נ“„</div>
              <div>
                <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Jaeggi et al. (2008)</h4>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>׳׳™׳׳•׳ Dual N-Back ׳”׳’׳“׳™׳ ׳׳× ׳–׳™׳›׳¨׳•׳ ׳”׳¢׳‘׳•׳“׳” ׳‘-40% ג€” ׳׳—׳“ ׳”׳׳—׳§׳¨׳™׳ ׳”׳׳©׳₪׳™׳¢׳™׳ ׳‘׳™׳•׳×׳¨ ׳‘׳×׳—׳•׳.</p>
              </div>
            </div>
          </div>
          <div className="card glass-card" style={{ padding: 24, borderRadius: 16, marginBottom: 16 }}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <div style={{ fontSize: 24 }}>נ“„</div>
              <div>
                <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>ACTIVE Study (2014)</h4>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>׳׳™׳׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ ׳”׳₪׳—׳™׳× ׳¡׳™׳›׳•׳ ׳׳“׳׳ ׳¦׳™׳” ׳‘-48% ׳׳—׳¨׳™ 10 ׳©׳ ׳™׳ ג€” ׳׳—׳§׳¨ ׳׳¨׳•׳ ׳˜׳•׳•׳— ׳׳‘׳™׳× NIH.</p>
              </div>
            </div>
          </div>
          <div className="card glass-card" style={{ padding: 24, borderRadius: 16 }}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <div style={{ fontSize: 24 }}>נ“„</div>
              <div>
                <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Owen et al. (2010) ג€” Nature</h4>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>׳׳™׳׳•׳ ׳׳׳•׳§׳“ ׳׳©׳₪׳¨ ׳‘׳™׳¦׳•׳¢׳™׳ ׳‘׳¡׳₪׳¦׳™׳₪׳™ ג€” ׳—׳©׳•׳‘ ׳׳׳׳ ׳‘׳׳’׳•׳•׳ ׳×׳—׳•׳׳™׳ ׳•׳׳ ׳¨׳§ ׳׳©׳—׳§ ׳׳—׳“.</p>
              </div>
            </div>
          </div>
          <div className="card glass-card" style={{ padding: 24, borderRadius: 16, marginBottom: 16 }}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <div style={{ fontSize: 24 }}>נ“„</div>
              <div>
                <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Draganski et al. (2004) ג€” Nature</h4>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>׳׳׳™׳“׳× juggling ׳’׳¨׳׳” ׳׳’׳™׳“׳•׳ ׳‘-cerebellum ׳•-PFC ׳×׳•׳ 3 ׳—׳•׳“׳©׳™׳. ׳”׳׳•׳— ׳׳×׳¨׳—׳‘ ׳׳׳© ׳׳׳™׳׳•׳ ׳₪׳™׳–׳™ ׳•׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™.</p>
              </div>
            </div>
          </div>
          <div className="card glass-card" style={{ padding: 24, borderRadius: 16, marginBottom: 16 }}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <div style={{ fontSize: 24 }}>נ“„</div>
              <div>
                <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Maguire et al. (2000) ג€” PNAS</h4>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>׳ ׳”׳’׳™ ׳׳•׳ ׳™׳× ׳‘׳׳•׳ ׳“׳•׳ ׳׳₪׳×׳—׳™׳ ׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳׳—׳•׳¨׳™ ׳’׳“׳•׳ ׳™׳•׳×׳¨. ׳ ׳™׳•׳•׳˜ ׳׳¨׳—׳‘׳™ ׳׳©׳ ׳” ׳׳× ׳”׳׳•׳— ג€” ׳׳₪׳™׳׳• ׳׳¦׳ ׳׳‘׳•׳’׳¨׳™׳.</p>
              </div>
            </div>
          </div>
          <div className="card glass-card" style={{ padding: 24, borderRadius: 16, marginBottom: 16 }}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <div style={{ fontSize: 24 }}>נ“„</div>
              <div>
                <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Tang et al. (2007) ג€” PNAS</h4>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>׳׳“׳™׳˜׳¦׳™׳” ׳©׳ 40 ׳“׳§׳•׳× ׳‘׳™׳•׳ ׳׳’׳“׳™׳׳” ׳¢׳•׳‘׳™ ׳§׳׳™׳₪׳×׳™ ׳‘-PFC ׳•׳‘׳”׳™׳₪׳•׳§׳׳₪׳•׳¡. ׳”׳׳•׳— ׳׳׳© ׳׳×׳¨׳—׳‘ ׳׳׳“׳™׳˜׳¦׳™׳”.</p>
              </div>
            </div>
          </div>
          <div className="card glass-card" style={{ padding: 24, borderRadius: 16 }}>
            <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <div style={{ fontSize: 24 }}>נ“„</div>
              <div>
                <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Kempermann et al. (1998) ג€” Nature Medicine</h4>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>׳ ׳•׳™׳¨׳•׳’׳ ׳–׳” ׳‘׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳©׳ ׳׳‘׳•׳’׳¨׳™׳ ג€” ׳׳•׳©׳₪׳¢׳× ׳׳”׳¡׳‘׳™׳‘׳”. ׳׳‘׳•׳ ׳¢׳©׳™׳¨ = ׳™׳•׳×׳¨ ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳—׳“׳©׳™׳.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK WINS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(16,185,129,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳˜׳™׳₪׳™׳ ׳׳”׳™׳¨׳™׳</div>
          <h2 className="section-headline">׳”׳׳¥ ׳׳× ׳”׳׳™׳׳•׳ ׳©׳׳</h2>
          <p className="section-lead">10 ׳˜׳™׳₪׳™׳ ׳׳¢׳©׳™׳™׳ ׳©׳™׳©׳₪׳¨׳• ׳׳× ׳”׳×׳•׳¦׳׳•׳× ׳׳™׳“.</p>
        </div>
        <div style={{ maxWidth: 800, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {trainingSection2.map((t) => (
            <div key={t.num} className="card hover-lift" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 16, borderRadius: 12, marginBottom: 10 }}>
              <div style={{ minWidth: 40, fontSize: 20, fontWeight: 800, color: 'var(--primary)' }}>{t.num}</div>
              <p style={{ fontSize: 14, lineHeight: 1.6 }}>{t.tip}</p>
            </div>
          ))}
        </div>
      </section>

      {/* NEUROSCIENCE QUOTES */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¦׳™׳˜׳•׳˜׳™׳</div>
          <h2 className="section-headline">׳—׳›׳׳× ׳׳“׳¢׳ ׳™ ׳”׳׳•׳—</h2>
          <p className="section-lead">׳׳” ׳©׳׳׳¨׳• ׳”׳’׳“׳•׳׳™׳ ׳‘׳×׳—׳•׳.</p>
        </div>
        <div style={{ maxWidth: 800, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {trainingSection3.map((q) => (
            <div key={q.author} className="card glass-card" style={{ padding: 24, borderRadius: 16, marginBottom: 16, borderLeft: '4px solid var(--primary)' }}>
              <p style={{ fontSize: 16, fontStyle: 'italic', lineHeight: 1.7, marginBottom: 8 }}>"{q.quote}"</p>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 600 }}>ג€” {q.author}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WEEKLY CHALLENGE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(236,72,153,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳×׳’׳¨ ׳©׳‘׳•׳¢׳™</div>
          <h2 className="section-headline">׳“׳¨׳’ ׳׳× ׳¢׳¦׳׳ ׳›׳ ׳©׳‘׳•׳¢</h2>
          <p className="section-lead">7 ׳׳×׳’׳¨׳™׳ ג€” ׳׳—׳“ ׳׳›׳ ׳™׳•׳. ׳©׳‘׳•׳¨ ׳©׳™׳׳™׳ ׳•׳”׳×׳§׳“׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12 }}>
            {trainingSection4.map((d, i) => (
              <div key={`${d.day}-${i}`} className="card hover-lift" style={{ padding: 20, borderRadius: 16, textAlign: 'center' }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>{d.icon}</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--primary)', marginBottom: 6 }}>{d.day}</div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{d.task}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILL LEVELS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(34,197,94,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳“׳¨׳’׳•׳× ׳׳™׳•׳׳ ׳•׳×</div>
          <h2 className="section-headline">׳”׳×׳§׳“׳ ׳׳©׳—׳§׳ ׳׳×׳—׳™׳ ׳׳׳•׳׳—׳”</h2>
          <p className="section-lead">׳›׳ ׳ ׳¨׳׳™׳× ׳”׳׳¡׳׳•׳ ׳׳¨׳׳” 1 ׳•׳¢׳“ ׳׳§׳¡׳™׳׳•׳ ׳‘׳›׳ ׳×׳—׳•׳ ׳׳™׳׳•׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {trainingSection5.map((stage) => (
            <div key={stage.level} className="card hover-lift" style={{ padding: 20, borderRadius: 16, marginBottom: 16, borderRight: `4px solid ${stage.color}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <div style={{ width: 12, height: 12, borderRadius: '50%', background: stage.color }}></div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: stage.color }}>{stage.level}</h3>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
                {stage.skills.map((s) => (
                  <div key={s.name} style={{ background: 'rgba(255,255,255,0.03)', padding: 12, borderRadius: 10 }}>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 2 }}>{s.name}</div>
                    <div style={{ fontSize: 14, fontWeight: 700 }}>{s.val}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ACHIEVEMENTS & BADGES */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(251,191,36,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳”׳™׳©׳’׳™׳</div>
          <h2 className="section-headline">׳׳¡׳•׳£ ׳×׳’׳™׳ ׳•׳₪׳¨׳¡׳™׳</h2>
          <p className="section-lead">׳׳¢׳¨׳›׳× ׳×׳’׳™׳ ׳©׳׳¢׳•׳“׳“׳× ׳¢׳§׳‘׳™׳•׳× ׳•׳§׳•׳©׳™ ׳׳×׳’׳‘׳¨.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12 }}>
            {trainingSection6.map((badge) => (
              <div key={badge.name} className="card hover-lift" style={{ padding: 16, borderRadius: 16, textAlign: 'center' }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>{badge.icon}</div>
                <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>{badge.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{badge.cond}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAINING MYTHS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳™׳×׳•׳¡׳™ ׳׳™׳׳•׳</div>
          <h2 className="section-headline">׳׳” ׳׳ ׳¢׳•׳‘׳“ ׳‘׳׳™׳׳•׳ ׳׳•׳—׳™?</h2>
          <p className="section-lead">׳×׳¢׳©׳™׳™׳× "׳׳•׳— ׳—׳–׳§" ׳׳׳׳” ׳‘׳˜׳¢׳ ׳•׳× ׳©׳•׳•׳ ג€” ׳”׳ ׳” ׳”׳׳׳×.</p>
        </div>
        <div style={{ maxWidth: 800, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {trainingSection7.map((item) => (
            <div key={item.myth} className="card hover-lift" style={{ padding: 20, borderRadius: 12, marginBottom: 12 }}>
              <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 6, textDecoration: 'line-through', opacity: 0.7 }}>{item.myth}</p>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>ג… {item.truth}</p>
            </div>
          ))}
        </div>
      </section>

      {/* COMMON MISTAKES */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(239,68,68,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳˜׳¢׳•׳™׳•׳× ׳ ׳₪׳•׳¦׳•׳×</div>
          <h2 className="section-headline">׳׳ ׳×׳¢׳©׳” ׳׳× ׳”׳©׳’׳™׳׳•׳× ׳”׳׳׳”</h2>
          <p className="section-lead">׳˜׳¢׳•׳™׳•׳× ׳©-90% ׳׳”׳׳×׳׳׳ ׳™׳ ׳¢׳•׳©׳™׳ ג€” ׳•׳׳™׳ ׳׳”׳™׳׳ ׳¢ ׳׳”׳.</p>
        </div>
        <div style={{ maxWidth: 800, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {trainingSection8.map((item) => (
            <div key={item.mistake} className="card hover-lift" style={{ padding: 20, borderRadius: 12, marginBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                <div style={{ fontSize: 20 }}>ג</div>
                <p style={{ fontSize: 15, fontWeight: 700, color: '#ef4444' }}>{item.mistake}</p>
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.6, marginBottom: 4 }}><strong style={{ color: '#22c55e' }}>ג… ׳×׳™׳§׳•׳:</strong> {item.fix}</p>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>נ§  {item.why}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WARM-UP & COOL-DOWN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(14,165,233,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳—׳™׳׳•׳ ׳•׳§׳™׳¨׳•׳¨</div>
          <h2 className="section-headline">׳×׳›׳™׳ ׳׳× ׳”׳׳•׳— ג€” ׳•׳×׳™׳×׳ ׳׳• ׳׳ ׳•׳—</h2>
          <p className="section-lead">׳’׳ ׳”׳׳•׳— ׳¦׳¨׳™׳ ׳—׳™׳׳•׳ ׳׳₪׳ ׳™ ׳׳׳׳¥ ׳•׳§׳™׳¨׳•׳¨ ׳׳—׳¨׳™׳•.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16 }}>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16, color: '#0ea5e9' }}>נ”¥ ׳—׳™׳׳•׳ ׳׳•׳—׳™ (3 ׳“׳§׳•׳×)</h3>
              {trainingSection9.map((s) => (
                <div key={s.step} style={{ marginBottom: 12 }}>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{s.step}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{s.desc}</div>
                </div>
              ))}
            </div>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16 }}>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16, color: '#6366f1' }}>ג„ן¸ ׳§׳™׳¨׳•׳¨ ׳׳•׳—׳™ (2 ׳“׳§׳•׳×)</h3>
              {trainingSection10.map((s) => (
                <div key={s.step} style={{ marginBottom: 12 }}>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{s.step}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{s.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TRAINING TIMING */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳×׳–׳׳•׳ ׳׳™׳׳•׳ ׳™׳</div>
          <h2 className="section-headline">׳׳×׳™ ׳׳׳׳?</h2>
          <p className="section-lead">׳”׳׳•׳— ׳׳ ׳–׳”׳” ׳‘׳›׳ ׳©׳¢׳”. ׳”׳ ׳” ׳׳™׳ ׳׳×׳–׳׳ ׳׳× ׳”׳׳™׳׳•׳ ׳׳׳§׳¡imum ׳׳₪׳§׳˜.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection11.map((t) => (
              <div key={t.time} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--primary)', marginBottom: 4 }}>{t.time}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>׳”׳›׳™ ׳˜׳•׳‘ ׳: {t.best}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{t.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PHYSICAL + MENTAL INTEGRATION */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳©׳™׳׳•׳‘ ׳’׳•׳£-׳׳•׳—</div>
          <h2 className="section-headline">׳׳׳ ׳׳× ׳”׳’׳•׳£, ׳—׳–׳§ ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">׳׳™׳׳•׳ ׳’׳•׳₪׳ ׳™ ׳׳ ׳‘׳•׳ ׳” ׳¨׳§ ׳©׳¨׳™׳¨ ג€” ׳”׳•׳ ׳‘׳•׳ ׳” ׳’׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection12.map((item) => (
              <div key={item.activity} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.activity}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEARNING STYLES */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(168,85,247,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳¡׳•׳’׳™ ׳׳׳™׳“׳”</div>
          <h2 className="section-headline">׳׳׳•׳“ ׳›׳׳• ׳©׳׳×׳” ׳‘׳ ׳•׳™</h2>
          <p className="section-lead">VARK ג€” Visual, Auditory, Reading, Kinesthetic. ׳׳׳” ׳׳ ׳›׳•׳׳ ׳• ׳׳•׳׳“׳™׳ ׳׳•׳×׳• ׳“׳‘׳¨.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
            {trainingSection13.map((s) => (
              <div key={s.type} className="card glass-card" style={{ padding: 20, borderRadius: 16, textAlign: 'center' }}>
                <div style={{ fontSize: 32, marginBottom: 10 }}>{s.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{s.type}</h3>
                <div style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 600, marginBottom: 8 }}>{s.pct} ׳׳”׳׳•׳›׳׳•׳¡׳™׳™׳”</div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 8 }}>{s.traits}</p>
                <p style={{ fontSize: 12, lineHeight: 1.5 }}>נ’¡ {s.tip}</p>
              </div>
            ))}
          </div>
          <div className="card" style={{ marginTop: 20, padding: 20, borderRadius: 16 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>ג ן¸ ׳—׳©׳•׳‘: Multi-Modal Learning</h3>
            <p style={{ fontSize: 13, lineHeight: 1.7 }}>
              ׳”׳׳—׳§׳¨ ׳׳¨׳׳” ׳©׳©׳™׳׳•׳‘ ׳©׳ ׳›׳ ׳”׳¡׳•׳’׳™׳ (׳•׳™׳–׳•׳׳׳™ + ׳©׳׳™׳¢׳×׳™ + ׳§׳¨׳™׳׳” + ׳¢׳©׳™׳™׳”) ׳׳’׳‘׳™׳¨ ׳©׳׳™׳¨׳” ׳‘-75%.
              ׳׳ ׳×׳“׳‘׳§ ׳‘׳¡׳•׳’ ׳׳—׳“ ג€” ׳×׳ ׳׳׳•׳— ׳›׳׳” ׳“׳¨׳›׳™׳ ׳׳§׳׳•׳˜ ׳׳™׳“׳¢.
            </p>
          </div>
        </div>
      </section>

      {/* SUCCESS STORIES */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¡׳™׳₪׳•׳¨׳™ ׳”׳¦׳׳—׳”</div>
          <h2 className="section-headline">׳׳ ׳©׳™׳ ׳©׳©׳™׳ ׳• ׳׳× ׳”׳׳•׳— ׳©׳׳”׳</h2>
          <p className="section-lead">׳¡׳™׳₪׳•׳¨׳™׳ ׳׳׳™׳×׳™׳™׳ ׳¢׳ ׳׳ ׳©׳™׳ ׳©׳”׳©׳×׳׳©׳• ׳‘׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳× ׳›׳“׳™ ׳׳©׳ ׳•׳× ׳׳× ׳—׳™׳™׳”׳.</p>
        </div>
        <div style={{ maxWidth: 800, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {trainingSection14.map((story) => (
            <div key={story.who} className="card hover-lift" style={{ padding: 20, borderRadius: 12, marginBottom: 12 }}>
              <h4 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>{story.who}</h4>
              <p style={{ fontSize: 14, marginBottom: 4 }}>{story.what}</p>
              <p style={{ fontSize: 13, color: '#22c55e', marginBottom: 4 }}>נ† {story.result}</p>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', fontStyle: 'italic' }}>נ’¡ {story.lesson}</p>
            </div>
          ))}
        </div>
      </section>

      {/* LEADERBOARDS & COMPETITION */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(236,72,153,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳×׳—׳¨׳•׳× ׳•׳׳•׳—׳•׳× ׳×׳•׳¦׳׳•׳×</div>
          <h2 className="section-headline">׳”׳×׳—׳¨׳” ג€” ׳׳‘׳ ׳ ׳›׳•׳</h2>
          <p className="section-lead">׳×׳—׳¨׳•׳× ׳™׳›׳•׳׳” ׳׳”׳’׳‘׳™׳¨ ׳‘׳™׳¦׳•׳¢׳™׳ ׳׳• ׳׳”׳¨׳•׳¡ ׳׳•׳×׳. ׳”׳ ׳” ׳׳™׳ ׳׳¢׳©׳•׳× ׳׳× ׳–׳” ׳ ׳›׳•׳ ׳׳‘׳—׳™׳ ׳” ׳׳•׳—׳™׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection15.map((item) => (
              <div key={item.tip} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.tip}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 6 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RECOVERY & REST DAYS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳ ׳•׳—׳” ׳•׳©׳™׳§׳•׳</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳’׳“׳ ׳‘׳׳ ׳•׳—׳”</h2>
          <p className="section-lead">׳׳™׳׳•׳ ׳׳׳ ׳׳ ׳•׳—׳” = ׳₪׳’׳™׳¢׳”. ׳”׳ ׳” ׳׳™׳ ׳׳×׳›׳ ׳ ׳™׳׳™ ׳©׳‘׳×׳•׳ ׳׳•׳—׳™׳™׳ ׳ ׳›׳•׳ ׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection16.map((item) => (
              <div key={item.day} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.day}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 6 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRESS TRACKING */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(34,197,94,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳¢׳§׳‘ ׳”׳×׳§׳“׳׳•׳×</div>
          <h2 className="section-headline">׳׳“׳•׳“ ׳›׳“׳™ ׳׳©׳₪׳¨</h2>
          <p className="section-lead">׳׳” ׳©׳׳•׳“׳“׳™׳ ג€” ׳׳©׳×׳₪׳¨. ׳”׳ ׳” ׳׳™׳ ׳׳¢׳§׳•׳‘ ׳׳—׳¨׳™ ׳”׳׳™׳׳•׳ ׳©׳׳ ׳‘׳¦׳•׳¨׳” ׳—׳›׳׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection17.map((item) => (
              <div key={item.metric} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.metric}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 6 }}>{item.how}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MOTIVATION SCIENCE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳“׳¢ ׳”׳׳•׳˜׳™׳‘׳¦׳™׳”</div>
          <h2 className="section-headline">׳׳׳” ׳׳ ׳—׳ ׳• ׳׳×׳—׳™׳׳™׳ ׳•׳׳₪׳¡׳™׳§׳™׳?</h2>
          <p className="section-lead">׳”׳‘׳ ׳” ׳׳“׳¢׳™׳× ׳©׳ ׳”׳׳•׳˜׳™׳‘׳¦׳™׳” ג€” ׳›׳“׳™ ׳׳©׳׳•׳¨ ׳¢׳ ׳¢׳§׳‘׳™׳•׳× ׳׳׳•׳¨׳ ׳–׳׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection18.map((item) => (
              <div key={item.concept} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.concept}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: '#22c55e' }}>נ’¡ {item.tip}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DELIBERATE PRACTICE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(168,85,247,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳“׳¢ ׳”׳׳•׳׳—׳™׳•׳×</div>
          <h2 className="section-headline">10,000 ׳©׳¢׳•׳× ג€” ׳ ׳›׳•׳ ׳׳• ׳׳?</h2>
          <p className="section-lead">Deliberate Practice ׳©׳ Ericsson ג€” ׳׳” ׳‘׳׳׳× ׳׳‘׳“׳™׳ ׳‘׳™׳ ׳—׳•׳‘׳‘׳ ׳׳׳•׳׳—׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection19.map((item) => (
              <div key={item.principle} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.principle}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEUROGENESIS & EXERCISE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳ ׳™׳•׳¨׳•׳’׳ ׳–׳” ׳•׳¡׳₪׳•׳¨׳˜</div>
          <h2 className="section-headline">׳׳™׳“׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳—׳“׳©׳™׳</h2>
          <p className="section-lead">׳¢׳“ ׳©׳ ׳•׳× ׳”-90 ׳—׳©׳‘׳• ׳©׳׳ ׳ ׳•׳¦׳¨׳™׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳—׳“׳©׳™׳. ׳”׳™׳•׳ ׳™׳•׳“׳¢׳™׳ ׳©׳›׳ ג€” ׳•׳”׳ ׳” ׳׳™׳ ׳׳¢׳•׳“׳“.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection20.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAINING TYPES BREAKDOWN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳¡׳•׳’׳™ ׳׳™׳׳•׳ ׳׳₪׳•׳¨׳˜׳™׳</div>
          <h2 className="section-headline">׳׳׳ ׳›׳ ׳×׳—׳•׳ ׳‘׳ ׳₪׳¨׳“</h2>
          <p className="section-lead">׳”׳׳•׳— ׳׳•׳¨׳›׳‘ ׳׳׳¢׳¨׳›׳•׳× ׳©׳•׳ ׳•׳×. ׳›׳ ׳׳—׳× ׳¦׳¨׳™׳›׳” ׳׳™׳׳•׳ ׳¡׳₪׳¦׳™׳₪׳™.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection21.map((item) => (
              <div key={item.type} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.type}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.what}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ¯ {item.target}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NUTRITION FOR TRAINING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳×׳–׳•׳ ׳” ׳׳׳™׳׳•׳ ׳׳•׳—׳™</div>
          <h2 className="section-headline">׳“׳׳§ ׳׳׳™׳׳•׳</h2>
          <p className="section-lead">׳׳” ׳׳׳›׳•׳ ׳׳₪׳ ׳™, ׳‘׳׳”׳׳, ׳•׳׳—׳¨׳™ ׳׳™׳׳•׳ ׳׳•׳—׳™ ׳›׳“׳™ ׳׳׳§׳¡׳ ׳×׳•׳¦׳׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection22.map((item) => (
              <div key={item.timing} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.timing}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.food}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STRESS & TRAINING */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(239,68,68,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳¡׳˜׳¨׳¡ ׳•׳׳™׳׳•׳</div>
          <h2 className="section-headline">׳”׳׳ ׳׳™׳׳•׳ ׳×׳—׳× ׳׳—׳¥ ׳¢׳•׳–׳¨?</h2>
          <p className="section-lead">׳§׳•׳¨׳˜׳™׳–׳•׳ ׳’׳‘׳•׳” = ׳׳׳™׳“׳” ׳׳™׳˜׳™׳×. ׳”׳ ׳” ׳׳™׳ ׳׳ ׳”׳ ׳׳× ׳”׳¡׳˜׳¨׳¡ ׳›׳“׳™ ׳׳׳׳ ׳׳₪׳§׳˜׳™׳‘׳™.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection23.map((item) => (
              <div key={item.level} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.level}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GOAL SETTING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳×׳›׳ ׳•׳ ׳™׳¢׳“׳™׳</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳•׳”׳‘ ׳™׳¢׳“׳™׳ ׳‘׳¨׳•׳¨׳™׳</h2>
          <p className="section-lead">׳׳™׳ ׳׳×׳›׳ ׳ ׳׳™׳׳•׳ ׳™׳ ׳׳˜׳•׳•׳— ׳׳¨׳•׳ ׳›׳ ׳©׳”׳׳•׳— ׳™׳™׳©׳׳¨ ׳׳•׳˜׳™׳‘׳¦׳™׳” ׳•׳׳ ׳™׳×׳§׳¢.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection24.map((item) => (
              <div key={item.goal} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.goal}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAIN MYTHS VS FACTS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(168,85,247,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳™׳×׳•׳¡׳™׳ ׳•׳¢׳•׳‘׳“׳•׳×</div>
          <h2 className="section-headline">׳׳” ׳ ׳›׳•׳ ׳•׳׳” ׳׳ ׳¢׳ ׳׳™׳׳•׳ ׳׳•׳—׳™</h2>
          <p className="section-lead">׳¢׳•׳׳ ׳׳™׳׳•׳ ׳”׳׳•׳— ׳׳׳ ׳‘׳׳™׳×׳•׳¡׳™׳. ׳”׳ ׳” ׳”׳׳“׳¢ ׳׳׳—׳•׳¨׳™ ׳›׳ ׳׳—׳“ ׳׳”׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection25.map((item) => (
              <div key={item.myth} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 4, textDecoration: 'line-through' }}>{item.myth}</h3>
                <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 6, color: 'var(--primary)' }}>{item.fact}</h4>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DAILY TRAINING ROUTINE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(20,184,166,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳©׳’׳¨׳” ׳™׳•׳׳™׳×</div>
          <h2 className="section-headline">׳™׳•׳ ׳׳—׳“ ׳‘׳׳•׳—</h2>
          <p className="section-lead">׳©׳’׳¨׳× ׳׳™׳׳•׳ ׳׳•׳—׳™ ׳™׳•׳׳™׳× ׳׳“׳¢׳™׳× ג€” ׳׳”׳‘׳•׳§׳¨ ׳•׳¢׳“ ׳”׳׳™׳׳”.</p>
        </div>
        <div style={{ maxWidth: 800, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {trainingSection26.map((item) => (
            <div key={item.time} className="card hover-lift" style={{ padding: 16, borderRadius: 12, marginBottom: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
                <div style={{ fontSize: 20 }}>{item.icon}</div>
                <h4 style={{ fontSize: 14, fontWeight: 700, color: 'var(--primary)' }}>{item.time}</h4>
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.5, marginBottom: 2 }}>{item.what}</p>
              <p style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{item.why}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ADHD & FOCUS TRAINING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">ADHD ׳•׳§׳©׳‘</div>
          <h2 className="section-headline">׳›׳©׳”׳׳•׳— ׳¨׳¥ ׳׳”׳¨ ׳׳“׳™</h2>
          <p className="section-lead">׳’׳ ׳‘׳׳™ ׳׳‘׳—׳•׳ ג€” ׳˜׳›׳ ׳™׳§׳•׳× ׳׳‘׳•׳¡׳¡׳•׳× ADHD ׳¢׳•׳–׳¨׳•׳× ׳׳›׳ ׳׳™ ׳©׳׳×׳§׳©׳” ׳‘׳¨׳™׳›׳•׳–.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection27.map((item) => (
              <div key={item.tip} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.tip}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DAILY TRAINING ROUTINE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(20,184,166,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳©׳’׳¨׳” ׳™׳•׳׳™׳×</div>
          <h2 className="section-headline">׳™׳•׳ ׳׳—׳“ ׳‘׳׳•׳—</h2>
          <p className="section-lead">׳©׳’׳¨׳× ׳׳™׳׳•׳ ׳׳•׳—׳™ ׳™׳•׳׳™׳× ׳׳“׳¢׳™׳× ג€” ׳׳”׳‘׳•׳§׳¨ ׳•׳¢׳“ ׳”׳׳™׳׳”.</p>
        </div>
        <div style={{ maxWidth: 800, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {trainingSection28.map((item) => (
            <div key={item.time} className="card hover-lift" style={{ padding: 16, borderRadius: 12, marginBottom: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
                <div style={{ fontSize: 20 }}>{item.icon}</div>
                <h4 style={{ fontSize: 14, fontWeight: 700, color: 'var(--primary)' }}>{item.time}</h4>
              </div>
              <p style={{ fontSize: 13, lineHeight: 1.5, marginBottom: 2 }}>{item.what}</p>
              <p style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{item.why}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ADHD & FOCUS TRAINING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">ADHD ׳•׳§׳©׳‘</div>
          <h2 className="section-headline">׳›׳©׳”׳׳•׳— ׳¨׳¥ ׳׳”׳¨ ׳׳“׳™</h2>
          <p className="section-lead">׳’׳ ׳‘׳׳™ ׳׳‘׳—׳•׳ ג€” ׳˜׳›׳ ׳™׳§׳•׳× ׳׳‘׳•׳¡׳¡׳•׳× ADHD ׳¢׳•׳–׳¨׳•׳× ׳׳›׳ ׳׳™ ׳©׳׳×׳§׳©׳” ׳‘׳¨׳™׳›׳•׳–.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection29.map((item) => (
              <div key={item.tip} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.tip}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STROKE RECOVERY */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(239,68,68,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳©׳™׳§׳•׳ ׳׳•׳—׳™</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳×׳׳•׳©׳© ג€” ׳’׳ ׳׳—׳¨׳™ ׳©׳‘׳¥</h2>
          <p className="section-lead">׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳× ׳׳ ׳ ׳¢׳¦׳¨׳× ׳׳—׳¨׳™ ׳₪׳’׳™׳¢׳”. ׳”׳ ׳” ׳׳™׳ ׳”׳׳•׳— ׳׳×׳§׳ ׳׳× ׳¢׳¦׳׳•.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection30.map((item) => (
              <div key={item.phase} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.phase}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAINING BY AGE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳™׳׳•׳ ׳׳₪׳™ ׳’׳™׳</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳©׳×׳ ׳” ג€” ׳”׳׳™׳׳•׳ ׳¦׳¨׳™׳ ׳׳”׳©׳×׳ ׳•׳×</h2>
          <p className="section-lead">׳׳” ׳©׳¢׳•׳‘׳“ ׳‘׳’׳™׳ 20 ׳׳ ׳‘׳”׳›׳¨׳— ׳¢׳•׳‘׳“ ׳‘׳’׳™׳ 60. ׳”׳ ׳” ׳׳™׳ ׳׳”׳×׳׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {trainingSection31.map((item) => (
            <div key={item.age} className="card hover-lift" style={{ padding: 20, borderRadius: 12, marginBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                <div style={{ fontSize: 24 }}>{item.icon}</div>
                <h4 style={{ fontSize: 15, fontWeight: 700, color: 'var(--primary)' }}>{item.age}</h4>
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.6, marginBottom: 4 }}>{item.focus}</p>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{item.brain}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SOCIAL TRAINING */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(236,72,153,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳™׳׳•׳ ׳—׳‘׳¨׳×׳™</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳”׳•׳ ׳—׳‘׳¨׳×׳™ ג€” ׳׳׳ ׳׳•׳×׳• ׳›׳</h2>
          <p className="section-lead">׳”׳׳™׳ ׳˜׳׳™׳’׳ ׳¦׳™׳” ׳”׳—׳‘׳¨׳×׳™׳× ׳”׳™׳ ׳׳ ׳˜׳‘׳¢׳™׳× ג€” ׳”׳™׳ ׳׳™׳•׳׳ ׳•׳× ׳©׳ ׳™׳×׳ ׳× ׳׳׳™׳׳•׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection32.map((item) => (
              <div key={item.skill} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.skill}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPETITIONS & GAMIFICATION */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳×׳—׳¨׳•׳™׳•׳× ׳•׳’׳™׳™׳׳™׳₪׳™׳§׳¦׳™׳”</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳•׳”׳‘ ׳׳ ׳¦׳—</h2>
          <p className="section-lead">׳׳™׳ ׳׳”׳©׳×׳׳© ׳‘׳×׳—׳¨׳•׳× ׳•׳‘׳׳©׳—׳§ ׳›׳“׳™ ׳׳“׳—׳•׳£ ׳׳× ׳”׳׳•׳— ׳§׳“׳™׳׳” ׳‘׳׳™ ׳׳©׳‘׳•׳¨ ׳׳•׳×׳•.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection33.map((item) => (
              <div key={item.concept} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.concept}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MENTAL SPORTS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(168,85,247,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳¡׳₪׳•׳¨׳˜ ׳׳ ׳˜׳׳™</div>
          <h2 className="section-headline">׳׳™׳׳•׳ ׳”׳׳•׳— ׳›׳׳• ׳¡׳₪׳•׳¨׳˜׳׳™</h2>
          <p className="section-lead">׳¡׳₪׳•׳¨׳˜׳׳™ ׳¢׳׳™׳× ׳׳©׳§׳™׳¢׳™׳ ׳‘׳׳™׳׳•׳ ׳׳ ׳˜׳™ ׳›׳׳• ׳‘׳₪׳™׳–׳™. ׳”׳ ׳” ׳׳” ׳”׳ ׳¢׳•׳©׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection34.map((item) => (
              <div key={item.technique} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.technique}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COGNITIVE BIASES IN TRAINING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳”׳˜׳™׳•׳× ׳‘׳׳™׳׳•׳</div>
          <h2 className="section-headline">׳”׳˜׳™׳•׳× ׳©׳׳₪׳¨׳™׳¢׳•׳× ׳׳”׳©׳×׳₪׳¨</h2>
          <p className="section-lead">׳”׳׳•׳— ׳׳ ׳¡׳” ׳׳¨׳׳•׳× ׳׳•׳×׳. ׳”׳ ׳” ׳׳™׳ ׳׳–׳”׳•׳× ׳•׳׳ ׳˜׳¨׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection35.map((item) => (
              <div key={item.bias} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.bias}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PUBLIC SPEAKING & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(14,165,233,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳“׳™׳‘׳•׳¨ ׳׳•׳ ׳§׳”׳</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳¢׳ ׳”׳‘׳׳”</h2>
          <p className="section-lead">׳—׳¨׳“׳× ׳‘׳׳” ׳”׳™׳ ׳׳™׳ ׳¡׳˜׳™׳ ׳§׳˜ ׳׳•׳—׳™. ׳”׳ ׳” ׳׳™׳ ׳׳׳׳ ׳׳× ׳”׳׳•׳— ׳׳”׳×׳׳•׳“׳“.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection36.map((item) => (
              <div key={item.tip} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.tip}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECOND LANGUAGE LEARNING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳©׳₪׳” ׳©׳ ׳™׳™׳”</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳“׳•-׳׳©׳•׳ ׳™</h2>
          <p className="section-lead">׳׳׳™׳“׳× ׳©׳₪׳” ׳—׳“׳©׳” ׳”׳™׳ ׳׳—׳“ ׳”׳׳™׳׳•׳ ׳™׳ ׳”׳׳•׳—׳™׳™׳ ׳”׳›׳™ ׳׳₪׳§׳˜׳™׳‘׳™׳™׳ ׳©׳§׳™׳™׳׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection37.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINANCIAL DECISIONS & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(34,197,94,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳”׳—׳׳˜׳•׳× ׳›׳׳›׳׳™׳•׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳•׳”׳›׳¡׳£</h2>
          <p className="section-lead">׳”׳׳•׳— ׳׳ ׳‘׳ ׳•׳™ ׳׳—׳©׳•׳‘ ׳¢׳ ׳›׳¡׳£. ׳”׳ ׳” ׳׳™׳ ׳׳”׳×׳׳•׳“׳“ ׳¢׳ ׳”׳”׳˜׳™׳•׳× ׳”׳›׳׳›׳׳™׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection38.map((item) => (
              <div key={item.bias} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.bias}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MUSIC & BRAIN TRAINING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳•׳–׳™׳§׳” ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳׳ ׳’׳ ׳›׳“׳™ ׳׳—׳©׳•׳‘</h2>
          <p className="section-lead">׳׳׳™׳“׳× ׳›׳׳™ ׳ ׳’׳™׳ ׳” ׳”׳™׳ ׳׳—׳“ ׳”׳׳™׳׳•׳ ׳™׳ ׳”׳׳•׳—׳™׳™׳ ׳”׳›׳™ ׳׳§׳™׳₪׳™׳ ׳©׳§׳™׳™׳׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection39.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXECUTIVE FUNCTION TRAINING */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳₪׳•׳ ׳§׳¦׳™׳•׳× ׳׳ ׳”׳׳™׳•׳×</div>
          <h2 className="section-headline">׳׳׳ ׳׳× ׳”׳׳ ׳”׳ ׳”׳₪׳ ׳™׳׳™</h2>
          <p className="section-lead">׳₪׳•׳ ׳§׳¦׳™׳•׳× ׳׳ ׳”׳׳™׳•׳× ג€” ׳§׳©׳‘, ׳‘׳§׳¨׳”, ׳’׳׳™׳©׳•׳× ג€” ׳”׳ ׳”׳›׳™׳©׳•׳¨׳™׳ ׳”׳›׳™ ׳—׳©׳•׳‘׳™׳ ׳׳׳׳” ׳”-21.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection40.map((item) => (
              <div key={item.func} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.func}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPEED OF PROCESSING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳”׳™׳¨׳•׳× ׳¢׳™׳‘׳•׳“</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳”׳׳”׳™׳¨</h2>
          <p className="section-lead">׳׳”׳™׳¨׳•׳× ׳¢׳™׳‘׳•׳“ ׳׳™׳“׳¢ ׳§׳©׳•׳¨׳” ׳-IQ, ׳׳׳™׳“׳”, ׳•׳׳’׳™׳. ׳”׳ ׳” ׳׳™׳ ׳׳©׳׳¨ ׳•׳׳©׳₪׳¨.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection41.map((item) => (
              <div key={item.tip} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.tip}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* BRAIN TEASERS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(14,165,233,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳—׳™׳“׳•׳× ׳׳•׳—</div>
          <h2 className="section-headline">׳₪׳×׳•׳¨ ׳›׳“׳™ ׳׳—׳©׳•׳‘</h2>
          <p className="section-lead">׳—׳™׳“׳•׳× ׳•׳×׳¨׳’׳™׳׳™ ׳—׳©׳™׳‘׳” ׳©׳׳׳×׳’׳¨׳™׳ ׳׳× ׳”׳׳•׳’׳™׳§׳”, ׳”׳™׳¦׳™׳¨׳×׳™׳•׳× ׳•׳”׳–׳™׳›׳¨׳•׳ ׳©׳׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection42.map((item) => (
              <div key={item.riddle} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.riddle}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.q}</p>
                <p style={{ fontSize: 12, color: '#22c55e' }}>ג… {item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COGNITIVE ENDURANCE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¡׳™׳‘׳•׳׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳”׳•׳ ׳׳¨׳×׳•׳ ג€” ׳׳ ׳¡׳₪׳¨׳™׳ ׳˜</h2>
          <p className="section-lead">׳׳™׳ ׳׳‘׳ ׳•׳× ׳¡׳™׳‘׳•׳׳× ׳׳ ׳˜׳׳™׳× ׳©׳×׳—׳–׳™׳§ ׳©׳¢׳•׳× ג€” ׳׳ ׳¨׳§ ׳“׳§׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection43.map((item) => (
              <div key={item.tip} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.tip}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ADAPTIVE TRAINING */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(99,102,241,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳™׳׳•׳ ׳׳“׳₪׳˜׳™׳‘׳™</div>
          <h2 className="section-headline">׳”׳×׳׳ ׳׳× ׳”׳§׳•׳©׳™ ג€” ׳׳ ׳׳×׳”</h2>
          <p className="section-lead">׳׳™׳׳•׳ ׳׳₪׳§׳˜׳™׳‘׳™ ׳“׳•׳¨׳© ׳§׳•׳©׳™ ׳׳•׳₪׳˜׳™׳׳׳™. ׳׳ ׳§׳ ׳׳“׳™, ׳׳ ׳§׳©׳” ׳׳“׳™.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection44.map((item) => (
              <div key={item.concept} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.concept}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAIN SPORTS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¡׳₪׳•׳¨׳˜ ׳׳•׳—׳™</div>
          <h2 className="section-headline">׳”׳׳×׳’׳¨׳™׳ ׳”׳§׳©׳™׳ ׳‘׳™׳•׳×׳¨</h2>
          <p className="section-lead">׳×׳—׳¨׳•׳™׳•׳× ׳•׳׳×׳’׳¨׳™׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳™׳ ׳©׳׳׳×׳’׳¨׳™׳ ׳’׳ ׳׳× ׳”׳׳•׳—׳™׳ ׳”׳—׳–׳§׳™׳ ׳‘׳™׳•׳×׳¨.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection45.map((item) => (
              <div key={item.sport} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.sport}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEUROFEEDBACK */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(16,185,129,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳ ׳•׳™׳¨׳•-׳₪׳™׳“׳‘׳§</div>
          <h2 className="section-headline">׳¨׳׳” ׳׳× ׳”׳׳•׳— ׳©׳׳ ׳‘׳–׳׳ ׳׳׳×</h2>
          <p className="section-lead">׳ ׳•׳™׳¨׳•-׳₪׳™׳“׳‘׳§ ׳׳׳₪׳©׳¨ ׳׳¨׳׳•׳× ׳׳× ׳₪׳¢׳™׳׳•׳× ׳”׳׳•׳— ׳•׳׳׳׳•׳“ ׳׳©׳׳•׳˜ ׳‘׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection46.map((item) => (
              <div key={item.item} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.item}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEDITATION AS TRAINING */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(139,92,246,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳“׳™׳˜׳¦׳™׳” ׳›׳׳™׳׳•׳</div>
          <h2 className="section-headline">׳׳׳ ׳׳× ׳”׳§׳©׳‘ ׳›׳׳• ׳©׳¨׳™׳¨</h2>
          <p className="section-lead">׳׳“׳™׳˜׳¦׳™׳” ׳”׳™׳ ׳׳ ׳¨׳’׳™׳¢׳” ג€” ׳–׳” ׳׳™׳׳•׳ ׳׳•׳—׳™ ׳׳‘׳•׳§׳¨. ׳”׳ ׳” 6 ׳¡׳•׳’׳™׳ ׳•׳׳” ׳”׳ ׳׳׳׳ ׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection47.map((item) => (
              <div key={item.type} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.type}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FLOW STATE TRAINING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳™׳׳•׳ ׳׳¦׳‘׳™ ׳–׳¨׳™׳׳”</div>
          <h2 className="section-headline">׳”׳™׳›׳ ׳¡ ׳-flow ׳‘׳§׳׳•׳×</h2>
          <p className="section-lead">Flow ׳”׳•׳ ׳׳ ׳׳–׳ ג€” ׳”׳•׳ ׳׳¦׳‘ ׳׳•׳—׳™ ׳©׳ ׳™׳×׳ ׳׳׳׳. ׳”׳ ׳” ׳׳™׳ ׳׳™׳™׳¦׳¨ ׳׳•׳×׳• ׳‘׳©׳׳™׳˜׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection48.map((item) => (
              <div key={item.trigger} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.trigger}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHESS & STRATEGY GAMES */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(99,102,241,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳©׳—׳׳˜ ׳•׳׳©׳—׳§׳™ ׳׳¡׳˜׳¨׳˜׳’׳™׳”</div>
          <h2 className="section-headline">׳—׳©׳•׳‘ ׳›׳׳• ׳׳׳•׳£</h2>
          <p className="section-lead">׳©׳—׳׳˜, ׳’׳•, ׳•׳׳©׳—׳§׳™ ׳׳¡׳˜׳¨׳˜׳’׳™׳” ׳”׳ ׳׳™׳׳•׳ ׳™ prefrontal cortex ׳‘׳¦׳•׳¨׳× ׳׳©׳—׳§.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection49.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ART & CREATIVITY TRAINING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳•׳׳ ׳•׳× ׳•׳™׳¦׳™׳¨׳×׳™׳•׳×</div>
          <h2 className="section-headline">׳¦׳™׳™׳¨ ׳›׳“׳™ ׳׳—׳©׳•׳‘</h2>
          <p className="section-lead">׳׳•׳׳ ׳•׳× ׳”׳™׳ ׳׳ ׳¨׳§ ׳‘׳™׳˜׳•׳™ ג€” ׳”׳™׳ ׳׳™׳׳•׳ ׳׳•׳—׳™ ׳©׳׳₪׳×׳— ׳¨׳׳™׳™׳”, ׳™׳¦׳™׳¨׳×׳™׳•׳×, ׳•׳×׳™׳׳•׳ ׳™׳“-׳¢׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection50.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RUNNING & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(20,184,166,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳¨׳™׳¦׳” ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳¨׳•׳¥ ׳›׳“׳™ ׳׳—׳©׳•׳‘</h2>
          <p className="section-lead">׳¨׳™׳¦׳” ׳”׳™׳ ׳”׳׳™׳׳•׳ ׳”׳׳•׳—׳™ ׳”׳›׳™ ׳׳•׳›׳— ׳׳“׳¢׳™׳×. BDNF, ׳–׳¨׳™׳׳× ׳“׳, ׳•׳“׳•׳₪׳׳™׳ ג€” ׳”׳›׳ ׳¢׳•׳׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection51.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DANCE & BRAIN */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¨׳™׳§׳•׳“ ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳¨׳§׳•׳“ ׳›׳“׳™ ׳׳—׳©׳•׳‘</h2>
          <p className="section-lead">׳¨׳™׳§׳•׳“ ׳”׳•׳ ׳׳™׳׳•׳ ׳׳•׳—׳™ ׳׳§׳™׳£ ג€” ׳׳¨׳—׳‘, ׳§׳¦׳‘, ׳–׳™׳›׳¨׳•׳, ׳—׳‘׳¨׳”, ׳•׳™׳¦׳™׳¨׳×׳™׳•׳× ׳‘׳‘׳× ׳׳—׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection52.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPEED READING */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(99,102,241,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳§׳¨׳׳˜׳•׳× ׳׳•׳—׳™׳×</div>
          <h2 className="section-headline">׳§׳¨׳ ׳׳”׳¨ ׳™׳•׳×׳¨ ג€” ׳•׳”׳‘׳ ׳™׳•׳×׳¨</h2>
          <p className="section-lead">׳§׳¨׳™׳׳” ׳׳”׳™׳¨׳” ׳”׳™׳ ׳׳™׳•׳׳ ׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳× ׳©׳ ׳™׳×׳ ׳× ׳׳׳™׳׳•׳. ׳”׳׳•׳— ׳™׳›׳•׳ ׳׳¢׳‘׳•׳“ ׳˜׳§׳¡׳˜ ׳‘׳§׳¦׳‘ ׳©׳ 700+ ׳׳™׳׳™׳ ׳‘׳“׳§׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection53.map((item) => (
              <div key={item.skill} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.skill}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COGNITIVE LOAD */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳¢׳•׳׳¡ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™</div>
          <h2 className="section-headline">׳ ׳”׳ ׳׳× ׳”׳׳©׳׳‘׳™׳ ׳”׳׳•׳’׳‘׳׳™׳ ׳©׳ ׳”׳׳•׳—</h2>
          <p className="section-lead">׳–׳™׳›׳¨׳•׳ ׳”׳¢׳‘׳•׳“׳” ׳©׳׳ ׳”׳•׳ ׳›׳׳• RAM ג€” ׳׳•׳’׳‘׳. ׳×׳׳׳“ ׳׳ ׳”׳ ׳׳•׳×׳• ׳›׳׳• ׳׳§׳¦׳•׳¢׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection54.map((item) => (
              <div key={item.concept} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.concept}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAINING BY AGE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(34,197,94,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳™׳׳•׳ ׳׳›׳ ׳’׳™׳</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳©׳×׳ ׳” ג€” ׳”׳׳™׳׳•׳ ׳¦׳¨׳™׳ ׳׳”׳©׳×׳ ׳•׳×</h2>
          <p className="section-lead">׳׳™׳–׳” ׳׳™׳׳•׳ ׳׳×׳׳™׳ ׳‘׳›׳ ׳’׳™׳? ׳׳” ׳׳•׳¢׳™׳ ׳•׳׳” ׳₪׳—׳•׳×? ׳”׳ ׳” ׳”׳׳“׳¨׳™׳ ׳”׳׳׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection55.map((item) => (
              <div key={item.age} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.age}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAIN & CAREER */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(139,92,246,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳•׳— ׳•׳§׳¨׳™׳™׳¨׳”</div>
          <h2 className="section-headline">׳׳׳ ׳׳× ׳”׳׳•׳— ׳׳׳§׳•׳ ׳”׳¢׳‘׳•׳“׳”</h2>
          <p className="section-lead">׳›׳ ׳׳§׳¦׳•׳¢ ׳“׳•׳¨׳© ׳™׳›׳•׳׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳•׳× ׳׳—׳¨׳•׳×. ׳”׳ ׳” ׳׳™׳ ׳׳׳׳ ׳׳›׳ ׳×׳—׳•׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection56.map((item) => (
              <div key={item.career} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.career}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* META-COGNITION */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(14,165,233,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳˜׳-׳§׳•׳’׳ ׳™׳¦׳™׳”</div>
          <h2 className="section-headline">׳—׳©׳•׳‘ ׳¢׳ ׳”׳—׳©׳™׳‘׳” ׳©׳׳</h2>
          <p className="section-lead">׳׳˜׳-׳§׳•׳’׳ ׳™׳¦׳™׳” = ׳”׳™׳›׳•׳׳× ׳׳₪׳§׳— ׳¢׳ ׳”׳׳—׳©׳‘׳•׳× ׳©׳׳. ׳–׳• "׳”׳׳™׳•׳׳ ׳•׳× ׳©׳ ׳”׳׳™׳•׳׳ ׳•׳™׳•׳×".</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection57.map((item) => (
              <div key={item.meta} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.meta}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VIDEO GAMES & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳©׳—׳§׳™ ׳•׳™׳“׳׳• ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳©׳—׳§ ׳›׳“׳™ ׳׳—׳©׳•׳‘</h2>
          <p className="section-lead">׳׳©׳—׳§׳™ ׳•׳™׳“׳׳• ׳׳ ׳”׳•׳¨׳¡׳™׳ ׳׳× ׳”׳׳•׳— ג€” ׳‘׳›׳׳•׳™׳•׳× ׳ ׳›׳•׳ ׳•׳×, ׳”׳ ׳׳׳׳ ׳™׳ ׳׳•׳×׳•. ׳”׳ ׳” ׳”׳׳“׳¢.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection58.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JUGGLING & MOTOR SKILLS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳’\'׳׳’׳׳™׳ ׳’ ׳•׳׳™׳•׳׳ ׳•׳™׳•׳× ׳׳•׳˜׳•׳¨׳™׳•׳×</div>
          <h2 className="section-headline">׳׳׳“ ׳׳’\'׳’׳ ׳›׳“׳™ ׳׳’׳“׳•׳</h2>
          <p className="section-lead">׳’\'׳׳’׳׳™׳ ׳’ ׳”׳•׳ ׳׳—׳“ ׳”׳׳™׳׳•׳ ׳™׳ ׳”׳׳•׳—׳™׳™׳ ׳”׳›׳™ ׳₪׳©׳•׳˜׳™׳ ׳•׳׳₪׳§׳˜׳™׳‘׳™׳™׳ ג€” ׳•׳›׳ ׳׳—׳“ ׳™׳›׳•׳ ׳׳׳׳•׳“.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection59.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MARTIAL ARTS & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(239,68,68,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳׳ ׳•׳™׳•׳× ׳׳—׳™׳׳” ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳׳—׳ ׳›׳“׳™ ׳׳—׳©׳•׳‘</h2>
          <p className="section-lead">׳׳׳ ׳•׳™׳•׳× ׳׳—׳™׳׳” ׳׳׳׳ ׳•׳× ׳§׳©׳‘, ׳‘׳§׳¨׳” ׳¨׳’׳©׳™׳×, ׳×׳™׳׳•׳, ׳•׳×׳’׳•׳‘׳” ג€” ׳”׳›׳ ׳‘׳׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection60.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUDOKU & LOGIC PUZZLES */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¡׳•׳“׳•׳§׳• ׳•׳—׳™׳“׳•׳× ׳׳•׳’׳™׳§׳”</div>
          <h2 className="section-headline">׳—׳©׳•׳‘ ׳׳•׳’׳™ ג€” ׳©׳׳•׳¨ ׳׳× ׳”׳׳•׳— ׳¦׳¢׳™׳¨</h2>
          <p className="section-lead">׳—׳™׳“׳•׳× ׳׳•׳’׳™׳•׳× ׳׳׳׳ ׳•׳× working memory, ׳¢׳™׳‘׳•׳“ ׳׳¡׳₪׳¨׳™, ׳•׳“׳—׳™׳™׳× ׳¡׳™׳₪׳•׳§׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection61.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPEED READING */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(99,102,241,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳§׳¨׳™׳׳” ׳׳”׳™׳¨׳”</div>
          <h2 className="section-headline">׳§׳¨׳ ׳׳”׳¨ ׳™׳•׳×׳¨ ג€” ׳•׳”׳‘׳ ׳™׳•׳×׳¨</h2>
          <p className="section-lead">׳§׳¨׳™׳׳” ׳׳”׳™׳¨׳” ׳”׳™׳ ׳׳™׳•׳׳ ׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳× ׳©׳ ׳™׳×׳ ׳× ׳׳׳™׳׳•׳. ׳”׳׳•׳— ׳™׳›׳•׳ ׳׳¢׳‘׳•׳“ ׳˜׳§׳¡׳˜ ׳‘׳§׳¦׳‘ ׳©׳ 700+ ׳׳™׳׳™׳ ׳‘׳“׳§׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection62.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TYPING & KEYBOARD SKILLS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳”׳§׳׳“׳” ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳§׳׳“ ׳׳”׳¨ ג€” ׳—׳©׳•׳‘ ׳׳”׳¨</h2>
          <p className="section-lead">׳”׳§׳׳“׳” ׳׳”׳™׳¨׳” ׳׳₪׳—׳™׳×׳” friction ׳‘׳™׳ ׳׳—׳©׳‘׳” ׳׳‘׳™׳˜׳•׳™. ׳”׳׳•׳— ׳׳ ׳¦׳¨׳™׳ ׳׳—׳©׳•׳‘ ׳¢׳ ׳”׳׳¦׳‘׳¢׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection63.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BILINGUALISM & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(168,85,247,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳“׳•-׳׳©׳•׳ ׳™׳•׳× ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳׳“׳‘׳¨ ׳©׳×׳™ ׳©׳₪׳•׳× = ׳׳•׳— ׳׳—׳“ ׳—׳–׳§ ׳™׳•׳×׳¨</h2>
          <p className="section-lead">׳“׳•-׳׳©׳•׳ ׳•׳× ׳”׳™׳ ׳׳—׳“ ׳”׳׳™׳׳•׳ ׳™׳ ׳”׳׳•׳—׳™׳™׳ ׳”׳›׳™ ׳׳•׳›׳—׳™׳. executive function, ׳–׳™׳›׳¨׳•׳, ׳•׳’׳׳™׳©׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳× ג€” ׳”׳›׳ ׳¢׳•׳׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection64.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MUSIC THEORY & BRAIN */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳×׳™׳׳•׳¨׳™׳” ׳׳•׳–׳™׳§׳׳™׳× ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳׳‘׳ ׳” ׳©׳׳׳—׳•׳¨׳™ ׳”׳׳•׳–׳™׳§׳”</h2>
          <p className="section-lead">׳×׳™׳׳•׳¨׳™׳” ׳׳•׳–׳™׳§׳׳™׳× ׳”׳™׳ ׳׳ ׳¨׳§ "׳׳“׳¢׳×" ג€” ׳”׳™׳ ׳׳™׳׳•׳ ׳׳•׳—׳™ ׳©׳ ׳“׳₪׳•׳¡׳™׳, ׳׳×׳׳˜׳™׳§׳”, ׳•׳¨׳’׳©.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection65.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEMORY PALACE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(14,165,233,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳¨׳׳•׳ ׳”׳–׳™׳›׳¨׳•׳</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳©׳–׳•׳›׳¨ ׳”׳›׳</h2>
          <p className="section-lead">Method of Loci ג€” ׳”׳˜׳›׳ ׳™׳§׳” ׳”׳¢׳×׳™׳§׳” ׳‘׳™׳•׳×׳¨ ׳׳–׳™׳›׳¨׳•׳. ׳”׳׳•׳— ׳–׳•׳›׳¨ ׳׳¨׳—׳‘ ׳•׳×׳׳•׳ ׳” ׳˜׳•׳‘ ׳™׳•׳×׳¨ ׳׳›׳ ׳“׳‘׳¨ ׳׳—׳¨.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection66.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAIN TEASERS & RIDDLES */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳—׳™׳“׳•׳× ׳•׳₪׳׳–׳׳™׳</div>
          <h2 className="section-headline">׳×׳¨׳’׳™׳ ׳׳× ׳”׳׳•׳— ׳›׳ ׳™׳•׳</h2>
          <p className="section-lead">׳—׳™׳“׳•׳× ׳•׳₪׳׳–׳׳™׳ ׳”׳ ׳׳™׳׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ ׳§׳¦׳¨ ׳•׳™׳¢׳™׳. ׳”׳׳•׳— ׳׳•׳”׳‘ ׳׳×׳’׳¨׳™׳ ג€” ׳×׳ ׳׳• ׳›׳׳” ׳‘׳™׳•׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection67.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIFELONG LEARNING */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(20,184,166,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳׳™׳“׳” ׳׳›׳ ׳”׳—׳™׳™׳</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳©׳׳ ׳׳₪׳¡׳™׳§ ׳׳׳׳•׳“</h2>
          <p className="section-lead">Neuroplasticity ׳׳ ׳ ׳¢׳¦׳¨׳× ׳‘׳’׳™׳ 25. ׳”׳׳•׳— ׳™׳›׳•׳ ׳׳׳׳•׳“ ׳“׳‘׳¨׳™׳ ׳—׳“׳©׳™׳ ׳‘׳›׳ ׳’׳™׳ ג€” ׳׳ ׳׳׳׳ ׳™׳ ׳׳•׳×׳• ׳ ׳›׳•׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection68.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COGNITIVE FLEXIBILITY */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳’׳׳™׳©׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳©׳™׳•׳“׳¢ ׳׳”׳×׳׳™׳</h2>
          <p className="section-lead">׳’׳׳™׳©׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳× = ׳”׳™׳›׳•׳׳× ׳׳¢׳‘׳•׳¨ ׳‘׳™׳ ׳׳•׳©׳’׳™׳, ׳׳—׳©׳•׳‘ ׳¢׳ ׳“׳‘׳¨׳™׳ ׳‘׳›׳׳” ׳“׳¨׳›׳™׳, ׳•׳׳”׳×׳׳™׳ ׳׳©׳™׳ ׳•׳™. ׳׳™׳׳•׳ ׳—׳™׳•׳ ׳™.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection69.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GO & BOARD GAMES */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(99,102,241,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">Go ׳•׳׳©׳—׳§׳™ ׳׳•׳—</div>
          <h2 className="section-headline">׳©׳—׳§ ׳›׳׳• ׳׳¡׳™׳׳×׳™</h2>
          <p className="section-lead">Go ג€” ׳”׳׳©׳—׳§ ׳”׳¢׳×׳™׳§ ׳‘׳™׳•׳×׳¨. ׳׳׳׳ ׳׳¡׳˜׳¨׳˜׳’׳™׳”, ׳“׳₪׳•׳¡׳™׳, ׳•׳©׳׳™׳˜׳” ׳¨׳’׳©׳™׳× ׳‘׳׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection70.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COGNITIVE TRAINING APPS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳₪׳׳™׳§׳¦׳™׳•׳× ׳׳׳™׳׳•׳ ׳׳•׳—׳™</div>
          <h2 className="section-headline">׳”׳׳ ׳׳₪׳׳™׳§׳¦׳™׳•׳× ׳‘׳׳׳× ׳¢׳•׳‘׳“׳•׳×?</h2>
          <p className="section-lead">׳׳׳•׳× ׳׳₪׳׳™׳§׳¦׳™׳•׳× ׳׳‘׳˜׳™׳—׳•׳× IQ ׳’׳‘׳•׳” ׳™׳•׳×׳¨. ׳”׳׳“׳¢ ׳׳•׳׳¨: ׳–׳” ׳׳¡׳•׳‘׳. ׳”׳ ׳” ׳”׳׳׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection71.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IMPROVISATION & JAZZ */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳׳×׳•׳¨ ׳•׳’'׳׳–</div>
          <h2 className="section-headline">׳×׳׳¨׳— ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">׳׳׳×׳•׳¨ ׳׳•׳–׳™׳§׳׳™ = ׳׳—׳“ ׳”׳׳™׳׳•׳ ׳™׳ ׳”׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳™׳ ׳”׳›׳™ ׳׳•׳¨׳›׳‘׳™׳. ׳™׳¦׳™׳¨׳” ׳‘׳–׳׳ ׳׳׳×, ׳×׳•׳ ׳›׳“׳™ ׳§׳©׳‘ ׳׳©׳׳¨ ׳”׳”׳¨׳›׳‘.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection72.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEMORY SPORTS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¡׳₪׳•׳¨׳˜ ׳–׳™׳›׳¨׳•׳</div>
          <h2 className="section-headline">׳”׳׳ ׳׳×׳” ׳™׳›׳•׳ ׳׳–׳›׳•׳¨ 52 ׳§׳׳₪׳™׳ ׳‘-20 ׳©׳ ׳™׳•׳×?</h2>
          <p className="section-lead">׳¡׳₪׳•׳¨׳˜ ׳–׳™׳›׳¨׳•׳ ׳”׳™׳ ׳×׳—׳¨׳•׳× ׳׳׳™׳×׳™׳×. ׳”׳׳•׳— ׳׳•׳׳“ ׳׳–׳›׳•׳¨ ׳‘׳›׳׳•׳™׳•׳× ׳‘׳׳×׳™ ׳ ׳×׳₪׳¡׳•׳× ג€” ׳¢׳ ׳˜׳›׳ ׳™׳§׳•׳× ׳ ׳›׳•׳ ׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection73.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMMING & CODING */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(20,184,166,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳×׳›׳ ׳•׳× ׳•׳§׳™׳“׳•׳“</div>
          <h2 className="section-headline">׳׳׳“ ׳׳×׳›׳ ׳× = ׳©׳ ׳” ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">׳×׳›׳ ׳•׳× ׳”׳•׳ ׳׳—׳“ ׳”׳׳™׳׳•׳ ׳™׳ ׳”׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳™׳ ׳”׳›׳™ ׳׳•׳¨׳›׳‘׳™׳ ג€” ׳׳•׳’׳™׳§׳”, abstraction, debugging, ׳•׳™׳¦׳™׳¨׳” ׳‘׳•-׳–׳׳ ׳™׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection74.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LANGUAGE LEARNING DEEP DIVE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳׳™׳“׳× ׳©׳₪׳” ג€” ׳׳¢׳׳™׳§</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳•׳”׳‘ ׳©׳₪׳•׳×</h2>
          <p className="section-lead">׳׳׳™׳“׳× ׳©׳₪׳” ׳—׳“׳©׳” = ׳׳—׳“ ׳”׳׳™׳׳•׳ ׳™׳ ׳”׳›׳™ ׳׳§׳™׳₪׳™׳ ׳׳׳•׳—. ׳©׳₪׳”, ׳×׳¨׳‘׳•׳×, ׳—׳©׳™׳‘׳” ג€” ׳”׳›׳ ׳׳©׳×׳ ׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection75.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROCK CLIMBING & SPATIAL REASONING */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(168,85,247,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳˜׳™׳₪׳•׳¡ ׳•׳—׳©׳™׳‘׳” ׳׳¨׳—׳‘׳™׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳©׳׳—׳₪׳© ׳׳× ׳”׳“׳¨׳ ׳׳׳¢׳׳”</h2>
          <p className="section-lead">׳˜׳™׳₪׳•׳¡ = ׳׳—׳“ ׳”׳׳™׳׳•׳ ׳™׳ ׳”׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳™׳ ׳”׳›׳™ ׳׳§׳™׳₪׳™׳. ׳—׳©׳™׳‘׳” ׳׳¨׳—׳‘׳™׳×, ׳×׳›׳ ׳•׳, ׳₪׳—׳“, ׳•׳©׳׳™׳˜׳” ׳’׳•׳₪׳ ׳™׳× ג€” ׳”׳›׳ ׳™׳—׳“.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection76.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARKOUR & FREE RUNNING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳₪׳׳¨׳§׳•׳¨ ׳•׳×׳ ׳•׳¢׳” ׳—׳•׳₪׳©׳™׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳©׳׳¢׳§׳£ ׳׳›׳©׳•׳׳™׳</h2>
          <p className="section-lead">׳₪׳׳¨׳§׳•׳¨ = ׳×׳ ׳•׳¢׳” ׳™׳¢׳™׳׳” ׳‘׳¡׳‘׳™׳‘׳” ׳¢׳™׳¨׳•׳ ׳™׳×. ׳׳™׳•׳׳ ׳•׳× ׳׳•׳˜׳•׳¨׳™׳×, ׳§׳‘׳׳× ׳”׳—׳׳˜׳•׳× ׳׳”׳™׳¨׳”, ׳•׳©׳׳™׳˜׳” ׳׳•׳—׳™׳× ׳¢׳ ׳’׳•׳£.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection77.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BEHAVIORAL CONDITIONING */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(234,179,8,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳§׳•׳ ׳“׳™׳¦׳™׳•׳ ׳¨׳™׳ ׳’ ׳”׳×׳ ׳”׳’׳•׳×׳™</div>
          <h2 className="section-headline">׳׳׳“ ׳׳™׳ ׳”׳׳•׳— ׳׳•׳׳“ ׳׳—׳•׳•׳™׳•׳×</h2>
          <p className="section-lead">׳§׳•׳ ׳“׳™׳¦׳™׳•׳ ׳¨׳™׳ ׳’ = ׳”׳‘׳¡׳™׳¡ ׳©׳ ׳›׳ ׳׳׳™׳“׳”. ׳§׳׳׳¡׳™ (׳₪׳׳‘׳׳•׳‘) ׳•׳׳•׳₪׳¨׳ ׳˜׳™ (׳¡׳§׳™׳ ׳¨). ׳©׳ ׳™ ׳׳ ׳’׳ ׳•׳ ׳™׳ = ׳›׳ ׳”׳”׳×׳ ׳”׳’׳•׳× ׳©׳׳ ׳•.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection78.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPATIAL NAVIGATION */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳ ׳™׳•׳•׳˜ ׳׳¨׳—׳‘׳™</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳›-GPS ׳₪׳ ׳™׳׳™</h2>
          <p className="section-lead">׳”׳׳•׳— ׳™׳•׳¦׳¨ ׳׳₪׳•׳× ׳₪׳ ׳™׳׳™׳•׳× ׳©׳ ׳”׳׳¨׳—׳‘. Place cells, grid cells, head direction cells ג€” ׳”׳׳•׳— ׳”׳•׳ ׳׳›׳•׳ ׳× ׳ ׳™׳•׳•׳˜.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection79.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BEHAVIORAL CONDITIONING */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(234,179,8,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳§׳•׳ ׳“׳™׳¦׳™׳•׳ ׳¨׳™׳ ׳’ ׳”׳×׳ ׳”׳’׳•׳×׳™</div>
          <h2 className="section-headline">׳׳׳“ ׳׳™׳ ׳”׳׳•׳— ׳׳•׳׳“ ׳׳—׳•׳•׳™׳•׳×</h2>
          <p className="section-lead">׳§׳•׳ ׳“׳™׳¦׳™׳•׳ ׳¨׳™׳ ׳’ = ׳”׳‘׳¡׳™׳¡ ׳©׳ ׳›׳ ׳׳׳™׳“׳”. ׳§׳׳׳¡׳™ (׳₪׳׳‘׳׳•׳‘) ׳•׳׳•׳₪׳¨׳ ׳˜׳™ (׳¡׳§׳™׳ ׳¨). ׳©׳ ׳™ ׳׳ ׳’׳ ׳•׳ ׳™׳ = ׳›׳ ׳”׳”׳×׳ ׳”׳’׳•׳× ׳©׳׳ ׳•.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection80.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPATIAL NAVIGATION */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳ ׳™׳•׳•׳˜ ׳׳¨׳—׳‘׳™</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳›-GPS ׳₪׳ ׳™׳׳™</h2>
          <p className="section-lead">׳”׳׳•׳— ׳™׳•׳¦׳¨ ׳׳₪׳•׳× ׳₪׳ ׳™׳׳™׳•׳× ׳©׳ ׳”׳׳¨׳—׳‘. Place cells, grid cells, head direction cells ג€” ׳”׳׳•׳— ׳”׳•׳ ׳׳›׳•׳ ׳× ׳ ׳™׳•׳•׳˜.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection81.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ASTRONOMY & PATTERN RECOGNITION */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(99,102,241,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳¡׳˜׳¨׳•׳ ׳•׳׳™׳” ׳•׳–׳™׳”׳•׳™ ׳×׳‘׳ ׳™׳•׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳©׳׳‘׳™׳˜ ׳׳ ׳”׳›׳•׳›׳‘׳™׳</h2>
          <p className="section-lead">׳׳¡׳˜׳¨׳•׳ ׳•׳׳™׳” = ׳׳—׳“ ׳”׳׳™׳׳•׳ ׳™׳ ׳”׳›׳™ ׳׳¨׳—׳™׳‘׳™׳ ׳׳׳•׳—. ׳¡׳§׳׳׳•׳× ׳¢׳¦׳•׳׳•׳×, ׳–׳™׳”׳•׳™ ׳×׳‘׳ ׳™׳•׳×, ׳¡׳‘׳׳ ׳•׳×, ׳•׳×׳•׳‘׳ ׳•׳× ׳§׳•׳¡׳׳™׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection82.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEBATE & ARGUMENTATION */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳“׳™׳‘׳™׳™׳˜ ׳•׳˜׳™׳¢׳•׳</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳‘׳׳¦׳‘ ׳§׳¨׳‘ ׳׳ ׳˜׳׳™</h2>
          <p className="section-lead">׳“׳™׳‘׳™׳™׳˜ = ׳׳—׳“ ׳”׳׳™׳׳•׳ ׳™׳ ׳”׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳™׳ ׳”׳›׳™ ׳×׳•׳‘׳¢׳ ׳™׳™׳. ׳—׳©׳™׳‘׳” ׳׳”׳™׳¨׳”, ׳ ׳™׳×׳•׳— ׳—׳•׳׳©׳•׳×, ׳‘׳ ׳™׳× ׳˜׳™׳¢׳•׳ ג€” ׳‘׳–׳׳ ׳׳׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection83.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEM SOLVING METHODS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(20,184,166,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳©׳™׳˜׳•׳× ׳₪׳×׳¨׳•׳ ׳‘׳¢׳™׳•׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳›׳›׳׳™ ׳₪׳×׳¨׳•׳ ג€” ׳×׳׳׳“ ׳׳”׳©׳×׳׳© ׳‘׳•</h2>
          <p className="section-lead">׳©׳™׳˜׳•׳× ׳₪׳×׳¨׳•׳ ׳‘׳¢׳™׳•׳× = ׳›׳׳™׳ ׳©׳׳¡׳™׳™׳¢׳™׳ ׳׳׳•׳— ׳׳₪׳¨׳§ ׳‘׳¢׳™׳•׳× ׳׳•׳¨׳›׳‘׳•׳×. ׳׳ ׳¨׳§ "׳׳—׳©׳•׳‘" ג€” ׳׳—׳©׳•׳‘ ׳ ׳›׳•׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection84.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIY & BUILDING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">DIY ׳•׳‘׳ ׳™׳™׳”</div>
          <h2 className="section-headline">׳׳‘׳ ׳•׳× = ׳׳—׳©׳•׳‘ ׳‘׳™׳“׳™׳™׳</h2>
          <p className="section-lead">DIY = ׳₪׳¢׳™׳׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳× ׳׳•׳¨׳›׳‘׳×. ׳×׳›׳ ׳•׳, ׳—׳•׳׳¨׳™׳, ׳›׳׳™׳, ׳•׳×׳™׳§׳•׳ ג€” ׳”׳›׳ ׳“׳•׳¨׳© ׳׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection85.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAIN TEASERS & RIDDLES */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳—׳™׳“׳•׳× ׳•׳₪׳׳–׳׳™׳</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳•׳”׳‘ ׳׳₪׳×׳•׳¨ ג€” ׳×׳ ׳׳• ׳׳×׳’׳¨׳™׳</h2>
          <p className="section-lead">׳—׳™׳“׳•׳× = ׳׳™׳׳•׳ ׳׳•׳’׳™ ׳˜׳”׳•׳¨. ׳”׳׳•׳— ׳׳•׳׳“ ׳׳—׳©׳•׳‘ ׳׳—׳•׳¥ ׳׳§׳•׳₪׳¡׳”, ׳׳–׳”׳•׳× ׳“׳₪׳•׳¡׳™׳, ׳•׳׳”׳×׳׳•׳“׳“ ׳¢׳ ׳׳™-׳•׳“׳׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection86.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINANCIAL DECISIONS & BRAIN */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳”׳—׳׳˜׳•׳× ׳›׳׳›׳׳™׳•׳× ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳׳•׳— = ׳¨׳¢ ׳‘׳”׳—׳׳˜׳•׳× ׳›׳׳›׳׳™׳•׳×. ׳׳׳“ ׳׳׳ ׳•׳¢ ׳˜׳¢׳•׳™׳•׳×.</h2>
          <p className="section-lead">׳ ׳•׳™׳¨׳•-׳›׳׳›׳׳” = ׳”׳׳“׳¢ ׳©׳׳¨׳׳” ׳׳™׳ ׳”׳׳•׳— ׳׳§׳‘׳ ׳”׳—׳׳˜׳•׳× ׳›׳׳›׳׳™׳•׳× ׳¨׳¢׳•׳×. ׳”׳‘׳ ׳× ׳”׳׳ ׳’׳ ׳•׳ ׳™׳ = ׳”׳’׳ ׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection87.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MARTIAL ARTS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(239,68,68,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳•׳׳ ׳•׳™׳•׳× ׳׳—׳™׳׳” ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳׳”׳™׳׳—׳ = ׳׳—׳©׳•׳‘ ׳‘׳’׳•׳£</h2>
          <p className="section-lead">׳׳•׳׳ ׳•׳™׳•׳× ׳׳—׳™׳׳” = ׳׳™׳׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™-׳׳•׳˜׳•׳¨׳™ ׳׳•׳©׳׳. ׳§׳©׳‘, ׳–׳™׳›׳¨׳•׳ ׳×׳ ׳•׳¢׳×׳™, ׳©׳׳™׳˜׳” ׳¨׳’׳©׳™׳×, ׳•׳“׳™׳¡׳¦׳™׳₪׳׳™׳ ׳” ג€” ׳”׳›׳ ׳™׳—׳“.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection88.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAIN TRAINING APPS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳₪׳׳™׳§׳¦׳™׳•׳× ׳׳™׳׳•׳ ׳׳•׳—׳™</div>
          <h2 className="section-headline">׳”׳׳ ׳׳₪׳׳™׳§׳¦׳™׳•׳× ׳‘׳׳׳× ׳¢׳•׳‘׳“׳•׳×?</h2>
          <p className="section-lead">׳”׳׳“׳¢ ׳—׳׳•׳§. ׳—׳׳§ ׳˜׳•׳¢׳ ׳™׳ ׳©׳׳₪׳׳™׳§׳¦׳™׳•׳× = transfer ׳§׳˜׳. ׳׳—׳¨׳™׳ = ׳׳•׳¢׳™׳׳•׳×. ׳”׳ ׳” ׳׳” ׳©׳™׳“׳•׳¢ ׳‘׳•׳•׳“׳׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection89.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VIDEO GAMES & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(99,102,241,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳©׳—׳§׳™ ׳•׳™׳“׳׳• ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳׳ ׳׳©׳—׳§׳™׳ ׳”׳•׳¨׳’׳™׳ ׳׳× ׳”׳׳•׳— ׳׳• ׳׳—׳–׳§׳™׳ ׳׳•׳×׳•?</h2>
          <p className="section-lead">׳”׳×׳©׳•׳‘׳” = ׳×׳׳•׳™׳”. ׳׳©׳—׳§׳™׳ ׳׳ ׳¨׳¢׳™׳ ׳›׳©׳׳¢׳¦׳׳ ג€” ׳”׳×׳•׳›׳ ׳•׳”׳›׳׳•׳× ׳§׳•׳‘׳¢׳™׳. ׳”׳׳“׳¢ ׳׳¦׳ ׳™׳×׳¨׳•׳ ׳•׳× ׳׳₪׳×׳™׳¢׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection90.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JUGGLING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳”׳˜׳™׳ ׳—׳₪׳¦׳™׳ ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳׳”׳˜׳™׳ = ׳׳©׳ ׳•׳× ׳׳× ׳”׳׳•׳— ׳׳‘׳₪׳ ׳™׳</h2>
          <p className="section-lead">׳׳”׳˜׳™׳ 3 ׳›׳“׳•׳¨׳™׳ = ׳׳ ׳¨׳§ ׳˜׳¨׳™׳§. ׳–׳” ׳׳™׳׳•׳ ׳׳•׳—׳™ ׳׳•׳›׳— ג€” ׳׳©׳ ׳” ׳׳‘׳ ׳”, ׳—׳™׳•׳•׳˜, ׳•׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection91.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEMORY PALACE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(168,85,247,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳¨׳׳•׳ ׳”׳–׳™׳›׳¨׳•׳ ג€” Method of Loci</div>
          <h2 className="section-headline">׳”׳˜׳›׳ ׳™׳§׳” ׳”׳›׳™ ׳¢׳×׳™׳§׳” ׳•׳—׳–׳§׳” ׳׳–׳™׳›׳¨׳•׳</h2>
          <p className="section-lead">׳”׳¨׳•׳׳׳™׳ ׳”׳©׳×׳׳©׳• ׳‘׳”. ׳׳׳₪׳™ ׳©׳ ׳™׳ ׳׳—׳¨׳™ ג€” ׳”׳™׳ ׳¢׳“׳™׳™׳ ׳”׳›׳™ ׳׳₪׳§׳˜׳™׳‘׳™׳×. ׳”׳׳•׳— ׳׳•׳”׳‘ ׳׳¨׳—׳‘ ׳•׳“׳׳™׳•׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection92.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LUCID DREAMING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳—׳׳™׳׳” ׳׳•׳“׳¢׳×</div>
          <h2 className="section-headline">׳׳“׳¢׳× ׳©׳׳×׳” ׳—׳•׳׳ ג€” ׳‘׳×׳•׳ ׳”׳—׳׳•׳</h2>
          <p className="section-lead">Lucid dreaming = ׳׳•׳“׳¢׳•׳× ׳‘׳×׳•׳ REM. ׳”׳׳•׳— ׳¢׳¨ ׳•׳™׳©׳ ׳‘׳•-׳–׳׳ ׳™׳×. ׳׳™׳׳•׳, ׳™׳¦׳™׳¨׳×׳™׳•׳×, ׳•׳˜׳™׳₪׳•׳ ׳‘-PTSD.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection93.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOPAMINE FASTING */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(59,130,246,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳“׳•׳₪׳׳™׳ ׳₪׳׳¡׳˜׳™׳ ׳’</div>
          <h2 className="section-headline">׳׳”׳₪׳¡׳™׳§ ׳׳¨׳“׳•׳£ ׳׳—׳¨׳™ ׳“׳•׳₪׳׳™׳ ג€” ׳•׳׳—׳“׳© ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">׳”׳׳•׳— ׳©׳׳ ׳• ׳׳•׳¦׳£ ׳‘׳“׳•׳₪׳׳™׳ ג€” ׳׳¡׳, ׳׳•׳›׳, ׳—׳“׳©׳•׳×. ׳“׳•׳₪׳׳™׳ ׳₪׳׳¡׳˜׳™׳ ׳’ = ׳׳׳‘׳—׳ ׳׳” ׳‘׳׳׳× ׳׳¡׳₪׳§.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection94.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ADHD TRAINING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">ADHD ׳•׳׳™׳׳•׳ ׳׳•׳—׳™</div>
          <h2 className="section-headline">ADHD = ׳׳ ׳₪׳—׳•׳× ׳׳•׳—. ׳׳•׳— ׳׳—׳¨.</h2>
          <p className="section-lead">ADHD = ׳¨׳©׳× ׳‘׳¨׳™׳¨׳× ׳׳—׳“׳ ׳₪׳¢׳™׳׳” ׳׳“׳™, ׳“׳•׳₪׳׳™׳ ׳׳ ׳™׳¦׳™׳‘, ׳‘׳–׳§׳™ ׳¨eward. ׳׳‘׳ = ׳™׳¦׳™׳¨׳×׳™׳•׳×, ׳׳ ׳¨׳’׳™׳”, ׳—׳©׳™׳‘׳” ׳׳—׳•׳¥ ׳׳§׳•׳₪׳¡׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection95.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IMPROV THEATER */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(236,72,153,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳™׳׳₪׳¨׳•׳‘׳™׳–׳¦׳™׳” ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳׳™׳¦׳•׳¨ ׳‘׳׳™ ׳”׳›׳ ׳” ג€” ׳”׳׳•׳— ׳‘׳–׳¨׳™׳׳” ׳׳•׳—׳׳˜׳×</h2>
          <p className="section-lead">׳׳™׳׳₪׳¨׳•׳‘ = ׳׳™׳׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ ׳׳•׳׳˜׳™׳׳˜׳™׳‘׳™. ׳§׳©׳‘, ׳™׳¦׳™׳¨׳×׳™׳•׳×, ׳”׳¡׳×׳’׳׳•׳×, ׳•׳©׳—׳¨׳•׳¨ ׳‘׳™׳§׳•׳¨׳× ג€” ׳”׳›׳ ׳‘׳•-׳–׳׳ ׳™׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection96.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TIME MANAGEMENT */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳ ׳™׳”׳•׳ ׳–׳׳ ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳ ׳׳ ׳”׳ ׳–׳׳ ג€” ׳”׳•׳ ׳׳ ׳”׳ ׳׳ ׳¨׳’׳™׳” ׳•׳§׳©׳‘</h2>
          <p className="section-lead">׳ ׳™׳”׳•׳ ׳–׳׳ = ׳ ׳™׳”׳•׳ ׳§׳©׳‘. ׳”׳׳•׳— ׳™׳›׳•׳ ׳׳”׳×׳׳§׳“ ׳¨׳§ ׳‘׳“׳‘׳¨ ׳׳—׳“. ׳”׳‘׳ ׳× ׳”׳׳’׳‘׳׳•׳× = ׳¢׳•׳¦׳׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {trainingSection97.map((item) => (
              <div key={item.fact} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.fact}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default BrainTrainingPage

