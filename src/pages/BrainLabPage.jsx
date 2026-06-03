import { useEffect, lazy, Suspense } from 'react'
import { labSection1, labSection2, labSection3, labSection4, labSection5, labSection6, labSection7, labSection8, labSection9, labSection10, labSection11, labSection12, labSection13, labSection14, labSection15, labSection16, labSection17, labSection18, labSection19, labSection20, labSection21, labSection22, labSection23, labSection24, labSection25, labSection26, labSection27, labSection28, labSection29, labSection30, labSection31, labSection32, labSection33, labSection34, labSection35, labSection36, labSection37, labSection38, labSection39, labSection40, labSection41, labSection42, labSection43, labSection44, labSection45, labSection46, labSection47, labSection48, labSection49, labSection50, labSection51, labSection52, labSection53, labSection54, labSection55, labSection56, labSection57, labSection58, labSection59, labSection60, labSection61, labSection62, labSection63, labSection64, labSection65, labSection66, labSection67, labSection68, labSection69, labSection70, labSection71, labSection72, labSection73, labSection74, labSection75, labSection76, labSection77, labSection78, labSection79, labSection80, labSection81, labSection82, labSection83, labSection84, labSection85, labSection86, labSection87, labSection88, labSection89, labSection90, labSection91, labSection92, labSection93, labSection94 } from '../data/brainLabData'
import { BrainFact, BrainMythBuster, BrainQuoteCarousel, BrainCuriosityFeed, InteractiveBrain, BrainBrainRegionsExplorer, BrainLearningStyle, BrainNeurotransmitterQuiz, NeurotransmitterLevels, SynapticGrowth, SynapseSpark, BrainAge, BrainWaveVisualizer, BrainNeuroplasticityTimer, BrainFlexibility, BrainHeatmap, BrainRadar, BrainDopamineCycle, BrainSerotoninMood, BrainMyelinationTracker, BrainOxygenation, BrainNeuroplasticityChart, BrainAlzheimerMechanisms, BrainParkinsonMechanisms, BrainAmyloidCascade, BrainTauPathology, BrainNeurotransmittersQuiz, BrainCognitiveBiasTrainer, BrainHemisphere, BrainMetacognition, BrainExecutiveFunction, BrainDefaultMode, BrainMirrorNeurons, BrainAgingBrain, BrainNeurodiversity, BrainHandedness, BrainGritScale, BrainGlialCells, BrainAxonGrowth, BrainSynapticPruning, BrainCognitiveDashboard, CognitiveScore, DailyBrainSummary, BrainSkillTree, BrainActivityMap, BrainCorticalExplorer, BrainLanguageAreas, BrainNeuroGenesisTracker, BrainPeakPerformance, BrainRewardPathway, BrainChunking, BrainSpacedRepetition, BrainInterleaving, BrainRetrievalPractice, BrainEbbinghausForgetting, BrainLevelsOfProcessing, BrainTestingEffect, BrainWorkingMemoryModel, BrainLongTermPotentiation, BrainCerebellumFunction, BrainHippocampusRole, BrainAnchoringEffect, BrainPlaceboEffect, BrainSunkCostFallacy, BrainCognitiveDissonance, BrainDunningKruger, BrainTransferLearning, BrainSocialFacilitation, BrainPygmalionEffect, BrainZeigarnikEffect, BrainGutBrainAxis, BrainCircadianRhythm, BrainSynesthesia, BrainInteroception, BrainGrowthMindset, BrainChildDevelopment, BrainVisualImagery, BrainAphasiaTypes, BrainBrainAnatomy, BrainEmbodiedCognition, BrainNeuroeconomics, BrainPhantomLimb, BrainPredictiveCoding, EEGWave, BrainNeuroplasticityTypes, BrainMirrorSystem, BrainEpigenetics, BrainMemoryConsolidation, BrainDefaultModeFunctions, BrainAmygdalaRole, BrainAttentionNetworks, BrainAutonomicNervous, BrainBasalGanglia, BrainCorpusCallosum, BrainNeuralOscillations, BrainOccipitalCortex, BrainParietalCortex, BrainPrefrontalCortex, BrainRewardPrediction, BrainTemporalCortex, BrainThalamus, BrainFearConditioning, BrainMotorCortex, BrainBrainstem, BrainCingulateCortex, BrainEntorhinalCortex, BrainExerciseBrainEffects, BrainHemisphericSpecialization, BrainHypothalamus, BrainInsula, BrainMeditationBrainChanges, BrainPinealGland, BrainPituitaryGland, BrainSynapticPruningDetailed, BrainNeurotransmitterBalance, BrainWorkingMemoryCapacity, BrainCerebralCortex, BrainAcetylcholine, BrainLimbicSystem, BrainNeurotrophins, BrainSerotoninSystem, BrainAuditoryPathway, BrainGlutamateGABA, BrainVisualPathway, BrainMemoryTypesDetailed, BrainCreativityNeuroscience, BrainDecisionMakingModels, BrainEmotionalRegulation, BrainFlowState, BrainLanguageProcessing, BrainMusicBrain, BrainOlfactoryPathway, BrainPainPathway, BrainSocialBrain, BrainInteractiveNeuron, BrainNeurotransmitterMatching, BrainSynapticPlasticityDemo, BrainNeurotransmitterChart } from './brainLabImports'

import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import GlowText from '../components/GlowText'
import TiltCard from '../components/TiltCard'
import NeuralBackground from '../components/NeuralBackground'
import KeyboardShortcuts from '../components/KeyboardShortcuts'

