import { useEffect, useState, useRef, lazy, Suspense } from 'react'
import { brainWaves, neurotransmitters, brainBenefits, faqItems, howItWorksSteps, marqueeItems, brainFacts, researchPapers, gameCategories, brainAreas, testimonials, journalNames, trustLogos } from '../data/homePageData'

import { InteractiveBrain, BrainExecutiveFunction, BrainSensoryIntegration, BrainAgingBrain, BrainNeurodiversity, BrainSpeedReadingTrainer, BrainBinauralBeats, BrainGritScale, BrainMetacognition, BrainLucidDreaming, BrainHandedness, BrainHabitLoop, BrainVisualImagery, BrainBrainHealthScore, BrainRewardPathway, BrainLanguageAreas, BrainNeuroGenesisTracker, BrainPeakPerformance, BrainChunking, BrainSpacedRepetition, BrainInterleaving, BrainRetrievalPractice, BrainGutBrainAxis, BrainCircadianRhythm, BrainSynesthesia, BrainInteroception, BrainGrowthMindset, BrainDunningKruger, BrainPlaceboEffect, BrainSunkCostFallacy, BrainAnchoringEffect, BrainCognitiveDissonance, BrainTransferLearning, BrainSocialFacilitation, BrainEbbinghausForgetting, BrainLevelsOfProcessing, BrainTestingEffect, BrainWorkingMemoryModel, BrainLongTermPotentiation, BrainCerebellumFunction, BrainHippocampusRole, BrainOlfactoryMemory, BrainStrokeRecovery, BrainNeurodegeneration, BrainAngerManagement, BrainIntuition, BrainZeigarnikEffect, BrainPygmalionEffect, BrainChildDevelopment, BrainResilience, BrainAphasiaTypes, BrainPhantomLimb, BrainSplitBrain, BrainOpticalIllusions, BrainTimeDilation, BrainDejaVu, BrainNeuroeconomics, BrainPredictiveCoding, BrainEmbodiedCognition, BrainAutonomicNervous, BrainPrefrontalCortex, BrainBasalGanglia, BrainThalamus, BrainAmygdalaRole, BrainParietalCortex, BrainTemporalCortex, BrainOccipitalCortex, BrainCorpusCallosum, BrainSleepStages, BrainNeuroplasticityTypes, BrainStressHormones, BrainBDNF, BrainMirrorSystem, BrainEpigenetics, BrainMemoryConsolidation, BrainNeurogenesisFactors, BrainDefaultModeFunctions, BrainNutrientPathways, BrainAttentionNetworks, BrainFearConditioning, BrainRewardPrediction, BrainNeuralOscillations, BrainCognitiveReserveBuilding, BrainGlymphaticSystem, BrainNeuroinflammation, BrainBloodBrainBarrier, BrainMotorCortex, BrainInsula, BrainCingulateCortex, BrainEntorhinalCortex, BrainHemisphericSpecialization, BrainSynapticPruningDetailed, BrainExerciseBrainEffects, BrainMeditationBrainChanges, BrainHypothalamus, BrainBrainstem, BrainPinealGland, BrainPituitaryGland, BrainVagusNerve, BrainNeurotransmitterBalance, BrainWorkingMemoryCapacity, BrainCognitiveAging, BrainCerebralCortex, BrainLimbicSystem, BrainNeurotrophins, BrainAcetylcholine, BrainSerotoninSystem, BrainGlutamateGABA, BrainVisualPathway, BrainAuditoryPathway, BrainMemoryTypesDetailed, BrainOlfactoryPathway, BrainPainPathway, BrainDecisionMakingModels, BrainLanguageProcessing, BrainMusicBrain, BrainEmotionalRegulation, BrainCreativityNeuroscience, BrainSocialBrain, BrainFlowState, BrainNeurodegenerationTypes, BrainTraumaBrain, BrainAddictionMechanism, BrainPlaceboNocebo, BrainHabitFormationDetailed, BrainDreamFunctions, BrainSynesthesiaTypes, BrainEvolutionBrain, BrainConsciousnessTheories, BrainCerebellumDetailed, BrainNeuroplasticityAging, BrainIronBrain, BrainZincBrain, BrainMagnesiumBrain, BrainVitaminDBrain, BrainOmega3Brain, BrainCurcuminBrain, BrainSleepArchitecture, BrainNeurogenesisAdult, BrainDefaultModeNetwork, BrainSalienceNetwork, BrainCentralExecutiveNetwork, BrainAttentionTypes, BrainSkillMemory, BrainEpisodicMemory, BrainFactMemory, BrainIntentionMemory, BrainNeuroethics, BrainNeurolaw, BrainNeuromarketing, BrainNeurofeedback, BrainBCI, BrainStimulation, BrainOptogenetics, BrainCRISPRBrain, BrainAIEthics, BrainConnectome, BrainMicroglia, BrainAstrocytes, BrainOligodendrocytes, BrainTimePerceptionDetailed, BrainDejaVuNeuroscience, BrainAnesthesiaBrain, BrainMicrobiomeStrains, BrainHandednessDetailed, BrainEngramMemory, BrainPsychedelicsNeuro, BrainCircadianRhythms, BrainUltrasoundStim, BrainFractalActivity, BrainFreeWillDebate, BrainWaveEntrainment, BrainNeuroaesthetics, BrainInteroceptionSense, BrainEmbodiedCognitionDetailed, BrainActionObservation, BrainSelfAwareness, BrainAgencySense, BrainBodyMaps, BrainToolUse, BrainSpatialNavigation, BrainSleepDeprivation, BrainBrainWavesDetailed, BrainPredictionError, BrainErrorMonitoring, BrainCognitiveControl, BrainLTPSynapse, BrainNeurovascularCoupling, BrainGutBrainDetailed, BrainHypoxiaCognition, BrainGlucoseBrain, BrainNeuroplasticityMechanisms, BrainNeurotransmittersOverview, BrainMeditationNeuroscience, BrainExerciseNeuroscience, BrainLearningStrategies, BrainSleepMemory, BrainDorsalVentralAttention, BrainMemoryReconsolidation, BrainFearExtinction, BrainRewardPathways, BrainNeurogenesisMechanisms, BrainCriticalPeriods, BrainMyelinationDevelopment, BrainAgingCortex, BrainNeuroinflammationEffects, BrainOxidativeStress, BrainHormonesCognition, BrainNeurotrophicFactors, BrainNeuroimagingMethods, BrainDefaultModeDetailed, BrainSalienceNetworkDetailed, BrainCentralExecutiveDetailed, BrainLimbicSystemDetailed, BrainBasalGangliaDetailed, BrainCerebellumFunctions, BrainThalamusFunctions, BrainHypothalamusFunctions, BrainPinealDetailed, BrainBrainstemFunctions, BrainGlobalWorkspace, BrainIntegratedInformation, BrainHigherOrderThought, BrainRecurrentProcessing, BrainPanpsychism, BrainQuantumConsciousness, BrainFreeEnergy, BrainBayesianBrain, BrainActiveInference, BrainEmbodiedMind, BrainNeuralCode, BrainRateCoding, BrainTemporalCoding, BrainPopulationCoding, BrainSparseCoding, BrainNeuralManifold, BrainDimensionalityReduction, BrainAttractorDynamics, BrainNeuralOscillationsDetailed, BrainSynapticDynamics, BrainCognitiveEnhancement, BrainBrainComputerInterface, BrainNeuralinkDetailed, BrainChemogenetics, BrainCalciumImaging, BrainSingleCellTranscriptomics, BrainConnectomicsMethods, BrainNeuralEngineering, BrainOrganoids, BrainNeuroprosthetics, BrainNeuralDarwinism, BrainNeuralSelection, BrainReentry, BrainNeuralCorrelates, BrainNeuralSynchrony, BrainPhaseCoupling, BrainNeuralTrajectories, BrainStateSpace, BrainNeuralDynamics, BrainInformationIntegration, BrainNeuralRepresentation, BrainConceptCells, BrainGridCells, BrainPlaceCells, BrainHeadDirectionCells, BrainBorderCells, BrainSpeedCells, BrainTimeCells, BrainSocialPlaceCells, BrainObjectCells, BrainNeuralCircuits, BrainFeedforwardInhibition, BrainFeedbackLoops, BrainLateralInhibition, BrainGainControl, BrainErrorCorrection, BrainHomeostaticPlasticity, BrainHebbianLearning, BrainSpikeTiming, BrainNeuromodulationState, BrainNeuralDevelopment, BrainSynaptogenesis, BrainNeuralMigration, BrainAxonGuidance, BrainNeuralPruning, BrainCircuitFormation, BrainExperiencePlasticity, BrainSensitivePeriods, BrainEnvironmentalEnrichment, BrainAlzheimerMechanisms, BrainParkinsonMechanisms, BrainAmyloidCascade, BrainTauPathology, BrainSynucleinPathology, BrainProteinAggregation, BrainGeneExpression, BrainMicrogliaFunction, BrainGlutamateDetailed, BrainGABADetailed, BrainDopamineDetailed, BrainSerotoninDetailed, BrainAcetylcholineDetailed, BrainNorepinephrineDetailed, BrainEndocannabinoidDetailed, BrainOpioidDetailed, BrainOxytocinDetailed, BrainNeuroplasticityTherapy, BrainRegions, BrainNeurotransmitters, BrainPlasticity, BrainSleep, BrainWaves, BrainMemory, BrainNutrition, BrainExercise, BrainEvolutionTimeline, BrainFamousDiscoveries, BrainComparativeAnatomy, BrainMemoryTechniques, BrainConsciousness, BrainEmotions, BrainImaging, BrainMyths, BrainStress, BrainCreativity, BrainHormones, BrainLanguage, BrainAging, BrainSocial, BrainLearning, BrainAttention, BrainMentalDisorders, BrainAI, BrainWorkingMemoryDetailed, BrainDevelopment, BrainDreams, BrainFamousExperiments, BrainRehabilitationPrinciples, BrainTBIRecovery, BrainConcussionEffects, BrainNeurorehabilitation, BrainCognitiveTherapy, BrainPhysicalTherapy, BrainSpeechTherapy, BrainNeuropsychology, BrainDreamMechanisms, BrainREMFunctions, BrainSleepDisorders, BrainMelatoninMechanism, BrainNapBenefits, BrainSleepHygiene, BrainInsomniaMechanisms, BrainSleepApnea, BrainSleepMolecular, BrainAlertingNetwork, BrainOrientingNetwork, BrainExecutiveAttention, BrainSustainedAttention, BrainDividedAttention, BrainAttentionDeficit, BrainStroopEffect, BrainFlankerEffect, BrainSimonEffect, BrainGoNoGo, BrainStopSignal, BrainTowerOfLondon, BrainWisconsinCard, BrainTrailMaking, BrainDigitSpan, BrainRavenMatrix, BrainIowaGambling, BrainMentalRotation, BrainCorsiBlocks, BrainNBackDetailed, BrainSART, BrainCPT, BrainOddball, BrainP300Wave, BrainMMN, BrainERN, BrainERPOverview, BrainReadingSpan, BrainOperationSpan, BrainEpisodicFuture, BrainMentalTimeTravel, BrainSourceMemory, BrainFalseMemory, BrainEyewitnessMemory, BrainFlashbulbMemory, BrainAutobiographicalMemory, BrainDyscalculia, BrainBilingualBrain, BrainTheoryOfMind, BrainEmpathy, BrainVestibularSystem, BrainProprioception, BrainPerfectPitch, BrainSavantSyndrome, BrainImplicitMemory, BrainApraxia, BrainHemineglect, BrainAgnosia, BrainProsopagnosia, BrainSomatosensoryCortex, BrainPremotorCortex, BrainSupplementaryMotor, BrainCerebellarAtaxia, BrainMotorNeuron, BrainSuprachiasmatic, BrainMoralCognition, BrainTrolleyProblem, BrainFetalBrain, BrainNeuralTube, BrainAdolescentBrain, BrainEpendymalCells, BrainRadialGlia, BrainCorticalPlate, BrainHPA, BrainCortisol, BrainVasopressin, BrainFMRI, BrainPET, BrainDTI, BrainMEG, BrainSPECT, BrainPleasureCircuit, BrainDeepBrainStimulation, BrainTMS, BrainTDCS, BrainWadaTest, BrainHemispherectomy, BrainSleepSpindles, BrainKComplex, BrainHypnagogia, BrainNarcolepsy, BrainMentalModels, BrainSituatedCognition, BrainDistributedCognition, BrainAffectiveComputing, BrainNeuromorphic, BrainNeuralMass, BrainMeanField, BrainGraphTheory, BrainSmallWorld, BrainActionPotential, BrainRestingPotential, BrainIonChannel, BrainSynapticTransmission, BrainHistamine, BrainReceptorTypes, BrainSignalTransduction, BrainSecondMessenger, BrainSynapticVesicle, BrainSchwannCells, BrainSubstantiaNigra, BrainLocusCoeruleus, BrainVentralTegmentalArea, BrainHabenula, BrainDentateGyrus, BrainBrocaArea, BrainWernickeArea, BrainInsulaDetailed, BrainPeriaqueductalGray, BrainSuperiorColliculus, BrainInferiorColliculus, BrainCranialNerves, BrainMeninges, BrainVentricles, BrainPons, BrainMedullaOblongata, BrainReticularFormation, BrainInternalCapsule, BrainOpticChiasm, BrainCaudateNucleus, BrainPutamen, BrainGlobusPallidus, BrainSeptumPellucidum, BrainAreaPostrema, BrainMammillaryBodies, BrainClaustrum, BrainNucleusAccumbens, BrainFornix, BrainRedNucleus, BrainSubthalamicNucleus, BrainCingulateGyrus, BrainParahippocampalGyrus, BrainRapheNuclei, BrainSubiculum, BrainAnteriorCommissure, BrainLateralGeniculateBody, BrainMedialGeniculateBody, BrainInferiorOlive, BrainCochlearNuclei, BrainSolitaryNucleus, BrainArcuateNucleus, BrainSupraopticNucleus, BrainParaventricularNucleus, BrainFastigialNucleus, BrainDentateNucleus, BrainOlfactoryBulb, BrainSeptalNuclei, BrainDiagonalBandOfBroca, BrainNucleusBasalis, BrainCorticospinalTract, BrainSpinothalamicTract, BrainDorsalColumn, BrainOpticRadiation, BrainRubrospinalTract, BrainCorticobulbarTract, BrainHippocampusProper, BrainChoroidPlexus, BrainCircleOfWillis, BrainGracileCuneate, BrainSuperiorOlivary, BrainPerirhinalCortex, BrainFimbria, BrainStriaTerminalis, BrainMedialLemniscus, BrainMedialForebrainBundle, BrainPulvinar, BrainVentromedialHypothalamus, BrainDorsomedialHypothalamus, BrainTectumTegmentum, BrainFacialColliculus, BrainPrecuneus, BrainAngularGyrus, BrainSupramarginalGyrus, BrainTemporoparietalJunction, BrainFusiformGyrus, BrainCalcarineSulcus, BrainCuneus, BrainLingualGyrus, BrainInterpeduncularNucleus, BrainNucleusAmbiguus, BrainParacentralLobule, BrainOrexin, BrainEndocannabinoids, BrainMelatonin, BrainNitricOxide, BrainSubstantiaNigraCompacta, BrainVentralHorn, BrainDorsalHorn, BrainCentralCanal, BrainCerebralPeduncles, BrainGrayWhiteMatter, BrainTentoriumFalx, BrainPrecentralGyrus, BrainPostcentralGyrus, BrainOrbitofrontalCortex, BrainTemporalPole, BrainConusMedullaris, BrainCaudaEquina, BrainLateralVentricles, BrainThirdVentricle, BrainFourthVentricle, BrainDepression, BrainAnxiety, BrainOCD, BrainPTSD, BrainVisualAgnosia, BrainAlexia, BrainAnosognosia, BrainAntonSyndrome, BrainWernickeKorsakoff, BrainCapgrasSyndrome, BrainCotardSyndrome, BrainAlienHand } from './homePageImports'

import { Link } from 'react-router-dom'
import { useUser, computeLevel, xpForNextLevel } from '../context/UserContext'
import { miniGames } from '../data/miniGamesData.js'
import BrainNetwork from '../components/BrainNetwork'
import EEGWave from '../components/EEGWave'
import LiveTicker from '../components/LiveTicker'
import GameOfTheDay from '../components/GameOfTheDay'
import BrainDailyInsight from '../components/BrainDailyInsight'
import DailyChallenge from '../components/DailyChallenge'
import BrainDailyQuests from '../components/BrainDailyQuests'
import BrainStatsOverview from '../components/BrainStatsOverview'
import BrainNotificationBell from '../components/BrainNotificationBell'
import BrainGameRecommender from '../components/BrainGameRecommender'
import BrainChallengeCountdown from '../components/BrainChallengeCountdown'
import BrainProgressRing from '../components/BrainProgressRing'


/* Animated counter hook */
function useCountUp(end, duration = 2000) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        const startTime = Date.now()
        const tick = () => {
          const elapsed = Date.now() - startTime
          const progress = Math.min(elapsed / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          setCount(Math.floor(eased * end))
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
        observer.disconnect()
      }
    }, { threshold: 0.5 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [end, duration])
  return [count, ref]
}

/* Pick a diverse set of recommended games from miniGames data */
function getRecommendedGames() {
  const skills = [...new Set(miniGames.map(g => g.skill))]
  const picked = []
  for (const skill of skills) {
    const candidates = miniGames.filter(g => g.skill === skill && g.desc && g.desc.length > 5)
    if (candidates.length) {
      picked.push(candidates[Math.floor(Math.random() * candidates.length)])
    }
    if (picked.length >= 12) break
  }
  // If we didn't get enough, fill with random games
  while (picked.length < 12) {
    const g = miniGames[Math.floor(Math.random() * miniGames.length)]
    if (!picked.some(x => x.id === g.id)) picked.push(g)
  }
  return picked.slice(0, 12)
}

const RECOMMENDED_GAMES = getRecommendedGames()

const GAME_NAMES = {
  schulte: '׳׳•׳— ׳©׳•׳׳˜׳”', reaction: '׳׳”׳™׳¨׳•׳× ׳×׳’׳•׳‘׳”', typing: '׳”׳§׳׳“׳” ׳׳”׳™׳¨׳”',
  memory: '׳–׳™׳›׳¨׳•׳ ׳–׳•׳’׳•׳×', sequence: '׳¡׳“׳¨׳•׳× ׳׳¡׳₪׳¨׳™׳', math: '׳—׳™׳©׳•׳‘ ׳׳”׳™׳¨',
  stroop: '׳׳‘׳—׳ ׳¡׳˜׳¨׳•׳₪', nBack: 'N-Back', aim: '׳׳™׳׳•׳ ׳׳™׳§׳•׳“',
  wordScramble: '׳₪׳™׳¢׳ ׳•׳— ׳׳™׳׳™׳', chimp: '׳׳‘׳—׳ ׳”׳©׳™׳׳₪׳ ׳–׳”', oddOneOut: '׳׳¦׳ ׳׳× ׳”׳©׳•׳ ׳”',
  focusGrid: '׳¨׳©׳× ׳”׳§׳©׳‘', reflex: '׳׳×׳’׳¨ ׳”׳¨׳₪׳׳§׳¡׳™׳', speedMatch: '׳”׳×׳׳׳” ׳׳”׳™׳¨׳”',
  memoryDigits: '׳–׳™׳›׳¨׳•׳ ׳¡׳₪׳¨׳•׳×', memoryColors: '׳–׳™׳›׳¨׳•׳ ׳¦׳‘׳¢׳™׳',
  pattern: '׳–׳™׳”׳•׳™ ׳“׳₪׳•׳¡׳™׳', colorChallenge: '׳׳×׳’׳¨ ׳¦׳‘׳¢׳™׳',
  word: '׳׳©׳—׳§׳™ ׳׳™׳׳™׳', counting: '׳¡׳₪׳™׳¨׳”', focusFind: '׳׳¦׳™׳׳× ׳׳•׳§׳“',
  logic: '׳׳•׳’׳™׳§׳”', goNoGo: 'Go/No-Go', stopSignal: '׳¡׳™׳׳ ׳¢׳¦׳•׳¨',
  taskSwitch: '׳”׳—׳׳₪׳× ׳׳©׳™׳׳•׳×', keepTrack: '׳׳¢׳§׳‘', dualTask: '׳׳©׳™׳׳” ׳›׳₪׳•׳׳”',
  mentalRotation: '׳¡׳™׳‘׳•׳‘ ׳׳ ׳˜׳׳™', visualSearch: '׳—׳™׳₪׳•׳© ׳•׳™׳–׳•׳׳׳™',
  comparison: '׳”׳©׳•׳•׳׳”', flanker: '׳₪׳׳ ׳§׳¨', corsi: 'Corsi',
}

function RecentActivity() {
  const [counts, setCounts] = useState({})
  useEffect(() => {
    try {
      const raw = localStorage.getItem('da_game_counts')
      if (raw) setCounts(JSON.parse(raw))
    } catch {}
  }, [])

  const entries = Object.entries(counts)
    .filter(([_, c]) => c > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)

  if (entries.length === 0) {
    return (
      <div className="activity-empty">
        <div className="glass-premium activity-empty-card">
          <div className="activity-empty-icon">נ®</div>
          <h3 className="activity-empty-title">׳¢׳“׳™׳™׳ ׳׳ ׳©׳™׳—׳§׳×?</h3>
          <p className="activity-empty-text">׳”׳×׳—׳ ׳׳©׳—׳§ ׳•׳›׳׳ ׳×׳•׳₪׳™׳¢ ׳”׳”׳™׳¡׳˜׳•׳¨׳™׳” ׳©׳׳</p>
          <Link to="/games" className="hero-cta btn-sm">
            ׳”׳×׳—׳ ׳׳©׳—׳§ ג
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="activity-grid">
        {entries.map(([key, count]) => (
          <Link
            key={key}
            to={`/game/${key}`}
            className="glass-premium hover-lift activity-card"
          >
            <div>
              <div className="activity-title">{GAME_NAMES[key] || key}</div>
              <div className="activity-count">
                {count} ׳׳©׳—׳§׳™׳
              </div>
            </div>
            <div className="activity-arrow">ג</div>
          </Link>
        ))}
    </div>
  )
}

function WelcomeBanner() {
  const { userStats } = useUser()
  if (!userStats || !userStats.lastPlayedDate) return null
  const level = userStats.level || computeLevel(userStats.xp || 0)
  const xp = userStats.xp || 0
  const nextXp = xpForNextLevel(level)
  const prevXp = xpForNextLevel(level - 1)
  const progress = Math.min(100, Math.round(((xp - prevXp) / (nextXp - prevXp)) * 100))
  const streak = userStats.streak || 0
  const today = new Date().toISOString().split('T')[0]
  const playedToday = userStats.lastPlayedDate === today

  return (
    <div className="welcome-banner-wrapper">
      <div className="glass-premium welcome-banner">
        <div className="welcome-banner-user">
          <div className="rotating-border level-avatar">
            {level}
          </div>
          <div>
            <div className="welcome-title">׳‘׳¨׳•׳›׳™׳ ׳”׳©׳‘׳™׳! {playedToday ? 'ג… ׳©׳™׳—׳§׳× ׳”׳™׳•׳' : 'נ‘‹ ׳׳•׳›׳ ׳׳׳×׳’׳¨?'}</div>
            <div className="welcome-subtitle">
              ׳¨׳׳” {level} ֲ· {streak >= 2 ? `${streak} ׳™׳׳™׳ ׳‘׳¨׳¦׳£ נ”¥` : streak === 1 ? '׳™׳•׳ 1 נ”¥' : '׳”׳×׳—׳ ׳¨׳¦׳£ ׳”׳™׳•׳!'}
            </div>
          </div>
        </div>
        <div className="xp-bar-container">
          <div className="xp-bar-labels">
            <span>XP</span>
            <span>{xp} / {nextXp}</span>
          </div>
          <div className="xp-bar-track">
            <div className="xp-bar-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>
    </div>
  )
}

/* Animated stat with count-up */
function StatCard({ end, suffix, label, delay = 0 }) {
  const [count, ref] = useCountUp(end, 2000)
  return (
    <div ref={ref} className="stat-card-premium glass-premium stat-card" style={{ animationDelay: `${delay}ms` }}>
      <div className="shimmer-text stat-value">
        {count}{suffix}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

function HomePage() {
  return (
    <div>
      <section className="hero">
        <BrainNetwork />
        <div className="aurora-bg" />
        <div className="floating-orb orb-1" />
        <div className="floating-orb orb-2" />
        <div className="floating-orb orb-3" />

        <div className="hero-brand">
          <div className="hero-brand-logo">
            <div className="hero-brand-mark float">
              <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="brandGrad2" x1="8" y1="8" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#2ec4b6"/>
                    <stop offset="1" stopColor="#a855f7"/>
                  </linearGradient>
                </defs>
                <circle cx="20" cy="20" r="19" stroke="url(#brandGrad2)" strokeWidth="1.5" fill="none" opacity="0.25"/>
                <circle cx="20" cy="20" r="12" fill="url(#brandGrad2)" opacity="0.15"/>
                <path d="M20 8C20 8 14 14 14 20C14 26 20 32 20 32C20 32 26 26 26 20C26 14 20 8 20 8Z" fill="url(#brandGrad2)"/>
                <circle cx="20" cy="16" r="2.5" fill="#ffffff"/>
              </svg>
            </div>
            <span className="hero-brand-text shimmer-text">׳“׳¢</span>
            <svg className="hero-brand-underline" viewBox="0 0 120 8" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="underlineGrad2" x1="0" y1="0" x2="120" y2="0" gradientUnits="userSpaceOnUse">
                  <stop stopColor="rgba(46, 196, 182,0)"/>
                  <stop offset="0.5" stopColor="rgba(46, 196, 182,0.8)"/>
                  <stop offset="1" stopColor="rgba(168,85,247,0)"/>
                </linearGradient>
              </defs>
              <path d="M2 6C30 2 60 2 118 6" stroke="url(#underlineGrad2)" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <div className="hero-brand-subtitle">׳׳§׳“׳׳™׳™׳× ׳׳™׳׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™</div>
        </div>
        <div style={{ position: 'absolute', top: 20, left: 20, zIndex: 10 }}>
          <BrainNotificationBell />
        </div>

        <h1>
          <span className="hero-line1">׳”׳׳•׳— ׳©׳׳</span>
          <span className="hero-line2 shimmer-text neon-glow">׳™׳›׳•׳ ׳™׳•׳×׳¨</span>
        </h1>

        <p className="hero-subtitle">
          ׳”׳׳¢׳¨׳›׳× ׳”׳׳×׳§׳“׳׳× ׳‘׳¢׳•׳׳ ׳׳׳™׳׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™. ׳׳‘׳•׳¡׳¡׳× ׳¢׳ ׳׳—׳§׳¨׳™׳ ׳׳•׳›׳—׳™׳ ׳•׳׳•׳×׳׳׳× ׳׳›׳ ׳’׳™׳ ׳•׳¨׳׳”.
          ׳©׳₪׳¨ ׳×׳©׳•׳׳× ׳׳‘, ׳–׳™׳›׳¨׳•׳ ׳•׳׳”׳™׳¨׳•׳× ׳×׳’׳•׳‘׳” ג€” ׳”׳“׳¨׳ ׳”׳׳“׳¢׳™׳× ׳׳”׳×׳—׳“׳©׳•׳× ׳׳•׳—׳™׳×.
        </p>

        <div className="hero-cta-row">
          <Link to="/games" className="hero-cta hero-cta-large magnetic-btn glow-pulse shine">
            ׳”׳×׳—׳ ׳׳׳׳ ג†’
          </Link>
          <Link to="/science" className="hero-cta-secondary magnetic-btn">
            ׳׳׳” ׳–׳” ׳¢׳•׳‘׳“?
          </Link>
        </div>

        <div className="quality-badges">
          <span className="quality-badge quality-badge-cyan">ג“ ׳—׳™׳ ׳ ׳׳—׳׳•׳˜׳™׳</span>
          <span className="quality-badge quality-badge-purple">ג“ ׳׳‘׳•׳¡׳¡ ׳׳—׳§׳¨</span>
          <span className="quality-badge quality-badge-green">ג“ ׳‘׳׳™ ׳׳ ׳•׳™</span>
          <span className="quality-badge quality-badge-gold">ג“ ׳‘׳׳™ ׳›׳¨׳˜׳™׳¡ ׳׳©׳¨׳׳™</span>
        </div>

        <div className="hero-trust-logos">
          {trustLogos.map((name) => (
            <div key={name} className="hero-trust-item">
              <span>{name}</span>
            </div>
          ))}
        </div>

        <button className="scroll-indicator" onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })} aria-label="׳’׳׳•׳ ׳׳׳˜׳”">
          <span className="scroll-indicator-text">׳’׳׳•׳</span>
          <div className="scroll-indicator-arrow" />
        </button>
      </section>

      <section style={{ padding: '24px', background: 'linear-gradient(135deg, rgba(46, 196, 182,0.08), rgba(168,85,247,0.08))', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap', justifyContent: 'center' }}>
          <div style={{ fontSize: 32 }}>נ–¥ן¸</div>
          <div style={{ textAlign: 'right', flex: '1 1 300px' }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>׳”׳•׳¨׳“ ׳׳× ׳“׳¢ ׳׳׳—׳©׳‘ ג€” ׳¢׳•׳‘׳“ ׳׳•׳₪׳׳™׳™׳!</h3>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>׳›׳ 900+ ׳”׳׳•׳“׳•׳׳™׳, ׳›׳ ׳”׳׳©׳—׳§׳™׳, ׳”׳›׳ ׳׳•׳₪׳׳™׳™׳. ׳¦׳‘׳•׳¨ ׳ ׳§׳•׳“׳•׳× ׳׳• ׳§׳ ׳” ׳¨׳™׳©׳™׳•׳ ג€” ׳•׳₪׳×׳— ׳”׳›׳.</p>
          </div>
          <Link to="/download" className="hero-cta" style={{ padding: '8px 20px', fontSize: 13, whiteSpace: 'nowrap' }}>
            ׳”׳•׳¨׳“ ׳¢׳›׳©׳™׳• ג
          </Link>
        </div>
      </section>

      <div className="wave-separator">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="shape-fill"></path>
        </svg>
      </div>

      <LiveTicker />

      <WelcomeBanner />

      <section className="reveal-blur mesh-gradient" style={{ padding: '80px 24px', position: 'relative' }}>
        <div className="aurora-bg" />
        <div className="stats-grid">
          <StatCard end={100} suffix="+" label="׳׳©׳—׳§׳™׳ ׳׳“׳¢׳™׳™׳" delay={0} />
          <StatCard end={14} suffix="" label="׳§׳˜׳’׳•׳¨׳™׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳•׳×" delay={100} />
          <StatCard end={50} suffix="K+" label="׳×׳¨׳’׳™׳׳™׳ ׳™׳™׳—׳•׳“׳™׳™׳" delay={200} />
          <StatCard end={0} suffix="ג‚×" label="׳—׳™׳ ׳ ׳׳’׳׳¨׳™" delay={300} />
        </div>
        <div style={{ maxWidth: 600, margin: '40px auto', position: 'relative', zIndex: 2 }}>
          <BrainStatsOverview />
        </div>
        <div className="section-divider" style={{ maxWidth: 200, marginBottom: 80 }} />

        <div className="section-header">
          <div className="section-label">׳׳×׳’׳¨ ׳™׳•׳׳™</div>
          <h2 className="section-headline">׳›׳ ׳™׳•׳ ׳׳©׳—׳§ ׳—׳“׳© ׳׳©׳™׳₪׳•׳¨ ׳”׳׳•׳—</h2>
          <p className="section-lead">
            ׳”׳׳×׳’׳¨ ׳”׳׳•׳׳׳¥ ׳׳”׳™׳•׳ ׳׳•׳×׳׳ ׳׳¡׳™׳‘׳•׳‘ ׳׳–׳•׳¨׳™ ׳׳•׳— ג€” ׳›׳ ׳×׳‘׳˜׳™׳— ׳׳™׳׳•׳ ׳׳׳•׳–׳ ׳‘׳›׳ ׳”׳׳–׳•׳¨׳™׳.
          </p>
          <DailyChallenge />
          <BrainDailyQuests />
          <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 24, flexWrap: 'wrap' }}>
            <BrainProgressRing value={2} max={3} label="׳”׳™׳•׳" sublabel="׳׳©׳™׳׳•׳×" color="#2ec4b6" />
            <BrainProgressRing value={14} max={30} label="׳¨׳¦׳£" sublabel="׳™׳׳™׳" color="#FFD700" />
          </div>
          <div style={{ marginTop: 20 }}>
            <BrainChallengeCountdown />
          </div>
        </div>

        <div style={{ maxWidth: 700, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <BrainDailyInsight />
        </div>

        <div style={{ maxWidth: 800, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <GameOfTheDay />
        </div>

        <div style={{ maxWidth: 500, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <BrainGameRecommender />
        </div>

      </section>

      {/* EXPLORE MORE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳’׳׳” ׳¢׳•׳“</div>
          <h2 className="section-headline">׳׳¨׳›׳–׳™ ׳׳™׳׳•׳, ׳‘׳¨׳™׳׳•׳× ׳•׳›׳׳™׳</h2>
          <p className="section-lead">
            ׳›׳ ׳”׳›׳׳™׳, ׳”׳׳©׳—׳§׳™׳ ׳•׳”׳׳™׳“׳¢ ׳”׳׳“׳¢׳™ ג€” ׳׳—׳•׳׳§׳™׳ ׳׳“׳₪׳™׳ ׳™׳™׳¢׳•׳“׳™׳™׳ ׳׳ ׳™׳•׳•׳˜ ׳§׳.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24, maxWidth: 1100, margin: "0 auto 40px", position: "relative", zIndex: 2 }}>
          <Link to="/training" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #6366f1, #818cf8)" }}>נ¯</div>
            <h3 className="audience-title">׳׳™׳׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™</h3>
            <p className="audience-desc">60+ ׳׳©׳—׳§׳™׳ ׳•׳׳×׳’׳¨׳™׳ ׳׳—׳™׳–׳•׳§ ׳–׳™׳›׳¨׳•׳, ׳§׳©׳‘, ׳׳”׳™׳¨׳•׳× ׳•׳׳•׳’׳™׳§׳”.</p>
            <span className="arrow-link">׳׳“׳£ ׳”׳׳™׳׳•׳ ג</span>
          </Link>
          <Link to="/wellness" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #10b981, #34d399)" }}>נ¿</div>
            <h3 className="audience-title">׳‘׳¨׳™׳׳•׳× ׳”׳׳•׳—</h3>
            <p className="audience-desc">׳©׳™׳ ׳”, ׳×׳–׳•׳ ׳”, ׳׳“׳™׳˜׳¦׳™׳”, ׳ ׳©׳™׳׳” ׳•׳›׳•׳©׳¨ ג€” ׳˜׳₪׳ ׳‘׳׳•׳— ׳›׳׳• ׳‘׳’׳•׳£.</p>
            <span className="arrow-link">׳׳“׳£ ׳”׳‘׳¨׳™׳׳•׳× ג</span>
          </Link>
          <Link to="/tools" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #f59e0b, #fbbf24)" }}>נ§°</div>
            <h3 className="audience-title">׳›׳׳™׳ ׳™׳•׳׳™׳™׳</h3>
            <p className="audience-desc">׳˜׳™׳™׳׳¨׳™׳, ׳׳¢׳§׳‘׳™׳, ׳™׳•׳׳ ׳™׳ ׳•׳›׳׳™׳ ׳׳©׳׳™׳¨׳” ׳¢׳ ׳©׳’׳¨׳” ׳׳•׳₪׳˜׳™׳׳׳™׳×.</p>
            <span className="arrow-link">׳׳“׳£ ׳”׳›׳׳™׳ ג</span>
          </Link>
          <Link to="/lab" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #ec4899, #f472b6)" }}>נ§×</div>
            <h3 className="audience-title">׳׳¢׳‘׳“׳” ׳ ׳•׳™׳¨׳•׳׳•׳’׳™׳×</h3>
            <p className="audience-desc">׳׳ ׳˜׳•׳׳™׳”, ׳›׳™׳׳™׳” ׳׳•׳—׳™׳×, ׳’׳׳™ ׳׳•׳— ׳•׳›׳ ׳”׳™׳“׳¢ ׳”׳׳“׳¢׳™.</p>
            <span className="arrow-link">׳׳׳¢׳‘׳“׳” ג</span>
          </Link>
          <Link to="/atlas" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #2ec4b6, #a855f7)" }}>נ—÷ן¸</div>
            <h3 className="audience-title">׳׳˜׳׳¡ ׳”׳׳•׳—</h3>
            <p className="audience-desc">30 ׳׳–׳•׳¨׳™׳, 24 ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳, 25 ׳׳•׳©׳’׳™ ׳₪׳׳¡׳˜׳™׳•׳× ׳•׳¢׳•׳“ ג€” ׳”׳›׳ ׳‘׳׳§׳•׳ ׳׳—׳“.</p>
            <span className="arrow-link">׳׳׳˜׳׳¡ ג</span>
          </Link>
          <Link to="/deep-structures" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #7c3aed, #c084fc)" }}>ג«</div>
            <h3 className="audience-title">׳׳‘׳ ׳™׳ ׳¢׳׳•׳§׳™׳</h3>
            <p className="audience-desc">׳”׳—׳•׳׳¨׳” ׳”׳©׳—׳•׳¨׳”, ׳”׳׳§׳•׳ ׳”׳›׳—׳•׳, ׳‘׳–׳ ׳’׳ ׳’׳׳™׳”, ׳”׳™׳₪׳•׳×׳׳׳•׳¡ ׳•׳¢׳•׳“ ג€” ׳’׳׳” ׳׳× ׳”׳׳‘׳ ׳™׳ ׳©׳׳₪׳¢׳™׳׳™׳ ׳׳•׳×׳.</p>
            <span className="arrow-link">׳׳׳‘׳ ׳™׳ ׳¢׳׳•׳§׳™׳ ג</span>
          </Link>
          <Link to="/encyclopedia" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #0ea5e9, #38bdf8)" }}>נ“–</div>
            <h3 className="audience-title">׳׳ ׳¦׳™׳§׳׳•׳₪׳“׳™׳” ׳׳•׳—׳™׳×</h3>
            <p className="audience-desc">100+ ׳׳–׳•׳¨׳™׳, ׳׳¡׳׳•׳׳™׳, ׳×׳׳™׳ ׳•׳”׳•׳¨׳׳•׳ ׳™׳ ג€” ׳”׳›׳ ׳‘׳׳§׳•׳ ׳׳—׳“ ׳¢׳ ׳—׳™׳₪׳•׳© ׳׳׳.</p>
            <span className="arrow-link">׳׳׳ ׳¦׳™׳§׳׳•׳₪׳“׳™׳” ג</span>
          </Link>
          <Link to="/brain-quiz" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #f59e0b, #fbbf24)" }}>נ§ </div>
            <h3 className="audience-title">׳—׳™׳“׳•׳ ׳”׳׳•׳—</h3>
            <p className="audience-desc">50+ ׳©׳׳׳•׳× ׳׳“׳¢׳™׳•׳× ג€” ׳‘׳“׳•׳§ ׳›׳׳” ׳׳×׳” ׳׳›׳™׳¨ ׳׳× ׳”׳׳•׳— ׳©׳׳.</p>
            <span className="arrow-link">׳׳—׳™׳“׳•׳ ג</span>
          </Link>
          <Link to="/cells" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #06b6d4, #2ec4b6)" }}>נ”¬</div>
            <h3 className="audience-title">׳‘׳™׳•׳׳•׳’׳™׳” ׳×׳׳™׳×</h3>
            <p className="audience-desc">׳ ׳•׳™׳¨׳•׳ ׳™׳, ׳׳¡׳˜׳¨׳•׳¦׳™׳˜׳™׳, ׳׳™׳§׳¨׳•׳’׳׳™׳”, ׳׳•׳׳™׳’׳•׳“׳ ׳“׳¨׳•׳¦׳™׳˜׳™׳ ׳•׳×׳׳™ ׳©׳•׳•׳׳ ג€” ׳›׳ ׳×׳׳™ ׳”׳׳•׳— ׳‘׳׳§׳•׳ ׳׳—׳“.</p>
            <span className="arrow-link">׳׳×׳׳™ ׳”׳׳•׳— ג</span>
          </Link>
          <Link to="/spatial" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #10b981, #34d399)" }}>נ§­</div>
            <h3 className="audience-title">׳ ׳™׳•׳•׳˜ ׳׳¨׳—׳‘׳™</h3>
            <p className="audience-desc">׳×׳׳™ ׳׳§׳•׳, ׳×׳׳™ ׳¨׳©׳×, ׳×׳׳™ ׳›׳™׳•׳•׳ ׳¨׳׳© ג€” ׳”-GPS ׳”׳₪׳ ׳™׳׳™ ׳©׳ ׳”׳׳•׳— ׳©׳–׳›׳” ׳‘׳₪׳¨׳¡ ׳ ׳•׳‘׳.</p>
            <span className="arrow-link">׳׳ ׳™׳•׳•׳˜ ׳׳¨׳—׳‘׳™ ג</span>
          </Link>
          <Link to="/memory" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #f59e0b, #fbbf24)" }}>נ§ </div>
            <h3 className="audience-title">׳”׳–׳™׳›׳¨׳•׳ ׳”׳׳ ׳•׳©׳™</h3>
            <p className="audience-desc">׳¡׳•׳’׳™ ׳–׳™׳›׳¨׳•׳, ׳׳ ׳’׳ ׳•׳ ׳™׳, ׳˜׳›׳ ׳™׳§׳•׳× ׳©׳™׳₪׳•׳¨, ׳—׳™׳–׳•׳§ ׳¡׳™׳ ׳₪׳˜׳™ ׳•׳׳¨׳׳•׳ ׳•׳× ׳–׳™׳›׳¨׳•׳ ג€” ׳”׳›׳ ׳¢׳ ׳׳™׳ ׳”׳׳•׳— ׳–׳•׳›׳¨.</p>
            <span className="arrow-link">׳׳–׳™׳›׳¨׳•׳ ג</span>
          </Link>
          <Link to="/emotions" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #ec4899, #f472b6)" }}>נ’—</div>
            <h3 className="audience-title">׳”׳¢׳•׳׳ ׳”׳¨׳’׳©׳™</h3>
            <p className="audience-desc">׳₪׳—׳“, ׳©׳׳—׳”, ׳׳׳₪׳×׳™׳”, ׳׳•׳§׳¡׳™׳˜׳•׳¦׳™׳, ׳׳¢׳’׳׳™ ׳×׳’׳׳•׳ ׳•׳¨׳’׳•׳׳¦׳™׳” ׳¨׳’׳©׳™׳× ג€” ׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳›׳ ׳¨׳’׳©.</p>
            <span className="arrow-link">׳׳¨׳’׳©׳•׳× ג</span>
          </Link>
          <Link to="/learning" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #8b5cf6, #a78bfa)" }}>נ“</div>
            <h3 className="audience-title">׳׳™׳ ׳”׳׳•׳— ׳׳•׳׳“</h3>
            <p className="audience-desc">׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×, ׳׳¡׳˜׳¨׳˜׳’׳™׳•׳× ׳׳׳™׳“׳”, ׳׳˜׳-׳§׳•׳’׳ ׳™׳¦׳™׳” ׳•׳›׳׳™׳ ׳׳™׳ ׳˜׳¨׳׳§׳˜׳™׳‘׳™׳™׳ ג€” ׳׳׳׳•׳“ ׳׳׳׳•׳“ ׳ ׳›׳•׳.</p>
            <span className="arrow-link">׳׳׳׳™׳“׳” ג</span>
          </Link>
          <Link to="/disorders" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #ef4444, #f87171)" }}>נ©÷</div>
            <h3 className="audience-title">׳׳—׳׳•׳× ׳•׳׳™׳§׳•׳™׳™׳</h3>
            <p className="audience-desc">׳׳׳¦׳”׳™׳™׳׳¨, ׳₪׳¨׳§׳™׳ ׳¡׳•׳, ׳©׳‘׳¥, ׳”׳×׳׳›׳¨׳•׳×, ׳”׳₪׳¨׳¢׳•׳× ׳©׳™׳ ׳” ׳•׳©׳™׳§׳•׳ ג€” ׳”׳׳•׳— ׳”׳—׳•׳׳” ׳•׳׳×׳׳•׳©׳©.</p>
            <span className="arrow-link">׳׳׳—׳׳•׳× ג</span>
          </Link>
          <Link to="/development" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #14b8a6, #2dd4bf)" }}>נ‘¶</div>
            <h3 className="audience-title">׳”׳×׳₪׳×׳—׳•׳× ׳•׳–׳“׳§׳ ׳•׳×</h3>
            <p className="audience-desc">׳׳•׳— ׳”׳¢׳•׳‘׳¨, ׳™׳׳“׳•׳×, ׳”׳×׳‘׳’׳¨׳•׳×, ׳–׳“׳§׳ ׳•׳×, ׳ ׳•׳™׳¨׳•׳’׳ ׳–׳” ׳•׳¢׳×׳•׳“׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳× ג€” ׳”׳׳•׳— ׳‘׳›׳ ׳’׳™׳.</p>
            <span className="arrow-link">׳׳”׳×׳₪׳×׳—׳•׳× ג</span>
          </Link>
          <Link to="/consciousness" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #a855f7, #c084fc)" }}>ג¨</div>
            <h3 className="audience-title">׳×׳•׳“׳¢׳” ׳•׳₪׳™׳׳•׳¡׳•׳₪׳™׳”</h3>
            <p className="audience-desc">׳—׳•׳₪׳© ׳”׳¨׳¦׳•׳, ׳—׳׳•׳׳•׳×, ׳×׳™׳׳•׳¨׳™׳•׳× ׳×׳•׳“׳¢׳”, ׳ ׳•׳™׳¨׳•׳׳×׳™׳§׳” ג€” ׳”׳©׳׳׳•׳× ׳”׳’׳“׳•׳׳•׳× ׳©׳ ׳”׳׳•׳—.</p>
            <span className="arrow-link">׳׳×׳•׳“׳¢׳” ג</span>
          </Link>
          <Link to="/technology" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #3b82f6, #60a5fa)" }}>נ₪–</div>
            <h3 className="audience-title">׳˜׳›׳ ׳•׳׳•׳’׳™׳” ׳׳•׳—׳™׳×</h3>
            <p className="audience-desc">fMRI, Neuralink, Optogenetics, BCI, CRISPR, Organoids ג€” ׳”׳˜׳›׳ ׳•׳׳•׳’׳™׳” ׳©׳§׳•׳¨׳׳× ׳•׳׳×׳§׳ ׳× ׳׳× ׳”׳׳•׳—.</p>
            <span className="arrow-link">׳׳˜׳›׳ ׳•׳׳•׳’׳™׳” ג</span>
          </Link>
          <Link to="/sleep" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #6366f1, #818cf8)" }}>נ™</div>
            <h3 className="audience-title">׳©׳™׳ ׳” ׳•׳”׳׳•׳—</h3>
            <p className="audience-desc">׳©׳׳‘׳™ ׳©׳™׳ ׳”, ׳—׳׳•׳׳•׳×, ׳§׳•׳ ׳¡׳•׳׳™׳“׳¦׳™׳”, ׳׳—׳–׳•׳¨׳™׳•׳× ׳•׳›׳׳™׳ ׳׳©׳™׳₪׳•׳¨ ׳׳™׳›׳•׳× ׳”׳©׳™׳ ׳”.</p>
            <span className="arrow-link">׳׳©׳™׳ ׳” ג</span>
          </Link>
          <Link to="/nutrition" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #22c55e, #4ade80)" }}>נ¥—</div>
            <h3 className="audience-title">׳×׳–׳•׳ ׳” ׳׳•׳—׳™׳×</h3>
            <p className="audience-desc">׳׳•׳׳’׳”-3, ׳׳’׳ ׳–׳™׳•׳, ׳׳‘׳¥, ׳‘׳¨׳–׳, ׳•׳™׳˜׳׳™׳ D ג€” ׳׳” ׳”׳׳•׳›׳ ׳¢׳•׳©׳” ׳׳׳•׳—.</p>
            <span className="arrow-link">׳׳×׳–׳•׳ ׳” ג</span>
          </Link>
          <Link to="/exercise" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #f97316, #fb923c)" }}>נƒ</div>
            <h3 className="audience-title">׳›׳•׳©׳¨ ׳•׳׳•׳—</h3>
            <p className="audience-desc">BDNF, ׳–׳¨׳™׳׳× ׳“׳, ׳ ׳•׳™׳¨׳•׳’׳ ׳–׳” ג€” ׳׳™׳ ׳₪׳¢׳™׳׳•׳× ׳’׳•׳₪׳ ׳™׳× ׳׳©׳ ׳” ׳׳× ׳”׳׳•׳—.</p>
            <span className="arrow-link">׳׳›׳•׳©׳¨ ג</span>
          </Link>
          <Link to="/stress" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #e11d48, #fb7185)" }}>נ§˜</div>
            <h3 className="audience-title">׳׳—׳¥ ׳•׳¨׳’׳™׳¢׳”</h3>
            <p className="audience-desc">HPA axis, ׳§׳•׳¨׳˜׳™׳–׳•׳, ׳׳“׳™׳˜׳¦׳™׳”, ׳ ׳©׳™׳׳•׳× ׳•׳›׳׳™׳ ׳׳”׳¨׳’׳¢׳× ׳”׳׳•׳—.</p>
            <span className="arrow-link">׳׳¨׳’׳™׳¢׳” ג</span>
          </Link>
          <Link to="/creativity" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #d946ef, #e879f9)" }}>נ¨</div>
            <h3 className="audience-title">׳™׳¦׳™׳¨׳×׳™׳•׳×</h3>
            <p className="audience-desc">Flow state, DMN, ׳—׳©׳™׳‘׳” ׳׳˜׳¨׳׳™׳× ג€” ׳”׳ ׳•׳™׳¨׳•׳׳“׳¢ ׳©׳ ׳¨׳¢׳™׳•׳ ׳•׳× ׳—׳“׳©׳™׳.</p>
            <span className="arrow-link">׳׳™׳¦׳™׳¨׳×׳™׳•׳× ג</span>
          </Link>
          <Link to="/attention" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #0891b2, #2ec4b6)" }}>נ¯</div>
            <h3 className="audience-title">׳§׳©׳‘ ׳•׳¨׳™׳›׳•׳–</h3>
            <p className="audience-desc">׳¨׳©׳×׳•׳× ׳§׳©׳‘, ADHD, ׳§׳©׳‘ ׳׳׳•׳§׳“, ׳׳—׳•׳׳§ ׳•׳׳×׳׳™׳“ ג€” ׳׳™׳ ׳”׳׳•׳— ׳׳×׳¨׳›׳–.</p>
            <span className="arrow-link">׳׳§׳©׳‘ ג</span>
          </Link>
          <Link to="/language" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #7c3aed, #a78bfa)" }}>נ’¬</div>
            <h3 className="audience-title">׳©׳₪׳” ׳•׳׳•׳—</h3>
            <p className="audience-desc">Broca, Wernicke, ׳§׳¨׳™׳׳”, ׳›׳×׳™׳‘׳”, ׳׳•׳–׳™׳§׳” ג€” ׳”׳׳•׳— ׳©׳׳“׳‘׳¨, ׳§׳•׳¨׳ ׳•׳©׳¨.</p>
            <span className="arrow-link">׳׳©׳₪׳” ג</span>
          </Link>
          <Link to="/decisions" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #ca8a04, #facc15)" }}>ג–ן¸</div>
            <h3 className="audience-title">׳§׳‘׳׳× ׳”׳—׳׳˜׳•׳×</h3>
            <p className="audience-desc">System 1 vs 2, ׳”׳˜׳™׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳•׳×, PFC ׳•׳”׳׳•׳— ׳©׳‘׳•׳—׳¨ ׳›׳ ׳¨׳’׳¢.</p>
            <span className="arrow-link">׳׳”׳—׳׳˜׳•׳× ג</span>
          </Link>
          <Link to="/habits" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #475569, #94a3b8)" }}>נ”</div>
            <h3 className="audience-title">׳”׳¨׳’׳׳™׳ ׳•׳©׳’׳¨׳”</h3>
            <p className="audience-desc">׳׳•׳₪ ׳”׳¨׳’׳׳™׳, Habit Stacking, ׳₪׳•׳׳•׳“׳•׳¨׳•, ׳ ׳™׳”׳•׳ ׳–׳׳ ג€” ׳”׳׳•׳— ׳©׳ ׳”׳©׳’׳¨׳”.</p>
            <span className="arrow-link">׳׳”׳¨׳’׳׳™׳ ג</span>
          </Link>
          <Link to="/perception" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #f43f5e, #fb7185)" }}>נ‘ן¸</div>
            <h3 className="audience-title">׳—׳™׳©׳” ׳•׳”׳׳•׳—</h3>
            <p className="audience-desc">׳¨׳׳™׳™׳”, ׳©׳׳™׳¢׳”, ׳׳’׳¢, ׳›׳׳‘, ׳₪׳¨׳•׳₪׳¨׳™׳•׳¡׳₪׳¦׳™׳”, ׳¡׳™׳ ׳¡׳×׳–׳™׳” ג€” ׳׳™׳ ׳”׳׳•׳— ׳׳¨׳’׳™׳© ׳׳× ׳”׳¢׳•׳׳.</p>
            <span className="arrow-link">׳׳—׳™׳©׳” ג</span>
          </Link>
          <Link to="/social" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #0ea5e9, #38bdf8)" }}>נ₪</div>
            <h3 className="audience-title">׳”׳׳•׳— ׳”׳—׳‘׳¨׳×׳™</h3>
            <p className="audience-desc">׳׳׳₪׳×׳™׳”, ׳׳¨׳׳” ׳ ׳•׳™׳¨׳•׳ ׳™׳, ׳×׳™׳׳•׳¨׳™׳” ׳©׳ ׳×׳•׳“׳¢׳”, ׳׳•׳§׳¡׳™׳˜׳•׳¦׳™׳ ג€” ׳”׳׳•׳— ׳©׳ ׳”׳§׳©׳¨.</p>
            <span className="arrow-link">׳׳—׳‘׳¨׳” ג</span>
          </Link>
          <Link to="/gut" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #84cc16, #a3e635)" }}>נ¦ </div>
            <h3 className="audience-title">׳¦׳™׳¨ ׳׳•׳—-׳׳¢׳™</h3>
            <p className="audience-desc">׳׳™׳§׳¨׳•׳‘׳™׳•׳, Vagus nerve, serotonin ׳‘׳׳¢׳™ ג€” ׳”׳‘׳˜׳ ׳©׳׳ ׳”׳׳× ׳׳× ׳”׳׳•׳—.</p>
            <span className="arrow-link">׳׳׳¢׳™ ג</span>
          </Link>
          <Link to="/neurodiversity" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #c026d3, #e879f9)" }}>נˆ</div>
            <h3 className="audience-title">׳’׳™׳•׳•׳ ׳ ׳•׳™׳¨׳•׳׳•׳’׳™</h3>
            <p className="audience-desc">ADHD, ׳¡׳™׳ ׳¡׳×׳–׳™׳”, ׳¡׳‘׳ ׳˜, ׳₪׳¨׳•׳¡׳•׳₪׳’׳ ׳•׳–׳™׳” ג€” ׳”׳׳•׳—׳™׳ ׳”׳©׳•׳ ׳™׳ ׳©׳¢׳•׳©׳™׳ ׳׳•׳×׳ ׳• ׳׳™׳•׳—׳“׳™׳.</p>
            <span className="arrow-link">׳׳’׳™׳•׳•׳ ג</span>
          </Link>
          <Link to="/myths" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #f59e0b, #fbbf24)" }}>ג“</div>
            <h3 className="audience-title">׳׳™׳×׳•׳¡׳™׳ ׳¢׳ ׳”׳׳•׳—</h3>
            <p className="audience-desc">10% ׳׳”׳׳•׳—, ׳׳•׳— ׳™׳׳ ׳™ ׳•׳©׳׳׳׳™, ׳¡׳•׳›׳¨ ׳•׳”׳×׳ ׳”׳’׳•׳× ג€” ׳‘׳“׳™׳§׳× ׳”׳׳׳× ׳׳׳—׳•׳¨׳™ ׳”׳׳™׳×׳•׳¡׳™׳.</p>
            <span className="arrow-link">׳׳׳™׳×׳•׳¡׳™׳ ג</span>
          </Link>
          <Link to="/motor" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #dc2626, #f87171)" }}>נ‹ן¸</div>
            <h3 className="audience-title">׳×׳ ׳•׳¢׳” ׳•׳”׳׳•׳—</h3>
            <p className="audience-desc">׳§׳׳™׳₪׳× ׳׳•׳— ׳׳•׳˜׳•׳¨׳™׳×, ׳׳•׳— ׳”׳§׳•׳¨׳§׳¢, ׳’׳ ׳’׳׳™׳•׳ ׳”׳‘׳¡׳™׳¡, ׳׳¨׳׳” ׳ ׳•׳™׳¨׳•׳ ׳™׳ ג€” ׳”׳׳•׳— ׳©׳׳ ׳™׳¢.</p>
            <span className="arrow-link">׳׳×׳ ׳•׳¢׳” ג</span>
          </Link>
          <Link to="/reward" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #fbbf24, #fcd34d)" }}>נ†</div>
            <h3 className="audience-title">׳×׳’׳׳•׳ ׳•׳”׳ ׳׳”</h3>
            <p className="audience-desc">׳“׳•׳₪׳׳™׳, ׳׳¢׳’׳׳™ ׳×׳’׳׳•׳, ׳—׳™׳–׳•׳™ ׳˜׳¢׳•׳×, ׳”׳×׳׳›׳¨׳•׳× ג€” ׳”׳׳•׳— ׳©׳ ׳”׳ ׳” ׳•׳׳×׳׳›׳¨.</p>
            <span className="arrow-link">׳׳×׳’׳׳•׳ ג</span>
          </Link>
          <Link to="/hormones" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #db2777, #f472b6)" }}>נ§×</div>
            <h3 className="audience-title">׳”׳•׳¨׳׳•׳ ׳™׳ ׳•׳”׳׳•׳—</h3>
            <p className="audience-desc">׳“׳•׳₪׳׳™׳, ׳¡׳¨׳•׳˜׳•׳ ׳™׳, ׳§׳•׳¨׳˜׳™׳–׳•׳, ׳׳•׳§׳¡׳™׳˜׳•׳¦׳™׳, ׳׳׳˜׳•׳ ׳™׳ ג€” ׳”׳›׳™׳׳™׳” ׳©׳ ׳”׳׳•׳—.</p>
            <span className="arrow-link">׳׳”׳•׳¨׳׳•׳ ׳™׳ ג</span>
          </Link>
          <Link to="/evolution" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #059669, #34d399)" }}>נ³</div>
            <h3 className="audience-title">׳׳‘׳•׳׳•׳¦׳™׳” ׳©׳ ׳”׳׳•׳—</h3>
            <p className="audience-desc">׳׳”׳×׳•׳׳¢׳× C. elegans ׳•׳¢׳“ ׳”׳׳“׳ ג€” 500 ׳׳™׳׳™׳•׳ ׳©׳ ׳•׳× ׳׳‘׳•׳׳•׳¦׳™׳” ׳׳•׳—׳™׳×.</p>
            <span className="arrow-link">׳׳׳‘׳•׳׳•׳¦׳™׳” ג</span>
          </Link>
          <Link to="/synapse" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #7c2d12, #b45309)" }}>ג¡</div>
            <h3 className="audience-title">׳¡׳™׳ ׳₪׳¡׳•׳× ׳•׳׳•׳×׳•׳×</h3>
            <p className="audience-desc">׳—׳™׳‘׳•׳¨׳™׳ ׳¡׳™׳ ׳₪׳˜׳™׳™׳, ׳₪׳•׳˜׳ ׳¦׳™׳׳ ׳₪׳¢׳•׳׳”, LTP ג€” ׳׳™׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳׳“׳‘׳¨׳™׳.</p>
            <span className="arrow-link">׳׳¡׳™׳ ׳₪׳¡׳•׳× ג</span>
          </Link>
          <Link to="/neuroplasticity" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #6d28d9, #a78bfa)" }}>נ”„</div>
            <h3 className="audience-title">׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×</h3>
            <p className="audience-desc">LTP, BDNF, ׳¢׳×׳•׳“׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×, ׳—׳™׳×׳•׳ ׳¡׳™׳ ׳₪׳˜׳™ ג€” ׳”׳׳•׳— ׳©׳׳×׳—׳“׳© ׳›׳ ׳™׳•׳.</p>
            <span className="arrow-link">׳׳₪׳׳¡׳˜׳™׳•׳× ג</span>
          </Link>
          <Link to="/eeg" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #4f46e5, #818cf8)" }}>ד€°ן¸</div>
            <h3 className="audience-title">׳§׳¦׳‘׳™ ׳׳•׳—</h3>
            <p className="audience-desc">Alpha, beta, theta, gamma, sleep spindles ג€” ׳”׳§׳¦׳‘׳™׳ ׳”׳—׳©׳׳׳™׳™׳ ׳©׳ ׳”׳׳•׳—.</p>
            <span className="arrow-link">׳׳§׳¦׳‘׳™׳ ג</span>
          </Link>
          <Link to="/energy" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #be123c, #fb7185)" }}>נ”‹</div>
            <h3 className="audience-title">׳׳ ׳¨׳’׳™׳” ׳׳•׳—׳™׳×</h3>
            <p className="audience-desc">׳’׳׳•׳§׳•׳–, ׳—׳׳¦׳, ׳׳—׳¡׳•׳ ׳“׳-׳׳•׳—, ׳“׳׳§׳•׳× ג€” ׳׳™׳ ׳”׳׳•׳— ׳׳™׳™׳¦׳¨ ׳׳ ׳¨׳’׳™׳”.</p>
            <span className="arrow-link">׳׳׳ ׳¨׳’׳™׳” ג</span>
          </Link>
          <Link to="/dreams" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #6b21a8, #c084fc)" }}>נ™</div>
            <h3 className="audience-title">׳—׳׳•׳׳•׳× ׳•׳”׳׳•׳—</h3>
            <p className="audience-desc">REM, ׳—׳׳™׳׳” ׳׳•׳“׳¢׳×, ׳§׳•׳ ׳¡׳•׳׳™׳“׳¦׳™׳”, ׳™׳•׳׳ ׳—׳׳•׳׳•׳× ג€” ׳”׳׳•׳— ׳‘׳׳™׳׳”.</p>
            <span className="arrow-link">׳׳—׳׳•׳׳•׳× ג</span>
          </Link>
          <Link to="/time" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #0f766e, #2dd4bf)" }}>ג±ן¸</div>
            <h3 className="audience-title">׳–׳׳ ׳•׳”׳׳•׳—</h3>
            <p className="audience-desc">׳×׳׳™ ׳–׳׳, ׳×׳₪׳™׳¡׳× ׳–׳׳, ׳“׳™׳׳¦׳™׳”, ׳׳—׳–׳•׳¨׳™׳•׳× ג€” ׳”׳©׳¢׳•׳ ׳”׳₪׳ ׳™׳׳™ ׳©׳ ׳”׳׳•׳—.</p>
            <span className="arrow-link">׳׳–׳׳ ג</span>
          </Link>
          <Link to="/trauma" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #991b1b, #f87171)" }}>נ©¹</div>
            <h3 className="audience-title">׳˜׳¨׳׳•׳׳” ׳•׳©׳™׳§׳•׳</h3>
            <p className="audience-desc">TBI, ׳©׳‘׳¥, ׳“׳׳§׳•׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳•׳×, ׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×, ׳—׳•׳¡׳ ג€” ׳”׳׳•׳— ׳©׳׳×׳׳•׳©׳©.</p>
            <span className="arrow-link">׳׳˜׳¨׳׳•׳׳” ג</span>
          </Link>
          <Link to="/working-memory" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #1e40af, #60a5fa)" }}>נ’¾</div>
            <h3 className="audience-title">׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”</h3>
            <p className="audience-desc">׳§׳™׳‘׳•׳׳× 7ֲ±2, ׳₪׳•׳ ׳§׳¦׳™׳•׳× ׳׳ ׳”׳׳™׳•׳×, PFC ג€” ׳”׳©׳•׳׳—׳ ׳©׳ ׳”׳׳•׳—.</p>
            <span className="arrow-link">׳׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳” ג</span>
          </Link>
          <Link to="/music" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #db2777, #f472b6)" }}>נµ</div>
            <h3 className="audience-title">׳׳•׳–׳™׳§׳” ׳•׳”׳׳•׳—</h3>
            <p className="audience-desc">׳§׳׳™׳₪׳” ׳©׳׳™׳¢׳×׳™׳×, ׳§׳¦׳‘, ׳×׳¨׳₪׳™׳” ׳׳•׳–׳™׳§׳׳™׳×, ׳–׳™׳›׳¨׳•׳ ׳©׳׳™׳¢׳×׳™ ג€” ׳”׳׳•׳— ׳©׳©׳•׳׳¢.</p>
            <span className="arrow-link">׳׳׳•׳–׳™׳§׳” ג</span>
          </Link>
          <Link to="/flow" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #0891b2, #2ec4b6)" }}>נ</div>
            <h3 className="audience-title">Flow State</h3>
            <p className="audience-desc">Csikszentmihalyi, challenge-skill balance, transient hypofrontality ג€” ׳”׳–׳¨׳™׳׳”.</p>
            <span className="arrow-link">׳-Flow ג</span>
          </Link>
          <Link to="/placebo" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #78716c, #d6d3d1)" }}>נ’</div>
            <h3 className="audience-title">׳₪׳׳¦׳‘׳• ׳•׳ ׳•׳¦׳‘׳•</h3>
            <p className="audience-desc">׳׳₪׳§׳˜ ׳₪׳׳¦׳‘׳•, ׳¦׳™׳₪׳™׳™׳”, ׳›׳׳‘, ׳§׳©׳¨ ׳׳•׳—-׳’׳•׳£ ג€” ׳”׳›׳•׳— ׳©׳ ׳”׳׳׳•׳ ׳”.</p>
            <span className="arrow-link">׳׳₪׳׳¦׳‘׳• ג</span>
          </Link>
          <Link to="/metacognition" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #4d7c0f, #a3e635)" }}>נ₪”</div>
            <h3 className="audience-title">׳׳˜׳׳§׳•׳’׳ ׳™׳¦׳™׳”</h3>
            <p className="audience-desc">׳׳•׳“׳¢׳•׳× ׳¢׳¦׳׳™׳×, ׳׳™׳ ׳˜׳¨׳•׳¡׳₪׳§׳¦׳™׳”, predictive coding ג€” ׳”׳׳•׳— ׳©׳‘׳•׳“׳§ ׳׳× ׳¢׳¦׳׳•.</p>
            <span className="arrow-link">׳׳׳˜׳׳§׳•׳’׳ ׳™׳¦׳™׳” ג</span>
          </Link>
          <Link to="/neurotransmitters" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #ca8a04, #facc15)" }}>ג—ן¸</div>
            <h3 className="audience-title">׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳</h3>
            <p className="audience-desc">׳“׳•׳₪׳׳™׳, ׳¡׳¨׳•׳˜׳•׳ ׳™׳, ׳׳¦׳˜׳™׳׳›׳•׳׳™׳, ׳ ׳•׳¨׳׳₪׳™׳ ׳₪׳¨׳™׳ ג€” ׳”׳›׳™׳׳™׳” ׳©׳ ׳”׳׳—׳©׳‘׳”.</p>
            <span className="arrow-link">׳׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳ ג</span>
          </Link>
          <Link to="/hemisphere" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #7e22ce, #c084fc)" }}>נ§©</div>
            <h3 className="audience-title">׳”׳׳™׳¡׳₪׳™׳¨׳•׳×</h3>
            <p className="audience-desc">׳׳˜׳¨׳׳™׳–׳¦׳™׳”, corpus callosum, ׳׳•׳— ׳׳₪׳•׳¦׳, ׳”׳©׳׳˜׳× ׳׳™׳¡׳₪׳™׳¨׳” ג€” ׳™׳׳™׳ ׳•׳©׳׳׳.</p>
            <span className="arrow-link">׳׳”׳׳™׳¡׳₪׳™׳¨׳•׳× ג</span>
          </Link>
          <Link to="/meditation" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #0e7490, #67e8f9)" }}>נ§˜</div>
            <h3 className="audience-title">׳׳“׳™׳˜׳¦׳™׳” ׳•׳”׳׳•׳—</h3>
            <p className="audience-desc">MBSR, ׳©׳™׳ ׳•׳™׳™׳ ׳׳•׳—׳™׳™׳, ׳§׳¦׳‘׳™ EEG, ׳׳™׳™׳ ׳“׳₪׳•׳׳ ׳¡ ג€” 10 ׳“׳§׳•׳× ׳‘׳™׳•׳.</p>
            <span className="arrow-link">׳׳׳“׳™׳˜׳¦׳™׳” ג</span>
          </Link>
          <Link to="/memory-types" className="card spotlight-track hover-lift" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="audience-icon" style={{ background: "linear-gradient(135deg, #be185d, #f472b6)" }}>נ“</div>
            <h3 className="audience-title">׳¡׳•׳’׳™ ׳–׳™׳›׳¨׳•׳</h3>
            <p className="audience-desc">׳׳₪׳™׳–׳•׳“׳™, ׳¡׳׳ ׳˜׳™, ׳₪׳¨׳•׳¦׳“׳•׳¨׳׳™, ׳§׳•׳ ׳¡׳•׳׳™׳“׳¦׳™׳”, ׳¢׳§׳•׳׳× ׳”׳©׳›׳—׳” ג€” ׳›׳ ׳”׳¡׳•׳’׳™׳.</p>
            <span className="arrow-link">׳׳¡׳•׳’׳™ ׳–׳™׳›׳¨׳•׳ ג</span>
          </Link>
        </div>
      </section>

      {/* PWA DOWNLOAD SECTION */}
      <section className="section" style={{ padding: '80px 24px' }}>
        <div className="section-header">
          <div className="section-label">׳”׳×׳§׳ ׳”</div>
          <h2 className="section-headline">׳”׳×׳§׳ ׳›׳×׳•׳›׳ ׳× ׳׳—׳©׳‘</h2>
          <p className="section-lead">׳”׳׳×׳¨ ׳©׳׳ ׳• ׳”׳•׳ PWA ג€” Progressive Web App. ׳”׳×׳§׳ ׳׳•׳×׳• ׳¢׳ ׳”׳׳—׳©׳‘ ׳׳• ׳”׳˜׳׳₪׳•׳ ׳•׳§׳‘׳ ׳’׳™׳©׳” ׳׳׳׳”, ׳׳₪׳™׳׳• offline!</p>
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 20,
          maxWidth: 900,
          margin: '0 auto',
        }}>
          <div className="card spotlight-track hover-lift" style={{ padding: 28, textAlign: 'center' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>נ’»</div>
            <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳¢׳‘׳•׳¨ ׳׳—׳©׳‘</h3>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 20 }}>
              Chrome / Edge / Brave ג€” ׳׳—׳¥ ׳¢׳ ׳›׳₪׳×׳•׳¨ ׳”׳”׳×׳§׳ ׳” ׳‘׳©׳•׳¨׳× ׳”׳›׳×׳•׳‘׳× ׳•׳§׳‘׳ ׳׳™׳™׳§׳•׳ ׳¢׳ ׳©׳•׳׳—׳ ׳”׳¢׳‘׳•׳“׳”.
            </p>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', padding: '10px 16px', background: 'rgba(46, 196, 182,0.05)', borderRadius: 10 }}>
              ׳¢׳•׳‘׳“ ׳¢׳ Windows, macOS ׳•-Linux
            </div>
          </div>
          <div className="card spotlight-track hover-lift" style={{ padding: 28, textAlign: 'center' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>נ“±</div>
            <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳¢׳‘׳•׳¨ ׳˜׳׳₪׳•׳</h3>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 20 }}>
              Safari / Chrome ג€” ׳”׳•׳¡׳£ ׳׳׳¡׳ ׳”׳‘׳™׳× ׳•׳§׳‘׳ ׳—׳•׳•׳™׳™׳× ׳׳₪׳׳™׳§׳¦׳™׳” ׳׳׳׳” ׳¢׳ ׳׳™׳™׳§׳•׳ ׳׳©׳׳.
            </p>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', padding: '10px 16px', background: 'rgba(46, 196, 182,0.05)', borderRadius: 10 }}>
              ׳¢׳•׳‘׳“ ׳¢׳ iOS ׳•-Android
            </div>
          </div>
          <div className="card spotlight-track hover-lift" style={{ padding: 28, textAlign: 'center' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>נ</div>
            <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳¢׳•׳‘׳“ offline</h3>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 20 }}>
              ׳׳׳—׳¨ ׳”׳”׳×׳§׳ ׳”, ׳›׳ ׳”׳×׳•׳›׳ ׳ ׳©׳׳¨ ׳‘׳׳›׳©׳™׳¨. ׳’׳© ׳׳›׳ 45 ׳”׳“׳₪׳™׳, ׳”׳׳©׳—׳§׳™׳ ׳•׳”׳›׳׳™׳ ׳’׳ ׳‘׳׳™ ׳׳™׳ ׳˜׳¨׳ ׳˜.
            </p>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', padding: '10px 16px', background: 'rgba(46, 196, 182,0.05)', borderRadius: 10 }}>
              Service Worker + Cache
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE TRUST BAR */}
      <div className="marquee-container" style={{ padding: '32px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', background: 'rgba(255,255,255,0.01)' }}>
        <div className="marquee-track">
          {marqueeItems.map((item, i) => (
            <span key={i} style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: 0.5, whiteSpace: 'nowrap', opacity: 0.7 }}>{item}</span>
          ))}
        </div>
      </div>

      {/* FEATURE ROW 1 */}
      <div className="feature-row">
        <div className="feature-visual">
          <div className="icon-giant">נ§©</div>
        </div>
        <div className="feature-content">
          <div className="section-label">׳׳™׳׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™</div>
          <h3>60+ ׳׳©׳—׳§׳™׳ ׳׳‘׳•׳¡׳¡׳™ ׳׳—׳§׳¨</h3>
          <p>׳›׳ ׳׳©׳—׳§ ׳ ׳‘׳ ׳” ׳¢׳ ׳‘׳¡׳™׳¡ ׳׳‘׳—׳ ׳ ׳•׳™׳¨׳•׳₪׳¡׳™׳›׳•׳׳•׳’׳™ ׳׳•׳›׳¨ ג€” ׳-Digit Span ׳•׳¢׳“ Tower of London. ׳×׳•׳›׳ ׳׳¨׳׳•׳× ׳‘׳“׳™׳•׳§ ׳׳™׳–׳• ׳׳™׳•׳׳ ׳•׳× ׳׳×׳” ׳׳₪׳×׳— ׳•׳׳™׳׳• ׳׳–׳•׳¨׳™׳ ׳‘׳׳•׳— ׳₪׳•׳¢׳׳™׳.</p>
          <ul className="feature-list">
            <li>׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳” ׳׳“׳¢׳™ (O-Span, R-Span)</li>
            <li>׳§׳©׳‘ ׳׳×׳׳©׳ (SART, CPT)</li>
            <li>׳×׳₪׳§׳•׳“׳™׳ ׳ ׳™׳”׳•׳׳™׳™׳ (WCST, Trail Making)</li>
            <li>׳×׳₪׳™׳¡׳” ׳׳¨׳—׳‘׳™׳× (Mental Rotation, Block Design)</li>
          </ul>
        </div>
      </div>

      {/* FEATURE ROW 2 */}
      <div className="feature-row reverse">
        <div className="feature-visual">
          <div className="icon-giant">נ“</div>
        </div>
        <div className="feature-content">
          <div className="section-label">׳׳¢׳§׳‘ ׳”׳×׳§׳“׳׳•׳×</div>
          <h3>׳“׳¢ ׳‘׳“׳™׳•׳§ ׳׳™׳₪׳” ׳׳×׳” ׳¢׳•׳׳“</h3>
          <p>׳׳¢׳¨׳›׳× ׳”׳ ׳§׳•׳“׳•׳× ׳׳•׳“׳“׳× ׳׳× ׳”׳‘׳™׳¦׳•׳¢׳™׳ ׳©׳׳ ׳‘׳›׳ ׳׳©׳—׳§ ׳•׳׳׳₪׳©׳¨׳× ׳׳ ׳׳”׳©׳•׳•׳× ׳׳× ׳¢׳¦׳׳ ׳׳׳•׳¨׳ ׳–׳׳. ׳¦׳‘׳•׳¨ ׳ ׳§׳•׳“׳•׳×, ׳₪׳×׳— ׳׳©׳—׳§׳™׳ ׳—׳“׳©׳™׳, ׳•׳¨׳׳” ׳׳× ׳”׳׳•׳— ׳©׳׳ ׳׳©׳×׳₪׳¨.</p>
          <ul className="feature-list">
            <li>׳©׳™׳׳™׳ ׳׳™׳©׳™׳™׳ ׳׳›׳ ׳׳©׳—׳§</li>
            <li>׳¦׳‘׳™׳¨׳× ׳ ׳§׳•׳“׳•׳× ׳׳™׳˜׳™׳× ׳•׳׳©׳׳¢׳•׳×׳™׳×</li>
            <li>׳₪׳×׳™׳—׳× ׳׳©׳—׳§׳™׳ ׳׳×׳§׳“׳׳™׳</li>
            <li>׳׳₪׳©׳¨׳•׳× ׳׳¨׳›׳•׳© ׳ ׳§׳•׳“׳•׳× ׳‘-PayPal</li>
          </ul>
        </div>
      </div>

      {/* WHO IS IT FOR */}
      <section className="reveal" style={{ padding: '120px 24px' }}>
        <div className="section-container">
          <div className="section-header">
            <div className="section-label">׳׳׳™ ׳–׳” ׳׳×׳׳™׳?</div>
            <h2 className="section-headline">׳׳•׳×׳׳ ׳׳›׳ ׳©׳׳‘ ׳‘׳—׳™׳™׳</h2>
          </div>
          <div className="audience-grid">
            {gameCategories.map((item) => (
              <div key={item.title} className="card spotlight-track hover-lift">
                <div className="audience-icon">{item.icon}</div>
                <h3 className="audience-title">{item.title}</h3>
                <p className="audience-desc">{item.desc}</p>
                <Link to="/games" className="arrow-link">׳”׳×׳—׳ ׳׳׳׳</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAIN AREAS MAP */}
      <section className="mesh-gradient" style={{ padding: '120px 24px', position: 'relative', overflow: 'hidden' }}>
        <div className="aurora-bg" />
        <div className="section-header">
          <div className="section-label">׳׳₪׳× ׳”׳׳•׳—</div>
          <h2 className="section-headline">׳׳™׳–׳” ׳׳–׳•׳¨ ׳׳×׳” ׳׳׳׳ ׳”׳™׳•׳?</h2>
          <p className="section-lead" style={{ marginBottom: 0 }}>
            ׳›׳ ׳׳©׳—׳§ ׳׳•׳×׳׳ ׳׳׳–׳•׳¨ ׳׳•׳—׳™ ׳¡׳₪׳¦׳™׳₪׳™. ׳”׳׳•׳— ׳”׳•׳ ׳›׳׳• ׳©׳¨׳™׳¨ ג€” ׳¦׳¨׳™׳ ׳׳׳׳ ׳›׳ ׳׳–׳•׳¨ ׳›׳“׳™ ׳׳©׳׳•׳¨ ׳¢׳ ׳›׳•׳©׳¨ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ ׳׳™׳˜׳‘׳™.
          </p>
        </div>
        <div className="brain-areas-grid">
          {brainAreas.map((area) => (
            <div key={area.area} className="glass-premium hover-lift spotlight-track">
              <div className="brain-area-header">
                <div className="brain-area-icon" style={{ background: area.color }}>{area.icon}</div>
                <div>
                  <h4 className="brain-area-name">{area.area}</h4>
                  <span className="brain-area-func">{area.func}</span>
                </div>
              </div>
              <p className="brain-area-desc">{area.desc}</p>
              <div className="brain-area-tags">
                {area.games.split(', ').map(g => (
                  <span key={g} className="brain-area-tag">{g}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="wave-separator">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="shape-fill"></path>
        </svg>
      </div>

      {/* TESTIMONIALS */}
      <section className="bg-soft-gradient" style={{ padding: '120px 24px' }}>
        <div className="section-header">
          <div className="section-label">׳׳§׳•׳—׳•׳× ׳׳¡׳₪׳¨׳™׳</div>
          <h2 className="section-headline">׳׳ ׳©׳™׳ ׳׳׳™׳×׳™׳™׳, ׳×׳•׳¦׳׳•׳× ׳׳׳™׳×׳™׳•׳×</h2>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div className="testimonial-card" key={`${t.name}-${i}`}>
              <div className="stars">ג˜…ג˜…ג˜…ג˜…ג˜…</div>
              <div className="quote">"{t.quote}"</div>
              <div className="author">
                <div className="author-avatar">{t.avatar}</div>
                <div>
                  <div className="author-name">{t.name}</div>
                  <div className="author-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRESS / TRUST MARQUEE */}
      <section className="spotlight-section mesh-gradient" style={{ padding: '80px 24px' }}>
        <div className="section-header" style={{ marginBottom: 48 }}>
          <div className="section-label">׳›׳₪׳™ ׳©׳₪׳•׳¨׳¡׳ ׳‘׳×׳§׳©׳•׳¨׳×</div>
        </div>
        <div className="marquee-container" style={{ opacity: 0.4 }}>
          <div className="marquee-track" style={{ animationDuration: '25s' }}>
            {journalNames.map((item, i) => (
              <span key={i} style={{ fontSize: 20, fontWeight: 800, letterSpacing: 3, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="reveal-blur" style={{ padding: '100px 24px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <div className="section-label">׳©׳׳׳•׳× ׳ ׳₪׳•׳¦׳•׳×</div>
            <h2 className="section-headline">׳›׳ ׳׳” ׳©׳¦׳¨׳™׳ ׳׳“׳¢׳×</h2>
          </div>
          {faqItems.map((faq, i) => (
            <div key={faq.q} style={{ marginBottom: 20, padding: '24px 28px', borderRadius: 16, border: '1px solid var(--border)', background: 'var(--surface)', textAlign: 'right' }}>
              <h4 style={{ fontSize: 17, fontWeight: 700, marginBottom: 10, color: 'var(--text)' }}>{faq.q}</h4>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: 15 }}>{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{ padding: '0 24px', position: 'relative' }}>
        <EEGWave />
        <div className="cta-banner" style={{ position: 'relative', zIndex: 2 }}>
          <h2>׳”׳׳•׳— ׳©׳׳ ׳׳¡׳•׳’׳ ׳׳¢׳•׳“</h2>
          <p>׳”׳×׳—׳ ׳׳× ׳”׳׳™׳׳•׳ ׳”׳™׳•׳. 100% ׳—׳™׳ ׳. ׳׳™׳ ׳¦׳•׳¨׳ ׳‘׳›׳¨׳˜׳™׳¡ ׳׳©׳¨׳׳™, ׳׳™׳ ׳׳ ׳•׳™ ג€” ׳¨׳§ ׳×׳•׳¦׳׳•׳×.</p>
          <Link to="/games" className="hero-cta glow-pulse">׳”׳×׳—׳ ׳׳׳׳ ׳¢׳›׳©׳™׳• ג</Link>
        </div>
      </section>

      <section style={{ padding: '100px 24px' }}>
        <div style={{ maxWidth: 880, margin: '0 auto', textAlign: 'center' }}>
          <h2 className="section-title">׳׳™׳ ׳–׳” ׳¢׳•׳‘׳“?</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: 17, marginBottom: 52, maxWidth: 560, margin: '0 auto 52px' }}>
            ׳׳•׳— ׳”׳©׳•׳׳˜׳” ׳׳›׳™׳ ׳¨׳©׳× ׳©׳ ׳׳¡׳₪׳¨׳™׳ ׳׳¡׳•׳“׳¨׳™׳ ׳‘׳׳•׳₪׳ ׳׳§׳¨׳׳™. ׳”׳׳˜׳¨׳” ג€” ׳׳׳¦׳•׳ ׳׳× ׳”׳׳¡׳₪׳¨׳™׳ ׳׳₪׳™ ׳¡׳“׳¨ ׳¢׳•׳׳” (1, 2, 3...) ׳›׳׳” ׳©׳™׳•׳×׳¨ ׳׳”׳¨.
            ׳ ׳©׳׳¢ ׳₪׳©׳•׳˜? ׳”׳׳•׳— ׳©׳׳ ׳¢׳•׳©׳” ׳¢׳‘׳•׳“׳” ׳§׳©׳” ג€” ׳”׳•׳ ׳׳—׳₪׳© ׳“׳₪׳•׳¡, ׳׳¢׳‘׳“ ׳׳™׳“׳¢ ׳•׳™׳–׳•׳׳׳™, ׳•׳׳‘׳¦׳¢ ׳”׳—׳׳˜׳•׳× ׳‘׳׳”׳™׳¨׳•׳×.
          </p>
          <div className="stagger-children" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 24, textAlign: 'center' }}>
            {howItWorksSteps.map((step, i) => (
              <div key={step.num} className="step-card" style={{ padding: 36, background: 'var(--surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', backdropFilter: 'blur(20px)', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: step.grad, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 900, margin: '0 auto 20px', boxShadow: step.glow }}>{step.num}</div>
                <h4 style={{ fontSize: 20, marginBottom: 10, fontWeight: 700 }}>{step.title}</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: 15, lineHeight: 1.7 }}>{step.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 48, textAlign: 'center' }}>
            <Link to="/games" className="cta-banner-btn">
              ׳”׳×׳—׳ ׳׳× ׳”׳׳™׳׳•׳ ׳”׳¨׳׳©׳•׳ ג†’
            </Link>
          </div>
        </div>
      </section>

      <section style={{ padding: '100px 24px', background: 'linear-gradient(180deg, rgba(15,23,42,0.4) 0%, rgba(8,12,20,0.6) 100%)' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', textAlign: 'center' }}>
          <h2 className="section-title">׳”׳™׳×׳¨׳•׳ ׳•׳× ׳”׳׳•׳›׳—׳™׳ ׳׳“׳¢׳™׳×</h2>
          <p className="section-subtitle">׳׳—׳§׳¨׳™׳ ׳ ׳•׳™׳¨׳•׳׳•׳’׳™׳™׳ ׳׳¨׳׳™׳ ׳©׳׳™׳׳•׳ ׳§׳‘׳•׳¢ ׳׳©׳₪׳™׳¢ ׳¢׳ ׳”׳׳•׳—</p>
          <div className="benefits-grid stagger-children" style={{ marginTop: 48 }}>
            {brainBenefits.map((b, i) => (
              <div className="benefit-item" key={b.h}>
                <h4>{b.h}</h4>
                <p>{b.p}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 56, textAlign: 'center' }}>
            <Link to="/games" className="cta-banner-btn">
              ׳”׳×׳—׳ ׳׳©׳₪׳¨ ׳׳× ׳”׳׳•׳— ׳©׳׳ ג†’
            </Link>
            <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 14, marginTop: 16 }}>׳׳׳ ׳›׳¨׳˜׳™׳¡ ׳׳©׳¨׳׳™ ֲ· ׳׳׳ ׳”׳×׳—׳™׳™׳‘׳•׳× ֲ· 100% ׳—׳™׳ ׳</p>
          </div>
        </div>
      </section>

      {/* NEUROTRANSMITTERS */}
      <section style={{ padding: '100px 24px', background: 'linear-gradient(180deg, rgba(15,23,42,0.4) 0%, rgba(8,12,20,0.6) 100%)' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div className="section-header" style={{ marginBottom: 64 }}>
            <div className="section-label">׳›׳™׳׳™׳” ׳׳•׳—׳™׳×</div>
            <h2 className="section-headline">׳”׳׳•׳׳™׳›׳™׳ ׳”׳¢׳¦׳‘׳™׳™׳ ׳©׳׳ ׳™׳¢׳™׳ ׳׳× ׳”׳׳•׳— ׳©׳׳</h2>
            <p className="section-lead" style={{ marginBottom: 0 }}>
              ׳›׳ ׳׳—׳©׳‘׳”, ׳¨׳’׳© ׳•׳₪׳¢׳•׳׳” ׳׳×׳׳₪׳©׳¨׳™׳ ׳‘׳–׳›׳•׳× ׳›׳™׳׳™׳§׳׳™׳ ׳׳•׳—׳™׳™׳. ׳”׳׳™׳׳•׳ ׳”׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ ׳׳©׳₪׳™׳¢ ׳™׳©׳™׳¨׳•׳× ׳¢׳ 5 ׳”׳׳•׳׳™׳›׳™׳ ׳”׳׳¨׳›׳–׳™׳™׳.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
            {neurotransmitters.map((nt) => (
              <div key={nt.name} className="glass-premium hover-lift" style={{ padding: 28, borderRadius: 20, textAlign: 'right' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                  <div style={{ width: 48, height: 48, borderRadius: '50%', background: nt.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, boxShadow: `0 6px 18px ${nt.shadow}` }}>{nt.icon}</div>
                  <div>
                    <h4 style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>{nt.name}</h4>
                    <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{nt.role}</span>
                  </div>
                </div>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: 14 }}>{nt.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAIN WAVES */}
      <section style={{ padding: '100px 24px', position: 'relative', overflow: 'hidden' }}>
        <div className="aurora-bg" />
        <div style={{ maxWidth: 1000, margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <div className="section-header" style={{ marginBottom: 64 }}>
            <div className="section-label">׳’׳׳™׳ ׳׳•׳—׳™׳™׳</div>
            <h2 className="section-headline">׳—׳׳©׳× ׳§׳¦׳‘׳™ ׳”׳׳•׳— ג€” ׳׳“׳¢ ׳”-EEG</h2>
            <p className="section-lead" style={{ marginBottom: 0 }}>
              ׳”׳׳•׳— ׳₪׳•׳¢׳ ׳‘׳§׳¦׳‘׳™׳ ׳—׳©׳׳׳™׳™׳ ׳©׳•׳ ׳™׳. ׳›׳ ׳§׳¦׳‘ ׳׳©׳₪׳™׳¢ ׳¢׳ ׳׳¦׳‘ ׳”׳§׳•׳’׳ ׳™׳¦׳™׳” ׳©׳׳ ג€” ׳¨׳™׳›׳•׳–, ׳™׳¦׳™׳¨׳×׳™׳•׳×, ׳׳׳™׳“׳”, ׳•׳©׳™׳ ׳”.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
            {brainWaves.map((w) => (
              <div key={w.wave} className="glass-premium hover-lift" style={{ padding: 24, borderRadius: 16, textAlign: 'center', borderTop: `3px solid ${w.color}` }}>
                <div style={{ fontSize: 32, fontWeight: 800, color: w.color, marginBottom: 8, letterSpacing: '-1px' }}>{w.wave}</div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 12, fontFamily: 'monospace' }}>{w.hz}</div>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>{w.state}</div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAIN BY NUMBERS */}
      <section style={{ padding: '100px 24px', background: 'linear-gradient(180deg, rgba(15,23,42,0.4) 0%, rgba(8,12,20,0.6) 100%)' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div className="section-header" style={{ marginBottom: 64 }}>
            <div className="section-label">׳ ׳×׳•׳ ׳™׳ ׳׳“׳”׳™׳׳™׳</div>
            <h2 className="section-headline">׳”׳׳•׳— ׳‘׳׳¡׳₪׳¨׳™׳</h2>
            <p className="section-lead" style={{ marginBottom: 0 }}>
              ׳›׳׳” ׳¢׳•׳‘׳“׳•׳× ׳¢׳ ׳”׳׳•׳— ׳©׳”׳•׳₪׳›׳•׳× ׳׳•׳×׳• ׳׳׳›׳•׳ ׳” ׳”׳׳¨׳©׳™׳׳” ׳‘׳™׳•׳×׳¨ ׳‘׳™׳§׳•׳ ׳”׳™׳“׳•׳¢.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
            {brainFacts.map((fact) => (
              <div key={fact.label} className="glass-premium hover-lift" style={{ padding: 28, borderRadius: 20, textAlign: 'center' }}>
                <div className="shimmer-text" style={{ fontSize: 36, fontWeight: 800, letterSpacing: '-1px', marginBottom: 8, background: 'linear-gradient(135deg, #2ec4b6, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{fact.num}</div>
                <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{fact.label}</div>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{fact.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESEARCH PAPERS */}
      <section style={{ padding: '100px 24px', position: 'relative', overflow: 'hidden' }}>
        <div className="aurora-bg" />
        <div style={{ maxWidth: 1000, margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <div className="section-label">׳׳‘׳•׳¡׳¡ ׳׳—׳§׳¨</div>
            <h2 className="section-headline">׳׳׳׳¨׳™׳ ׳׳“׳¢׳™׳™׳ ׳©׳׳׳—׳•׳¨׳™ ׳”׳׳×׳¨</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: 560, margin: '16px auto 0', lineHeight: 1.7 }}>
              ׳›׳ ׳׳©׳—׳§ ׳•׳›׳ ׳˜׳¢׳ ׳” ׳‘׳׳×׳¨ ׳׳‘׳•׳¡׳¡׳™׳ ׳¢׳ ׳׳—׳§׳¨׳™׳ ׳׳•׳›׳—׳™׳. ׳”׳ ׳” ׳—׳׳§ ׳׳”׳׳§׳•׳¨׳•׳× ׳”׳׳¨׳›׳–׳™׳™׳.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
            {researchPapers.map((paper) => (
              <div key={paper.title} className="glass-premium hover-lift" style={{ padding: 28, borderRadius: 20, textAlign: 'right' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                  <span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 20, background: 'rgba(46, 196, 182,0.1)', color: 'var(--primary)', border: '1px solid rgba(46, 196, 182,0.2)', fontWeight: 600 }}>{paper.journal}</span>
                </div>
                <h4 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8, lineHeight: 1.4 }}>{paper.title}</h4>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 12 }}>{paper.desc}</p>
                <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'monospace' }}>DOI: {paper.doi}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳“׳¢ ׳”׳׳׳™׳“׳”</div>
          <h2 className="section-headline">׳˜׳›׳ ׳™׳§׳•׳× ׳׳׳™׳“׳”, ׳–׳™׳›׳¨׳•׳ ׳•׳¢׳™׳‘׳•׳“ ׳׳™׳“׳¢</h2>
          <p className="section-lead">׳›׳׳™׳ ׳׳•׳›׳—׳™׳ ׳׳“׳¢׳™׳× ׳׳©׳™׳₪׳•׳¨ ׳”׳׳׳™׳“׳”, ׳”׳–׳™׳›׳¨׳•׳ ׳•׳”׳‘׳ ׳” ׳¢׳¦׳׳™׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¦'׳׳ ׳§׳™׳ ׳’</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳§׳‘׳¥ ׳׳™׳“׳¢ ׳׳§׳‘׳•׳¦׳•׳× ׳§׳˜׳ ׳•׳×.</p><BrainChunking /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳—׳–׳¨׳•׳× ׳׳¨׳•׳•׳—׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳—׳–׳•׳¨ ׳‘׳₪׳¨׳§׳™ ׳–׳׳ ׳’׳“׳׳™׳.</p><BrainSpacedRepetition /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳׳™׳“׳” ׳׳©׳•׳׳‘׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¢׳¨׳‘׳‘ ׳ ׳•׳©׳׳™׳ ׳׳—׳™׳–׳•׳§.</p><BrainInterleaving /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳¨׳’׳•׳ ׳©׳׳™׳₪׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳‘׳“׳•׳§ ׳׳× ׳”׳–׳™׳›׳¨׳•׳ ׳©׳׳.</p><BrainRetrievalPractice /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¢׳§׳•׳׳× ׳”׳©׳›׳—׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳‘׳™׳ ׳’׳”׳׳•׳¡ ג€” ׳׳׳™׳“׳” ׳‘׳׳™ ׳—׳–׳¨׳” = ׳׳™׳‘׳•׳“.</p><BrainEbbinghausForgetting /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¨׳׳•׳× ׳¢׳™׳‘׳•׳“</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳›׳›׳ ׳©׳¢׳׳•׳§ ׳™׳•׳×׳¨ ג€” ׳–׳•׳›׳¨׳™׳ ׳™׳•׳×׳¨.</p><BrainLevelsOfProcessing /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳₪׳§׳˜ ׳”׳‘׳—׳™׳ ׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳׳™׳“׳” ׳”׳˜׳•׳‘׳” ׳‘׳™׳•׳×׳¨ ׳”׳™׳ ׳‘׳“׳™׳§׳”.</p><BrainTestingEffect /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳“׳’׳ ׳–׳™׳›׳¨׳•׳ ׳”׳¢׳‘׳•׳“׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳‘׳׳“׳׳™ ג€” 4 ׳¨׳›׳™׳‘׳™׳ ׳¢׳™׳§׳¨׳™׳™׳.</p><BrainWorkingMemoryModel /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳ ׳˜׳•׳׳™׳” ׳•׳×׳₪׳§׳•׳“ ׳׳•׳—׳™</div>
          <h2 className="section-headline">׳׳‘׳ ׳” ׳”׳׳•׳—, ׳׳–׳•׳¨׳™׳ ׳•׳׳ ׳’׳ ׳•׳ ׳™׳ ׳׳¨׳›׳–׳™׳™׳</h2>
          <p className="section-lead">׳”׳›׳¨ ׳׳× ׳”׳׳•׳— ׳©׳׳ ׳׳‘׳₪׳ ׳™׳ ג€” ׳׳–׳•׳¨׳™׳, ׳׳¡׳׳•׳׳™׳ ׳•׳×׳₪׳§׳•׳“׳™׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳₪׳•׳ ׳§׳¦׳™׳•׳× ׳ ׳™׳”׳•׳׳™׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳‘׳§׳¨׳”, ׳×׳›׳ ׳•׳ ׳•׳’׳׳™׳©׳•׳×.</p><BrainExecutiveFunction /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳©׳™׳׳•׳‘ ׳—׳•׳©׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳—׳™׳–׳•׳§ ׳”׳—׳•׳©׳™׳ ׳”׳©׳•׳ ׳™׳.</p><BrainSensoryIntegration /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳•׳— ׳”׳׳×׳‘׳’׳¨</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳’׳•׳¨׳׳™׳ ׳׳’׳ ׳™׳ ׳•׳׳–׳™׳§׳™׳.</p><BrainAgingBrain /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳ ׳•׳™׳¨׳•-׳’׳™׳•׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¡׳•׳’׳™ ׳—׳©׳™׳‘׳” ׳©׳•׳ ׳™׳.</p><BrainNeurodiversity /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳–׳•׳¨׳™ ׳©׳₪׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>Broca, Wernicke ׳•׳¢׳•׳“.</p><BrainLanguageAreas /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¡׳׳•׳ ׳”׳×׳’׳׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳™׳ ׳”׳׳•׳— ׳׳’׳™׳‘ ׳׳×׳’׳׳•׳.</p><BrainRewardPathway /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳ ׳•׳™׳¨׳•׳’׳ ׳–׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¢׳§׳•׳‘ ׳׳—׳¨׳™ ׳™׳¦׳™׳¨׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳—׳“׳©׳™׳.</p><BrainNeuroGenesisTracker /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳‘׳™׳¦׳•׳¢׳™׳ ׳₪׳¡׳’׳™׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳¢׳¨׳ ׳׳× ׳׳¦׳‘ ׳”׳‘׳™׳¦׳•׳¢׳™׳ ׳©׳׳.</p><BrainPeakPerformance /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>LTP</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳—׳™׳–׳•׳§ ׳׳¨׳•׳ ׳˜׳•׳•׳— ג€” ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳׳—׳•׳‘׳¨׳™׳.</p><BrainLongTermPotentiation /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳׳•׳— ׳”׳§׳˜׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳×׳™׳׳•׳, ׳׳׳™׳“׳” ׳׳•׳˜׳•׳¨׳™׳×, ׳©׳™׳•׳•׳™ ׳׳©׳§׳.</p><BrainCerebellumFunction /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳™׳₪׳•׳§׳׳₪׳•׳¡</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™, ׳׳₪׳™׳–׳•׳“׳™, ׳§׳•׳ ׳¡׳•׳׳™׳“׳¦׳™׳”.</p><BrainHippocampusRole /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳₪׳¡׳™׳›׳•׳׳•׳’׳™׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×</div>
          <h2 className="section-headline">׳”׳˜׳™׳•׳×, ׳׳₪׳§׳˜׳™׳ ׳•׳×׳₪׳™׳¡׳” ׳¢׳¦׳׳™׳×</h2>
          <p className="section-lead">׳”׳›׳¨ ׳׳× ׳”׳”׳˜׳™׳•׳× ׳•׳”׳׳₪׳§׳˜׳™׳ ׳©׳׳¢׳¦׳‘׳™׳ ׳׳× ׳”׳—׳©׳™׳‘׳” ׳©׳׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳“׳“ ׳—׳•׳׳¡׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳‘׳“׳•׳§ ׳׳× ׳”׳¨׳¦׳™׳ ׳•׳× ׳©׳׳.</p><BrainGritScale /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳˜׳׳§׳•׳’׳ ׳™׳¦׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳‘׳“׳•׳§ ׳׳× ׳”׳‘׳ ׳×׳.</p><BrainMetacognition /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳set ׳׳¦׳׳™׳—׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳׳•׳ ׳” ׳©׳™׳›׳•׳׳•׳× ׳׳×׳₪׳×׳—׳•׳×.</p><BrainGrowthMindset /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳₪׳§׳˜ ׳“׳׳ ׳™׳ ׳’-׳§׳¨׳•׳’׳¨</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳‘׳˜׳—׳•׳ vs. ׳™׳“׳¢ ׳׳׳™׳×׳™.</p><BrainDunningKruger /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳₪׳§׳˜ ׳₪׳׳¦׳‘׳•</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳™׳›׳•׳ ׳׳¨׳₪׳ ׳׳× ׳¢׳¦׳׳•.</p><BrainPlaceboEffect /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳׳›׳•׳“׳× ׳”׳¢׳׳•׳× ׳”׳©׳§׳•׳¢׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳ ׳×׳׳©׳™׳ ׳¨׳§ ׳›׳™ ׳›׳‘׳¨ ׳”׳©׳§׳¢׳×?</p><BrainSunkCostFallacy /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳₪׳§׳˜ ׳”׳¢׳•׳’׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳¡׳₪׳¨ ׳”׳¨׳׳©׳•׳ "׳¢׳•׳’׳" ׳׳•׳×׳.</p><BrainAnchoringEffect /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳“׳™׳¡׳•׳ ׳ ׳¡ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳×׳— ׳‘׳™׳ ׳׳׳•׳ ׳” ׳׳׳¢׳©׳”.</p><BrainCognitiveDissonance /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳¢׳‘׳¨׳× ׳׳׳™׳“׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳” ׳©׳›׳‘׳¨ ׳™׳•׳“׳¢׳™׳ ׳׳©׳₪׳™׳¢ ׳¢׳ ׳—׳“׳©.</p><BrainTransferLearning /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳©׳₪׳¢׳” ׳—׳‘׳¨׳×׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳™׳ ׳§׳”׳ ׳׳©׳₪׳™׳¢ ׳¢׳ ׳‘׳™׳¦׳•׳¢׳™׳.</p><BrainSocialFacilitation /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳₪׳§׳˜ ׳–׳™׳™׳’׳¨׳ ׳™׳§</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳©׳™׳׳•׳× ׳₪׳×׳•׳—׳•׳× ׳×׳•׳₪׳¡׳•׳× ׳–׳™׳›׳¨׳•׳.</p><BrainZeigarnikEffect /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳₪׳§׳˜ ׳₪׳™׳’׳׳׳™׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¦׳™׳₪׳™׳•׳× ׳׳©׳₪׳™׳¢׳•׳× ׳¢׳ ׳‘׳™׳¦׳•׳¢׳™׳.</p><BrainPygmalionEffect /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳’׳•׳£, ׳׳•׳— ׳•׳—׳•׳©׳™׳</div>
          <h2 className="section-headline">׳§׳©׳¨ ׳‘׳™׳ ׳”׳’׳•׳£ ׳׳׳•׳— ג€” ׳—׳•׳©׳™׳, ׳”׳¨׳’׳׳™׳ ׳•׳¨׳’׳©׳•׳×</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳× ׳”׳§׳©׳¨ ׳‘׳™׳ ׳”׳’׳•׳£ ׳׳׳•׳— ׳‘׳›׳ ׳”׳׳™׳׳“׳™׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳™׳׳•׳ ׳§׳¨׳™׳׳” ׳׳”׳™׳¨׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳’׳‘׳¨ ׳׳× ׳׳”׳™׳¨׳•׳× ׳”׳§׳¨׳™׳׳”.</p><BrainSpeedReadingTrainer /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¦׳׳™׳׳™׳ ׳‘׳™׳ ׳׳•׳¨׳׳™׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳×׳“׳¨׳™׳ ׳©׳׳¡׳ ׳›׳¨׳ ׳™׳ ׳’׳׳™ ׳׳•׳—.</p><BrainBinauralBeats /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¦׳™׳¨ ׳”׳׳¢׳™׳™׳-׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳¢׳™׳™׳ ׳”׳ "׳׳•׳— ׳©׳ ׳™".</p><BrainGutBrainAxis /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳¦׳‘ ׳™׳•׳׳™ ׳׳•׳—׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳×׳׳ ׳׳× ׳”׳™׳•׳ ׳׳§׳¦׳‘.</p><BrainCircadianRhythm /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¡׳™׳ ׳¡׳×׳–׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳—׳•׳©׳™׳ ׳׳©׳•׳׳‘׳™׳ ג€” 4% ׳׳”׳׳•׳›׳׳•׳¡׳™׳™׳”.</p><BrainSynesthesia /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳™׳ ׳˜׳¨׳•׳¡׳₪׳¦׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳–׳ ׳׳’׳•׳£ ׳©׳׳.</p><BrainInteroception /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳–׳™׳›׳¨׳•׳ ׳¨׳™׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳“׳¨׳ ׳”׳™׳©׳™׳¨׳” ׳‘׳™׳•׳×׳¨ ׳׳׳•׳—.</p><BrainOlfactoryMemory /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳ ׳™׳”׳•׳ ׳›׳¢׳¡׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳׳™׳’׳“׳׳” vs. ׳§׳•׳¨׳˜׳§׳¡ ׳§׳“׳׳™.</p><BrainAngerManagement /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳™׳ ׳˜׳•׳׳™׳¦׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¢׳™׳‘׳•׳“ ׳׳×׳—׳× ׳׳¡׳£ ׳”׳׳•׳“׳¢׳•׳×.</p><BrainIntuition /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳×׳₪׳×׳—׳•׳× ׳׳•׳—׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳׳×׳₪׳×׳— ׳¢׳“ ׳’׳™׳ 25.</p><BrainChildDevelopment /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳©׳™׳§׳•׳ ׳׳—׳¨׳™ ׳©׳‘׳¥</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳× ׳׳׳₪׳©׳¨׳× ׳”׳×׳׳•׳©׳©׳•׳×.</p><BrainStrokeRecovery /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳—׳׳•׳× ׳ ׳•׳™׳¨׳•׳“׳’׳ ׳¨׳˜׳™׳‘׳™׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳›׳¨ ׳׳× ׳”׳׳•׳™׳‘ ג€” ׳”׳’׳ ׳¢׳ ׳”׳׳•׳—.</p><BrainNeurodegeneration /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¨׳–׳™׳׳™׳׳ ׳¡ ׳׳•׳—׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳¢׳¨׳ ׳׳× ׳™׳›׳•׳׳× ׳”׳”׳×׳׳•׳“׳“׳•׳× ׳©׳׳.</p><BrainResilience /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳×׳×-׳׳•׳“׳¢, ׳×׳₪׳™׳¡׳” ׳•׳׳•׳“׳¢׳•׳×</div>
          <h2 className="section-headline">׳—׳׳•׳׳•׳×, ׳”׳¨׳’׳׳™׳, ׳׳©׳׳™׳•׳× ׳•׳×׳•׳“׳¢׳”</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳× ׳”׳¢׳•׳׳ ׳”׳₪׳ ׳™׳׳™ ׳©׳ ׳”׳׳•׳— ג€” ׳—׳׳•׳׳•׳×, ׳”׳¨׳’׳׳™׳, ׳׳©׳׳™׳•׳× ׳•׳§׳•׳’׳ ׳™׳¦׳™׳” ׳׳’׳•׳‘׳©׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳—׳׳™׳׳” ׳׳•׳“׳¢׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳×׳¨׳’׳™׳׳™׳ ׳׳©׳׳™׳˜׳” ׳‘׳—׳׳•׳׳•׳×.</p><BrainLucidDreaming /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳•׳׳׳× ׳”׳¨׳’׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¨׳׳– ג†’ ׳©׳’׳¨׳” ג†’ ׳×׳’׳׳•׳.</p><BrainHabitLoop /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳“׳׳™׳•׳ ׳—׳–׳•׳×׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳—׳–׳§ ׳׳× ׳”׳“׳׳™׳•׳ ׳©׳׳.</p><BrainVisualImagery /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳™׳“ ׳“׳•׳׳™׳ ׳ ׳˜׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳‘׳“׳•׳§ ׳׳™׳–׳• ׳™׳“ ׳©׳•׳׳˜׳× ׳‘׳.</p><BrainHandedness /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¦׳™׳•׳ ׳‘׳¨׳™׳׳•׳× ׳׳•׳—׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳¢׳¨׳ ׳׳× ׳‘׳¨׳™׳׳•׳× ׳”׳׳•׳— ׳©׳׳.</p><BrainBrainHealthScore /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¡׳•׳’׳™ ׳׳₪׳׳–׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳₪׳’׳™׳¢׳” ׳‘׳©׳₪׳” ׳׳׳—׳¨ ׳©׳‘׳¥.</p><BrainAphasiaTypes /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳’׳₪׳” ׳₪׳ ׳˜׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— "׳׳¨׳’׳™׳©" ׳’׳•׳£ ׳©׳׳™׳ ׳• ׳§׳™׳™׳.</p><BrainPhantomLimb /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳•׳— ׳׳₪׳•׳¦׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳—׳™׳×׳•׳ ׳§׳•׳¨׳₪׳•׳¡ ׳§׳׳•׳–׳•׳.</p><BrainSplitBrain /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳©׳׳™׳•׳× ׳׳•׳₪׳˜׳™׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳׳׳¦׳™׳ ׳׳¦׳™׳׳•׳×.</p><BrainOpticalIllusions /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳×׳₪׳©׳˜׳•׳× ׳–׳׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳§׳•׳‘׳¢ ׳׳™׳ ׳–׳׳ ׳ ׳¨׳׳”.</p><BrainTimeDilation /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳“׳–׳³׳” ׳•׳•</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳×׳—׳•׳©׳” ׳©"׳›׳‘׳¨ ׳”׳™׳™׳×׳™ ׳₪׳”".</p><BrainDejaVu /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳ ׳•׳™׳¨׳•-׳›׳׳›׳׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳™׳ ׳”׳׳•׳— ׳׳§׳‘׳ ׳”׳—׳׳˜׳•׳× ׳›׳׳›׳׳™׳•׳×.</p><BrainNeuroeconomics /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳™׳“׳•׳“ ׳—׳–׳•׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳—׳•׳–׳” ג€” ׳•׳׳×׳§׳ ׳˜׳¢׳•׳™׳•׳×.</p><BrainPredictiveCoding /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳•׳’׳ ׳™׳¦׳™׳” ׳׳’׳•׳‘׳©׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳’׳•׳£ ׳׳©׳₪׳™׳¢ ׳¢׳ ׳”׳—׳©׳™׳‘׳”.</p><BrainEmbodiedCognition /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳ ׳˜׳•׳׳™׳” ׳׳•׳—׳™׳× ׳׳×׳§׳“׳׳×</div>
          <h2 className="section-headline">׳׳–׳•׳¨׳™׳ ׳׳¨׳›׳–׳™׳™׳ ׳‘׳׳•׳— ג€” ׳׳‘׳ ׳” ׳•׳×׳₪׳§׳•׳“</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳× ׳”׳׳–׳•׳¨׳™׳ ׳”׳׳¨׳›׳–׳™׳™׳ ׳‘׳׳•׳— ג€” ׳׳”׳×׳׳׳•׳¡ ׳•׳¢׳“ ׳”׳§׳•׳¨׳˜׳§׳¡.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¢׳¨׳›׳× ׳¢׳¦׳‘׳™׳ ׳׳•׳˜׳•׳ ׳•׳׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¢׳‘׳¨ ׳‘׳™׳ ׳׳׳—׳׳” ׳׳¨׳’׳™׳¢׳”.</p><BrainAutonomicNervous /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳•׳¨׳˜׳§׳¡ ׳₪׳¨׳•׳ ׳˜׳׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳ ׳”׳ ׳©׳ ׳”׳׳•׳—.</p><BrainPrefrontalCortex /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳’׳ ׳’׳׳™׳•׳× ׳”׳‘׳¡׳™׳¡</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳ ׳’׳ ׳•׳ ׳”׳×׳ ׳•׳¢׳” ׳•׳”׳”׳¨׳’׳.</p><BrainBasalGanglia /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳׳׳•׳¡</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳©׳¢׳¨ ׳”׳׳•׳— ג€” ׳׳¢׳‘׳™׳¨ ׳—׳•׳©׳™׳.</p><BrainThalamus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳₪׳§׳™׳“׳™ ׳”׳׳׳™׳’׳“׳׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¨׳›׳– ׳”׳¨׳’׳© ׳•׳”׳₪׳—׳“.</p><BrainAmygdalaRole /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳•׳¨׳˜׳§׳¡ ׳₪׳¨׳™׳׳˜׳׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¨׳—׳‘, ׳×׳©׳•׳׳× ׳׳‘ ׳•׳©׳™׳׳•׳‘ ׳—׳•׳©׳™.</p><BrainParietalCortex /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳•׳¨׳˜׳§׳¡ ׳˜׳׳₪׳•׳¨׳׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳–׳™׳›׳¨׳•׳, ׳©׳₪׳” ׳•׳–׳™׳”׳•׳™ ׳₪׳ ׳™׳.</p><BrainTemporalCortex /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳•׳¨׳˜׳§׳¡ ׳׳•׳§׳¡׳™׳₪׳™׳˜׳׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¢׳™׳‘׳•׳“ ׳¨׳׳™׳™׳” ׳•׳×׳₪׳™׳¡׳” ׳—׳–׳•׳×׳™׳×.</p><BrainOccipitalCortex /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳•׳¨׳₪׳•׳¡ ׳§׳׳•׳–׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳’׳©׳¨ ׳‘׳™׳ ׳©׳×׳™ ׳”׳—׳¦׳׳™׳•׳×.</p><BrainCorpusCallosum /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳‘׳™׳•׳׳•׳’׳™׳” ׳•׳›׳™׳׳™׳” ׳׳•׳—׳™׳×</div>
          <h2 className="section-headline">׳©׳™׳ ׳”, ׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×, ׳”׳•׳¨׳׳•׳ ׳™׳ ׳•׳’׳ ׳˜׳™׳§׳”</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳× ׳”׳‘׳™׳•׳׳•׳’׳™׳” ׳•׳”׳›׳™׳׳™׳” ׳©׳׳׳—׳•׳¨׳™ ׳”׳׳•׳— ג€” ׳׳©׳™׳ ׳” ׳•׳¢׳“ ׳’׳ ׳˜׳™׳§׳”.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳©׳׳‘׳™ ׳©׳™׳ ׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>N1 ג†’ N2 ג†’ N3 ג†’ REM.</p><BrainSleepStages /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¡׳•׳’׳™ ׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳׳©׳×׳ ׳” ׳‘׳›׳ ׳”׳¨׳׳•׳×.</p><BrainNeuroplasticityTypes /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳•׳¨׳׳•׳ ׳™ ׳׳—׳¥</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳›׳™׳׳™׳” ׳©׳ ׳”׳׳—׳¥.</p><BrainStressHormones /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>BDNF</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳—׳׳‘׳•׳ ׳©׳׳“׳©׳ ׳׳× ׳”׳׳•׳—.</p><BrainBDNF /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¢׳¨׳›׳× ׳”׳׳¨׳׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳×׳׳™ ׳׳¨׳׳” ג€” ׳׳—׳§׳” ׳׳× ׳”׳¡׳‘׳™׳‘׳”.</p><BrainMirrorSystem /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳₪׳™׳’׳ ׳˜׳™׳§׳” ׳׳•׳—׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳¡׳‘׳™׳‘׳” ׳׳©׳₪׳™׳¢׳” ׳¢׳ ׳”׳’׳ ׳™׳.</p><BrainEpigenetics /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳•׳ ׳¡׳•׳׳™׳“׳¦׳™׳™׳× ׳–׳™׳›׳¨׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳§׳™׳“׳•׳“ ׳׳©׳׳™׳₪׳”.</p><BrainMemoryConsolidation /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳’׳•׳¨׳׳™ ׳ ׳•׳™׳¨׳•׳’׳ ׳–׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳” ׳׳’׳‘׳™׳¨ ׳™׳¦׳™׳¨׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳?</p><BrainNeurogenesisFactors /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳₪׳§׳•׳“׳™ DMN</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¨׳©׳× ׳׳¦׳‘ ׳‘׳¨׳™׳¨׳× ׳”׳׳—׳“׳.</p><BrainDefaultModeFunctions /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳¢׳¨׳›׳•׳× ׳•׳¨׳©׳×׳•׳× ׳׳•׳—׳™׳•׳×</div>
          <h2 className="section-headline">׳¨׳©׳×׳•׳× ׳§׳©׳‘, ׳×׳’׳׳•׳, ׳₪׳—׳“ ׳•׳ ׳™׳§׳•׳™ ׳”׳׳•׳—</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳× ׳”׳׳¢׳¨׳›׳•׳× ׳”׳׳•׳¨׳›׳‘׳•׳× ׳©׳׳ ׳”׳׳•׳× ׳׳× ׳”׳׳•׳— ג€” ׳׳¨׳©׳×׳•׳× ׳§׳©׳‘ ׳•׳¢׳“ ׳ ׳™׳§׳•׳™ ׳¨׳¢׳׳™׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳ ׳×׳™׳‘׳™ ׳×׳–׳•׳ ׳” ׳׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳™׳ ׳׳–׳•׳ ׳׳’׳™׳¢ ׳׳׳•׳—.</p><BrainNutrientPathways /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¨׳©׳×׳•׳× ׳§׳©׳‘</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>Dorsal, Ventral ׳•-Default.</p><BrainAttentionNetworks /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳ ׳׳™ ׳₪׳—׳“</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳׳™׳“׳”, ׳‘׳™׳˜׳•׳™ ׳•׳”׳›׳—׳“׳”.</p><BrainFearConditioning /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳©׳’׳™׳׳× ׳—׳™׳–׳•׳™ ׳×׳’׳׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳“׳•׳₪׳׳™׳ = ׳”׳₪׳×׳¢׳”, ׳׳ ׳×׳’׳׳•׳.</p><BrainRewardPrediction /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳ ׳•׳“׳•׳× ׳¢׳¦׳‘׳™׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳§׳¦׳‘׳™ ׳”׳׳•׳— ׳”׳׳¨׳›׳–׳™׳™׳.</p><BrainNeuralOscillations /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳‘׳ ׳™׳™׳× ׳¨׳–׳¨׳‘ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳’׳ ׳” ׳¢׳ ׳”׳׳•׳— ׳׳˜׳•׳•׳— ׳׳¨׳•׳.</p><BrainCognitiveReserveBuilding /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¢׳¨׳›׳× ׳”׳’׳׳™׳׳₪׳˜׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳ ׳§׳” ׳¨׳¢׳׳™׳ ׳׳”׳׳•׳— ׳‘׳׳™׳׳”.</p><BrainGlymphaticSystem /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳ ׳•׳™׳¨׳•׳“׳׳§׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳“׳׳§׳× ׳׳•׳—׳™׳× ג€” ׳’׳•׳¨׳׳™׳ ׳•׳”׳’׳ ׳”.</p><BrainNeuroinflammation /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>BBB</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳—׳¡׳•׳ ׳“׳-׳׳•׳— ג€” ׳׳” ׳¢׳•׳‘׳¨?</p><BrainBloodBrainBarrier /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳–׳•׳¨׳™׳ ׳׳•׳—׳™׳™׳ ׳•׳₪׳™׳×׳•׳—</div>
          <h2 className="section-headline">׳§׳•׳¨׳˜׳§׳¡, ׳׳™׳ ׳¡׳•׳׳”, ׳’׳™׳–׳•׳ ׳•׳₪׳¢׳™׳׳•׳× ׳’׳•׳₪׳ ׳™׳×</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳–׳•׳¨׳™׳ ׳׳•׳—׳™׳™׳ ׳ ׳•׳¡׳₪׳™׳ ׳•׳׳× ׳”׳”׳©׳₪׳¢׳” ׳©׳ ׳₪׳¢׳™׳׳•׳× ׳’׳•׳₪׳ ׳™׳× ׳•׳׳“׳™׳˜׳¦׳™׳”.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳•׳¨׳˜׳§׳¡ ׳׳•׳˜׳•׳¨׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳©׳׳™׳˜׳” ׳‘׳×׳ ׳•׳¢׳” ׳¨׳¦׳•׳ ׳™׳×.</p><BrainMotorCortex /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳™׳ ׳¡׳•׳׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¨׳›׳– ׳”׳׳•׳“׳¢׳•׳× ׳”׳’׳•׳₪׳ ׳™׳×.</p><BrainInsula /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳•׳¨׳˜׳§׳¡ ׳¡׳™׳ ׳’׳•׳׳˜׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>ACC, MCC, PCC, RSC.</p><BrainCingulateCortex /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳•׳¨׳˜׳§׳¡ ׳׳ ׳×׳•׳¨׳™׳ ׳׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳©׳¢׳¨ ׳”׳–׳™׳›׳¨׳•׳ ׳•׳”׳ ׳™׳•׳•׳˜.</p><BrainEntorhinalCortex /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳×׳׳—׳•׳× ׳—׳¦׳׳™׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳©׳׳׳ vs. ׳™׳׳™׳ ג€” ׳׳ ׳׳™׳×׳•׳¡!</p><BrainHemisphericSpecialization /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳’׳™׳–׳•׳ ׳¡׳™׳ ׳₪׳˜׳™ ׳׳₪׳•׳¨׳˜</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳׳•׳—׳§ ׳›׳“׳™ ׳׳”׳×׳׳§׳“.</p><BrainSynapticPruningDetailed /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳©׳₪׳¢׳× ׳׳™׳׳•׳ ׳¢׳ ׳”׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳׳•׳”׳‘ ׳×׳ ׳•׳¢׳”.</p><BrainExerciseBrainEffects /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳“׳™׳˜׳¦׳™׳” ׳׳©׳ ׳” ׳׳× ׳”׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳× ׳‘׳₪׳¢׳•׳׳”.</p><BrainMeditationBrainChanges /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳¢׳¨׳›׳•׳× ׳‘׳™׳•׳׳•׳’׳™׳•׳× ׳•׳§׳•׳’׳ ׳™׳¦׳™׳”</div>
          <h2 className="section-headline">׳”׳™׳₪׳•׳×׳׳׳•׳¡, ׳’׳–׳¢ ׳”׳׳•׳—, ׳‘׳׳•׳˜׳•׳× ׳•׳׳™׳–׳•׳ ׳¢׳¦׳‘׳™</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳× ׳”׳׳¢׳¨׳›׳•׳× ׳”׳‘׳™׳•׳׳•׳’׳™׳•׳× ׳©׳׳ ׳”׳׳•׳× ׳׳× ׳”׳׳•׳— ג€” ׳׳”׳™׳₪׳•׳×׳׳׳•׳¡ ׳•׳¢׳“ ׳§׳™׳‘׳•׳׳× ׳–׳™׳›׳¨׳•׳ ׳”׳¢׳‘׳•׳“׳”.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳™׳₪׳•׳×׳׳׳•׳¡</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¨׳›׳– ׳”׳‘׳§׳¨׳” ׳”׳‘׳™׳•׳׳•׳’׳™.</p><BrainHypothalamus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳’׳–׳¢ ׳”׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳₪׳•׳ ׳§׳¦׳™׳•׳× ׳—׳™׳•׳ ׳™׳•׳× ׳׳—׳™׳™׳.</p><BrainBrainstem /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳‘׳׳•׳˜׳× ׳”׳׳¦׳˜׳¨׳•׳‘׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳׳˜׳•׳ ׳™׳ ג€” ׳”׳•׳¨׳׳•׳ ׳”׳©׳™׳ ׳”.</p><BrainPinealGland /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳‘׳׳•׳˜׳× ׳™׳•׳×׳¨׳× ׳”׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳‘׳׳•׳˜׳” ׳”׳¨׳׳©׳™׳× ג€” ׳׳₪׳§׳—׳× ׳¢׳ ׳›׳•׳׳.</p><BrainPituitaryGland /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¢׳¦׳‘ ׳”׳•׳•׳’׳•׳¡</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳›׳‘׳™׳© ׳”׳׳”׳™׳¨ ׳‘׳™׳ ׳׳¢׳™׳™׳ ׳׳׳•׳—.</p><BrainVagusNerve /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳™׳–׳•׳ ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¢׳•׳¨׳¨ vs. ׳׳¢׳›׳‘ ג€” ׳”׳׳™׳–׳•׳ ׳”׳•׳ ׳”׳›׳.</p><BrainNeurotransmitterBalance /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳™׳‘׳•׳׳× ׳–׳™׳›׳¨׳•׳ ׳”׳¢׳‘׳•׳“׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>4ֲ±1 ג€” ׳”׳׳’׳‘׳׳” ׳”׳׳•׳›׳—׳×.</p><BrainWorkingMemoryCapacity /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳–׳“׳§׳ ׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳” ׳¢׳•׳׳” ׳•׳׳” ׳™׳•׳¨׳“?</p><BrainCognitiveAging /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳›׳™׳׳™׳” ׳׳•׳—׳™׳× ׳•׳׳¡׳׳•׳׳™׳ ׳—׳•׳©׳™׳™׳</div>
          <h2 className="section-headline">׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨׳™׳, ׳ ׳•׳™׳¨׳•׳˜׳¨׳•׳₪׳™׳ ׳™׳ ׳•׳׳¡׳׳•׳׳™׳ ׳—׳•׳©׳™׳™׳</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳× ׳”׳›׳™׳׳™׳” ׳©׳ ׳”׳׳•׳— ׳•׳׳× ׳”׳׳¡׳׳•׳׳™׳ ׳”׳—׳•׳©׳™׳™׳ ג€” ׳׳¨׳׳™׳™׳”, ׳©׳׳™׳¢׳” ׳•׳¢׳“ ׳–׳™׳›׳¨׳•׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳׳™׳₪׳× ׳”׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>6 ׳©׳›׳‘׳•׳× ג€” ׳׳‘׳ ׳” ׳•׳×׳₪׳§׳•׳“.</p><BrainCerebralCortex /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¢׳¨׳›׳× ׳׳™׳׳‘׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳”׳¨׳’׳©׳™ ׳•׳”׳–׳™׳›׳¨׳•׳ ׳™.</p><BrainLimbicSystem /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳ ׳•׳™׳¨׳•׳˜׳¨׳•׳₪׳™׳ ׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳—׳׳‘׳•׳ ׳™ ׳¦׳׳™׳—׳” ׳¢׳¦׳‘׳™׳×.</p><BrainNeurotrophins /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¦׳˜׳™׳׳›׳•׳׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨ ׳©׳ ׳”׳׳׳™׳“׳”.</p><BrainAcetylcholine /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¡׳¨׳•׳˜׳•׳ ׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>90% ׳‘׳׳¢׳™׳™׳, 10% ׳‘׳׳•׳—.</p><BrainSerotoninSystem /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳’׳׳•׳˜׳׳˜ vs. GABA</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳¢׳•׳¨׳¨ ׳•׳”׳׳¢׳›׳‘ ׳”׳¢׳™׳§׳¨׳™׳™׳.</p><BrainGlutamateGABA /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¡׳׳•׳ ׳”׳¨׳׳™׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳”׳¢׳™׳ ׳׳§׳׳™׳₪׳”.</p><BrainVisualPathway /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¡׳׳•׳ ׳”׳©׳׳™׳¢׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳”׳׳•׳–׳ ׳׳§׳׳™׳₪׳”.</p><BrainAuditoryPathway /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¡׳•׳’׳™ ׳–׳™׳›׳¨׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¢׳¨׳›׳•׳× ׳–׳™׳›׳¨׳•׳ ׳©׳•׳ ׳•׳× ׳‘׳׳•׳—.</p><BrainMemoryTypesDetailed /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳—׳•׳©׳™׳, ׳¨׳’׳© ׳•׳§׳•׳’׳ ׳™׳¦׳™׳” ׳׳×׳§׳“׳׳×</div>
          <h2 className="section-headline">׳׳¡׳׳•׳׳™ ׳—׳•׳©׳™׳, ׳©׳₪׳”, ׳׳•׳–׳™׳§׳” ׳•׳׳¦׳‘ ׳–׳¨׳™׳׳”</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳× ׳”׳׳¡׳׳•׳׳™׳ ׳”׳—׳•׳©׳™׳™׳, ׳”׳©׳₪׳”, ׳”׳׳•׳–׳™׳§׳” ׳•׳”׳׳•׳— ׳”׳—׳‘׳¨׳×׳™ ג€” ׳׳¨׳™׳— ׳•׳¢׳“ flow state.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¡׳׳•׳ ׳”׳¨׳™׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳“׳¨׳ ׳”׳™׳©׳™׳¨׳” ׳‘׳™׳•׳×׳¨ ׳׳׳•׳—.</p><BrainOlfactoryPathway /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¡׳׳•׳׳™ ׳›׳׳‘</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳›׳׳‘ ׳₪׳™׳–׳™ ׳•׳¨׳’׳©׳™ ג€” ׳׳•׳×׳• ׳׳•׳—.</p><BrainPainPathway /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳•׳“׳׳™ ׳§׳‘׳׳× ׳”׳—׳׳˜׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳™׳ ׳”׳׳•׳— ׳‘׳•׳—׳¨?</p><BrainDecisionMakingModels /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¢׳™׳‘׳•׳“ ׳©׳₪׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳©׳׳™׳¢׳” ׳׳“׳™׳‘׳•׳¨.</p><BrainLanguageProcessing /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳׳•׳— ׳”׳׳•׳–׳™׳§׳׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳™׳ ׳”׳׳•׳— ׳©׳•׳׳¢ ׳׳•׳–׳™׳§׳”?</p><BrainMusicBrain /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳•׳™׳¡׳•׳× ׳¨׳’׳©׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¡׳˜׳¨׳˜׳’׳™׳•׳× ׳•׳׳•׳—.</p><BrainEmotionalRegulation /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳™׳¦׳™׳¨׳×׳™׳•׳× ׳‘׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¨׳‘׳¢׳× ׳”׳©׳׳‘׳™׳ ׳©׳ Wallas.</p><BrainCreativityNeuroscience /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳׳•׳— ׳”׳—׳‘׳¨׳×׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¢׳¨׳›׳•׳× ׳—׳‘׳¨׳×׳™׳•׳× ׳‘׳׳•׳—.</p><BrainSocialBrain /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Flow State</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳‘׳–׳¨׳™׳׳” ג€” Csikszentmihalyi.</p><BrainFlowState /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳—׳׳•׳×, ׳₪׳¦׳™׳¢׳•׳× ׳•׳×׳™׳׳•׳¨׳™׳•׳× ׳§׳™׳•׳׳™׳•׳×</div>
          <h2 className="section-headline">׳ ׳•׳™׳¨׳•׳“׳’׳ ׳¨׳¦׳™׳”, ׳”׳×׳׳›׳¨׳•׳×, ׳×׳•׳“׳¢׳” ׳•׳׳‘׳•׳׳•׳¦׳™׳”</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳—׳׳•׳× ׳׳•׳—, ׳׳ ׳’׳ ׳•׳ ׳™ ׳”׳×׳׳›׳¨׳•׳×, ׳×׳™׳׳•׳¨׳™׳•׳× ׳×׳•׳“׳¢׳” ׳•׳׳‘׳•׳׳•׳¦׳™׳” ג€” ׳׳”׳§׳¦׳” ׳׳§׳¦׳”.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳—׳׳•׳× ׳ ׳•׳™׳¨׳•׳“׳’׳ ׳¨׳˜׳™׳‘׳™׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¡׳•׳’׳™׳, ׳׳ ׳’׳ ׳•׳ ׳™׳ ׳•׳×׳¡׳׳™׳ ׳™׳.</p><BrainNeurodegenerationTypes /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳₪׳’׳™׳¢׳× ׳׳•׳— ׳˜׳¨׳׳•׳׳˜׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>TBI ג€” ׳¡׳•׳’׳™׳ ׳•׳×׳•׳¦׳׳•׳×.</p><BrainTraumaBrain /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳ ׳’׳ ׳•׳ ׳”׳×׳׳›׳¨׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳™׳ ׳”׳׳•׳— ׳ ׳×׳₪׳¡ ׳‘׳”׳×׳׳›׳¨׳•׳×.</p><BrainAddictionMechanism /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳₪׳׳¦׳‘׳• ׳•׳ ׳•׳¦׳‘׳•</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳¨׳™׳₪׳ ג€” ׳׳• ׳”׳₪׳ ׳—׳•׳׳”.</p><BrainPlaceboNocebo /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳™׳¦׳™׳¨׳× ׳”׳¨׳’׳׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳׳׳” ׳•׳׳™׳ ׳׳©׳‘׳•׳¨ ׳׳•׳×׳”.</p><BrainHabitFormationDetailed /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳₪׳§׳™׳“׳™ ׳”׳—׳׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳׳” ׳”׳׳•׳— ׳—׳•׳׳?</p><BrainDreamFunctions /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¡׳•׳’׳™ ׳¡׳™׳ ׳¡׳×׳–׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳—׳•׳©׳™׳ ׳׳©׳•׳׳‘׳™׳ ג€” 4% ׳׳”׳׳•׳›׳׳•׳¡׳™׳™׳”.</p><BrainSynesthesiaTypes /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳‘׳•׳׳•׳¦׳™׳™׳× ׳”׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳“׳’׳™׳ ׳׳׳“׳ ג€” ׳’׳™׳“׳•׳ ׳”׳§׳׳™׳₪׳”.</p><BrainEvolutionBrain /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳™׳׳•׳¨׳™׳•׳× ׳×׳•׳“׳¢׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳™׳ ׳׳•׳“׳¢׳•׳× ׳׳×׳¢׳•׳¨׳¨׳×?</p><BrainConsciousnessTheories /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳×׳–׳•׳ ׳”, ׳©׳™׳ ׳” ׳•׳׳•׳— ׳§׳˜׳</div>
          <h2 className="section-headline">׳׳™׳ ׳¨׳׳™׳, ׳•׳™׳˜׳׳™׳ ׳™׳, ׳©׳™׳ ׳” ׳•׳׳•׳— ׳§׳˜׳ ׳׳₪׳•׳¨׳˜</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳× ׳”׳׳•׳— ׳”׳§׳˜׳, ׳₪׳׳¡׳˜׳™׳•׳× ׳‘׳”׳–׳“׳§׳ ׳•׳×, ׳׳™׳ ׳¨׳׳™׳ ׳§׳¨׳™׳˜׳™׳™׳, ׳•׳™׳˜׳׳™׳ ׳™׳, ׳׳•׳׳’׳” 3, ׳›׳•׳¨׳›׳•׳ ׳•׳׳¨׳›׳™׳˜׳§׳˜׳•׳¨׳× ׳©׳™׳ ׳”.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳•׳— ׳§׳˜׳ ׳׳₪׳•׳¨׳˜</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳™׳•׳×׳¨ ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳׳”׳׳•׳— ׳¢׳¦׳׳•!</p><BrainCerebellumDetailed /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳₪׳׳¡׳˜׳™׳•׳× ׳‘׳”׳–׳“׳§׳ ׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳׳©׳×׳ ׳” ׳׳ ׳¦׳— ג€” ׳’׳ ׳‘׳’׳™׳.</p><BrainNeuroplasticityAging /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳‘׳¨׳–׳ ׳•׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳™׳ ׳¨׳ ׳§׳¨׳™׳˜׳™ ג€” ׳׳—׳¡׳•׳¨ ׳•׳™׳×׳¨.</p><BrainIronBrain /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳‘׳¥ ׳•׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳™׳•׳×׳¨ ׳׳‘׳¥ ׳‘׳׳•׳— ׳׳‘׳›׳ ׳׳™׳‘׳¨ ׳׳—׳¨.</p><BrainZincBrain /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳’׳ ׳–׳™׳•׳ ׳•׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳™׳ ׳¨׳ ׳”׳׳¨׳’׳™׳¢.</p><BrainMagnesiumBrain /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳•׳™׳˜׳׳™׳ D ׳•׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳•׳¨׳׳•׳-׳•׳™׳˜׳׳™׳ ׳§׳¨׳™׳˜׳™.</p><BrainVitaminDBrain /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳•׳׳’׳” 3 ׳•׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>DHA + EPA ג€” ׳“׳’׳™׳ = ׳׳•׳—.</p><BrainOmega3Brain /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳›׳•׳¨׳›׳•׳ ׳•׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳×׳‘׳׳™׳ ׳”׳•׳“׳™ ג€” ׳׳₪׳§׳˜ ׳ ׳•׳™׳¨׳•-׳׳’׳.</p><BrainCurcuminBrain /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¨׳›׳™׳˜׳§׳˜׳•׳¨׳× ׳©׳™׳ ׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳—׳–׳•׳¨ 90 ׳“׳§׳•׳× ג€” 4-6 ׳₪׳¢׳׳™׳ ׳‘׳׳™׳׳”.</p><BrainSleepArchitecture /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¨׳©׳×׳•׳× ׳׳•׳—, ׳–׳™׳›׳¨׳•׳ ׳•׳§׳©׳‘</div>
          <h2 className="section-headline">׳ ׳•׳™׳¨׳•׳’׳ ׳–׳™׳¡, ׳¨׳©׳×׳•׳× ׳׳•׳—, ׳¡׳•׳’׳™ ׳§׳©׳‘ ׳•׳׳¢׳¨׳›׳•׳× ׳–׳™׳›׳¨׳•׳</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳ ׳•׳™׳¨׳•׳’׳ ׳–׳™׳¡ ׳‘׳‘׳•׳’׳¨׳™׳, ׳¨׳©׳×׳•׳× ׳”׳׳•׳— ׳”׳¢׳™׳§׳¨׳™׳•׳×, ׳¡׳•׳’׳™ ׳§׳©׳‘ ׳•׳׳¢׳¨׳›׳•׳× ׳–׳™׳›׳¨׳•׳ ׳׳₪׳•׳¨׳˜׳•׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳ ׳•׳™׳¨׳•׳’׳ ׳–׳™׳¡ ׳‘׳‘׳•׳’׳¨׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳×׳׳™ ׳׳•׳— ׳—׳“׳©׳™׳ ׳’׳ ׳׳—׳¨׳™ 20.</p><BrainNeurogenesisAdult /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¨׳©׳× ׳‘׳¨׳™׳¨׳× ׳”׳׳—׳“׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>DMN ג€” ׳”׳׳•׳— ׳‘׳׳ ׳•׳—׳”.</p><BrainDefaultModeNetwork /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¨׳©׳× ׳”׳¨׳׳•׳•׳ ׳˜׳™׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>Salience Network ג€” ׳׳” ׳—׳©׳•׳‘?</p><BrainSalienceNetwork /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¨׳©׳× ׳”׳‘׳§׳¨׳” ׳”׳׳¨׳›׳–׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>CEN ג€” ׳”׳׳•׳— ׳‘׳₪׳¢׳•׳׳”.</p><BrainCentralExecutiveNetwork /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¡׳•׳’׳™ ׳§׳©׳‘</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>5 ׳¦׳•׳¨׳•׳× ׳©׳ ׳×׳©׳•׳׳× ׳׳‘.</p><BrainAttentionTypes /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳–׳™׳›׳¨׳•׳ ׳׳™׳•׳׳ ׳•׳™׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>Procedural ג€” "׳™׳“׳¢ ׳׳™׳".</p><BrainSkillMemory /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳–׳™׳›׳¨׳•׳ ׳׳₪׳™׳–׳•׳“׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳–׳™׳›׳¨׳•׳ ׳׳™׳¨׳•׳¢׳™׳ ג€” "׳׳™׳₪׳” ׳”׳™׳™׳×׳™ ׳›׳©..."</p><BrainEpisodicMemory /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳–׳™׳›׳¨׳•׳ ׳¡׳׳ ׳˜׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳™׳“׳¢ ׳›׳׳׳™ ג€” ׳¢׳•׳‘׳“׳•׳× ׳•׳׳•׳©׳’׳™׳.</p><BrainFactMemory /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳–׳™׳›׳¨׳•׳ ׳¢׳×׳™׳“׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>Prospective ג€” ׳×׳–׳›׳•׳¨ ׳׳¢׳©׳•׳×...</p><BrainIntentionMemory /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳ ׳•׳™׳¨׳•-׳˜׳›׳ ׳•׳׳•׳’׳™׳”, ׳׳×׳™׳§׳” ׳•׳¢׳×׳™׳“</div>
          <h2 className="section-headline">׳ ׳•׳™׳¨׳•-׳׳×׳™׳§׳”, BCI, ׳’׳™׳¨׳•׳™, ׳¢׳¨׳™׳›׳” ׳’׳ ׳˜׳™׳× ׳•-AI</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳× ׳”׳’׳‘׳•׳ ׳‘׳™׳ ׳׳“׳¢ ׳”׳׳•׳— ׳׳˜׳›׳ ׳•׳׳•׳’׳™׳” ג€” ׳ ׳•׳™׳¨׳•-׳׳×׳™׳§׳”, ׳׳׳©׳§׳™ ׳׳•׳—, ׳’׳™׳¨׳•׳™, ׳׳•׳₪׳˜׳•׳’׳ ׳˜׳™׳§׳”, CRISPR ׳•׳”׳׳×׳™׳§׳” ׳©׳ AI.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳ ׳•׳™׳¨׳•-׳׳×׳™׳§׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳“׳™׳׳׳•׳× ׳׳×׳™׳•׳× ׳‘׳׳“׳¢ ׳”׳׳•׳—.</p><BrainNeuroethics /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳ ׳•׳™׳¨׳•-׳׳©׳₪׳˜</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳•׳— ׳‘׳‘׳™׳× ׳”׳׳©׳₪׳˜.</p><BrainNeurolaw /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳ ׳•׳™׳¨׳•-׳©׳™׳•׳•׳§</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳§׳¨׳•׳ ׳׳× ׳”׳׳•׳— ׳©׳ ׳”׳¦׳¨׳›׳.</p><BrainNeuromarketing /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳ ׳•׳™׳¨׳•-׳׳©׳•׳‘</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳׳׳“ ׳׳× ׳”׳׳•׳— ׳׳©׳׳•׳˜ ׳‘׳¢׳¦׳׳•.</p><BrainNeurofeedback /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳׳©׳§ ׳׳•׳—-׳׳—׳©׳‘</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>BCI ג€” ׳׳—׳©׳•׳‘ = ׳׳₪׳§׳•׳“.</p><BrainBCI /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳’׳™׳¨׳•׳™ ׳׳•׳—׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳—׳©׳׳ ׳•׳׳’׳ ׳˜׳™׳•׳× ׳׳©׳™׳ ׳•׳™ ׳׳•׳—.</p><BrainStimulation /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳•׳₪׳˜׳•׳’׳ ׳˜׳™׳§׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳©׳׳™׳˜׳” ׳‘׳׳•׳¨ ׳¢׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳.</p><BrainOptogenetics /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>CRISPR ׳‘׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¢׳¨׳™׳›׳” ׳’׳ ׳˜׳™׳× ג€” ׳¢׳×׳™׳“ ׳”׳˜׳™׳₪׳•׳.</p><BrainCRISPRBrain /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>AI ׳•׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳×׳™׳§׳”, ׳₪׳¨׳˜׳™׳•׳×, ׳׳•׳˜׳•׳ ׳•׳׳™׳”.</p><BrainAIEthics /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳×׳׳™ ׳×׳׳™׳›׳”, ׳׳™׳₪׳•׳™ ׳•׳×׳•׳₪׳¢׳•׳× ׳׳•׳—׳™׳•׳×</div>
          <h2 className="section-headline">׳’׳׳™׳”, ׳§׳•׳ ׳§׳˜׳•׳, ׳×׳₪׳™׳¡׳× ׳–׳׳, ׳”׳¨׳“׳׳” ׳•׳׳™׳§׳¨׳•׳‘׳™׳•׳</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳× ׳×׳׳™ ׳”׳×׳׳™׳›׳” ׳‘׳׳•׳—, ׳׳™׳₪׳•׳™ ׳”׳§׳•׳ ׳§׳˜׳•׳, ׳×׳•׳₪׳¢׳•׳× ׳›׳׳• ׳“׳–׳³׳” ׳•׳• ׳•׳”׳¨׳“׳׳”, ׳•׳§׳©׳¨ ׳‘׳™׳ ׳׳™׳§׳¨׳•׳‘׳™׳•׳ ׳׳׳•׳—.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳§׳•׳ ׳§׳˜׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳™׳₪׳•׳™ ׳›׳ ׳”׳—׳™׳‘׳•׳¨׳™׳ ׳‘׳׳•׳—.</p><BrainConnectome /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳™׳§׳¨׳•׳’׳׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳×׳׳™ ׳׳¢׳¨׳›׳× ׳”׳—׳™׳¡׳•׳ ׳©׳ ׳”׳׳•׳—.</p><BrainMicroglia /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¡׳˜׳¨׳•׳¦׳™׳˜׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳×׳׳™ ׳›׳•׳›׳‘ ג€” ׳™׳•׳×׳¨ ׳׳ ׳•׳™׳¨׳•׳ ׳™׳!</p><BrainAstrocytes /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳•׳׳™׳’׳•׳“׳ ׳“׳¨׳•׳¦׳™׳˜׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳™׳׳׳™׳ ג€” ׳”׳׳‘׳•׳“׳“׳™׳ ׳©׳ ׳”׳׳•׳—.</p><BrainOligodendrocytes /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳₪׳™׳¡׳× ׳–׳׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳™׳ ׳”׳׳•׳— ׳׳•׳“׳“ ׳–׳׳?</p><BrainTimePerceptionDetailed /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳“׳–׳³׳” ׳•׳•</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>"׳›׳‘׳¨ ׳”׳™׳” ׳›׳׳" ג€” ׳ ׳•׳™׳¨׳•׳׳“׳¢.</p><BrainDejaVuNeuroscience /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳•׳— ׳×׳—׳× ׳”׳¨׳“׳׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳” ׳§׳•׳¨׳” ׳›׳©׳”׳×׳•׳“׳¢׳” ׳ ׳›׳‘׳™׳×?</p><BrainAnesthesiaBrain /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳—׳™׳™׳“׳§׳™ ׳׳¢׳™׳™׳ ׳•׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>psychobiotics ג€” ׳₪׳¨׳•׳‘׳™׳•׳˜׳™׳§׳” ׳׳ ׳₪׳©.</p><BrainMicrobiomeStrains /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳™׳“׳™׳•׳× ׳•׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳™׳׳™׳/׳©׳׳׳ ג€” ׳”׳”׳‘׳“׳ ׳”׳׳•׳—׳™.</p><BrainHandednessDetailed /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳–׳™׳›׳¨׳•׳, ׳×׳•׳“׳¢׳” ׳•׳§׳©׳¨ ׳‘׳™׳ ׳’׳•׳£-׳ ׳₪׳©</div>
          <h2 className="section-headline">׳”׳׳ ׳’׳¨׳, ׳₪׳¡׳™׳›׳“׳׳™׳, ׳§׳¨׳•׳ ׳•׳‘׳™׳•׳׳•׳’׳™׳”, ׳׳׳ ׳•׳× ׳•׳׳™׳ ׳˜׳¨׳•׳¡׳₪׳¦׳™׳”</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳× ׳”׳¡׳™׳׳ ׳”׳₪׳™׳–׳™ ׳©׳ ׳”׳–׳™׳›׳¨׳•׳, ׳׳ ׳’׳ ׳•׳ ׳™ ׳₪׳¡׳™׳›׳“׳׳™׳, ׳©׳¢׳•׳ ׳‘׳™׳•׳׳•׳’׳™, ׳×׳‘׳ ׳™׳•׳× ׳₪׳¨׳§׳˜׳׳™׳•׳×, entrainment, ׳—׳•׳₪׳© ׳”׳‘׳—׳™׳¨׳”, ׳׳¡׳×׳˜׳™׳§׳” ׳ ׳•׳™׳¨׳•׳׳•׳’׳™׳× ׳•׳—׳™׳©׳” ׳₪׳ ׳™׳׳™׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳׳ ׳’׳¨׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳¡׳™׳׳ ׳”׳₪׳™׳–׳™ ׳©׳ ׳”׳–׳™׳›׳¨׳•׳.</p><BrainEngramMemory /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳₪׳¡׳™׳›׳“׳׳™׳ ׳•׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳©׳™׳ ׳•׳™ ׳×׳•׳“׳¢׳” ג€” ׳׳ ׳’׳ ׳•׳ ׳™׳ ׳•׳˜׳™׳₪׳•׳.</p><BrainPsychedelicsNeuro /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¢׳¨׳›׳•׳× ׳§׳¨׳•׳ ׳•׳‘׳™׳•׳׳•׳’׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳©׳¢׳•׳ ׳‘׳™׳•׳׳•׳’׳™ ג€” ׳׳•׳— ׳•׳’׳•׳£.</p><BrainCircadianRhythms /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳•׳׳˜׳¨׳¡׳׳•׳ ׳“ ׳•׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳’׳׳™ ׳§׳•׳ ׳׳©׳™׳ ׳•׳™ ׳׳•׳—.</p><BrainUltrasoundStim /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳•׳— ׳₪׳¨׳§׳˜׳׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳×׳‘׳ ׳™׳•׳× ׳—׳•׳–׳¨׳•׳× ׳‘׳›׳ ׳§׳ ׳” ׳׳™׳“׳”.</p><BrainFractalActivity /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳—׳•׳₪׳© ׳”׳‘׳—׳™׳¨׳” ׳•׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳“׳™׳•׳ ׳”׳ ׳•׳™׳¨׳•-׳₪׳™׳׳•׳¡׳•׳₪׳™.</p><BrainFreeWillDebate /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>entrainment ׳’׳׳™ ׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¡׳ ׳›׳¨׳•׳ ׳’׳׳™׳ ג€” ׳§׳•׳, ׳׳•׳¨, ׳§׳¦׳‘.</p><BrainWaveEntrainment /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳ ׳•׳™׳¨׳•-׳׳¡׳×׳˜׳™׳§׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳׳•׳ ׳׳׳ ׳•׳×.</p><BrainNeuroaesthetics /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳™׳ ׳˜׳¨׳•׳¡׳₪׳¦׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳—׳™׳©׳” ׳₪׳ ׳™׳׳™׳× ג€” ׳’׳•׳£ ׳׳“׳‘׳¨ ׳׳׳•׳—.</p><BrainInteroceptionSense /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳§׳•׳’׳ ׳™׳¦׳™׳” ׳׳’׳•׳£, ׳׳•׳“׳¢׳•׳× ׳•׳׳¢׳¨׳›׳•׳× ׳—׳•׳©׳™׳•׳×</div>
          <h2 className="section-headline">׳§׳•׳’׳ ׳™׳¦׳™׳” ׳׳’׳•׳£, ׳׳•׳“׳¢׳•׳× ׳¢׳¦׳׳™׳×, ׳ ׳™׳•׳•׳˜ ׳•׳’׳׳™׳ ׳׳•׳—׳™׳™׳</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳× ׳”׳§׳©׳¨ ׳‘׳™׳ ׳’׳•׳£ ׳׳׳•׳— ג€” ׳§׳•׳’׳ ׳™׳¦׳™׳” ׳׳’׳•׳£, ׳×׳¦׳₪׳™׳× ׳‘׳₪׳¢׳•׳׳”, ׳׳•׳“׳¢׳•׳× ׳¢׳¦׳׳™׳×, ׳¡׳׳›׳•׳×, ׳׳₪׳•׳× ׳’׳•׳£, ׳©׳™׳׳•׳© ׳‘׳›׳׳™׳, ׳ ׳™׳•׳•׳˜ ׳׳¨׳—׳‘׳™, ׳—׳•׳¡׳¨ ׳©׳™׳ ׳” ׳•׳’׳׳™׳ ׳׳•׳—׳™׳™׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳•׳’׳ ׳™׳¦׳™׳” ׳׳’׳•׳£</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳’׳•׳£ ׳׳¢׳¦׳‘ ׳׳× ׳”׳׳—׳©׳‘׳”.</p><BrainEmbodiedCognitionDetailed /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳¦׳₪׳™׳× ׳‘׳₪׳¢׳•׳׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¨׳׳” ג€” ׳׳•׳— ׳׳“׳׳”.</p><BrainActionObservation /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳•׳“׳¢׳•׳× ׳¢׳¦׳׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳©׳›׳‘׳•׳× ׳©׳ "׳׳ ׳™".</p><BrainSelfAwareness /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳—׳•׳©׳× ׳¡׳׳›׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>Sense of Agency ג€” "׳׳ ׳™ ׳¢׳©׳™׳×׳™".</p><BrainAgencySense /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳₪׳•׳× ׳’׳•׳£ ׳‘׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳•׳׳•׳ ׳§׳•׳׳•׳¡ ג€” ׳’׳•׳£ ׳‘׳׳•׳—.</p><BrainBodyMaps /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳©׳™׳׳•׳© ׳‘׳›׳׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳•׳— + ׳›׳׳™ = ׳”׳¨׳—׳‘׳× ׳”׳’׳•׳£.</p><BrainToolUse /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳ ׳™׳•׳•׳˜ ׳׳¨׳—׳‘׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳›-GPS ׳₪׳ ׳™׳׳™.</p><BrainSpatialNavigation /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳—׳•׳¡׳¨ ׳©׳™׳ ׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳” ׳§׳•׳¨׳” ׳׳׳•׳— ׳‘׳׳™ ׳©׳™׳ ׳”?</p><BrainSleepDeprivation /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳’׳׳™׳ ׳׳•׳—׳™׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>5 ׳×׳“׳¨׳™׳ ׳¢׳™׳§׳¨׳™׳™׳.</p><BrainBrainWavesDetailed /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳‘׳§׳¨׳”, ׳₪׳׳¡׳˜׳™׳•׳× ׳•׳׳˜׳‘׳•׳׳™׳–׳ ׳׳•׳—׳™</div>
          <h2 className="section-headline">׳—׳™׳–׳•׳™, ׳‘׳§׳¨׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×, LTP, ׳•׳•׳¡׳§׳•׳׳¨׳™׳–׳¦׳™׳” ׳•׳׳˜׳‘׳•׳׳™׳–׳</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳§׳™׳“׳•׳“ ׳—׳™׳–׳•׳™, ׳׳•׳ ׳™׳˜׳•׳¨ ׳©׳’׳™׳׳•׳×, ׳‘׳§׳¨׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×, ׳₪׳׳¡׳˜׳™׳•׳× ׳¡׳™׳ ׳₪׳˜׳™׳×, ׳§׳™׳©׳•׳¨ ׳ ׳•׳™׳¨׳•-׳•׳•׳¡׳§׳•׳׳¨׳™, ׳¦׳™׳¨ ׳׳¢׳™-׳׳•׳—, ׳—׳׳¦׳ ׳•׳§׳•׳’׳ ׳™׳¦׳™׳”, ׳’׳׳•׳§׳•׳– ׳•׳׳•׳—, ׳•׳׳ ׳’׳ ׳•׳ ׳™ ׳₪׳׳¡׳˜׳™׳•׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳™׳“׳•׳“ ׳—׳™׳–׳•׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>Prediction Error ג€” ׳”׳׳•׳— ׳›׳׳ ׳•׳¢ ׳—׳™׳–׳•׳™.</p><BrainPredictionError /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳•׳ ׳™׳˜׳•׳¨ ׳©׳’׳™׳׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳™׳ ׳”׳׳•׳— ׳׳–׳”׳” ׳•׳׳×׳§׳ ׳˜׳¢׳•׳™׳•׳×.</p><BrainErrorMonitoring /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳‘׳§׳¨׳” ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>Executive Functions ג€” ׳”׳׳ ׳”׳ ׳”׳׳•׳—׳™.</p><BrainCognitiveControl /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>LTP ג€” ׳₪׳׳¡׳˜׳™׳•׳× ׳¡׳™׳ ׳₪׳˜׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳—׳™׳–׳•׳§ ׳”׳§׳©׳¨ ג€” ׳”׳ ׳“׳¡׳× ׳–׳™׳›׳¨׳•׳.</p><BrainLTPSynapse /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳™׳©׳•׳¨ ׳ ׳•׳™׳¨׳•-׳•׳•׳¡׳§׳•׳׳¨׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>Neurovascular Coupling ג€” ׳׳•׳— ג†’ ׳“׳.</p><BrainNeurovascularCoupling /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¦׳™׳¨ ׳׳¢׳™-׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳“׳¨׳›׳™׳ ׳©׳׳¢׳™׳™׳ ׳׳“׳‘׳¨׳™׳ ׳¢׳ ׳”׳׳•׳—.</p><BrainGutBrainDetailed /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳—׳׳¦׳ ׳•׳§׳•׳’׳ ׳™׳¦׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳™׳₪׳•׳§׳¡׳™׳” ג€” ׳׳•׳— ׳‘׳׳™ ׳׳¡׳₪׳™׳§ ׳—׳׳¦׳.</p><BrainHypoxiaCognition /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳’׳׳•׳§׳•׳– ׳•׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳“׳׳§ ׳”׳׳•׳— ג€” ׳׳ ׳¨׳’׳™׳” ׳•׳§׳•׳’׳ ׳™׳¦׳™׳”.</p><BrainGlucoseBrain /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳ ׳’׳ ׳•׳ ׳™ ׳₪׳׳¡׳˜׳™׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳™׳ ׳”׳׳•׳— ׳׳©׳×׳ ׳” ג€” 5 ׳¨׳׳•׳×.</p><BrainNeuroplasticityMechanisms /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳׳™׳“׳”, ׳×׳’׳׳•׳, ׳§׳©׳‘ ׳•׳¨׳’׳©</div>
          <h2 className="section-headline">׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨׳™׳, ׳׳“׳™׳˜׳¦׳™׳”, ׳׳™׳׳•׳, ׳׳׳™׳“׳”, ׳©׳™׳ ׳” ׳•׳×׳’׳׳•׳</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨׳™׳ ׳׳¨׳›׳–׳™׳™׳, ׳”׳©׳₪׳¢׳•׳× ׳׳“׳™׳˜׳¦׳™׳” ׳•׳׳™׳׳•׳, ׳׳¡׳˜׳¨׳˜׳’׳™׳•׳× ׳׳׳™׳“׳” ׳׳‘׳•׳¡׳¡׳•׳× ׳׳—׳§׳¨, ׳§׳•׳ ׳¡׳•׳׳™׳“׳¦׳™׳” ׳‘׳©׳™׳ ׳”, ׳¨׳©׳×׳•׳× ׳§׳©׳‘, ׳¨׳§׳•׳ ׳¡׳•׳׳™׳“׳¦׳™׳”, ׳”׳›׳—׳“׳× ׳₪׳—׳“ ׳•׳׳¡׳׳•׳׳™ ׳×׳’׳׳•׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨׳™׳ ג€” ׳¡׳§׳™׳¨׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>5 ׳”׳׳¡׳ ׳’׳³׳¨׳™׳ ׳”׳¢׳™׳§׳¨׳™׳™׳.</p><BrainNeurotransmittersOverview /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳“׳™׳˜׳¦׳™׳” ג€” ׳ ׳•׳™׳¨׳•׳׳“׳¢</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳™׳ ׳׳“׳™׳˜׳¦׳™׳” ׳׳©׳ ׳” ׳׳•׳—.</p><BrainMeditationNeuroscience /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳™׳׳•׳ ׳’׳•׳₪׳ ׳™ ׳•׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳”׳׳™׳¨׳•׳‘׳™ ג€” ׳×׳¨׳’׳™׳ = ׳—׳•׳›׳׳”.</p><BrainExerciseNeuroscience /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¡׳˜׳¨׳˜׳’׳™׳•׳× ׳׳׳™׳“׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳‘׳•׳¡׳¡׳•׳× ׳׳—׳§׳¨ ג€” ׳׳ ׳׳™׳ ׳˜׳•׳׳™׳¦׳™׳”.</p><BrainLearningStrategies /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳©׳™׳ ׳” ׳•׳–׳™׳›׳¨׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>Active consolidation ג€” ׳׳•׳— ׳׳ ׳ ׳—.</p><BrainSleepMemory /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¨׳©׳×׳•׳× ׳§׳©׳‘</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>Dorsal/Ventral ג€” ׳׳›׳•׳•׳ ׳׳׳׳¢׳׳” vs. ׳ ׳×׳₪׳¡ ׳׳׳׳˜׳”.</p><BrainDorsalVentralAttention /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¨׳§׳•׳ ׳¡׳•׳׳™׳“׳¦׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳–׳™׳›׳¨׳•׳ ׳•׳× ׳׳©׳×׳ ׳™׳ ׳‘׳›׳ recall.</p><BrainMemoryReconsolidation /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳›׳—׳“׳× ׳₪׳—׳“</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>Extinction ג€” ׳׳׳™׳“׳” ׳©׳ ׳©׳׳•׳.</p><BrainFearExtinction /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¡׳׳•׳׳™ ׳×׳’׳׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>4 ׳׳¡׳׳•׳׳™ ׳“׳•׳₪׳׳™׳ + Prediction Error.</p><BrainRewardPathways /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳”׳×׳₪׳×׳—׳•׳×, ׳”׳–׳“׳§׳ ׳•׳× ׳•׳“׳™׳׳•׳× ׳׳•׳—</div>
          <h2 className="section-headline">׳ ׳•׳™׳¨׳•׳’׳ ׳–׳™׳¡, ׳×׳§׳•׳₪׳•׳× ׳§׳¨׳™׳˜׳™׳•׳×, ׳׳™׳׳׳™׳ ׳¦׳™׳”, ׳”׳–׳“׳§׳ ׳•׳× ׳•׳©׳™׳˜׳•׳× ׳“׳™׳׳•׳×</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳ ׳’׳ ׳•׳ ׳™ ׳ ׳•׳™׳¨׳•׳’׳ ׳–׳™׳¡, ׳—׳׳•׳ ׳•׳× ׳”׳×׳₪׳×׳—׳•׳×׳™׳™׳, ׳׳™׳׳׳™׳ ׳¦׳™׳” ׳‘׳’׳™׳׳׳™׳ ׳©׳•׳ ׳™׳, ׳©׳™׳ ׳•׳™׳™׳ ׳‘׳”׳–׳“׳§׳ ׳•׳×, ׳“׳׳§׳× ׳ ׳•׳™׳¨׳•׳ ׳׳™׳×, ׳¡׳˜׳¨׳¡ ׳—׳׳¦׳•׳ ׳™, ׳”׳•׳¨׳׳•׳ ׳™׳ ׳•׳§׳•׳’׳ ׳™׳¦׳™׳”, ׳’׳•׳¨׳׳™ ׳ ׳•׳™׳¨׳•׳˜׳¨׳•׳₪׳™׳™׳ ׳•׳©׳™׳˜׳•׳× ׳“׳™׳׳•׳× ׳׳•׳—.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳ ׳’׳ ׳•׳ ׳™ ׳ ׳•׳™׳¨׳•׳’׳ ׳–׳™׳¡</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳™׳ ׳׳”׳’׳“׳™׳ ׳×׳׳™ ׳׳•׳— ׳—׳“׳©׳™׳.</p><BrainNeurogenesisMechanisms /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳§׳•׳₪׳•׳× ׳§׳¨׳™׳˜׳™׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳—׳׳•׳ ׳•׳× ׳׳•׳—׳™׳™׳ ׳©׳׳™׳ ׳ ׳—׳•׳–׳¨׳™׳.</p><BrainCriticalPeriods /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳™׳׳׳™׳ ׳¦׳™׳” ג€” ׳”׳×׳₪׳×׳—׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳×׳™ ׳›׳ ׳׳™׳–׳•׳¨ ׳׳§׳‘׳ ׳‘׳™׳“׳•׳“.</p><BrainMyelinationDevelopment /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳–׳“׳§׳ ׳•׳× ׳§׳׳™׳₪׳×׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳׳©׳×׳ ׳” ׳¢׳ ׳”׳’׳™׳.</p><BrainAgingCortex /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳“׳׳§׳× ׳ ׳•׳™׳¨׳•׳ ׳׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳§׳•׳¨׳•׳× ׳•׳×׳•׳¦׳׳•׳× ג€” ׳”׳׳•׳— ׳‘׳•׳¢׳¨.</p><BrainNeuroinflammationEffects /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¡׳˜׳¨׳¡ ׳—׳׳¦׳•׳ ׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳—׳׳¦׳ ׳—׳•׳₪׳©׳™ ג€” ׳׳•׳™׳‘ ׳”׳׳•׳—.</p><BrainOxidativeStress /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳•׳¨׳׳•׳ ׳™׳ ׳•׳§׳•׳’׳ ׳™׳¦׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳›׳™׳׳™׳” ׳—׳™׳¦׳•׳ ׳™׳× ג€” ׳”׳©׳₪׳¢׳” ׳₪׳ ׳™׳׳™׳×.</p><BrainHormonesCognition /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳’׳•׳¨׳׳™ ׳ ׳•׳™׳¨׳•׳˜׳¨׳•׳₪׳™׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳—׳׳‘׳•׳ ׳™ ׳¦׳׳™׳—׳” ׳¢׳¦׳‘׳™׳× ג€” ׳׳©׳₪׳—׳× NT.</p><BrainNeurotrophicFactors /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳©׳™׳˜׳•׳× ׳“׳™׳׳•׳× ׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>5 ׳›׳׳™׳ ׳׳¨׳׳•׳× ׳׳× ׳”׳׳•׳—.</p><BrainNeuroimagingMethods /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳‘׳ ׳™׳ ׳׳•׳—׳™׳™׳ ׳׳¨׳›׳–׳™׳™׳</div>
          <h2 className="section-headline">׳¨׳©׳×׳•׳× ׳׳•׳—׳™׳•׳×, ׳׳¢׳¨׳›׳•׳× ׳׳™׳׳‘׳™׳•׳× ׳•׳‘׳׳•׳˜׳•׳×</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳¨׳©׳×׳•׳× ׳‘׳¨׳™׳¨׳× ׳׳—׳“׳, ׳¡׳׳™׳׳ ׳¡, ׳׳ ׳”׳ ׳׳¨׳›׳–׳™, ׳׳¢׳¨׳›׳× ׳׳™׳׳‘׳™׳×, ׳’׳ ׳’׳׳™׳•׳ ׳™ ׳”׳‘׳¡׳™׳¡, ׳×׳₪׳§׳™׳“׳™ ׳”׳׳•׳— ׳”׳§׳˜׳, ׳×׳׳׳•׳¡, ׳”׳™׳₪׳•׳×׳׳׳•׳¡, ׳‘׳׳•׳˜׳× ׳”׳׳¦׳˜׳¨׳•׳‘׳ ׳•׳’׳–׳¢ ׳”׳׳•׳—.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>DMN ג€” ׳¨׳©׳× ׳‘׳¨׳™׳¨׳× ׳”׳׳—׳“׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳›׳©׳”׳•׳ "׳׳ ׳¢׳•׳©׳” ׳›׳׳•׳".</p><BrainDefaultModeDetailed /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¨׳©׳× ׳”׳¡׳׳™׳׳ ׳¡</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳” ׳—׳©׳•׳‘? ג€” ׳׳–׳”׳” ׳•׳׳—׳׳™׳£.</p><BrainSalienceNetworkDetailed /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¨׳©׳× ׳”׳׳ ׳”׳ ׳”׳׳¨׳›׳–׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>CEN ג€” ׳§׳©׳‘ ׳׳›׳•׳•׳ ׳•׳¢׳‘׳•׳“׳”.</p><BrainCentralExecutiveDetailed /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¢׳¨׳›׳× ׳׳™׳׳‘׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳”׳¨׳’׳©׳™ ג€” ׳₪׳ ׳™׳׳™ ׳•׳¢׳×׳™׳§.</p><BrainLimbicSystemDetailed /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳’׳ ׳’׳׳™׳•׳ ׳™ ׳”׳‘׳¡׳™׳¡</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>5 ׳׳•׳׳׳•׳× ג€” ׳×׳ ׳•׳¢׳”, ׳§׳•׳’׳ ׳™׳¦׳™׳”, ׳¨׳’׳©.</p><BrainBasalGangliaDetailed /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳׳•׳— ׳”׳§׳˜׳ ג€” ׳×׳₪׳§׳™׳“׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳™׳•׳×׳¨ ׳׳§׳•׳׳•׳¨׳“׳™׳ ׳¦׳™׳” ג€” ׳—׳™׳©׳”, ׳§׳•׳’׳ ׳™׳¦׳™׳”, ׳¨׳’׳©.</p><BrainCerebellumFunctions /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳׳׳•׳¡ ג€” ׳©׳¢׳¨ ׳”׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>Relay, filter, consciousness.</p><BrainThalamusFunctions /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳™׳₪׳•׳×׳׳׳•׳¡ ג€” ׳”׳•׳׳׳•׳¡׳˜׳–׳™׳¡</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>5 ׳׳¢׳¨׳›׳•׳× ׳©׳׳•׳¨׳•׳× ׳¢׳ ׳”׳׳™׳–׳•׳.</p><BrainHypothalamusFunctions /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳‘׳׳•׳˜׳× ׳”׳׳¦׳˜׳¨׳•׳‘׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳¢׳™׳ ׳”׳©׳׳™׳©׳™׳× ג€” ׳©׳¢׳•׳ ׳•׳©׳™׳ ׳”.</p><BrainPinealDetailed /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳’׳–׳¢ ׳”׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳‘׳¡׳™׳¡ ג€” ׳—׳™׳™׳, ׳§׳©׳‘, ׳×׳ ׳•׳¢׳”.</p><BrainBrainstemFunctions /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳×׳™׳׳•׳¨׳™׳•׳× ׳×׳•׳“׳¢׳” ׳•׳§׳•׳’׳ ׳™׳¦׳™׳”</div>
          <h2 className="section-headline">׳×׳™׳׳•׳¨׳™׳•׳× ׳×׳•׳“׳¢׳”, ׳׳™׳ ׳₪׳•׳¨׳׳¦׳™׳” ׳׳©׳•׳׳‘׳×, ׳”׳¡׳×׳‘׳¨׳•׳× ׳•׳׳•׳— ׳׳’׳•׳£</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳×׳™׳׳•׳¨׳™׳™׳× Global Workspace, Integrated Information, Higher-Order Thought, Recurrent Processing, ׳₪׳ ׳₪׳¡׳™׳›׳™׳–׳, ׳§׳•׳•׳ ׳˜׳•׳ ׳•׳×׳•׳“׳¢׳”, Free Energy Principle, Bayesian Brain, Active Inference ׳•׳×׳™׳׳•׳¨׳™׳•׳× ׳׳•׳— ׳׳’׳•׳£.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Global Workspace</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳×׳™׳׳•׳¨׳™׳™׳× ׳”׳“׳¡׳§ ׳”׳׳•׳“׳¢׳•׳×.</p><BrainGlobalWorkspace /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Integrated Information</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>IIT ג€” ׳×׳•׳“׳¢׳” = ׳׳™׳ ׳˜׳’׳¨׳¦׳™׳”.</p><BrainIntegratedInformation /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Higher-Order Thought</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳×׳•׳“׳¢׳” = ׳׳—׳©׳‘׳” ׳¢׳ ׳׳—׳©׳‘׳”.</p><BrainHigherOrderThought /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Recurrent Processing</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳×׳•׳“׳¢׳” = ׳׳•׳׳׳•׳× ׳׳©׳•׳‘.</p><BrainRecurrentProcessing /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳₪׳ ׳₪׳¡׳™׳›׳™׳–׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳ ׳”׳›׳ ׳׳•׳“׳¢?</p><BrainPanpsychism /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳•׳•׳ ׳˜׳•׳ ׳•׳×׳•׳“׳¢׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳ ׳”׳׳•׳— ׳׳—׳©׳‘ ׳§׳•׳•׳ ׳˜׳™׳×?</p><BrainQuantumConsciousness /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Free Energy Principle</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>Friston ג€” ׳”׳׳•׳— ׳׳׳–׳¢׳¨ ׳”׳₪׳×׳¢׳”.</p><BrainFreeEnergy /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Bayesian Brain</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳›׳׳ ׳•׳¢ ׳”׳¡׳×׳‘׳¨׳•׳×׳™.</p><BrainBayesianBrain /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Active Inference</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳₪׳¢׳•׳ ׳›׳“׳™ ׳׳׳׳•׳“ ג€” ׳׳ ׳¨׳§ ׳׳”׳¨׳’׳™׳©.</p><BrainActiveInference /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳™׳׳•׳¨׳™׳•׳× ׳׳•׳— ׳׳’׳•׳£</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>4E ג€” embodied, extended, enacted, embedded.</p><BrainEmbodiedMind /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳§׳™׳“׳•׳“, ׳׳ ׳™׳₪׳•׳׳“ ׳•׳“׳™׳ ׳׳™׳§׳” ׳ ׳•׳™׳¨׳•׳ ׳׳™׳×</div>
          <h2 className="section-headline">׳§׳•׳“ ׳ ׳•׳™׳¨׳•׳ ׳׳™, ׳׳ ׳™׳₪׳•׳׳“, ׳׳׳“׳™׳, ׳׳©׳™׳›׳” ׳•׳×׳ ׳•׳“׳•׳×</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳¡׳›׳׳•׳× ׳§׳™׳“׳•׳“ ׳ ׳•׳™׳¨׳•׳ ׳׳™ (rate, temporal, population, sparse), ׳׳‘׳ ׳” ׳׳ ׳™׳₪׳•׳׳“, ׳”׳₪׳—׳×׳× ׳׳׳“׳™׳, ׳“׳™׳ ׳׳™׳§׳× ׳׳©׳™׳›׳”, ׳×׳ ׳•׳“׳•׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳•׳× ׳•׳“׳™׳ ׳׳™׳§׳” ׳¡׳™׳ ׳₪׳˜׳™׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳•׳“ ׳ ׳•׳™׳¨׳•׳ ׳׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>5 ׳¡׳›׳׳•׳× ׳§׳™׳“׳•׳“ ׳׳™׳“׳¢.</p><BrainNeuralCode /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Rate Coding</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳§׳™׳“׳•׳“ ׳׳₪׳™ ׳×׳“׳™׳¨׳•׳×.</p><BrainRateCoding /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Temporal Coding</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳§׳™׳“׳•׳“ ׳׳₪׳™ ׳–׳׳.</p><BrainTemporalCoding /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Population Coding</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳§׳™׳“׳•׳“ ׳׳•׳›׳׳•׳¡׳™׳™׳” ג€” ׳™׳—׳“ ׳—׳–׳§׳™׳.</p><BrainPopulationCoding /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Sparse Coding</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳§׳™׳“׳•׳“ ׳“׳׳™׳ ג€” ׳™׳¢׳™׳׳•׳× ׳•׳¡׳₪׳¦׳™׳₪׳™׳•׳×.</p><BrainSparseCoding /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Neural Manifold</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳‘׳ ׳” ׳’׳™׳׳•׳׳˜׳¨׳™ ׳©׳ ׳₪׳¢׳™׳׳•׳×.</p><BrainNeuralManifold /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Dimensionality Reduction</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳₪׳—׳×׳× ׳׳׳“׳™׳ ג€” ׳׳¨׳׳•׳× ׳׳× ׳”׳׳‘׳ ׳”.</p><BrainDimensionalityReduction /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Attractor Dynamics</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳“׳™׳ ׳׳™׳§׳× ׳׳©׳™׳›׳” ג€” ׳׳¦׳‘׳™׳ ׳™׳¦׳™׳‘׳™׳.</p><BrainAttractorDynamics /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳ ׳•׳“׳•׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>5 ׳×׳“׳¨׳™׳ ג€” 5 ׳׳¦׳‘׳™ ׳׳•׳—.</p><BrainNeuralOscillationsDetailed /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳“׳™׳ ׳׳™׳§׳” ׳¡׳™׳ ׳₪׳˜׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳§׳©׳¨ ׳׳©׳×׳ ׳” ג€” ׳–׳™׳›׳¨׳•׳ ׳ ׳•׳¦׳¨.</p><BrainSynapticDynamics /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳˜׳›׳ ׳•׳׳•׳’׳™׳” ׳ ׳•׳™׳¨׳•׳ ׳™׳×, BCI ׳•׳—׳™׳–׳•׳§</div>
          <h2 className="section-headline">׳—׳™׳–׳•׳§ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™, ׳׳׳©׳§׳™ ׳׳•׳—-׳׳—׳©׳‘, ׳›׳™׳׳•׳’׳ ׳˜׳™׳§׳” ׳•׳₪׳¨׳•׳¡׳×׳˜׳™׳§׳”</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳©׳™׳˜׳•׳× ׳—׳™׳–׳•׳§ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™, ׳׳׳©׳§׳™ ׳׳•׳—-׳׳—׳©׳‘, Neuralink, ׳›׳™׳׳•׳’׳ ׳˜׳™׳§׳”, ׳“׳™׳׳•׳× ׳¡׳™׳“׳, ׳×׳™׳¢׳×׳•׳§ ׳×׳׳™ ׳™׳—׳™׳“, ׳©׳™׳˜׳•׳× ׳§׳•׳ ׳§׳˜׳•׳׳™׳§׳”, ׳”׳ ׳“׳¡׳” ׳ ׳•׳™׳¨׳׳™׳×, ׳׳•׳¨׳’׳ ׳•׳׳™׳“׳™׳ ׳׳•׳—׳™׳™׳ ׳•׳ ׳•׳™׳¨׳•-׳₪׳¨׳•׳¡׳×׳˜׳™׳§׳”.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳—׳™׳–׳•׳§ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳©׳™׳₪׳•׳¨ ׳׳•׳“׳¢׳•׳× ג€” ׳׳” ׳¢׳•׳‘׳“?</p><BrainCognitiveEnhancement /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>BCI ג€” ׳׳•׳—-׳׳—׳©׳‘</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳—׳©׳‘׳” ׳™׳©׳™׳¨׳” ג€” ׳׳•׳— ׳©׳•׳׳˜ ׳‘׳׳›׳•׳ ׳”.</p><BrainBrainComputerInterface /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Neuralink ג€” ׳₪׳™׳¨׳•׳˜</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¦׳³׳™׳₪ ׳‘׳׳•׳— ג€” ׳¨׳•׳—׳‘ ׳₪׳¡ ׳¢׳¦׳•׳.</p><BrainNeuralinkDetailed /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳›׳™׳׳•׳’׳ ׳˜׳™׳§׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳›׳™׳׳™׳§׳׳™׳ ׳©׳•׳׳˜׳™׳ ׳‘׳ ׳•׳™׳¨׳•׳ ׳™׳.</p><BrainChemogenetics /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳“׳™׳׳•׳× ׳¡׳™׳“׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¨׳׳™׳™׳× ׳₪׳¢׳™׳׳•׳× ג€” ׳׳ ׳—׳©׳׳.</p><BrainCalciumImaging /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳™׳¢׳×׳•׳§ ׳×׳׳™ ׳™׳—׳™׳“</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳™ ׳׳ ׳™? ג€” ׳’׳ ׳˜׳™׳§׳” ׳×׳׳™׳×.</p><BrainSingleCellTranscriptomics /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳©׳™׳˜׳•׳× ׳§׳•׳ ׳§׳˜׳•׳׳™׳§׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳™׳₪׳•׳™ ׳—׳™׳‘׳•׳¨׳™׳ ג€” ׳׳¡׳•׳’׳׳•׳™׳•׳×.</p><BrainConnectomicsMethods /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳ ׳“׳¡׳” ׳ ׳•׳™׳¨׳׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳—׳•׳׳¨׳” ׳©׳׳“׳‘׳¨׳× ׳¢׳ ׳׳•׳—.</p><BrainNeuralEngineering /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳•׳¨׳’׳ ׳•׳׳™׳“׳™׳ ׳׳•׳—׳™׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳•׳— ׳׳™׳ ׳™ ׳‘׳׳¢׳‘׳“׳”.</p><BrainOrganoids /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳ ׳•׳™׳¨׳•-׳₪׳¨׳•׳¡׳×׳˜׳™׳§׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳—׳׳§׳™ ׳—׳™׳׳•׳£ ׳—׳©׳׳׳™׳™׳ ׳׳׳•׳—.</p><BrainNeuroprosthetics /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳“׳™׳ ׳׳™׳§׳” ׳ ׳•׳™׳¨׳•׳ ׳™׳×, ׳‘׳¨׳™׳¨׳” ׳•׳×׳•׳“׳¢׳”</div>
          <h2 className="section-headline">׳“׳׳¨׳•׳•׳™׳ ׳™׳–׳ ׳ ׳•׳™׳¨׳•׳ ׳™, ׳¡׳™׳ ׳›׳¨׳•׳ ׳™׳•׳×, ׳׳¡׳׳•׳׳™׳ ׳•׳׳¨׳—׳‘ ׳׳¦׳‘׳™׳</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳“׳׳¨׳•׳•׳™׳ ׳™׳–׳ ׳ ׳•׳™׳¨׳•׳ ׳™, ׳‘׳¨׳™׳¨׳” ׳¡׳™׳ ׳₪׳˜׳™׳×, reentry, ׳׳×׳׳׳™׳ ׳ ׳•׳™׳¨׳׳™׳™׳ ׳©׳ ׳×׳•׳“׳¢׳”, ׳¡׳™׳ ׳›׳¨׳•׳ ׳™׳•׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳×, ׳§׳™׳©׳•׳¨ ׳₪׳׳–׳•׳×, ׳׳¡׳׳•׳׳™׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳™׳, ׳׳¨׳—׳‘ ׳׳¦׳‘׳™׳, ׳“׳™׳ ׳׳™׳§׳” ׳ ׳•׳™׳¨׳•׳ ׳™׳× ׳•׳׳™׳ ׳˜׳’׳¨׳¦׳™׳” ׳׳™׳“׳¢.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳“׳׳¨׳•׳•׳™׳ ׳™׳–׳ ׳ ׳•׳™׳¨׳•׳ ׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>Edelman ג€” ׳׳•׳— ׳›׳׳‘׳•׳׳•׳¦׳™׳”.</p><BrainNeuralDarwinism /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳‘׳¨׳™׳¨׳” ׳ ׳•׳™׳¨׳•׳ ׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>5 ׳׳ ׳’׳ ׳•׳ ׳™ ׳‘׳¨׳™׳¨׳” ׳¡׳™׳ ׳₪׳˜׳™׳×.</p><BrainNeuralSelection /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Reentry ג€” ׳”׳›׳ ׳™׳¡׳” ׳׳—׳“׳©</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳•׳׳׳•׳× ׳׳©׳•׳‘ ׳׳§׳‘׳™׳׳•׳× ג€” ׳׳™׳ ׳˜׳’׳¨׳¦׳™׳”.</p><BrainReentry /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>NCC ג€” ׳׳×׳׳׳™׳ ׳ ׳•׳™׳¨׳׳™׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳” ׳§׳•׳¨׳” ׳‘׳׳•׳— ׳›׳©׳׳ ׳—׳ ׳• ׳׳•׳“׳¢׳™׳?</p><BrainNeuralCorrelates /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¡׳™׳ ׳›׳¨׳•׳ ׳™׳•׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳™׳—׳“ ׳‘׳–׳׳ ג€” ׳×׳§׳©׳•׳¨׳×.</p><BrainNeuralSynchrony /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳™׳©׳•׳¨ ׳₪׳׳–׳•׳× Cross-Frequency</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳×׳“׳¨ ׳׳™׳˜׳™ ׳׳׳¨׳’׳ ׳×׳“׳¨ ׳׳”׳™׳¨.</p><BrainPhaseCoupling /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¡׳׳•׳׳™׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳•׳— ׳›׳׳¡׳¢ ׳‘׳׳¨׳—׳‘ ׳׳¦׳‘׳™׳.</p><BrainNeuralTrajectories /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¨׳—׳‘ ׳”׳׳¦׳‘׳™׳ ׳”׳׳•׳—׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳›׳ ׳ ׳•׳™׳¨׳•׳ = ׳¦׳™׳¨ ׳׳—׳“.</p><BrainStateSpace /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳“׳™׳ ׳׳™׳§׳” ׳ ׳•׳™׳¨׳•׳ ׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳“׳₪׳•׳¡׳™ ׳₪׳¢׳™׳׳•׳× ג€” ׳׳ ׳¨׳§ ׳§׳¦׳‘.</p><BrainNeuralDynamics /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳™׳ ׳˜׳’׳¨׳¦׳™׳” ׳•׳“׳™׳₪׳¨׳ ׳¦׳™׳׳¦׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>Tononi ג€” ׳×׳•׳“׳¢׳” = ׳׳™׳ ׳˜׳’׳¨׳¦׳™׳” + ׳“׳™׳₪׳¨׳ ׳¦׳™׳׳¦׳™׳”.</p><BrainInformationIntegration /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳™׳™׳¦׳•׳’׳™׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳™׳ ׳•׳×׳׳™ ׳׳§׳•׳</div>
          <h2 className="section-headline">׳×׳׳™ ׳׳•׳©׳’, ׳¨׳©׳×, ׳׳§׳•׳, ׳›׳™׳•׳•׳, ׳’׳‘׳•׳, ׳׳”׳™׳¨׳•׳×, ׳–׳׳ ׳•׳—׳‘׳¨׳”</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳™׳™׳¦׳•׳’׳™׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳™׳, ׳×׳׳™ ׳׳•׳©׳’, ׳×׳׳™ ׳¨׳©׳×, ׳×׳׳™ ׳׳§׳•׳, ׳×׳׳™ ׳›׳™׳•׳•׳ ׳¨׳׳©, ׳×׳׳™ ׳’׳‘׳•׳, ׳×׳׳™ ׳׳”׳™׳¨׳•׳×, ׳×׳׳™ ׳–׳׳, ׳×׳׳™ ׳׳§׳•׳ ׳—׳‘׳¨׳×׳™׳™׳ ׳•׳×׳׳™ ׳¢׳¦׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳™׳™׳¦׳•׳’׳™׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳™׳ ׳׳™׳“׳¢ ׳׳׳•׳—׳¡׳ ׳‘׳׳•׳—?</p><BrainNeuralRepresentation /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳׳™ ׳׳•׳©׳’</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳×׳ ׳©׳׳›׳™׳¨ ׳׳× ׳”׳׳™׳©׳” ג€” ׳‘׳›׳ ׳–׳•׳•׳™׳×.</p><BrainConceptCells /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳׳™ ׳¨׳©׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>GPS ׳₪׳ ׳™׳׳™ ג€” ׳§׳•׳׳•׳¨׳“׳™׳ ׳˜׳•׳× ׳׳©׳•׳©׳•׳×.</p><BrainGridCells /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳׳™ ׳׳§׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>O׳³Keefe ג€” ׳›׳ ׳×׳ = ׳›׳×׳•׳‘׳× ׳׳—׳×.</p><BrainPlaceCells /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳׳™ ׳›׳™׳•׳•׳ ׳¨׳׳©</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¦׳₪׳ ׳₪׳ ׳™׳׳™ ג€” ׳׳ ׳׳’׳ ׳˜׳™.</p><BrainHeadDirectionCells /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳׳™ ׳’׳‘׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳–׳™׳”׳•׳™ ׳§׳™׳¨׳•׳× ג€” ׳׳™׳₪׳•׳™ ׳—׳“׳¨.</p><BrainBorderCells /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳׳™ ׳׳”׳™׳¨׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳“׳™׳“׳× ׳׳”׳™׳¨׳•׳× ג€” ׳׳™׳ ׳˜׳’׳¨׳¦׳™׳™׳× ׳׳¡׳׳•׳.</p><BrainSpeedCells /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳׳™ ׳–׳׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳©׳¢׳•׳ ׳₪׳ ׳™׳׳™ ג€” ׳׳ ׳‘׳›׳׳™׳”.</p><BrainTimeCells /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳׳™ ׳׳§׳•׳ ׳—׳‘׳¨׳×׳™׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳™׳₪׳•׳™ ׳׳ ׳¨׳§ ׳׳§׳•׳ ג€” ׳׳׳ ׳’׳ ׳׳ ׳©׳™׳.</p><BrainSocialPlaceCells /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳׳™ ׳¢׳¦׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳–׳™׳”׳•׳™ ׳—׳₪׳¦׳™׳ ג€” ׳׳›׳ ׳–׳•׳•׳™׳×.</p><BrainObjectCells /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳¢׳’׳׳™׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳™׳, ׳‘׳׳™׳׳” ׳•׳׳׳™׳“׳”</div>
          <h2 className="section-headline">׳׳¢׳’׳׳™׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳™׳, ׳‘׳׳™׳׳” ׳¦׳“׳“׳™׳×, ׳‘׳§׳¨׳× Gain, ׳×׳™׳§׳•׳ ׳©׳’׳™׳׳•׳× ׳•-STDP</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳¢׳’׳׳™׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳™׳, ׳‘׳׳™׳׳” feedforward, ׳׳•׳׳׳•׳× ׳׳©׳•׳‘, ׳‘׳׳™׳׳” ׳¦׳“׳“׳™׳×, ׳‘׳§׳¨׳× Gain, ׳×׳™׳§׳•׳ ׳©׳’׳™׳׳•׳×, ׳₪׳׳¡׳˜׳™׳•׳× ׳”׳•׳׳׳•׳¡׳˜׳˜׳™׳×, ׳׳׳™׳“׳” ׳”׳‘׳‘׳™׳×, ׳×׳–׳׳•׳ ׳¡׳₪׳™׳™׳§׳™׳ ׳•׳ ׳™׳•׳¨׳•׳׳•׳“׳•׳׳¦׳™׳”.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¢׳’׳׳™׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¨׳›׳™׳˜׳§׳˜׳•׳¨׳•׳× ׳—׳™׳‘׳•׳¨ ג€” 5 ׳¡׳•׳’׳™׳.</p><BrainNeuralCircuits /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳‘׳׳™׳׳” Feedforward</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳©׳׳™׳˜׳” ׳‘׳׳”׳™׳¨׳•׳× ג€” ׳׳™׳ ׳˜׳¨׳ ׳•׳™׳¨׳•׳ ׳™׳.</p><BrainFeedforwardInhibition /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳•׳׳׳•׳× ׳׳©׳•׳‘</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳•׳— ׳׳ ׳¨׳§ feedforward ג€” ׳’׳ feedback.</p><BrainFeedbackLoops /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳‘׳׳™׳׳” ׳¦׳“׳“׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳©׳›׳ ׳™׳ ׳׳×׳—׳¨׳™׳ ג€” ׳”׳×׳•׳¦׳׳”: ׳—׳“׳•׳×.</p><BrainLateralInhibition /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳‘׳§׳¨׳× Gain</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¢׳•׳¦׳׳” ג€” ׳׳ ׳¨׳§ ׳×׳•׳›׳.</p><BrainGainControl /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳™׳§׳•׳ ׳©׳’׳™׳׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳׳ ׳¡׳” ׳׳—׳–׳•׳× ג€” ׳•׳׳×׳§׳.</p><BrainErrorCorrection /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳₪׳׳¡׳˜׳™׳•׳× ׳”׳•׳׳׳•׳¡׳˜׳˜׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳©׳׳•׳¨ ׳¢׳ ׳™׳¦׳™׳‘׳•׳× ג€” ׳’׳ ׳›׳©׳׳•׳׳“׳™׳.</p><BrainHomeostaticPlasticity /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳׳™׳“׳” ׳”׳‘׳‘׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳—׳•׳§׳™׳ ׳©׳ ׳₪׳׳¡׳˜׳™׳•׳× ׳¡׳™׳ ׳₪׳˜׳™׳×.</p><BrainHebbianLearning /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>STDP ג€” ׳×׳–׳׳•׳ ׳¡׳₪׳™׳™׳§׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳•׳׳“׳™׳ ׳׳₪׳™ ׳¡׳“׳¨ ג€” ׳׳ ׳¨׳§ ׳§׳¦׳‘.</p><BrainSpikeTiming /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳ ׳™׳•׳¨׳•׳׳•׳“׳•׳׳¦׳™׳” ׳•׳׳¦׳‘׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳›׳™׳׳™׳§׳׳™׳ ׳©׳׳¢׳¦׳‘׳™׳ ׳׳× ׳”׳׳•׳—.</p><BrainNeuromodulationState /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳”׳×׳₪׳×׳—׳•׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳×, ׳’׳™׳–׳•׳ ׳•׳”׳×׳׳—׳•׳×</div>
          <h2 className="section-headline">׳”׳×׳₪׳×׳—׳•׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳×, ׳¡׳™׳ ׳₪׳˜׳•׳’׳ ׳–׳”, ׳”׳’׳™׳¨׳”, ׳’׳™׳–׳•׳ ׳•׳×׳§׳•׳₪׳•׳× ׳¨׳’׳™׳©׳•׳×</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳”׳×׳₪׳×׳—׳•׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳×, ׳¡׳™׳ ׳₪׳˜׳•׳’׳ ׳–׳”, ׳”׳’׳™׳¨׳” ׳ ׳•׳™׳¨׳•׳ ׳™׳×, ׳”׳›׳•׳•׳ ׳× ׳׳§׳¡׳•׳ ׳™׳, ׳’׳™׳–׳•׳ ׳ ׳•׳™׳¨׳•׳ ׳™, ׳”׳™׳•׳•׳¦׳¨׳•׳× ׳׳¢׳’׳׳™׳, ׳₪׳׳¡׳˜׳™׳•׳× ׳׳‘׳•׳¡׳¡׳× ׳—׳•׳•׳™׳”, ׳×׳§׳•׳₪׳•׳× ׳¨׳’׳™׳©׳•׳× ׳•׳”׳¢׳©׳¨׳” ׳¡׳‘׳™׳‘׳×׳™׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳×׳₪׳×׳—׳•׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳”׳¢׳•׳‘׳¨ ׳•׳¢׳“ ׳™׳׳“׳•׳×.</p><BrainNeuralDevelopment /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¡׳™׳ ׳₪׳˜׳•׳’׳ ׳–׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳™׳•׳•׳¦׳¨׳•׳× ׳—׳™׳‘׳•׳¨׳™׳ ג€” ׳׳™׳׳™׳•׳ ׳™׳.</p><BrainSynaptogenesis /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳’׳™׳¨׳” ׳ ׳•׳™׳¨׳•׳ ׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳ ׳•׳¡׳¢׳™׳ ׳׳׳§׳•׳׳.</p><BrainNeuralMigration /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳›׳•׳•׳ ׳× ׳׳§׳¡׳•׳ ׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¦׳™׳׳× ׳”׳“׳¨׳ ג€” ׳׳•׳׳§׳•׳׳¨׳™׳×.</p><BrainAxonGuidance /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳’׳™׳–׳•׳ ׳ ׳•׳™׳¨׳•׳ ׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳₪׳—׳•׳× ׳–׳” ׳™׳•׳×׳¨ ג€” ׳”׳×׳׳—׳•׳×.</p><BrainNeuralPruning /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳™׳•׳•׳¦׳¨׳•׳× ׳׳¢׳’׳׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¢׳’׳׳™׳ ׳׳•׳©׳׳׳™׳ ׳׳¢׳•׳“׳₪׳™׳.</p><BrainCircuitFormation /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳₪׳׳¡׳˜׳™׳•׳× ׳׳‘׳•׳¡׳¡׳× ׳—׳•׳•׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳׳©׳×׳ ׳” ׳׳—׳™׳™׳.</p><BrainExperiencePlasticity /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳§׳•׳₪׳•׳× ׳¨׳’׳™׳©׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳—׳׳•׳ ׳•׳× ׳”׳–׳“׳׳ ׳•׳× ג€” ׳׳ ׳׳₪׳¡׳₪׳¡.</p><BrainSensitivePeriods /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳¢׳©׳¨׳” ׳¡׳‘׳™׳‘׳×׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¢׳•׳׳ ׳¢׳©׳™׳¨ = ׳׳•׳— ׳¢׳©׳™׳¨.</p><BrainEnvironmentalEnrichment /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳—׳׳•׳× ׳ ׳•׳™׳¨׳•׳“׳’׳ ׳¨׳˜׳™׳‘׳™׳•׳× ׳•׳₪׳×׳•׳׳•׳’׳™׳•׳×</div>
          <h2 className="section-headline">׳׳׳¦׳”׳™׳™׳׳¨, ׳₪׳¨׳§׳™׳ ׳¡׳•׳, ׳׳₪׳ Amyloid, Tau, ׳¡׳™׳ ׳•׳§׳׳׳™׳ ׳•׳¦׳‘׳™׳¨׳× ׳—׳׳‘׳•׳ ׳™׳</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳ ׳’׳ ׳•׳ ׳™ ׳׳׳¦׳”׳™׳™׳׳¨, ׳₪׳¨׳§׳™׳ ׳¡׳•׳, ׳׳₪׳ Amyloid, ׳₪׳×׳•׳׳•׳’׳™׳™׳× Tau, ׳₪׳×׳•׳׳•׳’׳™׳™׳× ־±-synuclein, ׳¦׳‘׳™׳¨׳× ׳—׳׳‘׳•׳ ׳™׳, ׳‘׳™׳˜׳•׳™ ׳’׳ ׳™׳ ׳•׳×׳₪׳§׳™׳“׳™ ׳׳™׳§׳¨׳•׳’׳׳™׳”.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳ ׳’׳ ׳•׳ ׳™ ׳׳׳¦׳”׳™׳™׳׳¨</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>Amyloid + Tau = ׳“׳׳ ׳¦׳™׳”.</p><BrainAlzheimerMechanisms /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳ ׳’׳ ׳•׳ ׳™ ׳₪׳¨׳§׳™׳ ׳¡׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳“׳•׳₪׳׳™׳ ׳ ׳¢׳׳ ג€” ׳×׳ ׳•׳¢׳” ׳§׳•׳₪׳׳×.</p><BrainParkinsonMechanisms /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳₪׳ Amyloid</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳”-APP ׳•׳¢׳“ ׳“׳׳ ׳¦׳™׳”.</p><BrainAmyloidCascade /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳₪׳×׳•׳׳•׳’׳™׳™׳× Tau</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¡׳׳™׳׳™׳ ג€” ׳׳ ׳¨׳§ ׳‘׳׳׳¦׳”׳™׳™׳׳¨.</p><BrainTauPathology /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳₪׳×׳•׳׳•׳’׳™׳™׳× ־±-synuclein</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳—׳׳‘׳•׳ ׳©׳׳§׳•׳₪׳ ג€” ׳”׳•׳₪׳ ׳׳׳¡׳•׳›׳.</p><BrainSynucleinPathology /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¦׳‘׳™׳¨׳× ׳—׳׳‘׳•׳ ׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳—׳׳‘׳•׳ ׳™׳ ׳׳§׳•׳₪׳׳™׳ = ׳׳—׳׳”.</p><BrainProteinAggregation /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳‘׳™׳˜׳•׳™ ׳’׳ ׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳-DNA ׳•׳¢׳“ ׳—׳׳‘׳•׳.</p><BrainGeneExpression /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳₪׳§׳™׳“׳™ ׳׳™׳§׳¨׳•׳’׳׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳©׳•׳׳¨׳™׳ ׳©׳ ׳”׳׳•׳— ג€” ׳׳ ׳¨׳§ ׳—׳™׳¡׳•׳.</p><BrainMicrogliaFunction /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳”׳׳•׳— ׳”׳‘׳¨׳™׳</div>
          <h2 className="section-headline">׳׳–׳•׳¨׳™׳, ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳, ׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×, ׳©׳™׳ ׳”, ׳’׳׳™ ׳׳•׳—, ׳–׳™׳›׳¨׳•׳, ׳×׳–׳•׳ ׳” ׳•׳׳™׳׳•׳</h2>
          <p className="section-lead">׳’׳׳” ׳׳× ׳׳–׳•׳¨׳™ ׳”׳׳•׳—, ׳”׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳, ׳”׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×, ׳׳—׳–׳•׳¨׳™ ׳”׳©׳™׳ ׳”, ׳’׳׳™ ׳”׳׳•׳—, ׳¡׳•׳’׳™ ׳”׳–׳™׳›׳¨׳•׳, ׳”׳×׳–׳•׳ ׳” ׳”׳׳•׳—׳™׳× ׳•׳”׳׳™׳׳•׳ ׳”׳׳•׳₪׳˜׳™׳׳׳™.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳–׳•׳¨׳™ ׳”׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳›׳ ׳׳–׳•׳¨ = ׳×׳₪׳§׳•׳“ ׳™׳™׳—׳•׳“׳™.</p><BrainRegions /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳¡׳¨׳™׳ ׳”׳›׳™׳׳™׳™׳ ׳©׳ ׳”׳׳•׳—.</p><BrainNeurotransmitters /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳׳©׳×׳ ׳” ׳›׳ ׳”׳–׳׳.</p><BrainPlasticity /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳©׳™׳ ׳” ׳•׳”׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳¢׳•׳‘׳“ ׳‘׳–׳׳ ׳©׳™׳ ׳”.</p><BrainSleep /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳’׳׳™ ׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳₪׳¢׳™׳׳•׳× ׳”׳—׳©׳׳׳™׳× ׳©׳ ׳”׳׳•׳—.</p><BrainWaves /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¡׳•׳’׳™ ׳–׳™׳›׳¨׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳©׳•׳׳¨ ׳”׳›׳.</p><BrainMemory /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳–׳•׳ ׳” ׳׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳¦׳•׳¨׳ ׳“׳׳§׳.</p><BrainNutrition /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳™׳׳•׳ ׳׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳₪׳¢׳™׳׳•׳× ׳₪׳™׳–׳™׳× ׳•׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×.</p><BrainExercise /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳‘׳•׳׳•׳¦׳™׳™׳× ׳”׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>3.5 ׳׳™׳׳™׳׳¨׳“ ׳©׳ ׳” ׳©׳ ׳”׳×׳₪׳×׳—׳•׳×.</p><BrainEvolutionTimeline /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳’׳׳™׳•׳× ׳׳¨׳›׳–׳™׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>400 ׳©׳ ׳” ׳©׳ ׳’׳™׳׳•׳™׳™׳ ׳©׳©׳™׳ ׳• ׳”׳›׳.</p><BrainFamousDiscoveries /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳©׳•׳•׳׳× ׳׳•׳—׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳”׳×׳•׳׳¢׳× ׳•׳¢׳“ ׳”׳׳“׳.</p><BrainComparativeAnatomy /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳˜׳›׳ ׳™׳§׳•׳× ׳–׳™׳›׳¨׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>15 ׳©׳™׳˜׳•׳× ׳׳‘׳•׳¡׳¡׳•׳× ׳׳—׳§׳¨.</p><BrainMemoryTechniques /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳™׳׳•׳¨׳™׳•׳× ׳×׳•׳“׳¢׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳‘׳¢׳™׳” ׳”׳§׳©׳” ׳©׳ ׳”׳₪׳™׳׳•׳¡׳•׳₪׳™׳”.</p><BrainConsciousness /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¨׳’׳©׳•׳× ׳•׳”׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳¢׳¨׳›׳× ׳”׳׳™׳׳‘׳™׳× ׳•׳׳¢׳‘׳¨.</p><BrainEmotions /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳©׳™׳˜׳•׳× ׳“׳™׳׳•׳× ׳׳•׳—׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳™׳ ׳¨׳•׳׳™׳ ׳׳× ׳”׳׳•׳— ׳׳‘׳₪׳ ׳™׳.</p><BrainImaging /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳™׳×׳•׳¡׳™ ׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳” ׳׳׳× ׳•׳׳” ׳©׳§׳¨.</p><BrainMyths /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳—׳¥ ׳•׳”׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳—׳¨׳™׳£ vs ׳›׳¨׳•׳ ׳™ - ׳”׳”׳‘׳“׳ ׳©׳§׳•׳‘׳¢.</p><BrainStress /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳™׳¦׳™׳¨׳×׳™׳•׳× ׳•׳”׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳™׳ ׳”׳׳•׳— ׳™׳•׳¦׳¨ ׳׳©׳”׳• ׳—׳“׳©.</p><BrainCreativity /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳•׳¨׳׳•׳ ׳™׳ ׳•׳”׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳©׳₪׳¢׳” ׳›׳™׳׳™׳× ׳¢׳ ׳”׳§׳•׳’׳ ׳™׳¦׳™׳”.</p><BrainHormones /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳©׳₪׳” ׳•׳”׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳–׳•׳¨׳™׳ ׳•׳׳¡׳׳•׳׳™׳ ׳׳©׳•׳ ׳™׳™׳.</p><BrainLanguage /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳׳•׳— ׳”׳׳–׳“׳§׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳” ׳™׳•׳¨׳“, ׳׳” ׳ ׳©׳׳¨, ׳׳” ׳׳©׳×׳₪׳¨.</p><BrainAging /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳׳•׳— ׳”׳—׳‘׳¨׳×׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳™׳ ׳”׳׳•׳— ׳׳¢׳‘׳“ ׳׳ ׳©׳™׳ ׳•׳™׳—׳¡׳™׳.</p><BrainSocial /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳׳™׳“׳” ׳•׳”׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳ ׳’׳ ׳•׳ ׳™ ׳”׳׳׳™׳“׳” ׳”׳׳•׳—׳™׳™׳.</p><BrainLearning /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¡׳•׳’׳™ ׳§׳©׳‘</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳™׳•׳“׳¢ ׳׳”׳×׳׳§׳“ ׳‘׳›׳׳” ׳“׳¨׳›׳™׳.</p><BrainAttention /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳₪׳¨׳¢׳•׳× ׳ ׳₪׳©׳™׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳׳׳—׳•׳¨׳™ ׳”׳₪׳¨׳¢׳•׳× ׳ ׳₪׳©׳™׳•׳×.</p><BrainMentalDisorders /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳•׳— ׳•-AI</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳©׳•׳•׳׳” ׳•׳”׳©׳¨׳׳” ׳‘׳™׳ ׳׳•׳— ׳-AI.</p><BrainAI /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳” - ׳‘׳₪׳™׳¨׳•׳˜</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳¢׳¨׳›׳× ׳©׳׳—׳–׳™׳§׳” ׳׳™׳“׳¢ ׳–׳׳ ׳™.</p><BrainWorkingMemoryDetailed /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳×׳₪׳×׳—׳•׳× ׳”׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳”׳¢׳•׳‘׳¨ ׳•׳¢׳“ ׳”׳–׳§׳ ׳”.</p><BrainDevelopment /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳—׳׳•׳׳•׳× ׳•׳”׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳” ׳§׳•׳¨׳” ׳‘׳׳•׳— ׳›׳©׳׳ ׳• ׳—׳•׳׳׳™׳.</p><BrainDreams /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳ ׳™׳¡׳•׳™׳™׳ ׳׳₪׳•׳¨׳¡׳׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳ ׳™׳¡׳•׳™׳™׳ ׳©׳©׳™׳ ׳• ׳׳× ׳”׳”׳‘׳ ׳” ׳©׳׳ ׳•.</p><BrainFamousExperiments /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳ ׳™׳•׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨׳™׳ ג€” ׳‘׳₪׳™׳¨׳•׳˜</div>
          <h2 className="section-headline">׳’׳׳•׳˜׳׳˜, GABA, ׳“׳•׳₪׳׳™׳, ׳¡׳¨׳•׳˜׳•׳ ׳™׳, ׳׳¦׳˜׳™׳׳›׳•׳׳™׳, ׳ ׳•׳¨׳׳₪׳™׳ ׳₪׳¨׳™׳ ׳•׳¢׳•׳“</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳’׳׳•׳˜׳׳˜, GABA, ׳“׳•׳₪׳׳™׳, ׳¡׳¨׳•׳˜׳•׳ ׳™׳, ׳׳¦׳˜׳™׳׳›׳•׳׳™׳, ׳ ׳•׳¨׳׳₪׳™׳ ׳₪׳¨׳™׳, ׳׳ ׳“׳•׳§׳ ׳‘׳™׳ ׳•׳׳™׳“׳™׳, ׳׳•׳₪׳™׳׳™׳“׳™׳ ׳•׳׳•׳§׳¡׳™׳˜׳•׳¦׳™׳ ג€” ׳׳ ׳’׳ ׳•׳ ׳™׳, ׳׳¡׳׳•׳׳™׳ ׳•׳×׳₪׳§׳™׳“׳™׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳’׳׳•׳˜׳׳˜ ג€” ׳‘׳₪׳™׳¨׳•׳˜</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳ ׳™׳•׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨ ׳”׳׳¨׳›׳–׳™ ג€” 80% ׳׳›׳׳.</p><BrainGlutamateDetailed /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>GABA ג€” ׳‘׳₪׳™׳¨׳•׳˜</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳‘׳׳™׳׳” ג€” ׳”׳©׳§׳˜ ׳©׳ ׳”׳׳•׳—.</p><BrainGABADetailed /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳“׳•׳₪׳׳™׳ ג€” ׳‘׳₪׳™׳¨׳•׳˜</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>4 ׳׳¡׳׳•׳׳™׳ ג€” ׳×׳ ׳•׳¢׳”, ׳©׳›׳¨, ׳§׳•׳’׳ ׳™׳¦׳™׳”.</p><BrainDopamineDetailed /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¡׳¨׳•׳˜׳•׳ ׳™׳ ג€” ׳‘׳₪׳™׳¨׳•׳˜</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¦׳‘ ׳¨׳•׳—, ׳©׳™׳ ׳”, ׳×׳™׳׳‘׳•׳.</p><BrainSerotoninDetailed /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¦׳˜׳™׳׳›׳•׳׳™׳ ג€” ׳‘׳₪׳™׳¨׳•׳˜</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¨׳׳©׳•׳ ג€” ׳•׳¢׳“׳™׳™׳ ׳—׳©׳•׳‘.</p><BrainAcetylcholineDetailed /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳ ׳•׳¨׳׳₪׳™׳ ׳₪׳¨׳™׳ ג€” ׳‘׳₪׳™׳¨׳•׳˜</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¢׳¨׳ ׳•׳×, ׳׳—׳¥, ׳×׳©׳•׳׳× ׳׳‘.</p><BrainNorepinephrineDetailed /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳ ׳“׳•׳§׳ ׳‘׳™׳ ׳•׳׳™׳“׳™׳ ג€” ׳‘׳₪׳™׳¨׳•׳˜</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳§׳ ׳׳‘׳™׳¡ ׳”׳₪׳ ׳™׳׳™ ׳©׳׳ ׳•.</p><BrainEndocannabinoidDetailed /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳•׳₪׳™׳׳™׳“׳™׳ ג€” ׳‘׳₪׳™׳¨׳•׳˜</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳›׳׳‘, ׳©׳›׳¨, ׳×׳׳•׳×.</p><BrainOpioidDetailed /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳•׳§׳¡׳™׳˜׳•׳¦׳™׳ ג€” ׳‘׳₪׳™׳¨׳•׳˜</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳•׳¨׳׳•׳ ׳”׳׳”׳‘׳” ג€” ׳׳ ׳¨׳§ ׳¨׳•׳׳ ׳˜׳™׳§׳”.</p><BrainOxytocinDetailed /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳©׳™׳§׳•׳ ׳ ׳•׳™׳¨׳•׳׳•׳’׳™ ׳•׳₪׳¦׳™׳¢׳•׳× ׳׳•׳—</div>
          <h2 className="section-headline">׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳× ׳˜׳™׳₪׳•׳׳™׳×, ׳©׳™׳§׳•׳, TBI, ׳׳›׳” ׳•׳ ׳•׳™׳¨׳•׳₪׳¡׳™׳›׳•׳׳•׳’׳™׳”</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳˜׳™׳₪׳•׳׳™׳ ׳׳‘׳•׳¡׳¡׳™ ׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×, ׳¢׳§׳¨׳•׳ ׳•׳× ׳©׳™׳§׳•׳, ׳”׳×׳׳•׳©׳©׳•׳× ׳-TBI, ׳”׳©׳₪׳¢׳•׳× ׳׳›׳”, ׳ ׳•׳™׳¨׳•-׳©׳™׳§׳•׳, ׳˜׳™׳₪׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™, ׳₪׳™׳–׳™׳•׳×׳¨׳₪׳™׳” ׳ ׳•׳™׳¨׳•׳׳•׳’׳™׳×, ׳§׳׳™׳ ׳׳•׳× ׳×׳§׳©׳•׳¨׳× ׳•׳ ׳•׳™׳¨׳•׳₪׳¡׳™׳›׳•׳׳•׳’׳™׳”.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳× ׳˜׳™׳₪׳•׳׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳ ׳¦׳ ׳׳× ׳”׳™׳›׳•׳׳× ׳©׳ ׳”׳׳•׳— ׳׳”׳©׳×׳ ׳•׳×.</p><BrainNeuroplasticityTherapy /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¢׳§׳¨׳•׳ ׳•׳× ׳©׳™׳§׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳” ׳¢׳•׳‘׳“ ג€” ׳•׳׳׳”.</p><BrainRehabilitationPrinciples /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳×׳׳•׳©׳©׳•׳× ׳-TBI</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳₪׳¦׳™׳¢׳× ׳¨׳׳© ג€” ׳׳¡׳׳•׳ ׳”׳”׳—׳׳׳”.</p><BrainTBIRecovery /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳©׳₪׳¢׳•׳× ׳׳›׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>Concussion ג€” ׳׳ ׳¨׳§ ׳¡׳₪׳•׳¨׳˜.</p><BrainConcussionEffects /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳ ׳•׳™׳¨׳•-׳©׳™׳§׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¦׳•׳•׳× ׳¨׳‘-׳×׳—׳•׳׳™ ג€” ׳׳˜׳¨׳” ׳׳—׳×.</p><BrainNeurorehabilitation /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳˜׳™׳₪׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳©׳™׳§׳•׳ ׳—׳©׳™׳‘׳” ג€” ׳׳ ׳¨׳§ ׳’׳•׳£.</p><BrainCognitiveTherapy /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳₪׳™׳–׳™׳•׳×׳¨׳₪׳™׳” ׳ ׳•׳™׳¨׳•׳׳•׳’׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳’׳•׳£ ׳•׳”׳׳•׳— ׳™׳—׳“.</p><BrainPhysicalTherapy /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳׳™׳ ׳׳•׳× ׳×׳§׳©׳•׳¨׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳©׳₪׳”, ׳‘׳׳™׳¢׳”, ׳×׳§׳©׳•׳¨׳×.</p><BrainSpeechTherapy /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳ ׳•׳™׳¨׳•׳₪׳¡׳™׳›׳•׳׳•׳’׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳¢׳¨׳›׳” ג€” ׳׳™׳₪׳•׳™ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™.</p><BrainNeuropsychology /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳©׳™׳ ׳”, ׳—׳׳•׳׳•׳× ׳•׳”׳™׳’׳™׳™׳ ׳”</div>
          <h2 className="section-headline">׳׳ ׳’׳ ׳•׳ ׳™ ׳—׳׳™׳׳”, REM, ׳”׳₪׳¨׳¢׳•׳× ׳©׳™׳ ׳”, ׳׳׳˜׳•׳ ׳™׳ ׳•׳×׳ ׳•׳׳•׳×</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳ ׳’׳ ׳•׳ ׳™ ׳—׳׳™׳׳”, ׳×׳₪׳§׳™׳“׳™ REM, ׳”׳₪׳¨׳¢׳•׳× ׳©׳™׳ ׳”, ׳׳ ׳’׳ ׳•׳ ׳׳׳˜׳•׳ ׳™׳, ׳™׳×׳¨׳•׳ ׳•׳× ׳×׳ ׳•׳׳•׳×, ׳”׳™׳’׳™׳™׳ ׳× ׳©׳™׳ ׳”, ׳׳ ׳’׳ ׳•׳ ׳™ ׳׳™׳ ׳¡׳•׳׳ ׳™׳”, ׳“׳•׳ ׳ ׳©׳™׳׳” ׳‘׳©׳™׳ ׳” ׳•׳׳•׳׳§׳•׳׳•׳× ׳©׳™׳ ׳”.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳ ׳’׳ ׳•׳ ׳™ ׳—׳׳™׳׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳׳” ׳׳ ׳—׳ ׳• ׳—׳•׳׳׳™׳?</p><BrainDreamMechanisms /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳₪׳§׳™׳“׳™ REM</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳×׳ ׳•׳¢׳× ׳¢׳™׳ ׳™׳™׳ ׳׳”׳™׳¨׳” ג€” ׳׳” ׳§׳•׳¨׳”?</p><BrainREMFunctions /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳₪׳¨׳¢׳•׳× ׳©׳™׳ ׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳›׳©׳”׳©׳™׳ ׳” ׳ ׳©׳‘׳¨׳×.</p><BrainSleepDisorders /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳ ׳’׳ ׳•׳ ׳׳׳˜׳•׳ ׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳•׳¨׳׳•׳ ׳”׳׳™׳׳” ג€” ׳׳׳—׳•׳¨׳™ ׳”׳§׳׳¢׳™׳.</p><BrainMelatoninMechanism /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳ ׳•׳׳•׳× ג€” ׳™׳×׳¨׳•׳ ׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳™׳©׳•׳ ׳§׳¦׳× ג€” ׳׳¨׳•׳•׳— ׳”׳¨׳‘׳”.</p><BrainNapBenefits /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳™׳’׳™׳™׳ ׳× ׳©׳™׳ ׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳×׳ ׳”׳’׳•׳™׳•׳× ׳©׳׳§׳“׳׳•׳× ׳©׳™׳ ׳” ׳˜׳•׳‘׳”.</p><BrainSleepHygiene /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳ ׳’׳ ׳•׳ ׳™ ׳׳™׳ ׳¡׳•׳׳ ׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳׳” ׳§׳©׳” ׳׳”׳™׳¨׳“׳?</p><BrainInsomniaMechanisms /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳“׳•׳ ׳ ׳©׳™׳׳” ׳‘׳©׳™׳ ׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳›׳©׳”׳ ׳©׳™׳׳” ׳ ׳¢׳¦׳¨׳× ג€” ׳”׳‘׳¨׳™׳׳•׳× ׳ ׳₪׳’׳¢׳×.</p><BrainSleepApnea /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳•׳׳§׳•׳׳•׳× ׳©׳™׳ ׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳›׳™׳׳™׳” ׳©׳ ׳׳¦׳‘׳™׳.</p><BrainSleepMolecular /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¨׳©׳×׳•׳× ׳§׳©׳‘ ׳•׳׳₪׳§׳˜׳™׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳™׳</div>
          <h2 className="section-headline">׳¢׳¨׳ ׳•׳×, ׳›׳™׳•׳•׳ ׳•׳, ׳§׳©׳‘ ׳‘׳™׳¦׳•׳¢׳™, ׳׳׳•׳©׳, ׳׳—׳•׳׳§ ׳•׳׳₪׳§׳˜׳™׳</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳¨׳©׳× ׳”׳¢׳¨׳ ׳•׳×, ׳¨׳©׳× ׳”׳›׳™׳•׳•׳ ׳•׳, ׳§׳©׳‘ ׳‘׳™׳¦׳•׳¢׳™, ׳§׳©׳‘ ׳׳׳•׳©׳, ׳§׳©׳‘ ׳׳—׳•׳׳§, ׳”׳₪׳¨׳¢׳× ׳§׳©׳‘, ׳׳₪׳§׳˜ ׳¡׳˜׳¨׳•׳₪, ׳׳₪׳§׳˜ Flanker ׳•׳׳₪׳§׳˜ ׳¡׳™׳׳•׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¨׳©׳× ׳”׳¢׳¨׳ ׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>Alerting ג€” ׳׳”׳™׳•׳× ׳¢׳¨, ׳׳•׳›׳.</p><BrainAlertingNetwork /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¨׳©׳× ׳”׳›׳™׳•׳•׳ ׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>Orienting ג€” ׳׳›׳•׳•׳ ׳׳× ׳”׳§׳©׳‘.</p><BrainOrientingNetwork /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳©׳‘ ׳‘׳™׳¦׳•׳¢׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>Executive ג€” ׳׳₪׳×׳•׳¨ ׳§׳•׳ ׳₪׳׳™׳§׳˜׳™׳.</p><BrainExecutiveAttention /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳©׳‘ ׳׳׳•׳©׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>Sustained ג€” ׳׳׳•׳¨׳ ׳–׳׳.</p><BrainSustainedAttention /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳©׳‘ ׳׳—׳•׳׳§</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>Divided ג€” ׳©׳×׳™ ׳“׳‘׳¨׳™׳ ׳‘׳™׳—׳“?</p><BrainDividedAttention /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳₪׳¨׳¢׳× ׳§׳©׳‘</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>ADHD ג€” ׳™׳•׳×׳¨ ׳"׳׳ ׳׳¨׳•׳›׳–".</p><BrainAttentionDeficit /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳₪׳§׳˜ ׳¡׳˜׳¨׳•׳₪</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳›׳©׳”׳׳™׳׳” ׳׳₪׳¨׳™׳¢׳” ׳׳¦׳‘׳¢.</p><BrainStroopEffect /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳₪׳§׳˜ Flanker</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳›׳©׳”׳©׳›׳ ׳™׳ ׳׳₪׳¨׳™׳¢׳™׳.</p><BrainFlankerEffect /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳₪׳§׳˜ ׳¡׳™׳׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳›׳©׳”׳׳™׳§׳•׳ ׳׳₪׳¨׳™׳¢.</p><BrainSimonEffect /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳‘׳—׳ ׳™׳ ׳ ׳•׳™׳¨׳•׳₪׳¡׳™׳›׳•׳׳•׳’׳™׳™׳ ׳§׳׳׳¡׳™׳™׳</div>
          <h2 className="section-headline">Go/No-Go, Stop Signal, Tower of London, Wisconsin, Trail Making ׳•׳¢׳•׳“</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳× ׳”׳׳‘׳—׳ ׳™׳ ׳”׳ ׳•׳™׳¨׳•׳₪׳¡׳™׳›׳•׳׳•׳’׳™׳™׳ ׳”׳§׳׳׳¡׳™׳™׳ ׳©׳׳׳—׳•׳¨׳™ ׳׳©׳—׳§׳™ ׳”׳׳™׳׳•׳ ג€” ׳׳¢׳™׳›׳•׳‘ ׳×׳’׳•׳‘׳” ׳•׳¢׳“ ׳×׳›׳ ׳•׳ ׳׳•׳¨׳›׳‘.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Go/No-Go</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳—׳¥ ג€” ׳׳‘׳ ׳׳ ׳×׳׳™׳“.</p><BrainGoNoGo /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Stop Signal</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¢׳¦׳•׳¨ ׳‘׳׳׳¦׳¢.</p><BrainStopSignal /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Tower of London</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳×׳›׳ ׳•׳ ׳׳•׳¨׳›׳‘ ג€” ׳‘׳“׳§׳•.</p><BrainTowerOfLondon /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Wisconsin Card Sorting</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳׳™׳™׳ ׳•׳׳©׳ ׳•׳× ׳›׳׳.</p><BrainWisconsinCard /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Trail Making Test</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳—׳‘׳¨ ׳׳× ׳”׳ ׳§׳•׳“׳•׳×.</p><BrainTrailMaking /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Digit Span</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳›׳׳” ׳¡׳₪׳¨׳•׳× ׳×׳–׳›׳•׳¨?</p><BrainDigitSpan /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Raven Matrices</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳©׳׳ ׳׳× ׳”׳“׳₪׳•׳¡.</p><BrainRavenMatrix /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Iowa Gambling Task</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳׳“ ׳׳”׳ ׳–׳§ ׳׳₪׳ ׳™ ׳©׳×׳‘׳™׳.</p><BrainIowaGambling /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¡׳™׳‘׳•׳‘ ׳׳ ׳˜׳׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¡׳•׳‘׳‘ ׳‘׳¨׳׳©.</p><BrainMentalRotation /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">ERP ׳•׳׳‘׳—׳ ׳™ ׳§׳©׳‘ ׳׳×׳§׳“׳׳™׳</div>
          <h2 className="section-headline">Corsi, N-Back, SART, CPT, Oddball, P300, MMN, ERN ׳•-ERP</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳‘׳—׳ ׳™ ׳§׳©׳‘ ׳׳×׳§׳“׳׳™׳ ׳•׳¨׳›׳™׳‘׳™ ERP ג€” ׳’׳׳™ ׳׳•׳— ׳׳¢׳•׳¨׳¨׳™׳ ׳©׳׳•׳“׳“׳™׳ ׳×׳”׳׳™׳›׳™׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳™׳ ׳‘׳–׳׳ ׳׳™׳׳™׳©׳ ׳™׳•׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Corsi Blocks</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™ ג€” ׳—׳–׳•׳¨ ׳¢׳ ׳”׳¡׳“׳¨׳”.</p><BrainCorsiBlocks /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>N-Back ׳׳₪׳•׳¨׳˜</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳©׳™׳׳” ׳©׳׳©׳ ׳” ׳׳× ׳”-IQ.</p><BrainNBackDetailed /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>SART</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳§׳©׳‘ ׳׳׳•׳©׳ ג€” ׳׳ ׳×׳׳—׳¥ ׳¢׳ 3.</p><BrainSART /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>CPT</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳‘׳™׳¦׳•׳¢׳™׳ ׳¨׳¦׳™׳₪׳™׳ ג€” ׳׳ ׳×׳₪׳¡׳₪׳¡.</p><BrainCPT /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Oddball Paradigm</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳׳•׳”׳‘ ׳”׳₪׳×׳¢׳•׳×.</p><BrainOddball /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>P300</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳’׳ ׳©׳ ׳”׳”׳₪׳×׳¢׳”.</p><BrainP300Wave /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>MMN</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳©׳•׳׳¢ ׳”׳›׳ ג€” ׳’׳ ׳›׳©׳׳ ׳׳•׳“׳¢.</p><BrainMMN /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>ERN</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳׳¨׳’׳™׳© ׳©׳’׳™׳׳” ׳×׳•׳ 100ms.</p><BrainERN /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>ERP ג€” ׳¡׳§׳™׳¨׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳’׳׳™ ׳׳•׳— ׳׳¢׳•׳¨׳¨׳™׳ ג€” ׳×׳–׳׳•׳ ׳׳“׳•׳™׳§.</p><BrainERPOverview /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳–׳™׳›׳¨׳•׳ ׳׳×׳§׳“׳ ׳•׳¡׳•׳’׳™ ׳–׳™׳›׳¨׳•׳ ׳׳™׳•׳—׳“׳™׳</div>
          <h2 className="section-headline">Reading Span, Operation Span, Episodic Future, Mental Time Travel ׳•׳¢׳•׳“</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳¡׳•׳’׳™ ׳–׳™׳›׳¨׳•׳ ׳׳×׳§׳“׳׳™׳ ג€” ׳׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳” ׳׳•׳¨׳—׳‘ ׳•׳¢׳“ ׳–׳™׳›׳¨׳•׳ ׳•׳× ׳©׳§׳¨, ׳¢׳“׳•׳× ׳¨׳׳™׳™׳” ׳•׳¡׳™׳₪׳•׳¨ ׳—׳™׳™׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Reading Span</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳§׳¨׳, ׳”׳‘׳, ׳–׳›׳•׳¨.</p><BrainReadingSpan /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Operation Span</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳—׳©׳‘, ׳–׳›׳•׳¨, ׳—׳–׳•׳¨.</p><BrainOperationSpan /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Episodic Future Thinking</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳“׳׳™׳™׳ ׳׳× ׳”׳׳—׳¨.</p><BrainEpisodicFuture /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¡׳¢ ׳‘׳–׳׳ ׳׳ ׳˜׳׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳ ׳“׳•׳“ ׳‘׳–׳׳ ג€” ׳‘׳¨׳׳©.</p><BrainMentalTimeTravel /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Source Memory</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳”׳™׳›׳ ׳™׳“׳¢׳×׳™?</p><BrainSourceMemory /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>False Memory</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳–׳™׳›׳¨׳•׳ ׳•׳× ׳©׳׳ ׳”׳™׳•.</p><BrainFalseMemory /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Eyewitness Memory</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳¢׳™׳ ׳¨׳•׳׳” ג€” ׳”׳׳•׳— ׳˜׳•׳¢׳”.</p><BrainEyewitnessMemory /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Flashbulb Memory</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳™׳₪׳” ׳”׳™׳™׳× ׳›׳©...?</p><BrainFlashbulbMemory /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Autobiographical Memory</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¡׳™׳₪׳•׳¨ ׳”׳—׳™׳™׳ ׳©׳׳™.</p><BrainAutobiographicalMemory /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳©׳₪׳”, ׳—׳•׳©׳™׳, ׳§׳•׳’׳ ׳™׳¦׳™׳” ׳—׳‘׳¨׳×׳™׳× ׳•׳–׳™׳›׳¨׳•׳ ׳׳©׳×׳׳¢</div>
          <h2 className="section-headline">׳“׳™׳¡׳§׳׳§׳•׳׳™׳”, ׳“׳•-׳׳©׳•׳ ׳™׳•׳×, ׳×׳™׳׳•׳¨׳™׳× ׳”׳“׳¢׳×, ׳׳׳₪׳×׳™׳”, ׳¡׳‘׳׳ ׳˜ ׳•׳¢׳•׳“</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳×׳—׳•׳׳™׳ ׳ ׳•׳¡׳₪׳™׳ ׳©׳ ׳”׳§׳•׳’׳ ׳™׳¦׳™׳” ג€” ׳׳”׳₪׳¨׳¢׳•׳× ׳׳׳™׳“׳” ׳•׳¢׳“ ׳™׳›׳•׳׳•׳× ׳™׳•׳¦׳׳•׳× ׳“׳•׳₪׳, ׳׳—׳•׳©׳™׳ ׳ ׳¡׳×׳¨׳™׳ ׳•׳¢׳“ ׳–׳™׳›׳¨׳•׳ ׳‘׳׳×׳™ ׳׳•׳“׳¢.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳“׳™׳¡׳§׳׳§׳•׳׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳›׳©׳”׳׳¡׳₪׳¨׳™׳ ׳׳ ׳׳“׳‘׳¨׳™׳.</p><BrainDyscalculia /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳׳•׳— ׳”׳“׳•-׳׳©׳•׳ ׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳©׳×׳™ ׳©׳₪׳•׳× = ׳׳•׳— ׳—׳–׳§ ׳™׳•׳×׳¨.</p><BrainBilingualBrain /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳™׳׳•׳¨׳™׳× ׳”׳“׳¢׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳”׳‘׳™׳ ׳׳” ׳׳—׳¨׳™׳ ׳—׳•׳©׳‘׳™׳.</p><BrainTheoryOfMind /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳׳₪׳×׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳”׳¨׳’׳™׳© ׳׳” ׳׳—׳¨׳™׳ ׳׳¨׳’׳™׳©׳™׳.</p><BrainEmpathy /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¢׳¨׳›׳× ׳©׳™׳•׳•׳™ ׳”׳׳©׳§׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳–׳ ׳”׳₪׳ ׳™׳׳™׳× ג€” GPS ׳₪׳ ׳™׳׳™.</p><BrainVestibularSystem /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳₪׳¨׳•׳₪׳¨׳™׳•׳¡׳₪׳¦׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳“׳¢׳× ׳׳™׳₪׳” ׳”׳’׳•׳£ ׳‘׳׳™ ׳׳¨׳׳•׳×.</p><BrainProprioception /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳©׳׳™׳¢׳” ׳׳•׳—׳׳˜׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳“׳¢׳× ׳׳× ׳”׳×׳• ׳׳™׳“.</p><BrainPerfectPitch /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳¡׳׳•׳ ׳× ׳¡׳‘׳׳ ׳˜</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳’׳׳•׳ ׳•׳× ׳‘׳§׳•׳₪׳¡׳” ׳׳—׳×.</p><BrainSavantSyndrome /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳–׳™׳›׳¨׳•׳ ׳׳©׳×׳׳¢</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳–׳›׳•׳¨ ׳‘׳׳™ ׳׳“׳¢׳× ׳©׳–׳•׳›׳¨׳™׳.</p><BrainImplicitMemory /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳”׳₪׳¨׳¢׳•׳× ׳ ׳•׳™׳¨׳•׳׳•׳’׳™׳•׳× ׳•׳׳¢׳¨׳›׳•׳× ׳׳•׳˜׳•׳¨׳™׳•׳×-׳—׳•׳©׳™׳•׳×</div>
          <h2 className="section-headline">׳׳₪׳¨׳§׳¡׳™׳”, ׳”׳׳™׳ ׳’׳ ׳׳§׳˜, ׳׳’׳ ׳•׳–׳™׳”, ׳₪׳¨׳•׳¡׳•׳₪׳׳’׳ ׳•׳–׳™׳”, ׳§׳•׳¨׳˜׳§׳¡׳™׳ ׳׳•׳˜׳•׳¨׳™׳™׳ ׳•׳¢׳•׳“</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳”׳₪׳¨׳¢׳•׳× ׳ ׳•׳™׳¨׳•׳׳•׳’׳™׳•׳× ׳׳¨׳›׳–׳™׳•׳× ׳•׳׳–׳•׳¨׳™׳ ׳׳•׳˜׳•׳¨׳™׳™׳-׳—׳•׳©׳™׳™׳ ׳‘׳׳•׳— ג€” ׳׳”׳×׳›׳ ׳•׳ ׳”׳×׳ ׳•׳¢׳×׳™ ׳•׳¢׳“ ׳–׳™׳”׳•׳™ ׳₪׳ ׳™׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳₪׳¨׳§׳¡׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳™׳•׳“׳¢ ׳׳” ׳׳¢׳©׳•׳× ג€” ׳׳‘׳ ׳׳ ׳™׳›׳•׳.</p><BrainApraxia /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳׳™׳ ׳’׳ ׳׳§׳˜</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳¦׳“ ׳”׳©׳׳׳׳™ ׳׳ ׳§׳™׳™׳.</p><BrainHemineglect /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳’׳ ׳•׳–׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳ ׳׳›׳™׳¨ ׳׳” ׳©׳¨׳•׳׳™׳.</p><BrainAgnosia /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳₪׳¨׳•׳¡׳•׳₪׳׳’׳ ׳•׳–׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¢׳™׳•׳•׳¨׳•׳ ׳₪׳ ׳™׳.</p><BrainProsopagnosia /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳•׳¨׳˜׳§׳¡ ׳¡׳•׳׳˜׳•׳¡׳ ׳¡׳•׳¨׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳₪׳× ׳”׳’׳•׳£ ׳‘׳׳•׳—.</p><BrainSomatosensoryCortex /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳•׳¨׳˜׳§׳¡ ׳₪׳¨׳”-׳׳•׳˜׳•׳¨׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳×׳›׳ ׳•׳ ׳׳₪׳ ׳™ ׳‘׳™׳¦׳•׳¢.</p><BrainPremotorCortex /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>SMA</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳–׳•׳¨ ׳׳•׳˜׳•׳¨׳™ ׳׳©׳׳™׳.</p><BrainSupplementaryMotor /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳˜׳§׳¡׳™׳” ׳¦׳¨׳‘׳¨׳׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳›׳©׳”׳׳•׳— ׳§׳˜׳ ׳׳ ׳׳ ׳×׳‘.</p><BrainCerebellarAtaxia /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳׳™ ׳¢׳¦׳‘ ׳׳•׳˜׳•׳¨׳™׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳₪׳§׳•׳“׳” ׳”׳׳—׳¨׳•׳ ׳” ׳׳©׳¨׳™׳¨.</p><BrainMotorNeuron /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳₪׳™׳×׳•׳— ׳׳•׳—׳™, ׳©׳¢׳•׳ ׳‘׳™׳•׳׳•׳’׳™ ׳•׳§׳•׳’׳ ׳™׳¦׳™׳” ׳׳•׳¡׳¨׳™׳×</div>
          <h2 className="section-headline">SCN, ׳§׳•׳’׳ ׳™׳¦׳™׳” ׳׳•׳¡׳¨׳™׳×, ׳‘׳¢׳™׳™׳× ׳”׳¨׳›׳‘׳×, ׳₪׳™׳×׳•׳— ׳¢׳•׳‘׳¨׳™ ׳•׳§׳•׳¨׳˜׳™׳§׳׳™</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳× ׳₪׳™׳×׳•׳— ׳”׳׳•׳— ׳׳”׳”׳×׳—׳׳” ג€” ׳׳¦׳™׳ ׳•׳¨ ׳¢׳¦׳‘׳™ ׳•׳¢׳“ ׳׳•׳— ׳׳×׳‘׳’׳¨, ׳•׳׳× ׳”׳§׳•׳’׳ ׳™׳¦׳™׳” ׳”׳׳•׳¡׳¨׳™׳× ׳•׳”׳©׳¢׳•׳ ׳”׳‘׳™׳•׳׳•׳’׳™.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>SCN ג€” ׳’׳¨׳¢׳™׳ ׳׳¢׳ ׳”׳—׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳©׳¢׳•׳ ׳”׳‘׳™׳•׳׳•׳’׳™ ׳©׳ ׳”׳’׳•׳£.</p><BrainSuprachiasmatic /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳•׳’׳ ׳™׳¦׳™׳” ׳׳•׳¡׳¨׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳©׳•׳₪׳˜ ׳ ׳›׳•׳ ׳•׳׳ ׳ ׳›׳•׳.</p><BrainMoralCognition /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳‘׳¢׳™׳™׳× ׳”׳¨׳›׳‘׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳”׳§׳¨׳™׳‘ ׳׳—׳“ ׳›׳“׳™ ׳׳”׳¦׳™׳ ׳—׳׳™׳©׳”?</p><BrainTrolleyProblem /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳׳•׳— ׳”׳¢׳•׳‘׳¨׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳×׳—׳׳” ג€” 9 ׳—׳•׳“׳©׳™׳ ׳©׳ ׳₪׳׳.</p><BrainFetalBrain /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¦׳™׳ ׳•׳¨ ׳¢׳¦׳‘׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳”׳×׳—׳׳” ׳©׳ ׳›׳ ׳–׳”.</p><BrainNeuralTube /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳׳•׳— ׳”׳׳×׳‘׳’׳¨</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳׳” ׳ ׳¢׳¨׳™׳ ׳¢׳•׳©׳™׳ ׳“׳‘׳¨׳™׳ ׳׳©׳•׳’׳¢׳™׳.</p><BrainAdolescentBrain /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳׳™ ׳׳₪׳ ׳“׳™׳׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳¦׳₪׳” ׳”׳₪׳ ׳™׳׳™ ׳©׳ ׳”׳׳•׳—.</p><BrainEpendymalCells /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳׳™׳ ׳¨׳“׳™׳׳׳™׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳¡׳•׳׳׳•׳× ׳©׳ ׳”׳׳•׳— ׳”׳׳×׳₪׳×׳—.</p><BrainRadialGlia /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳•׳— ׳§׳•׳¨׳˜׳™׳§׳׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳§׳•׳¨׳˜׳§׳¡ ׳׳×׳—׳™׳ ׳›׳׳.</p><BrainCorticalPlate /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳ ׳•׳™׳¨׳•׳׳ ׳“׳•׳§׳¨׳™׳ ׳•׳׳•׳’׳™׳”, ׳”׳“׳׳™׳” ׳׳•׳—׳™׳× ׳•׳׳¢׳¨׳›׳•׳× ׳׳•׳—׳™׳•׳×</div>
          <h2 className="section-headline">HPA, ׳§׳•׳¨׳˜׳™׳–׳•׳, ׳•׳׳–׳•׳₪׳¨׳¡׳™׳, fMRI, PET, DTI, MEG, SPECT ׳•׳׳¢׳’׳ ׳”׳”׳ ׳׳”</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳¢׳¨׳›׳•׳× ׳׳ ׳“׳•׳§׳¨׳™׳ ׳™׳•׳× ׳׳•׳—׳™׳•׳×, ׳˜׳›׳ ׳™׳§׳•׳× ׳”׳“׳׳™׳” ׳׳×׳§׳“׳׳•׳× ׳•׳׳¢׳’׳׳™ ׳׳•׳— ג€” ׳׳¡׳˜׳¨׳¡ ׳•׳”׳•׳¨׳׳•׳ ׳™׳ ׳•׳¢׳“ ׳”׳ ׳׳” ׳•׳”׳×׳׳›׳¨׳•׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¦׳™׳¨ HPA</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¢׳¨׳›׳× ׳”׳¡׳˜׳¨׳¡ ׳©׳ ׳”׳’׳•׳£.</p><BrainHPA /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳•׳¨׳˜׳™׳–׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳•׳¨׳׳•׳ ׳”׳¡׳˜׳¨׳¡.</p><BrainCortisol /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳•׳׳–׳•׳₪׳¨׳¡׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳•׳¨׳׳•׳ ׳”׳—׳‘׳¨׳×׳™׳•׳×.</p><BrainVasopressin /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>fMRI</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳“׳׳™׳™׳× ׳×׳”׳•׳“׳” ׳׳’׳ ׳˜׳™׳× ׳×׳₪׳§׳•׳“׳™׳×.</p><BrainFMRI /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>PET Scan</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳“׳׳™׳™׳× ׳₪׳׳™׳˜׳× ׳₪׳•׳–׳™׳˜׳¨׳•׳ ׳™׳.</p><BrainPET /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>DTI</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳“׳׳™׳™׳× ׳˜׳ ׳¡׳•׳¨ ׳“׳™׳₪׳•׳–׳™׳”.</p><BrainDTI /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>MEG</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳’׳ ׳˜׳•׳׳ ׳¦׳₪׳׳•׳’׳¨׳₪׳™׳”.</p><BrainMEG /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>SPECT</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳“׳׳™׳™׳× ׳₪׳׳™׳˜׳× ׳₪׳•׳˜׳•׳ ׳‘׳•׳“׳“.</p><BrainSPECT /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¢׳’׳ ׳”׳”׳ ׳׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳©׳¨׳•׳¦׳” ׳•׳׳•׳”׳‘.</p><BrainPleasureCircuit /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳˜׳™׳₪׳•׳׳™׳ ׳ ׳•׳™׳¨׳•׳׳•׳’׳™׳™׳ ׳•׳×׳•׳₪׳¢׳•׳× ׳©׳™׳ ׳”</div>
          <h2 className="section-headline">DBS, TMS, tDCS, ׳׳‘׳—׳ ׳•׳׳“׳”, ׳”׳׳™׳¡׳₪׳¨׳§׳˜׳•׳׳™׳”, Sleep Spindles, K-Complex, ׳”׳™׳₪׳ ׳’׳•׳’׳™׳” ׳•׳ ׳¨׳§׳•׳׳₪׳¡׳™׳”</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳˜׳™׳₪׳•׳׳™׳ ׳ ׳•׳™׳¨׳•׳׳•׳’׳™׳™׳ ׳׳×׳§׳“׳׳™׳ ׳•׳×׳•׳₪׳¢׳•׳× ׳©׳™׳ ׳” ׳׳¨׳×׳§׳•׳× ג€” ׳׳’׳™׳¨׳•׳™ ׳׳•׳—׳™ ׳•׳¢׳“ ׳—׳׳•׳׳•׳×, ׳×׳§׳™׳₪׳•׳× ׳©׳™׳ ׳” ׳•׳׳¦׳‘׳™ ׳׳¢׳‘׳¨.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>DBS</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳’׳™׳¨׳•׳™ ׳׳•׳— ׳¢׳׳•׳§.</p><BrainDeepBrainStimulation /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>TMS</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳’׳™׳¨׳•׳™ ׳׳’׳ ׳˜׳™ ׳¢׳‘׳•׳¨-׳’׳•׳׳’׳•׳׳×׳™.</p><BrainTMS /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>tDCS</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳–׳¨׳ ׳™׳©׳¨ ׳¢׳‘׳•׳¨-׳’׳•׳׳’׳•׳׳×׳™.</p><BrainTDCS /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳‘׳—׳ ׳•׳׳“׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳”׳¨׳“׳™׳ ׳—׳¦׳™׳™׳× ׳׳—׳“.</p><BrainWadaTest /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳׳™׳¡׳₪׳¨׳§׳˜׳•׳׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳”׳¡׳™׳¨ ׳—׳¦׳™ ׳׳•׳—.</p><BrainHemispherectomy /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>Sleep Spindles</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳’׳׳™׳ ׳©׳׳—׳–׳§׳™׳ ׳–׳™׳›׳¨׳•׳.</p><BrainSleepSpindles /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>K-Complex</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳©׳•׳׳¨׳™׳ ׳©׳ ׳”׳©׳™׳ ׳” ׳”׳¢׳׳•׳§׳”.</p><BrainKComplex /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳™׳₪׳ ׳’׳•׳’׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳¢׳‘׳¨ ׳‘׳™׳ ׳¢׳¨ ׳׳©׳™׳ ׳”.</p><BrainHypnagogia /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳ ׳¨׳§׳•׳׳₪׳¡׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳›׳©׳”׳׳•׳— ׳׳ ׳™׳›׳•׳ ׳׳”׳™׳©׳׳¨ ׳¢׳¨.</p><BrainNarcolepsy /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳•׳“׳׳™׳ ׳—׳™׳©׳•׳‘׳™׳™׳ ׳•׳¨׳©׳×׳•׳× ׳׳•׳—׳™׳•׳×</div>
          <h2 className="section-headline">׳׳•׳“׳׳™׳ ׳׳ ׳˜׳׳™׳™׳, ׳§׳•׳’׳ ׳™׳¦׳™׳” ׳׳׳•׳§׳׳×, ׳׳‘׳•׳–׳¨׳×, ׳׳—׳©׳•׳‘ ׳¨׳’׳©׳™, ׳ ׳•׳™׳¨׳•׳׳•׳¨׳₪׳™, ׳׳¡׳•׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳•׳× ׳•׳¨׳©׳×׳•׳×</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳•׳“׳׳™׳ ׳׳×׳§׳“׳׳™׳ ׳©׳ ׳§׳•׳’׳ ׳™׳¦׳™׳” ׳•׳¨׳©׳×׳•׳× ׳׳•׳—׳™׳•׳× ג€” ׳׳×׳™׳׳•׳¨׳™׳•׳× ׳—׳™׳©׳•׳‘׳™׳•׳× ׳•׳¢׳“ ׳׳—׳©׳•׳‘ ׳ ׳•׳™׳¨׳•׳׳•׳¨׳₪׳™ ׳•׳×׳•׳¨׳× ׳”׳’׳¨׳₪׳™׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳•׳“׳׳™׳ ׳׳ ׳˜׳׳™׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳׳“׳׳” ׳׳× ׳”׳¢׳•׳׳.</p><BrainMentalModels /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳•׳’׳ ׳™׳¦׳™׳” ׳׳׳•׳§׳׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳—׳©׳™׳‘׳” ׳׳ ׳¨׳§ ׳‘׳¨׳׳©.</p><BrainSituatedCognition /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳§׳•׳’׳ ׳™׳¦׳™׳” ׳׳‘׳•׳–׳¨׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳—׳©׳™׳‘׳” ׳‘׳™׳ ׳׳ ׳©׳™׳ ׳•׳›׳׳™׳.</p><BrainDistributedCognition /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳—׳©׳•׳‘ ׳¨׳’׳©׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳›׳©׳׳›׳•׳ ׳•׳× ׳׳‘׳™׳ ׳•׳× ׳¨׳’׳©׳•׳×.</p><BrainAffectiveComputing /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳—׳©׳•׳‘ ׳ ׳•׳™׳¨׳•׳׳•׳¨׳₪׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳•׳— ׳¢׳ ׳©׳‘׳‘.</p><BrainNeuromorphic /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¡׳•׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳•׳“׳׳™׳ ׳©׳ ׳׳•׳›׳׳•׳¡׳™׳•׳×.</p><BrainNeuralMass /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳•׳¨׳× ׳”׳©׳“׳” ׳”׳׳׳•׳¦׳¢</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳׳•׳¦׳¢ ׳©׳ ׳”׳׳•׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳.</p><BrainMeanField /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳•׳¨׳× ׳”׳’׳¨׳₪׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳•׳— ׳›׳¨׳©׳×.</p><BrainGraphTheory /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¢׳•׳׳ ׳§׳˜׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¡׳׳•׳׳™׳ ׳§׳¦׳¨׳™׳, ׳¦׳‘׳™׳¨׳” ׳’׳‘׳•׳”׳”.</p><BrainSmallWorld /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳ ׳•׳™׳¨׳•׳›׳™׳׳™׳” ׳•׳×׳”׳׳™׳›׳™׳ ׳×׳׳™׳™׳</div>
          <h2 className="section-headline">׳₪׳•׳˜׳ ׳¦׳™׳׳ ׳₪׳¢׳•׳׳”, ׳׳ ׳•׳—׳”, ׳¢׳¨׳•׳¦׳™ ׳™׳•׳ ׳™׳, ׳׳¢׳‘׳¨ ׳¡׳™׳ ׳₪׳˜׳™, ׳”׳™׳¡׳˜׳׳™׳, ׳¨׳¦׳₪׳˜׳•׳¨׳™׳ ׳•׳׳¡׳¨׳ ׳™׳</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳× ׳”׳‘׳¡׳™׳¡ ׳”׳‘׳™׳•׳₪׳™׳–׳™׳§׳׳™ ׳©׳ ׳₪׳¢׳™׳׳•׳× ׳׳•׳—׳™׳× ג€” ׳׳₪׳•׳˜׳ ׳¦׳™׳׳׳™׳ ׳—׳©׳׳׳™׳™׳ ׳•׳¢׳“ ׳©׳—׳¨׳•׳¨ ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨׳™׳ ׳•׳×׳¢׳‘׳•׳¨׳× ׳׳•׳×׳•׳× ׳×׳׳™׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳₪׳•׳˜׳ ׳¦׳™׳׳ ׳₪׳¢׳•׳׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳¡׳₪׳™׳§ ׳”׳׳•׳—׳™.</p><BrainActionPotential /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳₪׳•׳˜׳ ׳¦׳™׳׳ ׳׳ ׳•׳—׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳¦׳‘ ׳”׳׳•׳—׳™ ׳‘׳©׳§׳˜.</p><BrainRestingPotential /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¢׳¨׳•׳¦׳™ ׳™׳•׳ ׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳©׳¢׳¨׳™׳ ׳©׳ ׳”׳×׳.</p><BrainIonChannel /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¢׳‘׳¨ ׳¡׳™׳ ׳₪׳˜׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳×׳§׳©׳•׳¨׳× ׳‘׳™׳ ׳×׳׳™׳.</p><BrainSynapticTransmission /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳™׳¡׳˜׳׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳©׳•׳׳¨ ׳©׳ ׳”׳¢׳¨׳ ׳•׳×.</p><BrainHistamine /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¡׳•׳’׳™ ׳¨׳¦׳₪׳˜׳•׳¨׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳§׳׳˜׳™׳ ׳׳•׳׳§׳•׳׳¨׳™׳™׳.</p><BrainReceptorTypes /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳¢׳‘׳•׳¨׳× ׳׳•׳×׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳§׳׳˜ ׳׳׳₪׳§׳˜.</p><BrainSignalTransduction /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¡׳¨׳ ׳™׳ ׳©׳ ׳™׳•׳ ׳™׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳”׳•׳“׳¢׳•׳× ׳”׳₪׳ ׳™׳׳™׳•׳×.</p><BrainSecondMessenger /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳‘׳•׳¢׳™׳•׳× ׳¡׳™׳ ׳₪׳˜׳™׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳©׳—׳¨׳•׳¨ NT ׳‘׳‘׳•׳¢׳™׳•׳×.</p><BrainSynapticVesicle /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳’׳¨׳¢׳™׳ ׳™׳, ׳׳–׳•׳¨׳™׳ ׳•׳×׳׳™ ׳¢׳¦׳‘ ׳׳¨׳›׳–׳™׳™׳</div>
          <h2 className="section-headline">׳×׳׳™ ׳©׳•׳•׳׳, ׳”׳—׳•׳׳¨׳” ׳”׳©׳—׳•׳¨׳”, ׳”׳׳§׳•׳ ׳”׳›׳—׳•׳, VTA, ׳”׳”׳‘׳ ׳•׳׳”, ׳”׳’׳¨׳¢׳™׳ ׳”׳©׳™׳ ׳™, ׳‘׳¨׳•׳§׳”, ׳•׳¨׳ ׳™׳§׳” ׳•׳”׳׳™׳ ׳¡׳•׳׳”</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳–׳•׳¨׳™׳ ׳•׳×׳׳™׳ ׳׳¨׳›׳–׳™׳™׳ ׳‘׳׳•׳— ג€” ׳׳׳§׳•׳¨׳•׳× ׳“׳•׳₪׳׳™׳ ׳•׳ ׳•׳¨׳׳₪׳™׳ ׳₪׳¨׳™׳ ׳•׳¢׳“ ׳׳–׳•׳¨׳™ ׳©׳₪׳”, ׳×׳—׳•׳©׳•׳× ׳₪׳ ׳™׳ ׳•׳™׳™׳¦׳•׳¨ ׳׳™׳׳׳™׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳׳™ ׳©׳•׳•׳׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳™׳•׳¦׳¨׳™ ׳”׳׳™׳׳׳™׳ ׳‘-PNS.</p><BrainSchwannCells /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳—׳•׳׳¨׳” ׳”׳©׳—׳•׳¨׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳§׳•׳¨ ׳”׳“׳•׳₪׳׳™׳ ג€” ׳׳₪׳×׳— ׳׳×׳ ׳•׳¢׳”.</p><BrainSubstantiaNigra /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳׳§׳•׳ ׳”׳›׳—׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳§׳•׳¨ ׳”׳ ׳•׳¨׳׳₪׳™׳ ׳₪׳¨׳™׳ ג€” ׳׳₪׳×׳— ׳׳¢׳¨׳ ׳•׳×.</p><BrainLocusCoeruleus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>VTA</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳§׳•׳¨ ׳”׳“׳•׳₪׳׳™׳ ׳©׳ ׳”׳×׳’׳׳•׳.</p><BrainVentralTegmentalArea /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳”׳‘׳ ׳•׳׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳×׳’ ׳©׳׳™׳׳™ ׳©׳ ׳×׳’׳׳•׳.</p><BrainHabenula /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳’׳¨׳¢׳™׳ ׳”׳©׳™׳ ׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳©׳¢׳¨ ׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ג€” ׳ ׳•׳™׳¨׳•׳’׳ ׳–׳”.</p><BrainDentateGyrus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳–׳•׳¨ ׳‘׳¨׳•׳§׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳™׳™׳¦׳•׳¨ ׳”׳“׳™׳‘׳•׳¨ ג€” ׳׳•׳˜׳•׳¨׳™ ׳•׳×׳—׳‘׳™׳¨׳™.</p><BrainBrocaArea /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳–׳•׳¨ ׳•׳¨׳ ׳™׳§׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳‘׳ ׳× ׳©׳₪׳” ג€” ׳§׳•׳׳™׳× ׳•׳›׳×׳•׳‘׳”.</p><BrainWernickeArea /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳׳™׳ ׳¡׳•׳׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳×׳—׳•׳©׳•׳× ׳”׳₪׳ ׳™׳ ג€” ׳˜׳¢׳, ׳›׳׳‘, ׳¨׳’׳©.</p><BrainInsulaDetailed /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳ ׳˜׳•׳׳™׳” ׳׳•׳—׳™׳× ג€” ׳’׳‘׳¢׳•׳ ׳׳•׳—, ׳—׳“׳¨׳™׳, ׳¢׳¦׳‘׳™׳ ׳•׳¨׳©׳×׳•׳×</div>
          <h2 className="section-headline">PAG, ׳’׳‘׳¢׳•׳׳™׳ ׳¢׳׳™׳•׳ ׳•׳×׳—׳×׳•׳, ׳¢׳¦׳‘׳™ ׳’׳•׳׳’׳•׳׳×, ׳§׳¨׳•׳׳™׳, ׳—׳“׳¨׳™׳, ׳’׳©׳¨, ׳׳•׳— ׳׳¨׳•׳ ׳•׳×׳¦׳•׳¨׳× ׳”׳¨׳©׳×</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳× ׳”׳׳ ׳˜׳•׳׳™׳” ׳”׳™׳¡׳•׳“׳™׳× ׳©׳ ׳”׳׳•׳— ג€” ׳׳׳‘׳ ׳™׳ ׳׳’׳ ׳™׳ ׳•׳¢׳“ ׳׳¨׳›׳–׳™ ׳¨׳₪׳׳§׳¡׳™׳, ׳¢׳¨׳ ׳•׳× ׳•׳₪׳•׳ ׳§׳¦׳™׳•׳× ׳—׳™׳•׳ ׳™׳•׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>PAG</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¨׳›׳– ׳›׳׳‘, ׳”׳’׳ ׳” ׳•׳©׳¨׳™׳“׳”.</p><BrainPeriaqueductalGray /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳’׳‘׳¢׳•׳ ׳”׳¢׳׳™׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¨׳₪׳׳§׳¡׳™׳ ׳—׳–׳•׳×׳™׳™׳ ׳•׳›׳™׳•׳•׳ ׳§׳©׳‘.</p><BrainSuperiorColliculus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳’׳‘׳¢׳•׳ ׳”׳×׳—׳×׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¢׳™׳‘׳•׳“ ׳©׳׳™׳¢׳” ג€” ׳׳™׳§׳•׳, ׳’׳•׳‘׳”, ׳”׳“.</p><BrainInferiorColliculus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¢׳¦׳‘׳™ ׳”׳’׳•׳׳’׳•׳׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>12 ׳–׳•׳’׳•׳× ג€” ׳׳”׳׳•׳— ׳™׳©׳™׳¨׳•׳× ׳׳¨׳׳© ׳•׳’׳•׳£.</p><BrainCranialNerves /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳§׳¨׳•׳׳•׳× ׳”׳׳•׳—׳™׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳©׳׳•׳© ׳§׳¨׳•׳׳™׳ ג€” ׳”׳’׳ ׳”, CSF, ׳׳’׳¢.</p><BrainMeninges /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳—׳“׳¨׳™ ׳”׳׳•׳—</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳—׳׳׳™׳ ׳׳׳׳™ ׳ ׳•׳–׳ ג€” ׳‘׳׳™׳׳”, ׳”׳–׳ ׳”, ׳ ׳™׳§׳•׳–.</p><BrainVentricles /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳’׳©׳¨</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳’׳©׳¨ ׳”׳׳™׳“׳¢ ג€” ׳©׳™׳ ׳”, ׳ ׳©׳™׳׳”, ׳₪׳ ׳™׳.</p><BrainPons /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳׳•׳— ׳”׳׳¨׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳‘׳¡׳™׳¡ ג€” ׳׳‘, ׳ ׳©׳™׳׳”, ׳׳—׳¥ ׳“׳, ׳‘׳׳™׳¢׳”.</p><BrainMedullaOblongata /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳¦׳•׳¨׳× ׳”׳¨׳©׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳¨׳©׳× ׳”׳›׳™׳׳™׳× ג€” ׳¢׳¨׳ ׳•׳×, ׳©׳™׳ ׳”, ׳”׳™׳©׳¨׳“׳•׳×.</p><BrainReticularFormation /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳‘׳ ׳™׳ ׳׳•׳—׳™׳™׳ ׳׳¨׳›׳–׳™׳™׳ ג€” ׳’׳¨׳¢׳™׳ ׳™׳, ׳׳¡׳׳•׳׳™׳ ׳•׳׳×׳’׳™׳</div>
          <h2 className="section-headline">׳›׳™׳₪׳¡׳•׳׳” ׳₪׳ ׳™׳׳™׳×, ׳¦׳•׳׳× ׳¨׳׳™׳™׳”, ׳§׳•׳“׳˜, ׳₪׳•׳˜׳׳, ׳’׳׳•׳‘׳•׳¡ ׳₪׳׳™׳“׳•׳¡, ׳׳—׳™׳¦׳” ׳©׳§׳•׳₪׳”, ׳₪׳•׳¡׳˜׳¨׳׳”, ׳’׳•׳₪׳™׳₪׳™ ׳—׳׳‘ ׳•׳§׳׳•׳¡׳˜׳¨׳•׳</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳‘׳ ׳™׳ ׳׳•׳—׳™׳™׳ ׳™׳¡׳•׳“׳™׳™׳ ג€” ׳׳׳¡׳׳•׳׳™׳ ׳׳•׳˜׳•׳¨׳™׳™׳ ׳•׳—׳•׳©׳™׳™׳ ׳•׳¢׳“ ׳׳×׳’׳™ ׳×׳•׳“׳¢׳”, ׳–׳™׳›׳¨׳•׳ ׳•׳”׳™׳©׳¨׳“׳•׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳›׳™׳₪׳¡׳•׳׳” ׳”׳₪׳ ׳™׳׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¦׳•׳׳× ׳׳¡׳׳•׳׳™׳ ג€” ׳׳•׳˜׳•׳¨׳™, ׳—׳•׳©׳™, ׳“׳™׳‘׳•׳¨.</p><BrainInternalCapsule /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¦׳•׳׳× ׳”׳¨׳׳™׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳¦׳˜׳׳‘׳•׳× ׳¢׳¦׳‘׳™ ׳”׳¨׳׳™׳™׳” ג€” ׳׳₪׳×׳— ׳׳©׳“׳” ׳”׳¨׳׳™׳™׳”.</p><BrainOpticChiasm /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳’׳¨׳¢׳™׳ ׳”׳–׳ ׳‘</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳׳™׳“׳”, ׳§׳•׳’׳ ׳™׳¦׳™׳”, ׳×׳’׳׳•׳ ג€” ׳׳•׳׳׳•׳× ׳׳•׳—׳™׳•׳×.</p><BrainCaudateNucleus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳₪׳•׳˜׳׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳‘׳§׳¨׳× ׳×׳ ׳•׳¢׳” ג€” ׳”׳¨׳’׳׳™׳ ׳׳•׳˜׳•׳¨׳™׳™׳.</p><BrainPutamen /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳’׳׳•׳‘׳•׳¡ ׳”׳₪׳׳™׳“׳•׳¡</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳©׳¢׳¨ ׳”׳™׳¦׳™׳׳” ׳©׳ ׳”׳‘׳–׳ ׳’׳ ׳’׳׳™׳”.</p><BrainGlobusPallidus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳׳—׳™׳¦׳” ׳”׳©׳§׳•׳₪׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳—׳™׳¦׳” ׳׳™׳׳‘׳™׳× ג€” ׳×׳’׳׳•׳, ׳–׳¢׳, ׳–׳™׳›׳¨׳•׳.</p><BrainSeptumPellucidum /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳–׳•׳¨ ׳”׳₪׳•׳¡׳˜׳¨׳׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳§׳•׳ ׳©׳‘׳•׳“׳§ ׳¨׳¢׳׳™׳ ׳‘׳“׳ ג€” ׳׳₪׳¢׳™׳ ׳”׳§׳׳”.</p><BrainAreaPostrema /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳’׳•׳₪׳™׳₪׳™ ׳”׳—׳׳‘</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳׳¡׳¨ ׳–׳™׳›׳¨׳•׳ ׳‘׳׳¢׳’׳ ׳₪׳׳₪׳–.</p><BrainMammillaryBodies /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳§׳׳•׳¡׳˜׳¨׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳×׳’ ׳©׳ ׳”׳×׳•׳“׳¢׳” ג€” ׳׳₪׳™ ׳§׳¨׳™׳§ ׳•׳§׳•׳.</p><BrainClaustrum /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳‘׳ ׳™׳ ׳׳•׳—׳™׳™׳ ׳ ׳•׳¡׳₪׳™׳</div>
          <h2 className="section-headline">׳’׳¨׳¢׳™׳ ׳™ ׳×׳’׳׳•׳, ׳’׳©׳¨׳™׳ ׳׳‘׳ ׳™׳, ׳×׳—׳ ׳•׳× ׳׳׳¡׳¨ ׳•׳׳‘׳ ׳™׳ ׳¢׳׳•׳§׳™׳ ׳ ׳•׳¡׳₪׳™׳</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳‘׳ ׳™׳ ׳׳•׳—׳™׳™׳ ׳ ׳•׳¡׳₪׳™׳ ג€” ׳׳׳¢׳¨׳›׳•׳× ׳×׳’׳׳•׳ ׳•׳×׳™׳׳•׳ ׳×׳ ׳•׳¢׳” ׳•׳¢׳“ ׳׳¡׳׳•׳׳™׳ ׳—׳™׳©׳×׳™׳™׳ ׳•׳׳‘׳ ׳™׳ ׳׳¨׳›׳–׳™׳™׳ ׳ ׳•׳¡׳₪׳™׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳’׳¨׳¢׳™׳ ׳”׳׳§׳•׳׳‘׳ ׳¡</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¨׳›׳– ׳”׳×׳’׳׳•׳ ׳•׳”׳”׳ ׳׳”.</p><BrainNucleusAccumbens /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳₪׳•׳¨׳ ׳™׳§׳¡</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¡׳™׳‘׳™ ׳”׳–׳™׳›׳¨׳•׳ ׳”׳׳¨׳›׳–׳™׳™׳.</p><BrainFornix /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳’׳¨׳¢׳™׳ ׳”׳׳“׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳×׳™׳׳•׳ ׳×׳ ׳•׳¢׳” ׳‘׳׳¡׳×׳ ׳”׳׳•׳—.</p><BrainRedNucleus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳’׳¨׳¢׳™׳ ׳”׳×׳×-׳׳™׳¡׳₪׳™׳¨׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳₪׳×׳— ׳׳‘׳§׳¨׳× ׳”׳×׳ ׳•׳¢׳”.</p><BrainSubthalamicNucleus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳’׳™׳¨׳•׳¡ ׳”׳§׳™׳ ׳’׳•׳׳˜׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳’׳©׳¨ ׳‘׳™׳ ׳¨׳’׳©, ׳›׳׳‘ ׳•׳–׳™׳›׳¨׳•׳.</p><BrainCingulateGyrus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳’׳™׳¨׳•׳¡ ׳”׳₪׳¨׳”-׳”׳™׳₪׳•׳§׳׳₪׳׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳©׳¢׳¨ ׳׳–׳™׳›׳¨׳•׳ ׳•׳׳ ׳™׳•׳•׳˜.</p><BrainParahippocampalGyrus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳’׳¨׳¢׳™׳ ׳™ ׳”׳¨׳₪׳”׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳₪׳¢׳׳™ ׳”׳¡׳¨׳•׳˜׳•׳ ׳™׳ ׳©׳ ׳”׳׳•׳—.</p><BrainRapheNuclei /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳¡׳•׳‘׳™׳§׳•׳׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳©׳¢׳¨ ׳”׳™׳¦׳™׳׳” ׳©׳ ׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡.</p><BrainSubiculum /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳§׳•׳׳™׳¡׳•׳¨׳” ׳”׳§׳“׳׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳’׳©׳¨ ׳§׳˜׳ ׳‘׳™׳ ׳”׳׳™׳¡׳₪׳™׳¨׳•׳×.</p><BrainAnteriorCommissure /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳’׳•׳£ ׳”׳‘׳¨׳›׳™ ׳”׳¦׳“׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳×׳—׳ ׳× ׳”׳׳¢׳‘׳¨ ׳”׳¨׳׳™׳™׳×׳™׳×.</p><BrainLateralGeniculateBody /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳’׳•׳£ ׳”׳‘׳¨׳›׳™ ׳”׳×׳™׳›׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳×׳—׳ ׳× ׳”׳׳¢׳‘׳¨ ׳”׳©׳׳™׳¢׳×׳™׳×.</p><BrainMedialGeniculateBody /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳–׳™׳× ׳”׳×׳—׳×׳•׳ ׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳׳׳“׳× ׳”׳׳•׳©׳׳™׳× ׳׳×׳ ׳•׳¢׳”.</p><BrainInferiorOlive /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳’׳¨׳¢׳™׳ ׳™ ׳”׳©׳‘׳׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳©׳¢׳¨ ׳”׳©׳׳™׳¢׳×׳™ ׳׳׳•׳—.</p><BrainCochlearNuclei /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳’׳¨׳¢׳™׳ ׳”׳‘׳•׳“׳“</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¨׳›׳– ׳”׳˜׳¢׳ ׳•׳”׳×׳—׳•׳©׳” ׳”׳¦׳׳™׳׳™׳×.</p><BrainSolitaryNucleus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳’׳¨׳¢׳™׳ ׳”׳§׳©׳×׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳×׳’ ׳©׳ ׳”׳×׳™׳׳‘׳•׳ ׳•׳”׳©׳•׳‘׳¢.</p><BrainArcuateNucleus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳’׳¨׳¢׳™׳ ׳”׳¢׳-׳¢׳™׳ ׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳₪׳¢׳ ׳”׳•׳¨׳׳•׳ ׳™ ׳׳¢׳ ׳”׳¢׳™׳.</p><BrainSupraopticNucleus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳’׳¨׳¢׳™׳ ׳”׳₪׳¨׳”-׳—׳“׳¨׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳₪׳§׳“׳× ׳”׳•׳¨׳׳•׳ ׳™׳ ׳•׳׳—׳¥.</p><BrainParaventricularNucleus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳’׳¨׳¢׳™׳ ׳”׳׳¦׳¢׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳©׳™׳•׳•׳™ ׳׳©׳§׳ ׳•׳×׳™׳׳•׳ ׳×׳ ׳•׳¢׳•׳×.</p><BrainFastigialNucleus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳’׳¨׳¢׳™׳ ׳”׳©׳™׳ ׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¨׳›׳– ׳”׳₪׳׳˜ ׳©׳ ׳”׳׳•׳©׳׳™׳×.</p><BrainDentateNucleus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳©׳₪׳¢׳•׳ ׳”׳¨׳™׳—׳ ׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳©׳¢׳¨ ׳”׳¨׳׳©׳•׳ ׳׳¢׳•׳׳ ׳”׳¨׳™׳—׳•׳×.</p><BrainOlfactoryBulb /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳’׳¨׳¢׳™׳ ׳™ ׳”׳׳—׳™׳¦׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¨׳›׳– ׳”׳”׳ ׳׳” ׳•׳”׳“׳™׳›׳•׳™.</p><BrainSeptalNuclei /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳¨׳¦׳•׳¢׳” ׳”׳׳׳›׳¡׳•׳ ׳™׳× ׳©׳ ׳‘׳¨׳•׳§׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳§׳•׳¨ ׳›׳•׳׳™׳ ׳׳–׳™׳›׳¨׳•׳.</p><BrainDiagonalBandOfBroca /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳’׳¨׳¢׳™׳ ׳”׳‘׳–׳׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳₪׳¢׳ ׳”׳›׳•׳׳™׳ ׳©׳ ׳”׳׳•׳—.</p><BrainNucleusBasalis /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳¡׳׳•׳׳™׳ ׳׳•׳—׳™׳™׳ ׳•׳—׳•׳׳¨׳” ׳׳‘׳ ׳”</div>
          <h2 className="section-headline">׳׳¡׳׳•׳׳™ ׳”׳¢׳¦׳‘׳™׳ ׳”׳¨׳׳©׳™׳™׳ ׳©׳ ׳”׳׳•׳— ׳•׳”׳—׳•׳˜ ׳”׳©׳“׳¨׳×׳™</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳× ׳”׳׳¡׳׳•׳׳™׳ ׳”׳׳¨׳›׳–׳™׳™׳ ׳”׳׳¢׳‘׳™׳¨׳™׳ ׳׳™׳“׳¢ ׳׳•׳˜׳•׳¨׳™ ׳•׳—׳™׳©׳×׳™ ג€” ׳׳”׳§׳׳™׳₪׳” ׳•׳¢׳“ ׳”׳©׳¨׳™׳¨׳™׳, ׳•׳׳”׳’׳₪׳™׳™׳ ׳—׳–׳¨׳” ׳׳׳•׳—.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¡׳׳•׳ ׳§׳•׳¨׳˜׳™׳§׳•-׳¡׳₪׳™׳ ׳׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳¡׳׳•׳ ׳”׳׳•׳˜׳•׳¨׳™ ׳”׳¨׳׳©׳™.</p><BrainCorticospinalTract /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¡׳׳•׳ ׳§׳•׳¨׳˜׳™׳§׳•-׳‘׳•׳׳‘׳¨׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳©׳׳™׳˜׳” ׳׳•׳˜׳•׳¨׳™׳× ׳‘׳¨׳׳©.</p><BrainCorticobulbarTract /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¡׳׳•׳ ׳¡׳₪׳™׳ ׳•-׳×׳׳׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳›׳׳‘ ׳•׳˜׳׳₪׳¨׳˜׳•׳¨׳”.</p><BrainSpinothalamicTract /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¡׳׳•׳ ׳”׳¢׳׳•׳“ ׳”׳’׳‘׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳’׳¢ ׳¢׳“׳™׳ ׳•׳₪׳¨׳•׳₪׳¨׳™׳•׳¡׳₪׳¦׳™׳”.</p><BrainDorsalColumn /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳§׳¨׳ ׳™׳™׳ ׳”׳¨׳׳™׳™׳×׳™׳•׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>LGN ג†’ ׳§׳׳™׳₪׳” ׳¨׳™׳׳×׳™׳×.</p><BrainOpticRadiation /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¡׳׳•׳ ׳¨׳•׳‘׳¨׳•-׳¡׳₪׳™׳ ׳׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳×׳™׳׳•׳ ׳×׳ ׳•׳¢׳” ׳©׳ ׳”׳’׳₪׳™׳™׳.</p><BrainRubrospinalTract /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳‘׳ ׳™׳ ׳׳•׳—׳™׳™׳ ׳׳×׳§׳“׳׳™׳</div>
          <h2 className="section-headline">׳”׳™׳₪׳•׳§׳׳₪׳•׳¡, ׳×׳׳׳•׳¡, ׳”׳™׳₪׳•׳×׳׳׳•׳¡ ׳•׳׳‘׳ ׳™׳ ׳׳¨׳›׳–׳™׳™׳ ׳ ׳•׳¡׳₪׳™׳</h2>
          <p className="section-lead">׳—׳§׳•׳¨ ׳׳‘׳ ׳™׳ ׳׳•׳—׳™׳™׳ ׳׳×׳§׳“׳׳™׳ ג€” ׳׳”׳§׳׳™׳₪׳” ׳”׳₪׳¨׳”-׳¨׳™׳ ׳׳™׳× ׳•׳¢׳“ ׳׳¢׳’׳ ׳•׳™׳׳™׳¡, ׳׳”׳₪׳•׳׳‘׳™׳ ׳¨ ׳•׳¢׳“ ׳×׳§׳˜׳•׳ ׳•׳˜׳’׳׳ ׳˜׳•׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, maxWidth: 1000, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¨׳›׳– ׳”׳–׳™׳›׳¨׳•׳ ׳•׳”׳ ׳™׳•׳•׳˜.</p><BrainHippocampusProper /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳₪׳™׳׳‘׳¨׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳™׳¦׳™׳׳” ׳”׳׳‘׳ ׳” ׳©׳ ׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡.</p><BrainFimbria /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳₪׳¡ ׳”׳׳¡׳•׳£</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳₪׳׳˜ ׳©׳ ׳”׳׳׳™׳’׳“׳׳”.</p><BrainStriaTerminalis /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳§׳׳™׳₪׳” ׳”׳₪׳¨׳”-׳¨׳™׳ ׳׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳–׳™׳”׳•׳™ ׳—׳₪׳¦׳™׳ ׳•׳–׳™׳›׳¨׳•׳.</p><BrainPerirhinalCortex /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳₪׳•׳׳‘׳™׳ ׳¨</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳§׳©׳‘ ׳¨׳׳™׳™׳×׳™ ׳•׳©׳׳׳•׳×.</p><BrainPulvinar /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳׳׳ ׳™׳¡׳§׳•׳¡ ׳”׳׳“׳™׳׳׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¡׳׳•׳ ׳”׳׳’׳¢ ׳”׳¢׳“׳™׳.</p><BrainMedialLemniscus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳—׳‘׳™׳׳× ׳”׳׳•׳— ׳”׳§׳“׳׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¡׳׳•׳ ׳”׳×׳’׳׳•׳.</p><BrainMedialForebrainBundle /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳¢׳’׳ ׳•׳™׳׳™׳¡</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¢׳’׳ ׳”׳—׳™׳™׳ ׳©׳ ׳”׳׳•׳—.</p><BrainCircleOfWillis /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×ײ·׳ײ°׳×ײ¼׳•ײ¹׳¨ײ¶׳× ׳”ײ·׳—ײ²׳“ײ¸׳¨ײ´׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳₪׳¢׳ ׳”׳ ׳•׳–׳ ׳”׳׳•׳—׳™.</p><BrainChoroidPlexus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳’׳¨׳¢׳™׳ ׳™ ׳’׳¨׳¡׳™׳ ׳•׳§׳•׳ ׳™׳׳˜׳•׳¡</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳×׳—׳ ׳× ׳”׳׳’׳¢ ׳”׳¢׳“׳™׳.</p><BrainGracileCuneate /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳’׳•׳£ ׳”׳¢׳׳™׳•׳ ׳”׳׳¢׳•׳’׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳™׳×׳•׳¨ ׳׳§׳•׳¨ ׳¦׳׳™׳.</p><BrainSuperiorOlivary /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳”׳™׳₪׳•׳×׳׳׳•׳¡ ׳”׳‘׳˜׳ ׳™-׳׳“׳™׳׳׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¨׳›׳– ׳”׳©׳•׳‘׳¢.</p><BrainVentromedialHypothalamus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳”׳™׳₪׳•׳×׳׳׳•׳¡ ׳”׳’׳‘׳™-׳׳“׳™׳׳׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳—׳¥, ׳×׳•׳§׳₪׳ ׳•׳× ׳•׳˜׳׳₪׳¨׳˜׳•׳¨׳”.</p><BrainDorsomedialHypothalamus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳§׳˜׳•׳ ׳•׳˜׳’׳׳ ׳˜׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳’׳’ ׳•׳”׳¨׳¦׳₪׳” ׳©׳ ׳”׳׳¡׳×׳.</p><BrainTectumTegmentum /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳’׳‘׳¢׳•׳ ׳”׳₪׳ ׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¦׳™׳•׳ ׳“׳¨׳ ׳׳ ׳˜׳•׳׳™ ׳‘׳׳•׳—.</p><BrainFacialColliculus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳₪׳¨׳§׳•׳ ׳׳•׳¡</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¨׳›׳– ׳”׳׳•׳“׳¢׳•׳× ׳•׳”׳¢׳¦׳׳™.</p><BrainPrecuneus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳’׳™׳¨׳•׳¡ ׳”׳–׳•׳•׳™׳×׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳©׳₪׳”, ׳׳¡׳₪׳¨׳™׳ ׳•׳×׳₪׳™׳¡׳”.</p><BrainAngularGyrus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳’׳™׳¨׳•׳¡ ׳׳¢׳-׳”׳©׳•׳׳™׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳©׳₪׳”, ׳׳׳₪׳×׳™׳” ׳•׳×׳™׳׳•׳.</p><BrainSupramarginalGyrus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳₪׳’׳© ׳”׳˜׳׳₪׳•׳¨׳•׳₪׳¨׳™׳׳˜׳׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳×׳™׳׳•׳¨׳™׳× ׳”׳“׳¢׳× ׳•׳§׳©׳‘.</p><BrainTemporoparietalJunction /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳’׳™׳¨׳•׳¡ ׳”׳׳×׳׳–׳’</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳–׳™׳”׳•׳™ ׳₪׳¨׳¦׳•׳₪׳™׳ ׳•׳—׳₪׳¦׳™׳.</p><BrainFusiformGyrus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳—׳¨׳™׳¥ ׳”׳§׳•׳׳¦׳¨׳™׳ ׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳‘׳™׳×׳” ׳©׳ V1.</p><BrainCalcarineSulcus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳˜׳¨׳™׳–</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¢׳™׳‘׳•׳“ ׳¨׳׳™׳™׳×׳™.</p><BrainCuneus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳’׳™׳¨׳•׳¡ ׳”׳׳©׳•׳ ׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¨׳׳™׳™׳”, ׳—׳׳•׳׳•׳× ׳•׳–׳™׳›׳¨׳•׳.</p><BrainLingualGyrus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳’׳¨׳¢׳™׳ ׳”׳‘׳™׳-׳¢׳§׳‘׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¨׳›׳– ׳”׳”׳™׳׳ ׳¢׳•׳×.</p><BrainInterpeduncularNucleus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳’׳¨׳¢׳™׳ ׳”׳“׳•-׳׳©׳׳¢׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳‘׳׳™׳¢׳” ׳•׳¢׳¦׳‘׳™ ׳’׳•׳׳’׳•׳׳×.</p><BrainNucleusAmbiguus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳׳•׳ ׳™׳× ׳”׳₪׳¨׳”-׳׳¨׳›׳–׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¨׳’׳׳™׳™׳ ׳•׳©׳׳₪׳•׳—׳™׳×.</p><BrainParacentralLobule /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳•׳¨׳§׳¡׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳•׳¨׳׳•׳ ׳”׳¢׳¨׳ ׳•׳×.</p><BrainOrexin /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳ ׳“׳•׳§׳ ׳׳‘׳™׳ ׳•׳׳™׳“׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳•׳׳§׳•׳׳•׳× ׳”׳׳•׳— ׳©׳ ׳”׳§׳ ׳׳‘׳™׳¡.</p><BrainEndocannabinoids /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳׳˜׳•׳ ׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳•׳¨׳׳•׳ ׳”׳©׳™׳ ׳”.</p><BrainMelatonin /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳—׳ ׳§׳ ׳—׳׳¦׳ ׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳¡׳¨׳ ׳’׳–׳™ ׳‘׳׳•׳—.</p><BrainNitricOxide /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳—׳•׳׳¨׳” ׳”׳©׳—׳•׳¨׳” ׳”׳“׳—׳•׳¡׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳₪׳¢׳ ׳”׳“׳•׳₪׳׳™׳ ׳©׳ ׳”׳׳•׳—.</p><BrainSubstantiaNigraCompacta /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳§׳¨׳ ׳”׳’׳—׳•׳ ׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳ ׳•׳¢׳™׳ ׳©׳ ׳—׳•׳˜ ׳”׳©׳“׳¨׳”.</p><BrainVentralHorn /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳§׳¨׳ ׳”׳’׳‘׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳©׳¢׳¨ ׳”׳—׳™׳©׳×׳™ ׳©׳ ׳—׳•׳˜ ׳”׳©׳“׳¨׳”.</p><BrainDorsalHorn /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳×׳¢׳׳” ׳”׳׳¨׳›׳–׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳ ׳”׳¨ ׳©׳ ׳—׳•׳˜ ׳”׳©׳“׳¨׳”.</p><BrainCentralCanal /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳¢׳§׳‘׳•׳× ׳”׳׳•׳— ׳”׳’׳“׳•׳׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳׳¡׳׳•׳ ׳”׳׳•׳˜׳•׳¨׳™ ׳”׳™׳•׳¨׳“.</p><BrainCerebralPeduncles /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳—׳•׳׳¨׳” ׳׳₪׳•׳¨׳” ׳•׳׳‘׳ ׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳©׳ ׳™ ׳¡׳•׳’׳™ ׳”׳¨׳§׳׳” ׳”׳׳¨׳›׳–׳™׳™׳.</p><BrainGrayWhiteMatter /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳׳•׳”׳ ׳•׳”׳׳’׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳§׳™׳₪׳•׳׳™ ׳”׳“׳•׳¨׳”.</p><BrainTentoriumFalx /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳’׳™׳¨׳•׳¡ ׳”׳§׳“׳-׳׳¨׳›׳–׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳§׳׳™׳₪׳” ׳׳•׳˜׳•׳¨׳™׳× ׳¨׳׳©׳™׳×.</p><BrainPrecentralGyrus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳’׳™׳¨׳•׳¡ ׳”׳׳—׳•׳¨-׳׳¨׳›׳–׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳§׳׳™׳₪׳” ׳¡׳•׳׳˜׳•׳¡׳ ׳¡׳•׳¨׳™׳× ׳¨׳׳©׳™׳×.</p><BrainPostcentralGyrus /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳§׳׳™׳₪׳” ׳”׳׳¡׳™׳׳™׳×-׳¢׳™׳ ׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳—׳׳˜׳•׳× ׳¢׳¨׳ ׳•׳¨׳’׳©.</p><BrainOrbitofrontalCortex /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳§׳¦׳” ׳”׳˜׳׳₪׳•׳¨׳׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳–׳™׳›׳¨׳•׳ ׳¡׳׳ ׳˜׳™ ׳•׳¢׳¦׳׳™.</p><BrainTemporalPole /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳—׳“׳¨׳™׳ ׳”׳¦׳“׳™׳™׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳₪׳¢׳׳™ ׳”׳ ׳•׳–׳ ׳”׳׳•׳—׳™.</p><BrainLateralVentricles /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳—׳“׳¨ ׳”׳©׳׳™׳©׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳‘׳™׳ ׳”׳×׳׳׳•׳¡׳™׳.</p><BrainThirdVentricle /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳—׳“׳¨ ׳”׳¨׳‘׳™׳¢׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳‘׳™׳ ׳”׳׳•׳©׳׳™׳× ׳׳’׳–׳¢.</p><BrainFourthVentricle /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳”׳—׳•׳“ ׳”׳׳•׳—׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳§׳¦׳” ׳—׳•׳˜ ׳”׳©׳“׳¨׳”.</p><BrainConusMedullaris /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳–׳ ׳‘ ׳”׳¡׳•׳¡</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳©׳•׳¨׳©׳™ ׳”׳¢׳¦׳‘׳™׳ ׳׳×׳—׳× ׳׳—׳•׳˜ ׳”׳©׳“׳¨׳”.</p><BrainCaudaEquina /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳“׳™׳›׳׳•׳ ׳§׳׳™׳ ׳™</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳¨׳©׳×׳•׳× ׳¨׳’׳© ׳•׳“׳•׳₪׳׳™׳.</p><BrainDepression /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳—׳¨׳“׳” ׳§׳׳™׳ ׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳׳™׳’׳“׳׳” ׳•GABA.</p><BrainAnxiety /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>OCD</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳•׳׳׳•׳× ׳§׳•׳¨׳˜׳™׳§׳•-׳¡׳˜׳¨׳™׳׳˜׳׳™׳•׳×.</p><BrainOCD /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>PTSD</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳׳™׳’׳“׳׳” ׳¨׳’׳™׳©׳” ׳•׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ׳§׳˜׳.</p><BrainPTSD /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳׳›׳¡׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳•׳‘׳“׳ ׳™׳›׳•׳׳× ׳”׳§׳¨׳™׳׳”.</p><BrainAlexia /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳•׳¨׳ ׳™׳§׳”-׳§׳•׳¨׳¡׳§׳•׳£</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳—׳¡׳¨ ׳×׳™׳׳׳™׳ B1.</p><BrainWernickeKorsakoff /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳’׳ ׳•׳–׳™׳” ׳¨׳׳™׳™׳×׳™׳×</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳™ ׳–׳™׳”׳•׳™ ׳—׳₪׳¦׳™׳ ׳‘׳¨׳׳™׳™׳”.</p><BrainVisualAgnosia /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳׳ ׳•׳¡׳•׳’׳ ׳•׳–׳™׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳›׳—׳©׳× ׳׳•׳’׳‘׳׳•׳×.</p><BrainAnosognosia /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳¡׳׳•׳ ׳× ׳׳ ׳˜׳•׳</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳”׳›׳—׳©׳× ׳¢׳™׳•׳•׳¨׳•׳.</p><BrainAntonSyndrome /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳¡׳׳•׳ ׳× ׳§׳׳₪׳’׳¨׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳׳•׳ ׳× ׳”׳׳×׳—׳–׳™׳.</p><BrainCapgrasSyndrome /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳×׳¡׳׳•׳ ׳× ׳§׳•׳˜׳׳¨</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳׳׳•׳ ׳” ׳©׳”׳׳“׳ ׳׳×.</p><BrainCotardSyndrome /></div>
          <div><h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, textAlign: 'center' }}>׳™׳“ ׳–׳¨׳”</h3><p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳™׳“ ׳₪׳•׳¢׳׳× ׳׳‘׳“.</p><BrainAlienHand /></div>
        </div>
      </section>

      <section style={{ padding: '80px 24px', textAlign: 'center', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>׳¨׳•׳¦׳” ׳׳—׳§׳•׳¨ ׳¢׳•׳“?</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 32, fontSize: 16 }}>
            ׳”׳׳ ׳¦׳™׳§׳׳•׳₪׳“׳™׳” ׳”׳׳•׳—׳™׳× ׳•׳”׳—׳™׳“׳•׳ ׳”׳׳•׳׳˜׳™׳׳˜׳™׳‘׳™ ׳׳›׳™׳׳™׳ ׳׳× ׳›׳ ׳”׳™׳“׳¢ ג€” ׳‘׳¦׳•׳¨׳” ׳׳™׳ ׳˜׳¨׳׳§׳˜׳™׳‘׳™׳× ׳•׳׳”׳ ׳”.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/encyclopedia" className="hero-cta hero-cta-large glow-pulse">׳׳׳ ׳¦׳™׳§׳׳•׳₪׳“׳™׳” נ“–</Link>
            <Link to="/brain-quiz" className="hero-cta" style={{ background: 'transparent', border: '1px solid var(--primary)' }}>׳׳—׳™׳“׳•׳ ׳”׳׳•׳— נ§ </Link>
            <Link to="/pathways" className="hero-cta" style={{ background: 'transparent', border: '1px solid var(--primary)' }}>׳׳׳¡׳׳•׳׳™׳ נ›₪ן¸</Link>
            <Link to="/case-studies" className="hero-cta" style={{ background: 'transparent', border: '1px solid var(--primary)' }}>׳׳׳§׳¨׳™׳ ׳§׳׳™׳ ׳™׳™׳ נ“‹</Link>
            <Link to="/nobel-prizes" className="hero-cta" style={{ background: 'transparent', border: '1px solid var(--primary)' }}>׳׳₪׳¨׳¡׳™ ׳ ׳•׳‘׳ נ†</Link>
            <Link to="/research-methods" className="hero-cta" style={{ background: 'transparent', border: '1px solid var(--primary)' }}>׳׳©׳™׳˜׳•׳× ׳׳—׳§׳¨ נ”¬</Link>
            <Link to="/statistics" className="hero-cta" style={{ background: 'transparent', border: '1px solid var(--primary)' }}>׳׳׳¡׳₪׳¨׳™׳ ׳׳”׳׳׳™׳ נ“</Link>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p style={{ color: 'white', fontSize: 16, fontWeight: 600, marginBottom: 8 }}>׳“׳¢ ג€” ׳׳§׳“׳׳™׳™׳× ׳׳™׳׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™</p>
        <p>׳”׳׳×׳¨ ׳ ׳‘׳ ׳” ׳›׳“׳™ ׳׳¢׳–׳•׳¨ ׳׳׳ ׳©׳™׳ ׳׳©׳₪׳¨ ׳׳× ׳™׳›׳•׳׳•׳× ׳”׳§׳•׳’׳ ׳™׳¦׳™׳” ׳©׳׳”׳ ׳‘׳“׳¨׳ ׳׳”׳ ׳” ׳•׳׳“׳¢׳™׳×</p>
        <p style={{ marginTop: 16, fontSize: 12, opacity: 0.6 }}>ֲ© 2025 Synapse Cognitive Training</p>
      </footer>
    </div>
  )
}

export default HomePage