function BrainLabPage() {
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

        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳׳¢׳‘׳“׳” ׳ ׳•׳™׳¨׳•׳׳•׳’׳™׳×</div>
        <GlowText text="׳—׳§׳•׳¨ ׳׳× ׳”׳׳•׳—" style={{ position: 'relative', zIndex: 2, fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }} />
        <h1 style={{ position: 'relative', zIndex: 2 }}><strong className="shimmer-text neon-glow">׳׳‘׳₪׳ ׳™׳</strong></h1>
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          ׳׳ ׳˜׳•׳׳™׳”, ׳›׳™׳׳™׳” ׳׳•׳—׳™׳×, ׳’׳׳™ ׳׳•׳—, ׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳× ׳•׳›׳ ׳”׳™׳“׳¢ ׳©׳™׳¢׳–׳•׳¨ ׳׳ ׳׳”׳‘׳™׳ ׳׳™׳ ׳”׳׳•׳— ׳¢׳•׳‘׳“.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24 }}>
          <Link to="/science" className="hero-cta">׳׳׳“׳¢ ׳”׳׳•׳— ג</Link>
        </div>
      </section>

      <div style={{ maxWidth: 900, margin: '40px auto', position: 'relative', zIndex: 2 }}>
        <EEGWave />
      </div>

      {/* KNOWLEDGE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳™׳“׳¢</div>
          <h2 className="section-headline">׳¢׳•׳‘׳“׳•׳×, ׳׳™׳×׳•׳¡׳™׳ ׳•׳”׳©׳¨׳׳”</h2>
          <p className="section-lead">׳׳׳“, ׳’׳׳” ׳•׳”׳©׳×׳¢׳©׳¢ ׳¢׳ ׳™׳“׳¢ ׳׳“׳¢׳™ ׳¢׳ ׳”׳׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 800, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <BrainFact />
        </div>
        <div style={{ maxWidth: 800, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <BrainMythBuster />
        </div>
        <div style={{ maxWidth: 800, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <BrainQuoteCarousel />
        </div>
        <div style={{ maxWidth: 600, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <BrainCuriosityFeed />
        </div>
      </section>

      {/* ANATOMY */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳ ׳˜׳•׳׳™׳”</div>
          <h2 className="section-headline">׳׳‘׳ ׳” ׳”׳׳•׳—</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳× ׳׳–׳•׳¨׳™ ׳”׳׳•׳—, ׳”׳§׳•׳¨׳˜׳§׳¡ ׳•׳”׳׳¢׳¨׳›׳•׳× ׳”׳©׳•׳ ׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <InteractiveBrain />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳׳–׳•׳¨׳™ ׳׳•׳—', '׳—׳§׳•׳¨ ׳׳× ׳׳–׳•׳¨׳™ ׳”׳׳•׳— ׳”׳©׳•׳ ׳™׳.', BrainBrainRegionsExplorer)}
          {gridItem('׳׳₪׳× ׳§׳•׳¨׳˜׳§׳¡', '׳—׳§׳•׳¨ ׳׳–׳•׳¨׳™ ׳§׳•׳¨׳˜׳§׳¡ ׳©׳•׳ ׳™׳.', BrainCorticalExplorer)}
          {gridItem('׳׳–׳•׳¨׳™ ׳©׳₪׳”', 'Broca, Wernicke ׳•׳¢׳•׳“.', BrainLanguageAreas)}
          {gridItem('׳¢׳™׳‘׳•׳“ ׳©׳₪׳”', '׳׳™׳ ׳”׳׳•׳— ׳׳¢׳‘׳“ ׳׳™׳׳™׳.', BrainLanguageProcessing)}
          {gridItem('׳×׳׳™ ׳’׳׳™׳”', '׳”׳×׳•׳׳›׳™׳ ׳©׳ ׳”׳׳•׳—.', BrainGlialCells)}
          {gridItem('׳¦׳׳™׳—׳× ׳׳§׳¡׳•׳ ׳™׳', '׳¨׳׳” ׳׳™׳ ׳”׳׳§׳¡׳•׳ ׳™׳ ׳’׳“׳׳™׳.', BrainAxonGrowth)}
          {gridItem('׳’׳™׳–׳•׳ ׳¡׳™׳ ׳₪׳˜׳™', '׳”׳׳•׳— ׳׳©׳׳™׳“ ׳—׳™׳‘׳•׳¨׳™׳ ׳—׳׳©׳™׳.', BrainSynapticPruning)}
          {gridItem('׳ ׳™׳•׳¨׳•׳’׳ ׳–׳”', '׳¢׳§׳•׳‘ ׳׳—׳¨׳™ ׳™׳¦׳™׳¨׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳—׳“׳©׳™׳.', BrainNeuroGenesisTracker)}
          {gridItem('׳׳¡׳׳•׳ ׳×׳’׳׳•׳', '׳׳™׳ ׳”׳׳•׳— ׳׳’׳™׳‘ ׳׳×׳’׳׳•׳.', BrainRewardPathway)}
          {gridItem('׳¡׳•׳’׳™ ׳׳₪׳–׳™׳”', '׳”׳‘׳ ׳”׳₪׳¨׳¢׳•׳× ׳©׳₪׳” ׳׳•׳—׳™׳•׳×.', BrainAphasiaTypes)}
          {gridItem('׳׳ ׳˜׳•׳׳™׳™׳× ׳”׳׳•׳—', '׳׳‘׳ ׳” ׳”׳׳•׳— ׳׳§׳¨׳•׳‘.', BrainBrainAnatomy)}
          {gridItem('׳§׳•׳¨׳˜׳§׳¡ ׳׳•׳—׳™', '׳”׳©׳›׳‘׳” ׳”׳—׳™׳¦׳•׳ ׳™׳× ׳•׳”׳׳•׳¨׳›׳‘׳× ׳‘׳™׳•׳×׳¨.', BrainCerebralCortex)}
          {gridItem('׳׳׳™׳’׳“׳׳”', '׳׳¨׳›׳– ׳”׳₪׳—׳“ ׳•׳”׳¨׳’׳©.', BrainAmygdalaRole)}
          {gridItem('׳׳¢׳¨׳›׳× ׳¢׳¦׳‘׳™׳ ׳׳•׳˜׳•׳ ׳•׳׳™׳×', '׳”׳‘׳ ׳׳× ׳”׳׳¢׳¨׳›׳× ׳”׳׳•׳˜׳•׳ ׳•׳׳™׳×.', BrainAutonomicNervous)}
          {gridItem('׳’׳ ׳’׳׳™׳•׳ ׳™׳ ׳‘׳¡׳™׳¡׳™׳™׳', '׳×׳ ׳•׳¢׳” ׳•׳”׳¨׳’׳׳™׳.', BrainBasalGanglia)}
          {gridItem('׳§׳•׳¨׳₪׳•׳¡ ׳§׳׳•׳–׳•׳', '׳”׳’׳©׳¨ ׳‘׳™׳ ׳”׳׳™׳¡׳₪׳¨׳•׳×.', BrainCorpusCallosum)}
          {gridItem('׳§׳•׳¨׳˜׳§׳¡ ׳¢׳•׳¨׳₪׳™', '׳׳¨׳›׳– ׳”׳¨׳׳™׳™׳”.', BrainOccipitalCortex)}
          {gridItem('׳§׳•׳¨׳˜׳§׳¡ ׳₪׳¨׳™׳׳˜׳׳™', '׳×׳—׳•׳©׳” ׳•׳׳¨׳—׳‘.', BrainParietalCortex)}
          {gridItem('׳§׳•׳¨׳˜׳§׳¡ ׳₪׳¨׳”-׳₪׳¨׳•׳ ׳˜׳׳™', '׳§׳‘׳׳× ׳”׳—׳׳˜׳•׳× ׳•׳©׳׳™׳˜׳”.', BrainPrefrontalCortex)}
          {gridItem('׳§׳•׳¨׳˜׳§׳¡ ׳׳•׳˜׳•׳¨׳™', '׳×׳ ׳•׳¢׳” ׳•׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳”.', BrainMotorCortex)}
          {gridItem('׳§׳•׳¨׳˜׳§׳¡ ׳˜׳׳₪׳•׳¨׳׳™', '׳©׳׳™׳¢׳” ׳•׳–׳™׳›׳¨׳•׳.', BrainTemporalCortex)}
          {gridItem('׳×׳׳׳•׳¡', '׳׳¨׳›׳– ׳”׳׳׳¡׳¨ ׳©׳ ׳”׳׳•׳—.', BrainThalamus)}
          {gridItem('׳׳•׳— ׳©׳“׳¨׳”', '׳׳¨׳›׳–׳™ ׳”׳—׳™׳™׳ ׳”׳‘׳¡׳™׳¡׳™׳™׳.', BrainBrainstem)}
          {gridItem('׳§׳•׳¨׳˜׳§׳¡ ׳¦׳™׳ ׳’׳•׳׳˜׳™', '׳¨׳’׳©, ׳›׳׳‘ ׳•׳§׳‘׳׳× ׳”׳—׳׳˜׳•׳×.', BrainCingulateCortex)}
          {gridItem('׳§׳•׳¨׳˜׳§׳¡ ׳׳ ׳×׳•׳¨׳”׳™׳ ׳׳™', '׳׳¢׳‘׳¨ ׳׳™׳“׳¢ ׳׳–׳™׳›׳¨׳•׳.', BrainEntorhinalCortex)}
          {gridItem('׳”׳™׳₪׳•׳×׳׳׳•׳¡', '׳‘׳§׳¨׳× ׳˜׳׳₪׳¨׳˜׳•׳¨׳”, ׳¨׳¢׳‘ ׳•׳¢׳™׳™׳₪׳•׳×.', BrainHypothalamus)}
          {gridItem('׳׳™׳ ׳¡׳•׳׳”', '׳×׳₪׳™׳¡׳” ׳₪׳ ׳™׳׳™׳× ׳•׳¨׳’׳©.', BrainInsula)}
          {gridItem('׳‘׳׳•׳˜׳× ׳”׳׳¦׳˜׳¨׳•׳‘׳', '׳©׳׳™׳˜׳” ׳‘׳׳—׳–׳•׳¨ ׳™׳•׳-׳׳™׳׳”.', BrainPinealGland)}
          {gridItem('׳‘׳׳•׳˜׳× ׳™׳•׳×׳¨׳× ׳”׳׳•׳—', '׳”׳•׳¨׳׳•׳ ׳™׳ ׳•׳’׳“׳™׳׳”.', BrainPituitaryGland)}
          {gridItem('׳’׳™׳–׳•׳ ׳¡׳™׳ ׳₪׳˜׳™ ׳׳₪׳•׳¨׳˜', '׳”׳׳•׳— ׳׳©׳׳™׳“ ׳—׳™׳‘׳•׳¨׳™׳ ׳—׳׳©׳™׳.', BrainSynapticPruningDetailed)}
          {gridItem('׳”׳×׳׳—׳•׳× ׳”׳׳™׳¡׳₪׳¨׳•׳×', '׳׳” ׳›׳ ׳׳™׳¡׳₪׳¨׳” ׳¢׳•׳©׳”.', BrainHemisphericSpecialization)}
          {gridItem('׳׳™׳‘׳¨ ׳₪׳ ׳˜׳•׳', '׳×׳—׳•׳©׳” ׳©׳ ׳׳™׳‘׳¨ ׳©׳׳ ׳§׳™׳™׳.', BrainPhantomLimb)}
        </div>
      </section>

      {/* CHEMISTRY */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳›׳™׳׳™׳” ׳׳•׳—׳™׳×</div>
          <h2 className="section-headline">׳”׳׳•׳׳™׳›׳™׳ ׳”׳¢׳¦׳‘׳™׳™׳</h2>
          <p className="section-lead">׳”׳‘׳ ׳׳× ׳”׳›׳™׳׳™׳” ׳©׳ ׳”׳׳•׳— ג€” ׳“׳•׳₪׳׳™׳, ׳¡׳¨׳•׳˜׳•׳ ׳™׳, ׳׳™׳׳׳™׳ ׳•׳—׳׳¦׳•׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳¨׳׳•׳× ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨׳™׳', '׳“׳•׳₪׳׳™׳, ׳¡׳¨׳•׳˜׳•׳ ׳™׳, ׳׳¦׳˜׳™׳׳›׳•׳׳™׳.', NeurotransmitterLevels)}
          {gridItem('׳¦׳׳™׳—׳” ׳¡׳™׳ ׳₪׳˜׳™׳×', '׳¨׳׳” ׳׳™׳ ׳”׳¡׳™׳ ׳₪׳¡׳•׳× ׳’׳“׳׳•׳×.', SynapticGrowth)}
          {gridItem('׳ ׳™׳¦׳•׳¥ ׳¡׳™׳ ׳₪׳˜׳™', '׳”׳׳•׳×׳•׳× ׳”׳—׳©׳׳׳™׳™׳ ׳‘׳׳•׳—.', SynapseSpark)}
          {gridItem('׳׳—׳–׳•׳¨ ׳”׳“׳•׳₪׳׳™׳', '׳׳¢׳¨׳›׳× ׳”׳×׳’׳׳•׳ ׳‘׳׳•׳—.', BrainDopamineCycle)}
          {gridItem('׳¡׳¨׳•׳˜׳•׳ ׳™׳ ׳•׳׳¦׳‘ ׳¨׳•׳—', '׳’׳•׳¨׳׳™׳ ׳”׳׳©׳₪׳™׳¢׳™׳ ׳¢׳ ׳¡׳¨׳•׳˜׳•׳ ׳™׳.', BrainSerotoninMood)}
          {gridItem('׳׳¢׳§׳‘ ׳׳™׳׳׳™׳ ׳¦׳™׳”', '׳׳¢׳§׳‘ ׳׳—׳¨׳™ ׳’׳™׳“׳•׳ ׳”׳׳™׳׳׳™׳.', BrainMyelinationTracker)}
          {gridItem('׳—׳׳¦׳•׳ ׳׳•׳—׳™', '׳ ׳©׳™׳׳•׳× ׳©׳׳—׳׳¦׳ ׳•׳× ׳׳× ׳”׳׳•׳—.', BrainOxygenation)}
          {gridItem('׳׳“׳“ ׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×', '׳₪׳•׳˜׳ ׳¦׳™׳׳ ׳”׳©׳™׳ ׳•׳™ ׳”׳׳•׳—׳™ ׳©׳׳.', BrainNeuroplasticityChart)}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳—׳™׳“׳•׳ ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨׳™׳', '׳‘׳“׳•׳§ ׳׳× ׳”׳™׳“׳¢ ׳©׳׳ ׳¢׳ ׳›׳™׳׳™׳” ׳׳•׳—׳™׳×.', BrainNeurotransmitterQuiz)}
          {gridItem('׳—׳™׳“׳•׳ ׳ ׳•׳™׳¨׳•׳›׳™׳׳™׳”', '׳‘׳“׳•׳§ ׳׳× ׳”׳™׳“׳¢ ׳©׳׳ ׳¢׳ ׳׳•׳׳™׳›׳™׳ ׳¢׳¦׳‘׳™׳™׳.', BrainNeurotransmittersQuiz)}
          {gridItem('׳׳™׳–׳•׳ ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨׳™׳', '׳”׳‘׳ ׳׳× ׳”׳׳™׳–׳•׳ ׳”׳›׳™׳׳™ ׳©׳ ׳”׳׳•׳—.', BrainNeurotransmitterBalance)}
          {gridItem('׳׳¦׳˜׳™׳׳›׳•׳׳™׳', '׳”׳׳•׳׳™׳ ׳”׳¢׳¦׳‘׳™ ׳©׳ ׳”׳–׳™׳›׳¨׳•׳ ׳•׳”׳׳׳™׳“׳”.', BrainAcetylcholine)}
          {gridItem('׳׳¢׳¨׳›׳× ׳”׳¡׳¨׳•׳˜׳•׳ ׳™׳', '׳”׳‘׳ ׳׳× ׳׳¢׳¨׳›׳× ׳׳¦׳‘ ׳”׳¨׳•׳—.', BrainSerotoninSystem)}
          {gridItem('׳ ׳•׳™׳¨׳•׳˜׳¨׳•׳₪׳™׳ ׳™׳', '׳’׳•׳¨׳׳™ ׳”׳’׳“׳™׳׳” ׳©׳ ׳”׳ ׳•׳™׳¨׳•׳ ׳™׳.', BrainNeurotrophins)}
          {gridItem('׳׳¢׳¨׳›׳× ׳׳™׳׳‘׳™׳×', '׳׳¨׳›׳– ׳”׳¨׳’׳© ׳•׳”׳–׳™׳›׳¨׳•׳.', BrainLimbicSystem)}
          {gridItem('׳׳¡׳׳•׳ ׳©׳׳™׳¢׳”', '׳׳™׳ ׳¦׳׳™׳׳™׳ ׳׳’׳™׳¢׳™׳ ׳׳׳•׳—.', BrainAuditoryPathway)}
          {gridItem('׳׳¡׳׳•׳ ׳¨׳׳™׳™׳”', '׳׳™׳ ׳×׳׳•׳ ׳•׳× ׳׳’׳™׳¢׳•׳× ׳׳׳•׳—.', BrainVisualPathway)}
          {gridItem('׳׳¡׳׳•׳ ׳¨׳™׳—', '׳׳™׳ ׳¨׳™׳—׳•׳× ׳׳’׳™׳¢׳™׳ ׳׳׳•׳—.', BrainOlfactoryPathway)}
          {gridItem('׳׳¡׳׳•׳ ׳›׳׳‘', '׳׳™׳ ׳”׳׳•׳— ׳׳¨׳’׳™׳© ׳›׳׳‘.', BrainPainPathway)}
          {gridItem('׳’׳׳•׳˜׳׳˜ ׳•-GABA', '׳”׳׳•׳׳™׳›׳™׳ ׳”׳¢׳™׳§׳¨׳™׳™׳ ׳©׳ ׳”׳׳•׳—.', BrainGlutamateGABA)}
        </div>
      </section>

      {/* BRAIN WAVES & PLASTICITY */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳©׳ ׳•׳™ ׳•׳׳×׳—׳“׳©</h2>
          <p className="section-lead">׳’׳׳™ ׳׳•׳—, ׳’׳׳™׳©׳•׳× ׳¡׳™׳ ׳₪׳˜׳™׳× ׳•׳™׳›׳•׳׳× ׳”׳©׳™׳ ׳•׳™ ׳”׳׳•׳₪׳׳׳” ׳©׳ ׳”׳׳•׳—.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳’׳׳™ ׳׳•׳—', '׳‘׳—׳¨ ׳’׳ ׳›׳“׳™ ׳׳¨׳׳•׳× ׳׳× ׳”׳×׳“׳™׳¨׳•׳×.', BrainWaveVisualizer)}
          {gridItem('׳—׳׳•׳ ׳•׳× ׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×', '׳×׳₪׳•׳¡ ׳׳× ׳—׳׳•׳ ׳•׳× ׳”׳–׳׳ ׳”׳›׳™ ׳˜׳•׳‘׳™׳.', BrainNeuroplasticityTimer)}
          {gridItem('׳’׳׳™׳©׳•׳× ׳¡׳™׳ ׳₪׳˜׳™׳×', '׳”׳™׳›׳•׳׳× ׳׳™׳¦׳•׳¨ ׳§׳©׳¨׳™׳ ׳—׳“׳©׳™׳.', BrainFlexibility)}
          {gridItem('׳׳₪׳× ׳—׳•׳', '׳׳™׳–׳” ׳׳–׳•׳¨׳™׳ ׳‘׳׳•׳— ׳₪׳¢׳™׳׳™׳.', BrainHeatmap)}
          {gridItem('׳¨׳“׳׳¨ ׳׳•׳—׳™', '׳׳™׳–׳” ׳׳–׳•׳¨׳™׳ ׳׳™׳׳ ׳× ׳”׳›׳™ ׳”׳¨׳‘׳”.', BrainRadar)}
          {gridItem('׳’׳™׳ ׳׳•׳—׳™', '׳‘׳“׳•׳§ ׳׳× ׳’׳™׳ ׳”׳׳•׳— ׳©׳׳.', BrainAge)}
          {gridItem('׳¡׳•׳’׳™ ׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×', '׳”׳‘׳ ׳׳× ׳¡׳•׳’׳™ ׳”׳©׳™׳ ׳•׳™ ׳”׳׳•׳—׳™.', BrainNeuroplasticityTypes)}
          {gridItem('׳×׳ ׳•׳“׳•׳× ׳ ׳•׳™׳¨׳•׳ ׳׳™׳•׳×', '׳”׳‘׳ ׳׳× ׳§׳¦׳‘׳™ ׳’׳׳™ ׳”׳׳•׳—.', BrainNeuralOscillations)}
        </div>
      </section>

      {/* COGNITION */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳§׳•׳’׳ ׳™׳¦׳™׳”</div>
          <h2 className="section-headline">׳”׳‘׳ ׳׳× ׳”׳—׳©׳™׳‘׳” ׳©׳׳</h2>
          <p className="section-lead">׳¡׳’׳ ׳•׳ ׳•׳× ׳׳׳™׳“׳”, ׳”׳˜׳™׳•׳×, ׳׳˜׳׳§׳•׳’׳ ׳™׳¦׳™׳” ׳•׳₪׳•׳ ׳§׳¦׳™׳•׳× ׳ ׳™׳”׳•׳׳™׳•׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳¡׳’׳ ׳•׳ ׳׳׳™׳“׳”', '׳’׳׳” ׳׳™׳ ׳”׳׳•׳— ׳©׳׳ ׳׳•׳׳“ ׳”׳›׳™ ׳˜׳•׳‘.', BrainLearningStyle)}
          {gridItem('׳׳™׳׳•׳ ׳”׳˜׳™׳•׳×', '׳–׳”׳” ׳”׳˜׳™׳•׳× ׳‘׳׳—׳©׳‘׳” ׳©׳׳.', BrainCognitiveBiasTrainer)}
          {gridItem('׳—׳¦׳™׳™׳× ׳׳•׳—', '׳—׳¦׳™׳™׳× ׳”׳׳•׳— ׳”׳©׳׳׳׳™׳× ׳•׳”׳™׳׳ ׳™׳×.', BrainHemisphere)}
          {gridItem('׳׳˜׳׳§׳•׳’׳ ׳™׳¦׳™׳”', '׳—׳©׳™׳‘׳” ׳¢׳ ׳×׳”׳׳™׳›׳™ ׳”׳—׳©׳™׳‘׳” ׳©׳׳.', BrainMetacognition)}
          {gridItem('׳₪׳•׳ ׳§׳¦׳™׳•׳× ׳ ׳™׳”׳•׳׳™׳•׳×', '׳×׳›׳ ׳•׳, ׳¢׳“׳™׳₪׳•׳™׳•׳× ׳•׳¢׳™׳›׳•׳‘.', BrainExecutiveFunction)}
          {gridItem('׳¨׳©׳× ׳‘׳¨׳™׳¨׳× ׳׳—׳“׳', '׳׳¦׳‘׳™ ׳”׳׳•׳— ׳”׳©׳•׳ ׳™׳.', BrainDefaultMode)}
          {gridItem('׳₪׳•׳ ׳§׳¦׳™׳•׳× ׳¨׳©׳× ׳‘׳¨׳™׳¨׳× ׳׳—׳“׳', '׳׳” ׳”׳׳•׳— ׳¢׳•׳©׳” ׳›׳©׳׳ ׳—׳•׳©׳‘.', BrainDefaultModeFunctions)}
          {gridItem('׳ ׳•׳™׳¨׳•׳ ׳™ ׳׳¨׳׳”', '׳”׳׳•׳— ׳׳—׳§׳” ׳¨׳’׳©׳•׳× ׳©׳ ׳׳—׳¨׳™׳.', BrainMirrorNeurons)}
          {gridItem('׳׳¢׳¨׳›׳× ׳”׳׳¨׳׳”', '׳”׳׳•׳— ׳׳—׳§׳” ׳₪׳¢׳•׳׳•׳× ׳©׳ ׳׳—׳¨׳™׳.', BrainMirrorSystem)}
          {gridItem('׳—׳™׳–׳•׳™ ׳×׳’׳׳•׳', '׳׳™׳ ׳”׳׳•׳— ׳׳ ׳‘׳ ׳×׳’׳׳•׳׳™׳.', BrainRewardPrediction)}
          {gridItem('׳¨׳©׳×׳•׳× ׳§׳©׳‘', '׳”׳‘׳ ׳׳× ׳׳¢׳¨׳›׳•׳× ׳”׳§׳©׳‘.', BrainAttentionNetworks)}
          {gridItem('׳”׳׳•׳— ׳”׳׳×׳‘׳’׳¨', '׳’׳•׳¨׳׳™׳ ׳©׳׳’׳ ׳™׳ ׳•׳׳–׳™׳§׳™׳ ׳׳׳•׳—.', BrainAgingBrain)}
          {gridItem('׳ ׳•׳™׳¨׳•-׳’׳™׳•׳•׳', '׳›׳ ׳׳•׳— ׳©׳•׳ ׳” ג€” ׳•׳–׳” ׳‘׳¡׳“׳¨.', BrainNeurodiversity)}
          {gridItem('׳™׳“ ׳“׳•׳׳™׳ ׳ ׳˜׳™׳×', '׳‘׳“׳•׳§ ׳׳™׳–׳• ׳™׳“ ׳©׳•׳׳˜׳× ׳‘׳.', BrainHandedness)}
          {gridItem('׳¡׳•׳׳ ׳”׳—׳•׳–׳§׳”', '׳¢׳“ ׳›׳׳” ׳׳×׳” ׳¢׳§׳©׳ ׳•׳¡׳‘׳׳ ׳™?', BrainGritScale)}
          {gridItem('׳‘׳™׳¦׳•׳¢׳™׳ ׳₪׳¡׳’׳™׳™׳', '׳”׳¢׳¨׳ ׳׳× ׳׳¦׳‘ ׳”׳‘׳™׳¦׳•׳¢׳™׳ ׳©׳׳.', BrainPeakPerformance)}
          {gridItem('׳§׳•׳’׳ ׳™׳¦׳™׳” ׳׳’׳•׳׳׳×', '׳”׳׳•׳— ׳•׳”׳’׳•׳£ ׳›׳׳¢׳¨׳›׳× ׳׳—׳×.', BrainEmbodiedCognition)}
          {gridItem('׳ ׳•׳™׳¨׳•׳׳§׳•׳ ׳•׳׳™׳§׳”', '׳”׳׳•׳— ׳•׳§׳‘׳׳× ׳”׳—׳׳˜׳•׳× ׳›׳׳›׳׳™׳•׳×.', BrainNeuroeconomics)}
          {gridItem('׳§׳™׳“׳•׳“ ׳—׳–׳•׳™', '׳׳™׳ ׳”׳׳•׳— ׳—׳•׳–׳” ׳׳× ׳”׳¢׳×׳™׳“.', BrainPredictiveCoding)}
        </div>
      </section>

      {/* DASHBOARD */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳¢׳§׳‘ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™</div>
          <h2 className="section-headline">׳׳•׳— ׳׳—׳•׳•׳ ׳™׳ ׳׳•׳—׳™</h2>
          <p className="section-lead">׳¡׳§׳™׳¨׳” ׳›׳•׳׳׳× ׳©׳ ׳”׳‘׳™׳¦׳•׳¢׳™׳ ׳”׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳™׳ ׳©׳׳.</p>
        </div>
        <div style={{ maxWidth: 800, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <BrainCognitiveDashboard />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳׳“׳“ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™', '׳”׳¢׳¨׳›׳× ׳™׳›׳•׳׳•׳× ׳׳•׳—׳™׳•׳× ׳›׳•׳׳׳×.', CognitiveScore)}
          {gridItem('׳¡׳™׳›׳•׳ ׳™׳•׳׳™', '׳¡׳™׳›׳•׳ ׳”׳₪׳¢׳™׳׳•׳× ׳”׳׳•׳—׳™׳× ׳©׳׳ ׳”׳™׳•׳.', DailyBrainSummary)}
          {gridItem('׳¢׳¥ ׳׳™׳•׳׳ ׳•׳™׳•׳×', '׳”׳×׳§׳“׳׳•׳× ׳‘׳׳™׳׳•׳¦׳™ ׳”׳׳•׳— ׳”׳©׳•׳ ׳™׳.', BrainSkillTree)}
          {gridItem('׳׳₪׳× ׳₪׳¢׳™׳׳•׳×', '׳׳™׳–׳” ׳׳–׳•׳¨׳™׳ ׳‘׳׳•׳— ׳₪׳¢׳™׳׳™׳ ׳¢׳›׳©׳™׳•.', BrainActivityMap)}
        </div>
      </section>

      {/* MEMORY SCIENCE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳“׳¢ ׳”׳–׳™׳›׳¨׳•׳</div>
          <h2 className="section-headline">׳׳™׳ ׳–׳™׳›׳¨׳•׳ ׳¢׳•׳‘׳“</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳× ׳”׳׳•׳“׳׳™׳ ׳”׳׳“׳¢׳™׳™׳ ׳©׳ ׳–׳™׳›׳¨׳•׳, ׳׳׳™׳“׳” ׳•׳©׳›׳—׳”.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳¦\'׳׳ ׳§׳™׳ ׳’', '׳§׳‘׳¥ ׳׳™׳“׳¢ ׳׳§׳‘׳•׳¦׳•׳× ׳§׳˜׳ ׳•׳×.', BrainChunking)}
          {gridItem('׳—׳–׳¨׳•׳× ׳׳¨׳•׳•׳—׳•׳×', '׳—׳–׳•׳¨ ׳‘׳₪׳¨׳§׳™ ׳–׳׳ ׳’׳“׳׳™׳.', BrainSpacedRepetition)}
          {gridItem('׳׳׳™׳“׳” ׳׳©׳•׳׳‘׳×', '׳¢׳¨׳‘׳‘ ׳ ׳•׳©׳׳™׳ ׳׳—׳™׳–׳•׳§.', BrainInterleaving)}
          {gridItem('׳×׳¨׳’׳•׳ ׳©׳׳™׳₪׳”', '׳‘׳“׳•׳§ ׳׳× ׳”׳–׳™׳›׳¨׳•׳ ׳©׳׳.', BrainRetrievalPractice)}
          {gridItem('׳¢׳§׳•׳׳× ׳©׳›׳—׳”', '׳”׳‘׳ ׳׳™׳ ׳”׳׳•׳— ׳©׳•׳›׳—.', BrainEbbinghausForgetting)}
          {gridItem('׳¨׳׳•׳× ׳¢׳™׳‘׳•׳“', '׳¢׳•׳׳§ ׳”׳¢׳™׳‘׳•׳“ ׳׳©׳₪׳™׳¢ ׳¢׳ ׳”׳–׳™׳›׳¨׳•׳.', BrainLevelsOfProcessing)}
          {gridItem('׳׳₪׳§׳˜ ׳”׳‘׳“׳™׳§׳”', '׳‘׳“׳™׳§׳” ׳¢׳¦׳׳™׳× ׳׳—׳–׳§׳× ׳–׳™׳›׳¨׳•׳.', BrainTestingEffect)}
          {gridItem('׳׳•׳“׳ ׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”', '׳”׳‘׳ ׳׳× ׳”׳׳•׳“׳ ׳”׳׳“׳¢׳™.', BrainWorkingMemoryModel)}
          {gridItem('׳§׳™׳‘׳•׳׳× ׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”', '׳›׳׳” ׳”׳׳•׳— ׳™׳›׳•׳ ׳׳”׳—׳–׳™׳§ ׳‘׳‘׳×-׳׳—׳×.', BrainWorkingMemoryCapacity)}
          {gridItem('LTP ג€” ׳—׳™׳–׳•׳§ ׳¡׳™׳ ׳₪׳˜׳™', '׳”׳‘׳¡׳™׳¡ ׳”׳‘׳™׳•׳׳•׳’׳™ ׳©׳ ׳–׳™׳›׳¨׳•׳.', BrainLongTermPotentiation)}
          {gridItem('׳׳™׳¦׳•׳§ ׳–׳™׳›׳¨׳•׳', '׳׳™׳ ׳–׳™׳›׳¨׳•׳ ׳¢׳•׳‘׳¨ ׳׳§׳¦׳¨ ׳׳˜׳•׳•׳— ׳׳¨׳•׳.', BrainMemoryConsolidation)}
          {gridItem('׳¡׳•׳’׳™ ׳–׳™׳›׳¨׳•׳ ׳׳₪׳•׳¨׳˜׳™׳', '׳”׳‘׳ ׳׳× ׳›׳ ׳¡׳•׳’׳™ ׳”׳–׳™׳›׳¨׳•׳.', BrainMemoryTypesDetailed)}
        </div>
      </section>

      {/* COGNITIVE BIASES & EFFECTS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳”׳˜׳™׳•׳× ׳•׳׳₪׳§׳˜׳™׳</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳₪׳¢׳׳™׳ ׳׳˜׳¢׳” ׳׳•׳×׳</h2>
          <p className="section-lead">׳׳׳“ ׳׳–׳”׳•׳× ׳”׳˜׳™׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳•׳× ׳•׳׳₪׳§׳˜׳™׳ ׳₪׳¡׳™׳›׳•׳׳•׳’׳™׳™׳ ׳©׳׳©׳₪׳™׳¢׳™׳ ׳¢׳ ׳”׳—׳׳˜׳•׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳׳₪׳§׳˜ ׳”׳¢׳•׳’׳', '׳׳™׳ ׳”׳׳¡׳₪׳¨ ׳”׳¨׳׳©׳•׳ ׳׳©׳₪׳™׳¢ ׳¢׳׳™׳.', BrainAnchoringEffect)}
          {gridItem('׳׳₪׳§׳˜ ׳₪׳׳¦׳‘׳•', '׳”׳›׳•׳— ׳©׳ ׳”׳׳׳•׳ ׳” ׳‘׳¨׳™׳₪׳•׳™.', BrainPlaceboEffect)}
          {gridItem('׳”׳˜׳¢׳™׳™׳× ׳¢׳׳•׳× ׳©׳§׳•׳¢׳”', '׳׳׳” ׳׳×׳” ׳׳׳©׳™׳ ׳׳“׳—׳•׳×.', BrainSunkCostFallacy)}
          {gridItem('׳“׳™׳¡׳•׳ ׳ ׳¡ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™', '׳׳×׳— ׳‘׳™׳ ׳׳׳•׳ ׳•׳× ׳•׳׳¢׳©׳™׳.', BrainCognitiveDissonance)}
          {gridItem('׳׳₪׳§׳˜ ׳“׳ ׳™׳ ׳’-׳§׳¨׳•׳’׳¨', '׳”׳‘׳׳×׳™-׳‘׳§׳™׳׳™׳ ׳‘׳˜׳•׳—׳™׳ ׳׳“׳™.', BrainDunningKruger)}
          {gridItem('׳”׳¢׳‘׳¨׳× ׳׳׳™׳“׳”', '׳›׳™׳©׳•׳¨׳™׳ ׳©׳¢׳•׳‘׳¨׳™׳ ׳‘׳™׳ ׳×׳—׳•׳׳™׳.', BrainTransferLearning)}
          {gridItem('׳”׳§׳׳” ׳—׳‘׳¨׳×׳™׳×', '׳׳׳” ׳׳ ׳—׳ ׳• ׳׳×׳₪׳§׳“׳™׳ ׳˜׳•׳‘ ׳™׳•׳×׳¨ ׳¢׳ ׳§׳”׳.', BrainSocialFacilitation)}
          {gridItem('׳׳•׳— ׳—׳‘׳¨׳×׳™', '׳”׳׳•׳— ׳׳•׳×׳׳ ׳׳—׳‘׳¨׳”.', BrainSocialBrain)}
          {gridItem('׳׳₪׳§׳˜ ׳₪׳™׳’׳׳׳™׳•׳', '׳¦׳™׳₪׳™׳•׳× ׳™׳•׳¦׳¨׳•׳× ׳׳¦׳™׳׳•׳×.', BrainPygmalionEffect)}
          {gridItem('׳¨׳’׳•׳׳¦׳™׳” ׳¨׳’׳©׳™׳×', '׳׳™׳ ׳”׳׳•׳— ׳׳•׳•׳¡׳× ׳¨׳’׳©׳•׳×.', BrainEmotionalRegulation)}
          {gridItem('׳׳¦׳‘ ׳–׳¨׳™׳׳”', '׳”׳׳•׳— ׳‘׳–׳¨׳™׳׳” ׳׳׳׳”.', BrainFlowState)}
          {gridItem('׳™׳¦׳™׳¨׳×׳™׳•׳× ׳ ׳•׳™׳¨׳•׳׳•׳’׳™׳×', '׳”׳׳•׳— ׳”׳™׳•׳¦׳¨.', BrainCreativityNeuroscience)}
          {gridItem('׳׳•׳“׳׳™׳ ׳§׳‘׳׳× ׳”׳—׳׳˜׳•׳×', '׳׳™׳ ׳”׳׳•׳— ׳׳—׳׳™׳˜.', BrainDecisionMakingModels)}
          {gridItem('׳׳₪׳§׳˜ ׳¦׳™׳™׳’׳¨׳ ׳™׳§', '׳׳©׳™׳׳•׳× ׳©׳׳ ׳”׳•׳©׳׳׳• ׳ ׳©׳׳¨׳•׳× ׳‘׳–׳™׳›׳¨׳•׳.', BrainZeigarnikEffect)}
          {gridItem('׳×׳ ׳׳™ ׳₪׳—׳“', '׳׳™׳ ׳”׳׳•׳— ׳׳•׳׳“ ׳₪׳—׳“.', BrainFearConditioning)}
          {gridItem('׳׳₪׳™׳’׳ ׳˜׳™׳§׳”', '׳”׳¡׳‘׳™׳‘׳” ׳׳©׳₪׳™׳¢׳” ׳¢׳ ׳”׳’׳ ׳™׳.', BrainEpigenetics)}
        </div>
      </section>

      {/* BODY-MIND CONNECTION */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳—׳™׳‘׳•׳¨ ׳’׳•׳£-׳׳•׳—</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳•׳”׳’׳•׳£ ׳”׳ ׳׳—׳“</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳× ׳”׳§׳©׳¨ ׳‘׳™׳ ׳׳¢׳™׳™׳, ׳§׳¦׳‘ ׳™׳•׳׳™, ׳—׳•׳©׳™׳ ׳•׳×׳₪׳™׳©׳” ׳₪׳ ׳™׳׳™׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳¦׳™׳¨ ׳”׳׳¢׳™׳™׳-׳׳•׳—', '׳”׳§׳©׳¨ ׳‘׳™׳ ׳¢׳™׳›׳•׳ ׳•׳׳—׳©׳‘׳”.', BrainGutBrainAxis)}
          {gridItem('׳§׳¦׳‘ ׳™׳•׳׳™', '׳”׳©׳¢׳•׳ ׳”׳‘׳™׳•׳׳•׳’׳™ ׳©׳ ׳”׳׳•׳—.', BrainCircadianRhythm)}
          {gridItem('׳¡׳™׳ ׳¡׳×׳–׳™׳”', '׳›׳©׳”׳—׳•׳©׳™׳ ׳׳×׳¢׳¨׳‘׳‘׳™׳.', BrainSynesthesia)}
          {gridItem('׳׳™׳ ׳˜׳¨׳•׳¡׳₪׳¦׳™׳”', '׳”׳™׳›׳•׳׳× ׳׳—׳•׳© ׳׳× ׳”׳’׳•׳£ ׳׳‘׳₪׳ ׳™׳.', BrainInteroception)}
          {gridItem('׳“׳׳™׳•׳ ׳—׳–׳•׳×׳™', '׳”׳›׳•׳— ׳©׳ ׳”׳“׳׳™׳•׳ ׳”׳׳ ׳˜׳׳™.', BrainVisualImagery)}
          {gridItem('׳׳•׳— ׳•׳׳•׳–׳™׳§׳”', '׳׳™׳ ׳׳•׳–׳™׳§׳” ׳׳©׳₪׳™׳¢׳” ׳¢׳ ׳”׳׳•׳—.', BrainMusicBrain)}
          {gridItem('׳”׳©׳₪׳¢׳× ׳׳™׳׳•׳ ׳¢׳ ׳”׳׳•׳—', '׳׳™׳ ׳¡׳₪׳•׳¨׳˜ ׳׳©׳ ׳” ׳׳× ׳”׳׳•׳—.', BrainExerciseBrainEffects)}
          {gridItem('׳©׳™׳ ׳•׳™׳™׳ ׳׳“׳™׳˜׳¦׳™׳”', '׳׳™׳ ׳׳“׳™׳˜׳¦׳™׳” ׳׳©׳ ׳” ׳׳× ׳”׳׳•׳—.', BrainMeditationBrainChanges)}
        </div>
      </section>

      {/* DEVELOPMENT */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳”׳×׳₪׳×׳—׳•׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳©׳×׳ ׳” ׳׳׳•׳¨׳ ׳”׳—׳™׳™׳</h2>
          <p className="section-lead">׳¦׳׳™׳—׳” ׳׳ ׳˜׳׳™׳×, ׳”׳×׳₪׳×׳—׳•׳× ׳™׳׳“׳™׳ ׳•׳׳•׳— ׳’׳׳™׳© ג€” ׳׳׳™׳“׳” ׳›׳ ׳”׳—׳™׳™׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {gridItem('׳’׳™׳©׳× ׳¦׳׳™׳—׳”', '׳׳׳ ׳׳× ׳”׳׳׳•׳ ׳” ׳‘׳™׳›׳•׳׳× ׳׳”׳©׳×׳ ׳•׳×.', BrainGrowthMindset)}
          {gridItem('׳”׳×׳₪׳×׳—׳•׳× ׳™׳׳“׳™׳', '׳׳™׳ ׳”׳׳•׳— ׳׳×׳₪׳×׳— ׳‘׳’׳™׳ ׳¦׳¢׳™׳¨.', BrainChildDevelopment)}
          {gridItem('׳×׳₪׳§׳•׳“ ׳”׳׳•׳— ׳”׳§׳˜׳', '׳”׳¦׳¨׳‘׳׳•׳ ׳•׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳”.', BrainCerebellumFunction)}
          {gridItem('׳×׳₪׳§׳™׳“ ׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', '׳׳¨׳›׳– ׳”׳–׳™׳›׳¨׳•׳ ׳•׳”׳׳׳™׳“׳”.', BrainHippocampusRole)}
        </div>
      </section>

      {/* BRAIN BY NUMBERS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(99,102,241,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳¡׳₪׳¨׳™׳</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳‘׳׳¡׳₪׳¨׳™׳</h2>
          <p className="section-lead">׳¢׳•׳‘׳“׳•׳× ׳׳“׳”׳™׳׳•׳× ׳¢׳ ׳”׳׳›׳•׳ ׳” ׳”׳׳•׳¨׳›׳‘׳× ׳‘׳™׳•׳×׳¨ ׳‘׳™׳§׳•׳ ג€” ׳”׳׳•׳— ׳©׳׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16, textAlign: 'center' }}>
              <div style={{ fontSize: 36, fontWeight: 800, color: 'var(--primary)', marginBottom: 8 }}>86B</div>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳‘׳׳•׳— ׳”׳׳ ׳•׳©׳™</p>
            </div>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16, textAlign: 'center' }}>
              <div style={{ fontSize: 36, fontWeight: 800, color: 'var(--primary)', marginBottom: 8 }}>100T</div>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳—׳™׳‘׳•׳¨׳™׳ ׳¡׳™׳ ׳₪׳˜׳™׳™׳</p>
            </div>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16, textAlign: 'center' }}>
              <div style={{ fontSize: 36, fontWeight: 800, color: 'var(--primary)', marginBottom: 8 }}>20%</div>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳׳”׳׳ ׳¨׳’׳™׳” ׳”׳›׳•׳׳׳× ׳©׳ ׳”׳’׳•׳£</p>
            </div>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16, textAlign: 'center' }}>
              <div style={{ fontSize: 36, fontWeight: 800, color: 'var(--primary)', marginBottom: 8 }}>120k</div>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳©׳ ׳•׳× ׳׳•׳¨ ׳©׳ ׳׳™׳“׳¢ ׳׳—׳¡׳•׳</p>
            </div>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16, textAlign: 'center' }}>
              <div style={{ fontSize: 36, fontWeight: 800, color: 'var(--primary)', marginBottom: 8 }}>268</div>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳׳™׳™׳ ׳©׳¢׳” ג€” ׳׳”׳™׳¨׳•׳× ׳׳•׳×׳•׳×</p>
            </div>
            <div className="card glass-card" style={{ padding: 24, borderRadius: 16, textAlign: 'center' }}>
              <div style={{ fontSize: 36, fontWeight: 800, color: 'var(--primary)', marginBottom: 8 }}>75%</div>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳׳™׳ ג€” ׳”׳׳•׳— ׳”׳•׳ ׳׳™׳!</p>
            </div>
          </div>
        </div>
      </section>

      {/* NEUROSCIENCE TIMELINE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(99,102,241,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳¦׳™׳¨ ׳–׳׳</div>
          <h2 className="section-headline">׳’׳™׳׳•׳™׳™׳ ׳©׳” changed ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">׳׳™׳ ׳”׳’׳¢׳ ׳• ׳׳”׳‘׳ ׳” ׳©׳ ׳”׳™׳•׳ ג€” ׳׳”׳×׳™׳׳•׳¨׳™׳” ׳•׳¢׳“ ׳׳“׳™׳׳•׳× ׳׳•׳—׳™ ׳—׳™.</p>
        </div>
        <div style={{ maxWidth: 800, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {labSection83.map((event) => (
            <div key={event.year} className="card hover-lift" style={{ display: 'flex', gap: 20, padding: 20, borderRadius: 12, marginBottom: 12, alignItems: 'flex-start' }}>
              <div style={{ minWidth: 80, fontSize: 18, fontWeight: 800, color: 'var(--primary)' }}>{event.year}</div>
              <div>
                <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{event.title}</h4>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{event.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MYTHS VS FACTS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳׳™׳×׳•׳× ׳•׳׳™׳×׳•׳¡׳™׳</div>
          <h2 className="section-headline">׳׳” ׳ ׳›׳•׳ ׳•׳׳” ׳׳?</h2>
          <p className="section-lead">׳”׳₪׳¨׳™׳¢׳• ׳׳ ׳׳™׳×׳•׳¡׳™׳ ׳¢׳ ׳”׳׳•׳—? ׳”׳ ׳” ׳”׳׳׳×.</p>
        </div>
        <div style={{ maxWidth: 800, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {labSection84.map((item) => (
            <div key={item.myth} className="card hover-lift" style={{ display: 'flex', gap: 16, padding: 20, borderRadius: 12, marginBottom: 12, alignItems: 'center' }}>
              <div style={{ fontSize: 24 }}>{item.icon}</div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 4, textDecoration: item.icon === 'ג' ? 'line-through' : 'none', opacity: item.icon === 'ג' ? 0.7 : 1 }}>{item.myth}</p>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{item.fact}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(99,102,241,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳©׳׳׳•׳× ׳ ׳₪׳•׳¦׳•׳×</div>
          <h2 className="section-headline">׳׳” ׳×׳׳™׳“ ׳¨׳¦׳™׳× ׳׳“׳¢׳× ׳¢׳ ׳”׳׳•׳—</h2>
          <p className="section-lead">׳×׳©׳•׳‘׳•׳× ׳׳©׳׳׳•׳× ׳”׳ ׳₪׳•׳¦׳•׳× ׳‘׳™׳•׳×׳¨ ׳¢׳ ׳”׳׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 800, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {labSection85.map((item) => (
            <div key={item.q} className="card hover-lift" style={{ padding: 20, borderRadius: 12, marginBottom: 12 }}>
              <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6, color: 'var(--primary)' }}>{item.q}</h4>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AMAZING FACTS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¢׳•׳‘׳“׳•׳× ׳׳“׳”׳™׳׳•׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ג€” ׳¢׳•׳“ ׳™׳•׳×׳¨ ׳׳“׳”׳™׳ ׳׳׳” ׳©׳—׳©׳‘׳×</h2>
          <p className="section-lead">׳¢׳•׳‘׳“׳•׳× ׳©׳™׳”׳₪׳›׳• ׳׳× ׳”׳“׳¨׳ ׳©׳‘׳” ׳׳×׳” ׳×׳•׳₪׳¡ ׳׳× ׳”׳׳•׳— ׳©׳׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection86.map((item) => (
              <div key={item.fact} className="card glass-card" style={{ padding: 20, borderRadius: 16, textAlign: 'center' }}>
                <div style={{ fontSize: 32, marginBottom: 12 }}>{item.icon}</div>
                <p style={{ fontSize: 14, lineHeight: 1.7 }}>{item.fact}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAIN EVOLUTION */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(20,184,166,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳‘׳•׳׳•׳¦׳™׳”</div>
          <h2 className="section-headline">׳׳™׳ ׳”׳׳•׳— ׳”׳×׳₪׳×׳—</h2>
          <p className="section-lead">׳׳¡׳¢ ׳©׳ 500 ׳׳™׳׳™׳•׳ ׳©׳ ׳” ג€” ׳׳”׳×׳ ׳¢׳¦׳‘ ׳׳—׳“ ׳׳׳•׳— ׳׳ ׳•׳©׳™.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {labSection87.map((item) => (
            <div key={item.era} className="card hover-lift" style={{ display: 'flex', alignItems: 'center', gap: 20, padding: 18, borderRadius: 12, marginBottom: 10 }}>
              <div style={{ minWidth: 110, fontSize: 13, fontWeight: 700, color: 'var(--primary)', textAlign: 'right' }}>{item.era}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{item.event}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FUTURE NEUROSCIENCE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¢׳×׳™׳“</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳‘׳¢׳©׳•׳¨׳™׳ ׳”׳§׳¨׳•׳‘׳™׳</h2>
          <p className="section-lead">׳׳” ׳׳“׳¢׳ ׳™ ׳”׳׳•׳— ׳—׳•׳–׳™׳ ׳׳¢׳©׳•׳¨ ׳”׳§׳¨׳•׳‘.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection88.map((item) => (
              <div key={item.title} className="card glass-card" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.title}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 10 }}>{item.desc}</p>
                <div style={{ fontSize: 12, padding: '4px 10px', borderRadius: 12, background: 'rgba(99,102,241,0.15)', color: '#6366f1', display: 'inline-block', fontWeight: 600 }}>{item.timeline}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOBEL PRIZES IN NEUROSCIENCE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳₪׳¨׳¡׳™ ׳ ׳•׳‘׳</div>
          <h2 className="section-headline">׳’׳™׳׳•׳™׳™׳ ׳©׳©׳™׳ ׳• ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">׳₪׳¨׳¡׳™ ׳ ׳•׳‘׳ ׳׳¨׳₪׳•׳׳”/׳₪׳™׳–׳™׳•׳׳•׳’׳™׳” ׳©׳”׳§׳™׳₪׳• ׳׳× ׳”׳׳•׳— ׳•׳”׳¢׳¦׳‘׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {labSection44.map((item) => (
            <div key={item.year} className="card hover-lift" style={{ display: 'flex', alignItems: 'center', gap: 20, padding: 18, borderRadius: 12, marginBottom: 10 }}>
              <div style={{ fontSize: 28 }}>{item.icon}</div>
              <div style={{ minWidth: 60, fontSize: 14, fontWeight: 700, color: 'var(--primary)' }}>{item.year}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 2 }}>{item.winners}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{item.discovery}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAMOUS NEUROSCIENTISTS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳“׳¢׳ ׳™ ׳׳•׳— ׳׳₪׳•׳¨׳¡׳׳™׳</div>
          <h2 className="section-headline">׳¢׳ ׳§׳™׳ ׳©׳¢׳ ׳›׳×׳₪׳™׳”׳ ׳¢׳•׳׳“׳™׳</h2>
          <p className="section-lead">׳‘׳ ׳™ ׳׳“׳ ׳©׳”׳×׳׳—׳• ׳‘׳׳₪׳×׳•׳¨ ׳׳× ׳”׳×׳¢׳׳•׳׳” ׳”׳’׳“׳•׳׳” ׳‘׳™׳•׳×׳¨ ג€” ׳”׳׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection89.map((person) => (
              <div key={person.name} className="card glass-card" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 4 }}>{person.born}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{person.name}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{person.contrib}</p>
                <p style={{ fontSize: 13, fontStyle: 'italic', lineHeight: 1.5 }}>"{person.quote.replaceAll('"', '')}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAIN DISORDERS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(239,68,68,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳—׳׳•׳× ׳׳•׳—</div>
          <h2 className="section-headline">׳›׳©׳”׳׳•׳— ׳׳×׳§׳׳§׳</h2>
          <p className="section-lead">׳¡׳§׳™׳¨׳” ׳©׳ ׳׳—׳׳•׳× ׳׳•׳— ׳ ׳₪׳•׳¦׳•׳× ג€” ׳׳” ׳§׳•׳¨׳”, ׳׳׳™, ׳•׳׳™׳ ׳׳×׳׳•׳“׳“׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection90.map((d) => (
              <div key={d.name} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{d.name}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{d.what}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 600 }}>{d.stats}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARATIVE BRAINS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳•׳—׳™׳ ׳‘׳”׳©׳•׳•׳׳”</div>
          <h2 className="section-headline">׳”׳׳ ׳’׳•׳“׳ ׳§׳•׳‘׳¢?</h2>
          <p className="section-lead">׳”׳©׳•׳•׳׳× ׳׳•׳—׳•׳× ׳‘׳™׳ ׳׳™׳ ׳™׳ ג€” ׳׳” ׳”׳”׳‘׳“׳ ׳•׳׳׳” ׳–׳” ׳׳©׳ ׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
            {labSection91.map((b) => (
              <div key={b.species} className="card glass-card" style={{ padding: 16, borderRadius: 16, textAlign: 'center' }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{b.species}</h3>
                <div style={{ fontSize: 13, color: 'var(--primary)', fontWeight: 600, marginBottom: 4 }}>{b.weight}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 4 }}>{b.neurons}</div>
                <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginBottom: 8 }}>׳™׳—׳¡: {b.ratio}</div>
                <p style={{ fontSize: 12, lineHeight: 1.5 }}>{b.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEUROETHICS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(236,72,153,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳ ׳•׳™׳¨׳•׳׳×׳™׳§׳”</div>
          <h2 className="section-headline">׳”׳׳•׳— ג€” ׳׳™׳₪׳” ׳ ׳’׳׳¨ ׳”׳׳“׳¢ ׳•׳׳×׳—׳™׳ ׳”׳׳•׳¡׳¨?</h2>
          <p className="section-lead">׳©׳׳׳•׳× ׳׳×׳™׳•׳× ׳©׳ ׳¢׳©׳•׳× ׳“׳—׳•׳₪׳•׳× ׳™׳•׳×׳¨ ׳›׳›׳ ׳©׳”׳׳“׳¢ ׳׳×׳§׳“׳.</p>
        </div>
        <div style={{ maxWidth: 800, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {labSection45.map((item) => (
            <div key={item.q} className="card hover-lift" style={{ padding: 20, borderRadius: 12, marginBottom: 12 }}>
              <h4 style={{ fontSize: 15, fontWeight: 700, color: 'var(--primary)', marginBottom: 6 }}>{item.q}</h4>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BRAIN IMAGING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳“׳™׳׳•׳× ׳׳•׳—׳™</div>
          <h2 className="section-headline">׳׳™׳ ׳¨׳•׳׳™׳ ׳׳× ׳”׳׳•׳—?</h2>
          <p className="section-lead">׳˜׳›׳ ׳™׳§׳•׳× ׳“׳™׳׳•׳× ׳©׳׳׳₪׳©׳¨׳•׳× ׳”׳¦׳¦׳” ׳׳×׳•׳ ׳”׳§׳•׳₪׳¡׳” ׳”׳©׳—׳•׳¨׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection92.map((tech) => (
              <div key={tech.name} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>{tech.name}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{tech.what}</p>
                <div style={{ fontSize: 12, color: '#22c55e', marginBottom: 4 }}>ג… {tech.pros}</div>
                <div style={{ fontSize: 12, color: '#ef4444' }}>ג {tech.cons}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SLEEP STAGES & MEMORY */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(99,102,241,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳©׳׳‘׳™ ׳©׳™׳ ׳” ׳•׳–׳™׳›׳¨׳•׳</div>
          <h2 className="section-headline">׳׳” ׳§׳•׳¨׳” ׳‘׳©׳™׳ ׳”?</h2>
          <p className="section-lead">׳”׳׳•׳— ׳׳ "׳ ׳›׳‘׳”" ׳‘׳©׳™׳ ׳” ג€” ׳”׳•׳ ׳¢׳•׳‘׳“ ׳©׳׳¨׳•׳× ׳׳™׳׳” ׳¢׳ ׳”׳–׳™׳›׳¨׳•׳ ׳•׳× ׳©׳׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {labSection93.map((s) => (
            <div key={s.stage} className="card hover-lift" style={{ padding: 20, borderRadius: 12, marginBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                <div style={{ minWidth: 110, fontSize: 14, fontWeight: 700, color: 'var(--primary)' }}>{s.stage}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{s.time}</div>
              </div>
              <p style={{ fontSize: 14, marginBottom: 4 }}>{s.what}</p>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>נ§  {s.brain}</p>
            </div>
          ))}
          <div className="card glass-card" style={{ padding: 20, borderRadius: 16, marginTop: 16 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>נ’¡ ׳׳—׳–׳•׳¨ ׳׳™׳׳” ׳˜׳™׳₪׳•׳¡׳™ (8 ׳©׳¢׳•׳×)</h3>
            <p style={{ fontSize: 13, lineHeight: 1.7 }}>
              N1 ג†’ N2 ג†’ N3 ג†’ N2 ג†’ REM ג†’ ׳—׳•׳–׳¨ ׳¢׳ ׳¢׳¦׳׳• ׳›׳ 90 ׳“׳§׳•׳×. 4-6 ׳׳—׳–׳•׳¨׳™׳ ׳‘׳׳™׳׳”.
              N3 (׳¢׳׳•׳§) ׳¨׳•׳‘׳• ׳‘׳—׳¦׳™ ׳”׳¨׳׳©׳•׳. REM ׳¨׳•׳‘׳• ׳‘׳—׳¦׳™ ׳”׳©׳ ׳™.
              ׳”׳×׳¢׳•׳¨׳¨׳•׳× ׳‘׳׳׳¦׳¢ REM = groggy. ׳”׳×׳¢׳•׳¨׳¨׳•׳× ׳‘׳¡׳•׳£ ׳׳—׳–׳•׳¨ = ׳¨׳¢׳ ׳•׳.
            </p>
          </div>
        </div>
      </section>

      {/* LANGUAGE & THOUGHT */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳©׳₪׳” ׳•׳—׳©׳™׳‘׳”</div>
          <h2 className="section-headline">׳”׳©׳₪׳” ׳©׳׳ ׳׳¢׳¦׳‘׳× ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">Sapir-Whorf ׳‘׳”׳§׳˜׳ ׳” ג€” ׳׳™׳ ׳”׳׳™׳׳™׳ ׳©׳׳ ׳—׳ ׳• ׳׳©׳×׳׳©׳™׳ ׳‘׳”׳ ׳׳©׳₪׳™׳¢׳•׳× ׳¢׳ ׳”׳×׳₪׳™׳¡׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection46.map((item) => (
              <div key={item.concept} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.concept}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONSCIOUSNESS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(139,92,246,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳×׳•׳“׳¢׳”</div>
          <h2 className="section-headline">׳”׳‘׳¢׳™׳” ׳”׳§׳©׳” ׳©׳ ׳”׳×׳•׳“׳¢׳”</h2>
          <p className="section-lead">׳׳™׳ ׳—׳•׳׳¨ ׳‘׳™׳•׳׳•׳’׳™ ׳׳™׳™׳¦׳¨ ׳—׳•׳•׳™׳” ׳¡׳•׳‘׳™׳™׳§׳˜׳™׳‘׳™׳×? ׳–׳• ׳׳—׳× ׳”׳×׳¢׳׳•׳׳•׳× ׳”׳’׳“׳•׳׳•׳× ׳‘׳׳“׳¢.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection94.map((t) => (
              <div key={t.theory} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{t.icon}</div>
                <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{t.theory}</h3>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 8 }}>{t.who}</div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEMORY & IDENTITY */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳–׳™׳›׳¨׳•׳ ׳•׳–׳”׳•׳×</div>
          <h2 className="section-headline">׳׳×׳” ׳”׳–׳™׳›׳¨׳•׳ ׳•׳× ׳©׳׳</h2>
          <p className="section-lead">׳׳™׳ ׳”׳–׳™׳›׳¨׳•׳ ׳‘׳•׳ ׳” ׳׳× ׳׳™ ׳©׳׳ ׳—׳ ׳• ג€” ׳•׳׳” ׳§׳•׳¨׳” ׳›׳©׳”׳•׳ ׳ ׳©׳‘׳¨.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection47.map((item) => (
              <div key={item.concept} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.concept}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEUROPLASTICITY MECHANISMS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(14,165,233,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳ ׳’׳ ׳•׳ ׳™ ׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×</div>
          <h2 className="section-headline">׳׳™׳ ׳”׳׳•׳— ׳‘׳׳׳× ׳׳©׳×׳ ׳”?</h2>
          <p className="section-lead">5 ׳׳ ׳’׳ ׳•׳ ׳™׳ ׳׳•׳׳§׳•׳׳¨׳™׳™׳ ׳©׳׳׳₪׳©׳¨׳™׳ ׳׳׳•׳— ׳׳”׳×׳׳•׳©׳©, ׳׳׳׳•׳“, ׳•׳׳”׳×׳—׳“׳©.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection48.map((item) => (
              <div key={item.mechanism} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>{item.mechanism}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.what}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ”¬ {item.how}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BCI DEEP DIVE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳׳©׳§׳™ ׳׳•׳—-׳׳—׳©׳‘</div>
          <h2 className="section-headline">BCI ג€” ׳”׳¢׳×׳™׳“ ׳›׳‘׳¨ ׳›׳׳</h2>
          <p className="section-lead">׳׳” Neuralink ׳¢׳•׳©׳™׳, ׳׳” ׳¢׳•׳‘׳“ ׳›׳‘׳¨ ׳”׳™׳•׳, ׳•׳׳” ׳¢׳•׳“ ׳‘׳“׳¨׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection49.map((item) => (
              <div key={item.tech} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>{item.tech}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: '#6366f1', fontWeight: 600 }}>{item.status}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI & THE BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(139,92,246,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳‘׳™׳ ׳” ׳׳׳׳›׳•׳×׳™׳× ׳•׳׳•׳—</div>
          <h2 className="section-headline">AI ׳₪׳•׳’׳© ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">׳׳™׳ AI ׳׳©׳ ׳” ׳׳× ׳”׳“׳¨׳ ׳©׳‘׳” ׳׳ ׳—׳ ׳• ׳—׳•׳©׳‘׳™׳, ׳׳•׳׳“׳™׳, ׳•׳׳‘׳™׳ ׳™׳ ׳׳× ׳”׳׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection50.map((item) => (
              <div key={item.topic} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.topic}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: '#6366f1', fontWeight: 600 }}>{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LUCID DREAMING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳—׳׳•׳׳•׳× ׳¦׳׳•׳׳™׳</div>
          <h2 className="section-headline">׳×׳•׳“׳¢׳” ׳‘׳×׳•׳ ׳”׳—׳׳•׳</h2>
          <p className="section-lead">׳”׳׳•׳— ׳¢׳¨ ׳‘׳×׳•׳ ׳”׳—׳׳•׳. ׳—׳׳•׳׳•׳× ׳¦׳׳•׳׳™׳ ׳׳׳₪׳©׳¨׳™׳ ׳×׳¨׳’׳•׳ ׳׳•׳—׳™ ׳׳׳™׳×׳™ ׳‘׳©׳™׳ ׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection1.map((item) => (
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

      {/* NEUROSCIENCE OF MUSIC */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(236,72,153,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳ ׳•׳™׳¨׳•׳׳•׳–׳™׳§׳”</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳¢׳ ׳׳•׳–׳™׳§׳”</h2>
          <p className="section-lead">׳׳׳” ׳׳•׳–׳™׳§׳” ׳׳¨׳’׳©׳× ׳׳•׳×׳ ׳•? ׳׳™׳ ׳”׳™׳ ׳׳©׳ ׳” ׳׳× ׳”׳׳•׳—? ׳”׳׳“׳¢ ׳׳׳—׳•׳¨׳™ ׳”׳¦׳׳™׳׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection2.map((item) => (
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

      {/* BCI ETHICS DEEP DIVE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳×׳™׳§׳× BCI</div>
          <h2 className="section-headline">׳›׳©׳”׳׳•׳— ׳׳—׳•׳‘׳¨ ׳׳¨׳©׳×</h2>
          <p className="section-lead">׳©׳׳׳•׳× ׳׳×׳™׳•׳× ׳©׳ ׳¢׳©׳•׳× ׳“׳—׳•׳₪׳•׳× ׳™׳•׳×׳¨ ׳›׳›׳ ׳©-BCI ׳׳×׳§׳“׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {labSection51.map((item) => (
            <div key={item.q} className="card hover-lift" style={{ padding: 20, borderRadius: 12, marginBottom: 12 }}>
              <h4 style={{ fontSize: 15, fontWeight: 700, color: 'var(--primary)', marginBottom: 6 }}>{item.q}</h4>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* MULTISENSORY INTEGRATION */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(20,184,166,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳©׳™׳׳•׳‘ ׳—׳•׳©׳™</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳©׳׳‘ ׳—׳•׳©׳™׳ ג€” ׳׳ ׳¨׳§ ׳׳¢׳‘׳“ ׳׳•׳×׳</h2>
          <p className="section-lead">׳”׳׳•׳— ׳׳ ׳¨׳•׳׳”, ׳©׳•׳׳¢, ׳׳• ׳׳¨׳’׳™׳© ׳‘׳ ׳₪׳¨׳“. ׳”׳•׳ ׳™׳•׳¦׳¨ ׳—׳•׳•׳™׳” ׳׳—׳× ׳׳©׳™׳׳•׳‘ ׳©׳ ׳›׳•׳׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection52.map((item) => (
              <div key={item.sense} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.sense}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAIN DEVELOPMENT */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳”׳×׳₪׳×׳—׳•׳× ׳”׳׳•׳—</div>
          <h2 className="section-headline">׳׳” ׳§׳•׳¨׳” ׳‘׳׳•׳— ׳׳׳•׳¨׳ ׳”׳—׳™׳™׳?</h2>
          <p className="section-lead">׳”׳׳•׳— ׳׳©׳×׳ ׳” ׳‘׳›׳ ׳©׳׳‘ ג€” ׳׳”׳¨׳—׳ ׳•׳¢׳“ ׳׳’׳™׳ ׳”׳–׳§׳ ׳”. ׳”׳ ׳” ׳׳” ׳§׳•׳¨׳” ׳‘׳›׳ ׳©׳׳‘.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {labSection53.map((item) => (
            <div key={item.stage} className="card hover-lift" style={{ padding: 20, borderRadius: 12, marginBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                <div style={{ fontSize: 24 }}>{item.icon}</div>
                <h4 style={{ fontSize: 15, fontWeight: 700, color: 'var(--primary)' }}>{item.stage}</h4>
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.6, marginBottom: 4 }}>{item.what}</p>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{item.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* THE CONNECTOME */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(168,85,247,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳”׳§׳•׳ ׳§׳˜׳•׳</div>
          <h2 className="section-headline">׳׳₪׳× ׳”׳—׳™׳‘׳•׳¨׳™׳ ׳”׳׳•׳—׳™׳×</h2>
          <p className="section-lead">׳”׳׳•׳— ׳”׳•׳ ׳׳ ׳¨׳§ ׳ ׳•׳™׳¨׳•׳ ׳™׳ ג€” ׳”׳•׳ ׳”׳—׳™׳‘׳•׳¨׳™׳ ׳‘׳™׳ ׳™׳”׳. ׳”׳§׳•׳ ׳§׳˜׳•׳ ׳”׳•׳ ׳”׳׳₪׳” ׳”׳׳׳׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection3.map((item) => (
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

      {/* NEUROTRANSMITTERS DEEP DIVE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨׳™׳</div>
          <h2 className="section-headline">׳”׳›׳™׳׳™׳§׳׳™׳ ׳©׳׳ ׳”׳׳™׳ ׳׳× ׳”׳×׳•׳“׳¢׳”</h2>
          <p className="section-lead">10 ׳׳•׳׳§׳•׳׳•׳× ׳§׳˜׳ ׳•׳× ׳©׳׳—׳׳™׳˜׳•׳× ׳׳ ׳׳×׳” ׳©׳׳—, ׳׳¨׳•׳›׳–, ׳¨׳¢׳‘, ׳׳• ׳™׳©׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
            {labSection54.map((item) => (
              <div key={item.nt} className="card hover-lift" style={{ padding: 16, borderRadius: 12, textAlign: 'center' }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>{item.icon}</div>
                <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{item.nt}</h3>
                <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 4 }}>{item.role}</p>
                <p style={{ fontSize: 11, color: 'var(--primary)' }}>{item.effect}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAIN ELECTRICITY */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳—׳©׳׳ ׳׳•׳—׳™</div>
          <h2 className="section-headline">׳”׳׳•׳— ג€” ׳׳›׳•׳ ׳× ׳—׳©׳׳ ׳‘׳™׳•׳׳•׳’׳™׳×</h2>
          <p className="section-lead">׳›׳ ׳׳—׳©׳‘׳”, ׳¨׳’׳©, ׳•׳–׳™׳›׳¨׳•׳ ׳”׳•׳ ׳׳•׳× ׳—׳©׳׳׳™. ׳”׳ ׳” ׳”׳׳“׳¢ ׳׳׳—׳•׳¨׳™ ׳”׳׳ ׳¨׳’׳™׳” ׳”׳׳•׳—׳™׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection55.map((item) => (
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

      {/* RARE BRAIN DISORDERS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳—׳׳•׳× ׳ ׳“׳™׳¨׳•׳×</div>
          <h2 className="section-headline">׳›׳©׳”׳׳•׳— ׳׳₪׳×׳™׳¢</h2>
          <p className="section-lead">׳׳—׳׳•׳× ׳ ׳“׳™׳¨׳•׳× ׳©׳׳׳׳“׳•׳× ׳׳•׳×׳ ׳• ׳¢׳ ׳”׳׳•׳— ׳™׳•׳×׳¨ ׳׳›׳ ׳׳—׳§׳¨ "׳ ׳•׳¨׳׳׳™".</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection56.map((item) => (
              <div key={item.disorder} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.disorder}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAIN EVOLUTION */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(139,92,246,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳‘׳•׳׳•׳¦׳™׳” ׳©׳ ׳”׳׳•׳—</div>
          <h2 className="section-headline">׳׳™׳ ׳”׳’׳¢׳ ׳• ׳׳׳•׳— ׳”׳–׳”?</h2>
          <p className="section-lead">׳׳•׳— ׳©׳ ׳“׳’ ׳׳©׳ ׳׳“׳ ג€” 500 ׳׳™׳׳™׳•׳ ׳©׳ ׳™׳ ׳©׳ ׳׳‘׳•׳׳•׳¦׳™׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {labSection57.map((item) => (
            <div key={item.stage} className="card hover-lift" style={{ padding: 20, borderRadius: 12, marginBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                <div style={{ fontSize: 24 }}>{item.icon}</div>
                <h4 style={{ fontSize: 15, fontWeight: 700, color: 'var(--primary)' }}>{item.stage}</h4>
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.6, marginBottom: 4 }}>{item.what}</p>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{item.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAMOUS EXPERIMENTS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳ ׳™׳¡׳•׳™׳™׳ ׳׳₪׳•׳¨׳¡׳׳™׳</div>
          <h2 className="section-headline">׳”׳ ׳™׳¡׳•׳™׳™׳ ׳©׳©׳™׳ ׳• ׳׳× ׳”׳”׳‘׳ ׳” ׳©׳׳ ׳•</h2>
          <p className="section-lead">10 ׳ ׳™׳¡׳•׳™׳™׳ ׳©׳©׳™׳ ׳• ׳׳× ׳׳” ׳©׳׳ ׳—׳ ׳• ׳™׳•׳“׳¢׳™׳ ׳¢׳ ׳”׳׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {labSection58.map((item) => (
            <div key={item.exp} className="card hover-lift" style={{ padding: 20, borderRadius: 12, marginBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                <div style={{ fontSize: 24 }}>{item.icon}</div>
                <h4 style={{ fontSize: 15, fontWeight: 700, color: 'var(--primary)' }}>{item.exp}</h4>
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.6, marginBottom: 4 }}>{item.desc}</p>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{item.impact}</p>
            </div>
          ))}
        </div>
      </section>

      {/* COMMON DISORDERS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(239,68,68,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳—׳׳•׳× ׳ ׳₪׳•׳¦׳•׳×</div>
          <h2 className="section-headline">׳›׳©׳”׳׳•׳— ׳׳×׳§׳׳§׳</h2>
          <p className="section-lead">׳¡׳§׳™׳¨׳” ׳©׳ ׳׳—׳׳•׳× ׳׳•׳—׳™׳•׳× ׳ ׳₪׳•׳¦׳•׳× ג€” ׳׳”׳’׳•׳¨׳׳™׳ ׳•׳¢׳“ ׳”׳˜׳™׳₪׳•׳׳™׳ ׳”׳׳•׳“׳¨׳ ׳™׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection59.map((item) => (
              <div key={item.disorder} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.disorder}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GLYMPHATIC SYSTEM */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳¢׳¨׳›׳× ׳”׳’׳׳™׳׳₪׳˜׳™׳×</div>
          <h2 className="section-headline">׳׳¢׳¨׳›׳× ׳”׳ ׳™׳§׳•׳™ ׳©׳ ׳”׳׳•׳—</h2>
          <p className="section-lead">׳’׳™׳׳•׳™ ׳׳”׳₪׳›׳ ׳™: ׳׳׳•׳— ׳™׳© ׳׳¢׳¨׳›׳× ׳ ׳™׳§׳•׳™ ׳׳©׳׳”. ׳”׳™׳ ׳₪׳•׳¢׳׳× ׳‘׳¢׳™׳§׳¨ ׳‘׳©׳™׳ ׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection4.map((item) => (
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

      {/* BRAIN MYTHS BUSTED */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳™׳×׳•׳¡׳™׳ ׳׳•׳₪׳¨׳›׳™׳</div>
          <h2 className="section-headline">׳׳” ׳©׳—׳•׳©׳‘׳™׳ ג€” ׳•׳–׳” ׳׳ ׳ ׳›׳•׳</h2>
          <p className="section-lead">׳׳™׳×׳•׳¡׳™׳ ׳ ׳₪׳•׳¦׳™׳ ׳¢׳ ׳”׳׳•׳— ׳©׳ ׳©׳׳¢׳• ׳”׳’׳™׳•׳ ׳™׳™׳ ג€” ׳׳‘׳ ׳”׳׳“׳¢ ׳׳•׳׳¨ ׳׳—׳¨׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          {labSection5.map((item) => (
            <div key={item.myth} className="card hover-lift" style={{ padding: 20, borderRadius: 12, marginBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                <div style={{ fontSize: 24 }}>{item.icon}</div>
                <div>
                  <h4 style={{ fontSize: 14, fontWeight: 700, color: '#ef4444', textDecoration: 'line-through', marginBottom: 2 }}>{item.myth}</h4>
                  <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--primary)' }}>{item.fact}</p>
                </div>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{item.brain}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FUTURE OF NEUROSCIENCE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¢׳×׳™׳“ ׳”׳ ׳•׳™׳¨׳•׳׳“׳¢</div>
          <h2 className="section-headline">׳׳׳ ׳”׳׳•׳— ׳”׳•׳׳?</h2>
          <p className="section-lead">׳˜׳›׳ ׳•׳׳•׳’׳™׳•׳× ׳—׳“׳©׳•׳× ׳©׳¢׳•׳׳“׳•׳× ׳׳©׳ ׳•׳× ׳׳× ׳׳” ׳©׳׳ ׳—׳ ׳• ׳™׳•׳“׳¢׳™׳ ג€” ׳•׳׳” ׳©׳׳ ׳—׳ ׳• ׳™׳›׳•׳׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection60.map((item) => (
              <div key={item.tech} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.tech}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAIN IMAGING TECHNOLOGIES */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(168,85,247,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳˜׳›׳ ׳•׳׳•׳’׳™׳•׳× ׳”׳“׳׳™׳”</div>
          <h2 className="section-headline">׳׳™׳ ׳¨׳•׳׳™׳ ׳׳× ׳”׳׳•׳—?</h2>
          <p className="section-lead">6 ׳˜׳›׳ ׳•׳׳•׳’׳™׳•׳× ׳©׳׳׳₪׳©׳¨׳•׳× ׳׳ ׳• ׳׳”׳¦׳™׳¥ ׳₪׳ ׳™׳׳” ג€” ׳׳׳ ׳ ׳™׳×׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection61.map((item) => (
              <div key={item.tech} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.tech}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEUROPLASTICITY MECHANISMS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳ ׳’׳ ׳•׳ ׳™ ׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×</div>
          <h2 className="section-headline">׳׳™׳ ׳”׳׳•׳— ׳‘׳׳׳× ׳׳©׳×׳ ׳”?</h2>
          <p className="section-lead">6 ׳׳ ׳’׳ ׳•׳ ׳™׳ ׳׳•׳׳§׳•׳׳¨׳™׳™׳ ׳©׳׳׳₪׳©׳¨׳™׳ ׳׳׳•׳— ׳׳”׳©׳×׳ ׳•׳× ׳›׳ ׳”׳—׳™׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection62.map((item) => (
              <div key={item.mech} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.mech}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONSCIOUSNESS THEORIES */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(139,92,246,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳×׳™׳׳•׳¨׳™׳•׳× ׳×׳•׳“׳¢׳”</div>
          <h2 className="section-headline">׳׳”׳™ ׳×׳•׳“׳¢׳”?</h2>
          <p className="section-lead">6 ׳×׳™׳׳•׳¨׳™׳•׳× ׳׳¨׳›׳–׳™׳•׳× ׳©׳׳ ׳¡׳•׳× ׳׳”׳¡׳‘׳™׳¨ ׳׳× ׳”׳×׳¢׳׳•׳׳” ׳”׳’׳“׳•׳׳” ׳‘׳™׳•׳×׳¨ ׳‘׳׳“׳¢.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection63.map((item) => (
              <div key={item.theory} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.theory}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAIN-COMPUTER INTERFACES */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳׳©׳§׳™ ׳׳•׳—-׳׳—׳©׳‘</div>
          <h2 className="section-headline">׳›׳©׳”׳׳•׳— ׳₪׳•׳’׳© ׳׳× ׳”׳׳›׳•׳ ׳”</h2>
          <p className="section-lead">BCI ג€” ׳”׳˜׳›׳ ׳•׳׳•׳’׳™׳” ׳©׳׳׳₪׳©׳¨׳× ׳׳׳•׳— ׳׳×׳§׳©׳¨ ׳™׳©׳™׳¨׳•׳× ׳¢׳ ׳׳›׳•׳ ׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection6.map((item) => (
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

      {/* BRAIN NETWORKS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(14,165,233,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳¨׳©׳×׳•׳× ׳׳•׳—׳™׳•׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳¢׳•׳‘׳“ ׳‘׳¨׳©׳×׳•׳×</h2>
          <p className="section-lead">׳”׳׳•׳— ׳”׳•׳ ׳׳ ׳׳•׳¡׳£ ׳׳–׳•׳¨׳™׳ ג€” ׳”׳•׳ ׳¨׳©׳×׳•׳× ׳©׳׳×׳§׳©׳¨׳•׳× ׳‘׳™׳ ׳™׳”׳. ׳”׳ 7 ׳”׳¨׳©׳×׳•׳× ׳”׳׳¨׳›׳–׳™׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection64.map((item) => (
              <div key={item.net} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.net}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEUROSCIENCE OF EMOTIONS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳ ׳•׳™׳¨׳•׳׳“׳¢ ׳”׳¨׳’׳©׳•׳×</div>
          <h2 className="section-headline">׳׳” ׳§׳•׳¨׳” ׳›׳©׳׳ ׳—׳ ׳• ׳׳¨׳’׳™׳©׳™׳?</h2>
          <p className="section-lead">׳₪׳—׳“, ׳׳”׳‘׳”, ׳©׳׳—׳”, ׳¢׳¦׳‘ ג€” ׳›׳•׳׳ ׳׳•׳’׳“׳¨׳™׳ ׳‘׳׳•׳—. ׳”׳ ׳” ׳”׳׳“׳¢ ׳׳׳—׳•׳¨׳™ ׳”׳¨׳’׳©׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection65.map((item) => (
              <div key={item.emotion} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.emotion}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FREE ENERGY PRINCIPLE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳¢׳§׳¨׳•׳ ׳”׳׳ ׳¨׳’׳™׳” ׳”׳—׳•׳₪׳©׳™׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳›׳׳ ׳•׳¢ ׳—׳™׳–׳•׳™</h2>
          <p className="section-lead">Karl Friston ג€” ׳”׳׳•׳— ׳׳ ׳׳¢׳‘׳“ ׳׳™׳“׳¢. ׳”׳•׳ ׳׳׳–׳¢׳¨ ׳”׳₪׳×׳¢׳”. ׳¢׳§׳¨׳•׳ ׳׳—׳“ ׳©׳׳¡׳‘׳™׳¨ ׳”׳›׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection66.map((item) => (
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

      {/* PREDICTIVE PROCESSING */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¢׳™׳‘׳•׳“ ׳—׳™׳–׳•׳™</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳¢׳•׳©׳” ׳ ׳‘׳•׳׳•׳× ׳©׳׳’׳©׳™׳׳•׳× ׳׳× ׳¢׳¦׳׳</h2>
          <p className="section-lead">׳”׳׳•׳— ׳׳ ׳¨׳•׳׳” ׳׳× ׳”׳¢׳•׳׳ ׳›׳׳• ׳©׳”׳•׳ ג€” ׳”׳•׳ ׳¨׳•׳׳” ׳׳× ׳׳” ׳©׳”׳•׳ ׳׳¦׳₪׳” ׳׳¨׳׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection7.map((item) => (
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
      {/* BRAIN ENERGY METABOLISM */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳˜׳‘׳•׳׳™׳–׳ ׳׳•׳—׳™</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳•׳›׳ ג€” ׳”׳׳•׳</h2>
          <p className="section-lead">20% ׳׳”׳׳ ׳¨׳’׳™׳” ׳©׳׳ ׳”׳•׳׳›׳× ׳׳׳•׳—. ׳”׳ ׳” ׳׳™׳, ׳׳׳”, ׳•׳׳” ׳§׳•׳¨׳” ׳›׳©׳׳ ׳׳¡׳₪׳™׳§.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection8.map((item) => (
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

      {/* NEUROSCIENCE CAREERS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳§׳¨׳™׳™׳¨׳•׳× ׳‘׳׳•׳—</div>
          <h2 className="section-headline">׳”׳×׳׳—׳•׳™׳•׳× ׳‘׳׳“׳¢ ׳”׳׳•׳—</h2>
          <p className="section-lead">׳”׳׳•׳— ׳”׳•׳ ׳©׳“׳” ׳¢׳ ׳§ ג€” ׳”׳ ׳” ׳”׳›׳™׳•׳•׳ ׳™׳ ׳”׳׳§׳¦׳•׳¢׳™׳™׳ ׳”׳–׳׳™׳ ׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection67.map((item) => (
              <div key={item.career} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.career}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: '#22c55e' }}>ג… {item.path}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARATIVE INTELLIGENCE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(20,184,166,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳™׳ ׳˜׳׳™׳’׳ ׳¦׳™׳” ׳‘׳”׳©׳•׳•׳׳”</div>
          <h2 className="section-headline">׳”׳׳ ׳¨׳§ ׳‘׳ ׳™ ׳׳“׳ ׳—׳›׳׳™׳?</h2>
          <p className="section-lead">׳׳™׳ ׳˜׳׳™׳’׳ ׳¦׳™׳” ׳§׳™׳™׳׳× ׳’׳ ׳‘׳‘׳¢׳׳™ ׳—׳™׳™׳ ג€” ׳‘׳¦׳•׳¨׳•׳× ׳©׳•׳ ׳•׳×. ׳”׳ ׳” ׳”׳©׳•׳•׳׳” ׳׳¢׳ ׳™׳™׳ ׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection68.map((item) => (
              <div key={item.species} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.species}</h3>
                <div style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 600, marginBottom: 6 }}>{item.iq}</div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEUROSCIENCE METHODS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳©׳™׳˜׳•׳× ׳׳—׳§׳¨</div>
          <h2 className="section-headline">׳׳™׳ ׳—׳•׳§׳¨׳™׳ ׳׳× ׳”׳׳•׳—?</h2>
          <p className="section-lead">׳©׳™׳˜׳•׳× ׳§׳׳׳¡׳™׳•׳× ׳•׳—׳“׳™׳©׳•׳× ׳׳—׳§׳™׳¨׳× ׳”׳׳•׳— ג€” ׳׳”׳×׳ ׳”׳‘׳•׳“׳“ ׳•׳¢׳“ ׳”׳×׳ ׳”׳’׳•׳× ׳©׳׳׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection69.map((item) => (
              <div key={item.method} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.method}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAIN EVOLUTION DEEP DIVE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(236,72,153,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳‘׳•׳׳•׳¦׳™׳” ׳׳¢׳׳™׳§׳”</div>
          <h2 className="section-headline">׳׳׳” ׳”׳׳•׳— ׳©׳׳ ׳• ׳›׳–׳”?</h2>
          <p className="section-lead">׳”׳׳‘׳•׳׳•׳¦׳™׳” ׳‘׳ ׳×׳” ׳׳•׳— ׳׳ ׳•׳©׳™ ׳׳•׳¨׳›׳‘ ג€” ׳׳ ׳¨׳§ ׳‘׳’׳•׳“׳, ׳׳׳ ׳‘׳׳‘׳ ׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection70.map((item) => (
              <div key={item.factor} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.factor}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SYNESTHESIA */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(236,72,153,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳¡׳™׳ ׳¡׳×׳–׳™׳”</div>
          <h2 className="section-headline">׳›׳©׳”׳—׳•׳©׳™׳ ׳׳×׳¢׳¨׳‘׳‘׳™׳</h2>
          <p className="section-lead">׳¡׳™׳ ׳¡׳×׳–׳™׳” ג€” ׳׳¦׳ 4% ׳׳”׳׳ ׳©׳™׳ ׳׳¡׳₪׳¨׳™׳ ׳™׳© ׳¦׳‘׳¢, ׳¦׳׳™׳׳™׳ ׳™׳© ׳˜׳¢׳. ׳”׳׳•׳— ׳׳—׳•׳‘׳¨ ׳׳—׳¨׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection71.map((item) => (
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

      {/* PHANTOM LIMB & BODY SCHEMA */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¨׳•׳— ׳₪׳ ׳˜׳•׳ ׳•׳¡׳›׳׳” ׳’׳•׳₪׳ ׳™׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— "׳™׳•׳“׳¢" ׳׳™׳₪׳” ׳”׳’׳•׳£ ג€” ׳’׳ ׳›׳©׳׳</h2>
          <p className="section-lead">׳”׳׳•׳— ׳׳™׳™׳¦׳¨ ׳׳•׳“׳ ׳₪׳ ׳™׳׳™ ׳©׳ ׳”׳’׳•׳£. ׳›׳©׳”׳׳•׳“׳ ׳˜׳•׳¢׳” ג€” ׳§׳•׳¨׳™׳ ׳“׳‘׳¨׳™׳ ׳׳“׳”׳™׳׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection9.map((item) => (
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

      {/* AUTISM & NEURODIVERSITY */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(99,102,241,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳•׳˜׳™׳–׳ ׳•׳ ׳•׳™׳¨׳•-׳׳’׳•׳•׳ ׳•׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳©׳•׳ ׳” ג€” ׳׳ ׳₪׳’׳•׳</h2>
          <p className="section-lead">׳ ׳•׳™׳¨׳•-׳׳’׳•׳•׳ ׳•׳× ׳”׳™׳ ׳˜׳•׳•׳— ׳©׳ ׳׳•׳—׳•׳×. ׳׳•׳˜׳™׳–׳ ׳”׳•׳ ׳׳ ׳׳—׳׳” ג€” ׳–׳” ׳“׳¨׳ ׳׳—׳¨׳× ׳׳—׳©׳•׳‘.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection10.map((item) => (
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

      {/* TRAUMA & THE BRAIN */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳˜׳¨׳׳•׳׳” ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳›׳©׳”׳׳•׳— ׳ ׳©׳‘׳¨</h2>
          <p className="section-lead">׳˜׳¨׳׳•׳׳” ׳׳©׳׳™׳¨׳” ׳—׳•׳×׳ ׳׳•׳—׳™. ׳׳‘׳ ׳”׳׳•׳— ׳’׳ ׳™׳›׳•׳ ׳׳”׳×׳׳•׳©׳© ג€” neuroplasticity ׳¢׳•׳‘׳“׳× ׳׳©׳ ׳™ ׳”׳›׳™׳•׳•׳ ׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection11.map((item) => (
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

      {/* BRAIN DEATH & PERSISTENT VEGETATIVE STATE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(99,102,241,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳•׳•׳× ׳׳•׳—׳™ ׳•׳׳¦׳‘׳™ ׳×׳•׳“׳¢׳”</div>
          <h2 className="section-headline">׳›׳©׳”׳׳•׳— ׳׳₪׳¡׳™׳§ ג€” ׳׳• ׳›׳׳¢׳˜</h2>
          <p className="section-lead">׳׳” ׳§׳•׳¨׳” ׳›׳©׳”׳׳•׳— ׳׳₪׳¡׳™׳§ ׳׳×׳₪׳§׳“? ׳”׳ ׳” ׳”׳”׳‘׳“׳׳™׳ ׳‘׳™׳ ׳׳•׳•׳× ׳׳•׳—׳™, PVS, ׳•-minimally conscious.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection72.map((item) => (
              <div key={item.state} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.state}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPLIT BRAIN & HEMISPHERES */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳•׳— ׳‘׳§׳•׳׳§׳˜׳™׳‘</div>
          <h2 className="section-headline">׳›׳©׳”׳׳•׳— ׳׳—׳•׳׳§</h2>
          <p className="section-lead">׳—׳•׳׳™ split-brain ׳—׳•׳©׳₪׳™׳ ׳¡׳•׳“׳•׳× ׳¢׳ ׳×׳•׳“׳¢׳”, ׳©׳₪׳”, ׳•׳–׳”׳•׳×. ׳©׳ ׳™ ׳׳•׳—׳•׳× ׳‘׳׳—׳“.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection12.map((item) => (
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

      {/* BRAIN IN SPACE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(99,102,241,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳”׳׳•׳— ׳‘׳—׳׳</div>
          <h2 className="section-headline">׳׳” ׳§׳•׳¨׳” ׳׳׳•׳— ׳›׳©׳”׳•׳ ׳׳©׳׳™׳¨ ׳׳× ׳›׳“׳”"׳</h2>
          <p className="section-lead">׳—׳•׳¡׳¨ ׳›׳‘׳“׳•׳×, ׳§׳¨׳™׳ ׳”, ׳•׳‘׳™׳“׳•׳“ ג€” ׳”׳׳•׳— ׳‘׳—׳׳ ׳—׳•׳•׳” ׳©׳™׳ ׳•׳™׳™׳ ׳“׳¨׳׳˜׳™׳™׳. ׳”׳׳“׳¢ ׳׳ ׳¡׳” ׳׳”׳‘׳™׳ ׳׳•׳×׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection13.map((item) => (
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

      {/* MUSIC & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(236,72,153,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳•׳–׳™׳§׳” ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳׳׳” ׳׳•׳–׳™׳§׳” ׳׳¨׳’׳©׳× ׳׳•׳×׳ ׳• ׳›׳ ׳›׳</h2>
          <p className="section-lead">׳׳•׳–׳™׳§׳” ׳”׳™׳ ׳©׳₪׳” ׳׳•׳ ׳™׳‘׳¨׳¡׳׳™׳× ג€” ׳›׳™ ׳”׳™׳ ׳׳₪׳¢׳™׳׳” ׳׳× ׳›׳ ׳”׳׳•׳—, ׳׳ ׳¨׳§ ׳׳× "׳׳–׳•׳¨ ׳”׳©׳׳™׳¢׳”".</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection73.map((item) => (
              <div key={item.note} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.note}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LANGUAGE & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(34,197,94,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳©׳₪׳” ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳׳™׳ ׳”׳׳•׳— ׳™׳•׳¦׳¨ ׳•׳׳‘׳™׳ ׳©׳₪׳”</h2>
          <p className="section-lead">׳©׳₪׳” ׳”׳™׳ ׳”׳™׳›׳•׳׳× ׳”׳™׳™׳—׳•׳“׳™׳× ׳‘׳™׳•׳×׳¨ ׳©׳ ׳”׳׳“׳. ׳”׳ ׳” ׳׳™׳ ׳”׳׳•׳— "׳׳¨׳›׳™׳‘" ׳׳™׳׳™׳ ׳׳׳©׳׳¢׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection74.map((item) => (
              <div key={item.lang} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.lang}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FUTURE NEUROSCIENCE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳¢׳×׳™׳“ ׳”׳׳•׳—</div>
          <h2 className="section-headline">׳׳” ׳”׳׳“׳¢ ׳׳×׳›׳ ׳ ׳׳׳•׳— ׳©׳׳</h2>
          <p className="section-lead">׳ ׳•׳™׳¨׳•׳˜׳›׳ ׳•׳׳•׳’׳™׳” ׳׳×׳§׳“׳׳× ג€” ׳—׳׳§ ׳׳“׳¢ ׳‘׳“׳™׳•׳ ׳™, ׳—׳׳§ ׳›׳‘׳¨ ׳›׳׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection75.map((item) => (
              <div key={item.future} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.future}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RARE PHENOMENA */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(14,165,233,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳×׳•׳₪׳¢׳•׳× ׳ ׳“׳™׳¨׳•׳×</div>
          <h2 className="section-headline">׳›׳©׳”׳׳•׳— ׳¢׳•׳©׳” ׳“׳‘׳¨׳™׳ ׳׳“׳”׳™׳׳™׳ ג€” ׳׳• ׳׳•׳–׳¨׳™׳</h2>
          <p className="section-lead">׳×׳•׳₪׳¢׳•׳× ׳ ׳•׳™׳¨׳•׳׳•׳’׳™׳•׳× ׳ ׳“׳™׳¨׳•׳× ׳©׳׳׳׳“׳•׳× ׳׳•׳×׳ ׳• ׳¢׳ ׳”׳׳•׳₪׳ ׳©׳‘׳• ׳”׳׳•׳— ׳‘׳ ׳•׳™.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection76.map((item) => (
              <div key={item.rare} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.rare}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEUROETHICS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(239,68,68,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳ ׳•׳™׳¨׳•-׳׳×׳™׳§׳”</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳¢׳׳” ׳©׳׳׳•׳× ׳׳×׳™׳•׳× ׳§׳©׳•׳×</h2>
          <p className="section-lead">׳›׳›׳ ׳©׳׳ ׳—׳ ׳• ׳׳‘׳™׳ ׳™׳ ׳׳× ׳”׳׳•׳— ג€” ׳”׳©׳׳׳•׳× ׳”׳׳×׳™׳•׳× ׳”׳•׳₪׳›׳•׳× ׳׳•׳¨׳›׳‘׳•׳× ׳™׳•׳×׳¨.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection77.map((item) => (
              <div key={item.issue} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.issue}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI & THE BRAIN FUTURE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">AI ׳•׳”׳׳•׳— ג€” ׳”׳¢׳×׳™׳“</div>
          <h2 className="section-headline">׳›׳©׳”׳׳›׳•׳ ׳” ׳׳×׳—׳¨׳” ׳‘׳׳•׳—</h2>
          <p className="section-lead">AI ׳׳×׳₪׳×׳—׳× ׳׳”׳¨ ׳™׳•׳×׳¨ ׳׳”׳׳•׳— ׳”׳׳ ׳•׳©׳™. ׳׳” ׳–׳” ׳׳•׳׳¨ ׳¢׳׳™׳ ׳•? ׳¢׳ ׳”׳×׳•׳“׳¢׳”? ׳¢׳ ׳”׳¢׳¨׳ ׳©׳׳ ׳•?</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection14.map((item) => (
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

      {/* EVOLUTION OF BRAIN SIZE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(20,184,166,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳‘׳•׳׳•׳¦׳™׳” ׳©׳ ׳’׳•׳“׳ ׳”׳׳•׳—</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳’׳“׳ ג€” ׳׳‘׳ ׳׳ ׳¨׳§ ׳‘׳’׳•׳“׳</h2>
          <p className="section-lead">׳”׳׳•׳— ׳”׳׳ ׳•׳©׳™ ׳׳ ׳”׳›׳™ ׳’׳“׳•׳, ׳׳‘׳ ׳”׳•׳ ׳”׳›׳™ ׳™׳¢׳™׳. ׳”׳ ׳” ׳”׳׳‘׳•׳׳•׳¦׳™׳” ׳©׳׳•.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection15.map((item) => (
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

      {/* ANIMAL BRAIN PLASTICITY */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳₪׳׳¡׳˜׳™׳•׳× ׳׳•׳—׳™׳× ׳‘׳‘׳¢׳׳™ ׳—׳™׳™׳</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳×׳₪׳×׳— ׳’׳ ׳‘׳‘׳¢׳׳™ ׳—׳™׳™׳</h2>
          <p className="section-lead">Neuroplasticity ׳׳ ׳¨׳§ ׳‘׳׳“׳. ׳‘׳¢׳׳™ ׳—׳™׳™׳ ׳׳׳׳“׳™׳ ׳׳•׳×׳ ׳• ׳¢׳ ׳”׳×׳׳•׳©׳©׳•׳×, ׳׳׳™׳“׳”, ׳•׳’׳׳™׳©׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection16.map((item) => (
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

      {/* BRAIN ORGANOIDS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(168,85,247,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳•׳¨׳’׳ ׳•׳׳™׳“׳™׳ ׳׳•׳—׳™׳™׳</div>
          <h2 className="section-headline">׳׳•׳— ׳׳™׳ ׳™ ׳‘׳׳¢׳‘׳“׳”</h2>
          <p className="section-lead">׳×׳׳™ ׳’׳–׳¢ ׳”׳₪׳›׳• ׳"׳׳•׳—׳•׳×" ׳§׳˜׳ ׳™׳ ׳‘׳׳¢׳‘׳“׳”. ׳”׳׳“׳¢ ׳׳—׳§׳” ׳׳—׳׳•׳×, ׳‘׳•׳“׳§ ׳×׳¨׳•׳₪׳•׳×, ׳•׳׳×׳§׳¨׳‘ ׳׳×׳•׳“׳¢׳” ׳׳׳׳›׳•׳×׳™׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection17.map((item) => (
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

      {/* OPTOGENETICS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳•׳₪׳˜׳•׳’׳ ׳˜׳™׳§׳”</div>
          <h2 className="section-headline">׳”׳“׳׳§ ׳•׳›׳‘׳” ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳‘׳׳•׳¨</h2>
          <p className="section-lead">׳׳•׳₪׳˜׳•׳’׳ ׳˜׳™׳§׳” ׳׳׳₪׳©׳¨׳× ׳©׳׳™׳˜׳” ׳׳“׳•׳™׳§׳× ׳‘׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳‘׳׳׳¦׳¢׳•׳× ׳׳•׳¨. ׳”׳׳”׳₪׳›׳” ׳”׳’׳“׳•׳׳” ׳‘׳ ׳•׳™׳¨׳•-׳׳“׳¢ ׳‘-20 ׳”׳©׳ ׳” ׳”׳׳—׳¨׳•׳ ׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection18.map((item) => (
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

      {/* NEUROECONOMICS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳ ׳•׳™׳¨׳•-׳׳§׳•׳ ׳•׳׳™׳§׳”</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳›׳׳›׳׳™</h2>
          <p className="section-lead">׳׳׳” ׳׳ ׳—׳ ׳• ׳¢׳•׳©׳™׳ ׳”׳—׳׳˜׳•׳× ׳›׳׳›׳׳™׳•׳× ׳׳™׳¨׳¦׳™׳•׳ ׳׳™׳•׳×? ׳”׳׳•׳— ׳׳ ׳׳—׳©׳‘ utility ג€” ׳”׳•׳ ׳׳¨׳’׳™׳© ׳׳•׳×׳•.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection19.map((item) => (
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

      {/* BCI ג€” BRAIN-COMPUTER INTERFACE DETAILED */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳׳©׳§׳™ ׳׳•׳—-׳׳—׳©׳‘ (BCI)</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳×׳—׳‘׳¨ ׳׳¢׳•׳׳ ׳”׳“׳™׳’׳™׳˜׳׳™</h2>
          <p className="section-lead">BCI ׳׳׳₪׳©׳¨׳× ׳׳׳•׳— ׳׳×׳§׳©׳¨ ׳™׳©׳™׳¨׳•׳× ׳¢׳ ׳׳—׳©׳‘׳™׳. ׳׳¢׳§׳£ ׳™׳“׳™׳™׳, ׳§׳•׳, ׳•׳׳₪׳™׳׳• ׳¢׳™׳ ׳™׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection20.map((item) => (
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

      {/* GLIAL CELLS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(34,197,94,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳×׳׳™ ׳’׳׳™׳”</div>
          <h2 className="section-headline">׳׳ ׳¨׳§ ׳ ׳•׳™׳¨׳•׳ ׳™׳ ג€” ׳”׳’׳׳™׳” ׳׳ ׳”׳׳× ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">׳×׳׳™ ׳’׳׳™׳” = 90% ׳׳×׳׳™ ׳”׳׳•׳—. ׳”׳ ׳׳ ׳¨׳§ "׳×׳׳™׳›׳”" ג€” ׳”׳ ׳₪׳¢׳™׳׳™׳, ׳—׳›׳׳™׳, ׳•׳§׳¨׳™׳˜׳™׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection78.map((item) => (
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

      {/* DEFAULT MODE NETWORK */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¨׳©׳× ׳‘׳¨׳™׳¨׳× ׳”׳׳—׳“׳ (DMN)</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳©׳₪׳•׳¢׳ ׳›׳©׳׳×׳” ׳׳ ׳¢׳•׳©׳” ׳›׳׳•׳</h2>
          <p className="section-lead">DMN ׳₪׳¢׳™׳׳” ׳›׳©"׳”׳׳•׳— ׳ ׳—". ׳׳‘׳ ׳”׳™׳ ׳׳ ׳ ׳—׳” ג€” ׳”׳™׳ ׳‘׳•׳ ׳” ׳–׳”׳•׳×, ׳–׳™׳›׳¨׳•׳, ׳•׳×׳•׳›׳ ׳™׳•׳× ׳¢׳×׳™׳“.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection21.map((item) => (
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

      {/* PSYCHEDELICS & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(168,85,247,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳₪׳¡׳™׳›׳“׳׳™׳ ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳×׳—׳× ׳”׳©׳₪׳¢׳”</h2>
          <p className="section-lead">׳₪׳¡׳™׳׳•׳¡׳™׳‘׳™׳, LSD, MDMA ג€” ׳׳ ׳¨׳§ "׳¡׳׳™׳". ׳”׳׳“׳¢ ׳׳’׳׳” ׳”׳©׳₪׳¢׳•׳× ׳¢׳׳•׳§׳•׳× ׳¢׳ ׳׳•׳—, ׳×׳•׳“׳¢׳”, ׳•׳¨׳™׳₪׳•׳™.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection22.map((item) => (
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

      {/* NEUROFEEDBACK */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳ ׳•׳™׳¨׳•׳₪׳™׳“׳‘׳§</div>
          <h2 className="section-headline">׳¨׳׳” ׳׳× ׳”׳׳•׳— ׳©׳׳ ג€” ׳•׳©׳ ׳” ׳׳•׳×׳•</h2>
          <p className="section-lead">Neurofeedback ׳׳׳₪׳©׳¨ ׳׳¨׳׳•׳× ׳₪׳¢׳™׳׳•׳× ׳׳•׳—׳™׳× ׳‘׳–׳׳ ׳׳׳× ׳•׳׳׳׳•׳“ ׳׳©׳׳•׳˜ ׳‘׳”. ׳׳™׳׳•׳ ׳׳•׳—׳™ ׳׳“׳•׳™׳§.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection23.map((item) => (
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

      {/* INTERACTIVE DISEASE MECHANISMS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(239,68,68,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳ ׳’׳ ׳•׳ ׳™ ׳׳—׳׳•׳× ג€” ׳׳™׳ ׳˜׳¨׳׳§׳˜׳™׳‘׳™</div>
          <h2 className="section-headline">׳”׳‘׳ ׳׳™׳ ׳”׳׳•׳— ׳׳×׳₪׳¨׳§</h2>
          <p className="section-lead">׳׳—׳¥ ׳¢׳ ׳”׳›׳₪׳×׳•׳¨׳™׳ ׳›׳“׳™ ׳׳—׳§׳•׳¨ ׳׳× ׳”׳׳ ׳’׳ ׳•׳ ׳™׳ ׳”׳׳•׳׳§׳•׳׳¨׳™׳™׳ ׳©׳ ׳׳—׳׳•׳× ׳ ׳•׳™׳¨׳•׳“׳’׳ ׳¨׳˜׳™׳‘׳™׳•׳× ׳׳¨׳›׳–׳™׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 1100, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
            <div><BrainAlzheimerMechanisms /></div>
            <div><BrainParkinsonMechanisms /></div>
            <div><BrainAmyloidCascade /></div>
            <div><BrainTauPathology /></div>
            <div><BrainNeurodegeneration /></div>
            <div><BrainNeurodegenerationTypes /></div>
          </div>
        </div>
      </section>

      {/* NEUROINFLAMMATION */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳“׳׳§׳× ׳׳•׳—׳™׳×</div>
          <h2 className="section-headline">׳›׳©׳”׳׳¢׳¨׳›׳× ׳”׳—׳™׳¡׳•׳ ׳™׳× ׳׳×׳§׳™׳₪׳” ׳׳× ׳”׳׳•׳—</h2>
          <p className="section-lead">Neuroinflammation = ׳—׳•׳˜ ׳”׳©׳ ׳™ ׳‘׳׳—׳׳•׳× ׳ ׳•׳™׳¨׳•׳“׳’׳ ׳¨׳˜׳™׳‘׳™׳•׳× ׳¨׳‘׳•׳×. ׳”׳‘׳ ׳×׳” = ׳׳₪׳×׳— ׳׳˜׳™׳₪׳•׳ ׳¢׳×׳™׳“׳™.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection24.map((item) => (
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

      {/* BRAIN ENERGY METABOLISM */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳˜׳‘׳•׳׳™׳–׳ ׳׳ ׳¨׳’׳˜׳™ ׳‘׳׳•׳—</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳•׳›׳ 20% ׳׳”׳׳ ׳¨׳’׳™׳” ג€” ׳¢׳ 2% ׳׳׳©׳§׳ ׳”׳’׳•׳£</h2>
          <p className="section-lead">׳”׳׳•׳— ׳”׳•׳ ׳”׳׳™׳‘׳¨ ׳”׳›׳™ ׳×׳׳•׳™ ׳‘׳׳ ׳¨׳’׳™׳”. ׳”׳‘׳ ׳× ׳׳˜׳‘׳•׳׳™׳–׳ ׳”׳׳•׳— = ׳”׳‘׳ ׳× ׳‘׳¨׳™׳׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection25.map((item) => (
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

      {/* EPIGENETICS & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(168,85,247,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳₪׳™׳’׳ ׳˜׳™׳§׳” ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳’׳ ׳™׳ ׳׳ ׳§׳•׳‘׳¢׳™׳ ׳”׳›׳ ג€” ׳”׳—׳•׳•׳™׳” ׳›׳</h2>
          <p className="section-lead">׳׳₪׳™׳’׳ ׳˜׳™׳§׳” = ׳©׳™׳ ׳•׳™׳™׳ ׳‘׳‘׳™׳˜׳•׳™ ׳’׳ ׳™׳ ׳‘׳׳™ ׳©׳™׳ ׳•׳™ ׳‘-DNA. ׳”׳—׳•׳•׳™׳” ׳©׳׳ ׳׳©׳ ׳” ׳׳× ׳”׳׳•׳— ׳‘׳¨׳׳× ׳”׳’׳ ׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection26.map((item) => (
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

      {/* NEURAL STEM CELLS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳×׳׳™ ׳’׳–׳¢ ׳¢׳¦׳‘׳™׳™׳</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳™׳›׳•׳ ׳׳™׳¦׳•׳¨ ׳×׳׳™׳ ׳—׳“׳©׳™׳</h2>
          <p className="section-lead">Neurogenesis = ׳×׳”׳׳™׳ ׳©׳‘׳• ׳”׳׳•׳— ׳׳™׳™׳¦׳¨ ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳—׳“׳©׳™׳. ׳‘׳¢׳‘׳¨ ׳—׳©׳‘׳• ׳©׳–׳” ׳‘׳׳×׳™ ׳׳₪׳©׳¨׳™. ׳”׳™׳•׳ ׳™׳•׳“׳¢׳™׳ ׳©׳–׳” ׳§׳•׳¨׳” ׳›׳ ׳”׳–׳׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection27.map((item) => (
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

      {/* NEUROTRANSMITTERS DEEP DIVE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(6,182,212,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨׳™׳ ג€” ׳׳¢׳׳™׳§</div>
          <h2 className="section-headline">׳”׳›׳™׳׳™׳” ׳©׳ ׳”׳׳—׳©׳‘׳”</h2>
          <p className="section-lead">׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨׳™׳ = ׳”׳׳¡׳ ׳’"׳¨׳™׳ ׳”׳›׳™׳׳™׳™׳ ׳©׳ ׳”׳׳•׳—. ׳›׳ ׳׳—׳“ = ׳×׳₪׳§׳™׳“, ׳׳¡׳׳•׳, ׳•׳×׳¨׳•׳₪׳•׳× ׳©׳׳©׳₪׳™׳¢׳•׳× ׳¢׳׳™׳•.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection79.map((item) => (
              <div key={item.nt} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>{item.nt}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 4 }}><strong>׳×׳₪׳§׳™׳“:</strong> {item.role}</p>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 4 }}><strong>׳׳¡׳׳•׳׳™׳:</strong> {item.pathways}</p>
                <p style={{ fontSize: 13, color: 'var(--primary)', lineHeight: 1.6 }}><strong>׳×׳¨׳•׳₪׳•׳×:</strong> {item.drugs}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONSCIOUSNESS THEORIES COMPARISON */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳”׳©׳•׳•׳׳× ׳×׳™׳׳•׳¨׳™׳•׳× ׳×׳•׳“׳¢׳”</div>
          <h2 className="section-headline">׳׳™׳ ׳”׳׳•׳— ׳™׳•׳¦׳¨ ׳×׳•׳“׳¢׳”?</h2>
          <p className="section-lead">׳×׳•׳“׳¢׳” = ׳”׳‘׳¢׳™׳” ׳”׳§׳©׳” ׳‘׳™׳•׳×׳¨ ׳‘׳׳“׳¢. ׳›׳ ׳×׳™׳׳•׳¨׳™׳” ׳׳¡׳‘׳™׳¨׳” ׳׳•׳×׳” ׳׳—׳¨׳×. ׳”׳ ׳” ׳”׳©׳•׳•׳׳” ׳׳•׳‘׳ ׳™׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection80.map((item) => (
              <div key={item.theory} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.theory}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 4 }}><strong>׳˜׳¢׳ ׳”:</strong> {item.claim}</p>
                <p style={{ fontSize: 13, color: '#10b981', lineHeight: 1.6, marginBottom: 4 }}><strong>׳—׳•׳–׳§:</strong> {item.strength}</p>
                <p style={{ fontSize: 13, color: '#ef4444', lineHeight: 1.6 }}><strong>׳—׳•׳׳©׳”:</strong> {item.weakness}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAIN IMAGING TECHNOLOGIES */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳˜׳›׳ ׳•׳׳•׳’׳™׳•׳× ׳”׳“׳׳™׳” ׳׳•׳—׳™׳×</div>
          <h2 className="section-headline">׳׳™׳ ׳¨׳•׳׳™׳ ׳׳× ׳”׳׳•׳—?</h2>
          <p className="section-lead">׳›׳ ׳©׳™׳˜׳× ׳”׳“׳׳™׳” ׳¨׳•׳׳” ׳׳©׳”׳• ׳׳—׳¨. ׳–׳׳, ׳׳¨׳—׳‘, ׳›׳™׳׳™׳”, ׳—׳©׳׳ ג€” ׳›׳׳™ ׳׳—׳¨ ׳׳›׳ ׳©׳׳׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection81.map((item) => (
              <div key={item.method} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>{item.method}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 4 }}><strong>׳׳”:</strong> {item.what}</p>
                <p style={{ fontSize: 13, color: '#10b981', lineHeight: 1.6, marginBottom: 4 }}><strong>׳™׳×׳¨׳•׳ ׳•׳×:</strong> {item.pros}</p>
                <p style={{ fontSize: 13, color: '#ef4444', lineHeight: 1.6, marginBottom: 4 }}><strong>׳—׳¡׳¨׳•׳ ׳•׳×:</strong> {item.cons}</p>
                <p style={{ fontSize: 13, color: 'var(--primary)', lineHeight: 1.6 }}><strong>׳©׳™׳׳•׳©:</strong> {item.use}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEUROETHICS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳ ׳•׳™׳¨׳•׳׳×׳™׳§׳”</div>
          <h2 className="section-headline">׳›׳©׳”׳׳“׳¢ ׳¢׳•׳§׳£ ׳׳× ׳”׳׳×׳™׳§׳”</h2>
          <p className="section-lead">׳”׳׳•׳— ׳”׳•׳ ׳”׳׳™׳‘׳¨ ׳”׳׳™׳©׳™ ׳‘׳™׳•׳×׳¨. ׳›׳©׳׳ ׳—׳ ׳• ׳™׳›׳•׳׳™׳ ׳׳§׳¨׳•׳, ׳׳©׳ ׳•׳×, ׳•׳׳©׳₪׳¨ ׳׳•׳×׳• ג€” ׳׳™׳׳• ׳©׳׳׳•׳× ׳¢׳•׳׳•׳×?</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection82.map((item) => (
              <div key={item.issue} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.issue}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAIN EVOLUTION */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(20,184,166,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳‘׳•׳׳•׳¦׳™׳” ׳©׳ ׳”׳׳•׳—</div>
          <h2 className="section-headline">׳-500 ׳׳™׳׳™׳•׳ ׳©׳ ׳™׳ ׳-86 ׳׳™׳׳™׳׳¨׳“ ׳ ׳•׳™׳¨׳•׳ ׳™׳</h2>
          <p className="section-lead">׳”׳׳•׳— ׳”׳׳ ׳•׳©׳™ = ׳×׳•׳¦׳¨ ׳©׳ ׳׳‘׳•׳׳•׳¦׳™׳” ׳©׳ 500 ׳׳™׳׳™׳•׳ ׳©׳ ׳”. ׳›׳ ׳©׳›׳‘׳” = ׳”׳•׳¡׳₪׳× ׳™׳›׳•׳׳•׳×, ׳׳ ׳”׳—׳׳₪׳×׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection28.map((item) => (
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

      {/* COMPARATIVE NEUROANATOMY */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳ ׳•׳™׳¨׳•׳׳ ׳˜׳•׳׳™׳” ׳”׳©׳•׳•׳׳×׳™׳×</div>
          <h2 className="section-headline">׳”׳׳ ׳¨׳§ ׳‘׳ ׳™ ׳׳“׳ ׳—׳›׳׳™׳?</h2>
          <p className="section-lead">׳“׳•׳׳₪׳™׳ ׳™׳, ׳₪׳™׳׳™׳, ׳×׳׳ ׳•׳ ׳™׳, ׳¢׳•׳¨׳‘׳™׳ ג€” ׳›׳•׳׳ ׳׳•׳›׳™׳—׳™׳ ׳©׳׳™׳ ׳˜׳׳™׳’׳ ׳¦׳™׳” ׳׳ ׳“׳•׳¨׳©׳× ׳׳•׳— ׳׳ ׳•׳©׳™.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection29.map((item) => (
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

      {/* NEUROPLASTICITY DEEP DIVE */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(99,102,241,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳× ג€” ׳׳¢׳׳™׳§</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳©׳×׳ ׳” ׳›׳ ׳”׳–׳׳ ג€” ׳’׳ ׳¢׳›׳©׳™׳•</h2>
          <p className="section-lead">׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳× = ׳”׳™׳›׳•׳׳× ׳©׳ ׳”׳׳•׳— ׳׳©׳ ׳•׳× ׳׳× ׳”׳׳‘׳ ׳” ׳•׳”׳₪׳•׳ ׳§׳¦׳™׳”. ׳–׳• ׳”׳‘׳¡׳™׳¡ ׳©׳ ׳›׳ ׳׳׳™׳“׳”, ׳”׳—׳׳׳”, ׳•׳©׳™׳ ׳•׳™.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection30.map((item) => (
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

      {/* FUTURE OF NEUROSCIENCE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¢׳×׳™׳“ ׳”׳ ׳•׳™׳¨׳•׳׳“׳¢</div>
          <h2 className="section-headline">׳׳׳ ׳”׳•׳׳ ׳”׳׳—׳§׳¨ ׳¢׳ ׳”׳׳•׳—?</h2>
          <p className="section-lead">׳”׳¢׳©׳•׳¨ ׳”׳§׳¨׳•׳‘ ׳™׳‘׳™׳ ׳׳”׳₪׳›׳•׳×: BCI, AI, optogenetics, ׳•׳׳•׳׳™ ׳׳₪׳™׳׳• ׳”׳¢׳׳׳× ׳׳•׳“׳¢׳•׳×. ׳”׳׳•׳— = ׳”׳’׳‘׳•׳ ׳”׳׳—׳¨׳•׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection31.map((item) => (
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

      {/* PSYCHEDELICS & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(139,92,246,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳₪׳¡׳™׳›׳“׳׳™׳” ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳¢׳ LSD, ׳₪׳¡׳™׳׳•׳¡׳™׳‘׳™׳, ׳•-DMT</h2>
          <p className="section-lead">׳₪׳¡׳™׳›׳“׳׳™׳ = ׳׳ ׳¡׳×׳ ׳¡׳׳™׳. ׳”׳ ׳›׳׳™׳ ׳׳—׳§׳¨׳™׳™׳ ׳—׳–׳§׳™׳ ׳׳”׳‘׳ ׳× ׳×׳•׳“׳¢׳”, ׳‘׳¨׳™׳׳•׳× ׳ ׳₪׳©׳™׳×, ׳•׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection32.map((item) => (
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

      {/* PLACEBO EFFECT */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳₪׳§׳˜ ׳₪׳׳¡׳‘׳•</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳¨׳₪׳ ׳׳× ׳¢׳¦׳׳• ג€” ׳׳ ׳”׳•׳ ׳׳׳׳™׳</h2>
          <p className="section-lead">׳₪׳׳¡׳‘׳• = ׳׳ ׳“׳׳™׳•׳. ׳–׳” ׳׳₪׳§׳˜ ׳‘׳™׳•׳׳•׳’׳™ ׳׳׳™׳×׳™. ׳”׳”׳׳׳ ׳” ׳׳©׳ ׳” ׳׳× ׳”׳׳•׳—, ׳”׳”׳•׳¨׳׳•׳ ׳™׳, ׳•׳׳¢׳¨׳›׳× ׳”׳—׳™׳¡׳•׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection33.map((item) => (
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

      {/* NEUROECONOMICS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(16,185,129,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳ ׳•׳™׳¨׳•-׳›׳׳›׳׳”</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳•׳§׳— ׳”׳—׳׳˜׳•׳× ׳›׳׳›׳׳™׳•׳× ג€” ׳׳ ׳×׳׳™׳“ ׳˜׳•׳‘׳•׳×</h2>
          <p className="section-lead">׳ ׳•׳™׳¨׳•-׳›׳׳›׳׳” = ׳©׳™׳׳•׳‘ ׳©׳ ׳׳“׳¢׳™ ׳”׳׳•׳—, ׳₪׳¡׳™׳›׳•׳׳•׳’׳™׳”, ׳•׳›׳׳›׳׳”. ׳׳‘׳™׳ ׳™׳ ׳׳׳” ׳׳ ׳—׳ ׳• ׳‘׳•׳—׳¨׳™׳ ׳›׳ ג€” ׳•׳׳™׳ ׳׳©׳₪׳¨.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection34.map((item) => (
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

      {/* BCI ג€” BRAIN-COMPUTER INTERFACE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">BCI ג€” ׳׳׳©׳§ ׳׳•׳—-׳׳—׳©׳‘</div>
          <h2 className="section-headline">׳׳—׳©׳•׳‘ ׳¢׳ ׳׳©׳”׳• ג€” ׳•׳”׳•׳ ׳§׳•׳¨׳”</h2>
          <p className="section-lead">BCI = ׳—׳™׳‘׳•׳¨ ׳™׳©׳™׳¨ ׳‘׳™׳ ׳׳•׳— ׳׳׳›׳•׳ ׳”. ׳׳ ׳¢׳›׳‘׳¨, ׳׳ ׳׳§׳׳“׳× ג€” ׳¨׳§ ׳׳—׳©׳‘׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection35.map((item) => (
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

      {/* OPTOGENETICS */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(14,165,233,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳•׳₪׳˜׳•׳’׳ ׳˜׳™׳§׳”</div>
          <h2 className="section-headline">׳׳׳ ׳©׳׳–׳¨׳™׳§׳™׳ ׳׳•׳¨ ג€” ׳”׳׳•׳— ׳¢׳•׳ ׳”</h2>
          <p className="section-lead">׳׳•׳₪׳˜׳•׳’׳ ׳˜׳™׳§׳” = ׳©׳׳™׳˜׳” ׳‘׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳‘׳׳׳¦׳¢׳•׳× ׳׳•׳¨. ׳”׳›׳׳™ ׳”׳׳“׳¢׳™ ׳”׳›׳™ ׳—׳–׳§ ׳©׳ ׳”׳¢׳©׳•׳¨ ׳”׳׳—׳¨׳•׳ ׳׳”׳‘׳ ׳× ׳׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection36.map((item) => (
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

      {/* BRAIN ORGANOIDS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳•׳¨׳’׳ ׳•׳׳™׳“׳™׳ ׳׳•׳—׳™׳™׳</div>
          <h2 className="section-headline">׳׳•׳— ׳׳™׳ ׳™ ׳‘׳׳¢׳‘׳“׳”</h2>
          <p className="section-lead">Brain organoids = ׳׳•׳— ׳׳ ׳•׳©׳™ ׳׳™׳ ׳™ ׳©׳’׳“׳ ׳׳×׳׳™ ׳’׳–׳¢. ׳׳ ׳׳•׳— ׳©׳׳ ג€” ׳׳‘׳ ׳׳¡׳₪׳™׳§ ׳›׳“׳™ ׳׳—׳§׳•׳¨ ׳׳—׳׳•׳× ׳•׳×׳¨׳•׳₪׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection37.map((item) => (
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

      {/* SPLIT BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(139,92,246,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳׳•׳— ׳׳₪׳•׳¦׳</div>
          <h2 className="section-headline">׳©׳ ׳™ ׳׳•׳—׳•׳× ׳‘׳’׳•׳£ ׳׳—׳“</h2>
          <p className="section-lead">׳₪׳™׳¦׳•׳ corpus callosum = ׳ ׳™׳×׳•׳§ ׳‘׳™׳ ׳”׳׳™׳¡׳₪׳™׳¨׳•׳×. ׳’׳™׳׳• ׳׳× ׳–׳” Sperry ׳•-Gazzaniga ג€” ׳•׳©׳ ׳• ׳׳× ׳”׳”׳‘׳ ׳” ׳©׳ ׳×׳•׳“׳¢׳”, ׳–׳”׳•׳×, ׳•׳©׳׳™׳˜׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection38.map((item) => (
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

      {/* BRAIN DEATH */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳•׳•׳× ׳׳•׳—׳™</div>
          <h2 className="section-headline">׳׳×׳™ ׳”׳׳•׳— = ׳׳×? ׳•׳׳” ׳–׳” ׳׳•׳׳¨?</h2>
          <p className="section-lead">׳׳•׳•׳× ׳׳•׳—׳™ = ׳׳ ׳§׳•׳׳”. ׳׳ ׳×׳¨׳“׳׳”. ׳”׳׳•׳— = ׳׳ ׳׳’׳™׳‘, ׳׳ ׳׳“׳׳, ׳׳ ׳ ׳•׳©׳ ׳׳‘׳“. ׳”׳’׳“׳¨׳” ׳׳“׳¢׳™׳×-׳¨׳₪׳•׳׳™׳× ׳—׳©׳•׳‘׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection39.map((item) => (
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

      {/* SYNESTHESIA */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(236,72,153,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳¡׳™׳ ׳¡׳×׳–׳™׳”</div>
          <h2 className="section-headline">׳›׳©׳”׳—׳•׳©׳™׳ ׳׳×׳¢׳¨׳‘׳‘׳™׳ ג€” ׳׳¡׳₪׳¨׳™׳ ׳™׳© ׳˜׳¢׳, ׳¦׳׳™׳׳™׳ ׳™׳© ׳¦׳‘׳¢</h2>
          <p className="section-lead">׳¡׳™׳ ׳¡׳×׳–׳™׳” = ׳—׳™׳•׳•׳˜ ׳׳•׳—׳™ ׳©׳•׳ ׳”. 4% ׳׳”׳׳•׳›׳׳•׳¡׳™׳™׳”. ׳׳ ׳׳—׳׳” ג€” ׳“׳¨׳ ׳׳—׳¨׳× ׳׳—׳•׳•׳× ׳׳× ׳”׳¢׳•׳׳. ׳”׳׳•׳— ׳׳¡׳₪׳§ ׳׳™׳“׳¢ ׳ ׳•׳¡׳£.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection40.map((item) => (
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

      {/* PHANTOM LIMB */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳’׳₪׳” ׳₪׳ ׳˜׳•׳׳”</div>
          <h2 className="section-headline">׳”׳™׳“ ׳©׳ ׳›׳¨׳×׳” = ׳¢׳“׳™׳™׳ ׳׳•׳¨׳’׳©׳×. ׳”׳׳•׳— = ׳׳ ׳׳¢׳•׳“׳›׳.</h2>
          <p className="section-lead">Phantom limb = ׳”׳›׳׳‘ ׳”׳›׳™ ׳׳¡׳×׳•׳¨׳™ ׳‘׳ ׳•׳™׳¨׳•׳׳•׳’׳™׳”. ׳”׳׳•׳— ׳¢׳“׳™׳™׳ ׳׳™׳™׳¦׳’ ׳’׳•׳£ ׳©׳׳™׳ ׳•. Ramachandran = ׳₪׳×׳¨ ׳‘׳¢׳–׳¨׳× ׳׳¨׳׳”.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection41.map((item) => (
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

      {/* BRAIN WAVES ג€” EEG */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(14,165,233,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳’׳׳™ ׳׳•׳— ג€” EEG</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳©׳¨ ג€” ׳‘׳×׳“׳¨׳™׳ ׳©׳•׳ ׳™׳</h2>
          <p className="section-lead">EEG = ׳׳׳§׳˜׳¨׳•׳׳ ׳¦׳₪׳׳•׳’׳¨׳. ׳׳•׳“׳“ ׳₪׳¢׳™׳׳•׳× ׳—׳©׳׳׳™׳× ׳©׳ ׳”׳׳•׳—. ׳›׳ ׳׳¦׳‘ = ׳×׳“׳¨ ׳©׳•׳ ׳”: ׳׳׳₪׳, ׳‘׳˜׳, ׳×׳˜׳, ׳“׳׳×׳, ׳’׳׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection42.map((item) => (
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

      {/* NEUROGENESIS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳ ׳™׳•׳¨׳•׳’׳ ׳–׳”</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳׳™׳™׳¦׳¨ ׳×׳׳™׳ ׳—׳“׳©׳™׳ ג€” ׳’׳ ׳‘׳’׳™׳ ׳׳‘׳•׳’׳¨</h2>
          <p className="section-lead">"You cannot teach an old dog new tricks" = ׳©׳§׳¨. ׳”׳׳•׳— ׳׳™׳™׳¦׳¨ ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳—׳“׳©׳™׳ ׳›׳ ׳”׳—׳™׳™׳. ׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ = ׳”׳׳₪׳¢׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {labSection43.map((item) => (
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

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳™׳ ׳˜׳¨׳׳§׳˜׳™׳‘׳™</div>
          <h2 className="section-headline">׳₪׳•׳˜׳ ׳¦׳™׳׳ ׳₪׳¢׳•׳׳” ׳׳™׳ ׳˜׳¨׳׳§׳˜׳™׳‘׳™</h2>
          <p className="section-lead">׳׳—׳¥ "׳’׳™׳¨׳•׳™" ׳›׳“׳™ ׳׳’׳¨׳•׳ ׳׳ ׳•׳™׳¨׳•׳ ׳׳™׳¨׳•׳×! ׳¦׳₪׳” ׳‘-graf ׳”׳׳×׳— ׳”׳—׳©׳׳׳™ ׳‘׳–׳׳ ׳׳׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <BrainInteractiveNeuron />
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳©׳—׳§</div>
          <h2 className="section-headline">׳”׳×׳׳׳× ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳</h2>
          <p className="section-lead">׳”׳×׳׳ ׳›׳ ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨ ׳׳×׳₪׳§׳•׳“ ׳©׳׳• ג€” ׳׳©׳—׳§ ׳–׳™׳›׳¨׳•׳ ׳׳™׳ ׳˜׳¨׳׳§׳˜׳™׳‘׳™.</p>
        </div>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <BrainNeurotransmitterMatching />
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳₪׳׳¡׳˜׳™׳•׳×</div>
          <h2 className="section-headline">LTP vs LTD ג€” ׳׳™׳ ׳˜׳¨׳׳§׳˜׳™׳‘׳™</h2>
          <p className="section-lead">׳’׳™׳¨׳•׳™ ׳—׳–׳§ = LTP (׳—׳™׳–׳•׳§). ׳’׳™׳¨׳•׳™ ׳—׳׳© = LTD (׳”׳—׳׳©׳”). ׳¦׳₪׳” ׳‘׳׳©׳§׳ ׳”׳¡׳™׳ ׳₪׳¡׳” ׳׳©׳×׳ ׳”.</p>
        </div>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <BrainSynapticPlasticityDemo />
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳</div>
          <h2 className="section-headline">׳׳׳–׳ ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳ ג€” ׳’׳‘׳•׳” ׳׳•׳ ׳ ׳׳•׳</h2>
          <p className="section-lead">8 ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳ ג€” ׳×׳₪׳§׳™׳“, ׳×׳¡׳׳™׳ ׳™ ׳¢׳•׳“׳£ ׳•׳—׳¡׳¨, ׳׳’׳•׳ ׳™׳¡׳˜׳™׳ ׳•׳׳ ׳˜׳’׳•׳ ׳™׳¡׳˜׳™׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <BrainNeurotransmitterChart />
        </div>
      </section>
    </div>
  )
}

export default BrainLabPage

