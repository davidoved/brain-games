import { useEffect, useState, useMemo } from 'react'
const BrainNeurotransmitters = lazy(() => import('../components/BrainNeurotransmitters'))
const BrainPlasticity = lazy(() => import('../components/BrainPlasticity'))
const BrainSleep = lazy(() => import('../components/BrainSleep'))
const BrainCellTypes = lazy(() => import('../components/BrainCellTypes'))
const BrainEvolutionTree = lazy(() => import('../components/BrainEvolutionTree'))
const BrainCognitiveDomains = lazy(() => import('../components/BrainCognitiveDomains'))
const BrainBrainLobesExplorer = lazy(() => import('../components/BrainBrainLobesExplorer'))
const BrainCaudateNucleus = lazy(() => import('../components/BrainCaudateNucleus'))
const BrainPutamen = lazy(() => import('../components/BrainPutamen'))
const BrainGlobusPallidus = lazy(() => import('../components/BrainGlobusPallidus'))
const BrainNucleusAccumbens = lazy(() => import('../components/BrainNucleusAccumbens'))
const BrainSubthalamicNucleus = lazy(() => import('../components/BrainSubthalamicNucleus'))
const BrainSubstantiaNigra = lazy(() => import('../components/BrainSubstantiaNigra'))
const BrainRedNucleus = lazy(() => import('../components/BrainRedNucleus'))
const BrainFornix = lazy(() => import('../components/BrainFornix'))
const BrainInternalCapsule = lazy(() => import('../components/BrainInternalCapsule'))
const BrainCorpusCallosum = lazy(() => import('../components/BrainCorpusCallosum'))
const BrainAnteriorCommissure = lazy(() => import('../components/BrainAnteriorCommissure'))
const BrainCingulateGyrus = lazy(() => import('../components/BrainCingulateGyrus'))
const BrainParahippocampalGyrus = lazy(() => import('../components/BrainParahippocampalGyrus'))
const BrainHippocampusRole = lazy(() => import('../components/BrainHippocampusRole'))
const BrainAmygdalaRole = lazy(() => import('../components/BrainAmygdalaRole'))
const BrainThalamus = lazy(() => import('../components/BrainThalamus'))
const BrainHypothalamus = lazy(() => import('../components/BrainHypothalamus'))
const BrainPinealGland = lazy(() => import('../components/BrainPinealGland'))
const BrainPituitaryGland = lazy(() => import('../components/BrainPituitaryGland'))
const BrainSeptumPellucidum = lazy(() => import('../components/BrainSeptumPellucidum'))
const BrainAreaPostrema = lazy(() => import('../components/BrainAreaPostrema'))
const BrainMammillaryBodies = lazy(() => import('../components/BrainMammillaryBodies'))
const BrainClaustrum = lazy(() => import('../components/BrainClaustrum'))
const BrainLateralGeniculateBody = lazy(() => import('../components/BrainLateralGeniculateBody'))
const BrainMedialGeniculateBody = lazy(() => import('../components/BrainMedialGeniculateBody'))
const BrainInferiorOlive = lazy(() => import('../components/BrainInferiorOlive'))
const BrainCochlearNuclei = lazy(() => import('../components/BrainCochlearNuclei'))
const BrainSolitaryNucleus = lazy(() => import('../components/BrainSolitaryNucleus'))
const BrainArcuateNucleus = lazy(() => import('../components/BrainArcuateNucleus'))
const BrainSupraopticNucleus = lazy(() => import('../components/BrainSupraopticNucleus'))
const BrainParaventricularNucleus = lazy(() => import('../components/BrainParaventricularNucleus'))
const BrainRapheNuclei = lazy(() => import('../components/BrainRapheNuclei'))
const BrainLocusCoeruleus = lazy(() => import('../components/BrainLocusCoeruleus'))
const BrainPeriaqueductalGray = lazy(() => import('../components/BrainPeriaqueductalGray'))
const BrainSuperiorColliculus = lazy(() => import('../components/BrainSuperiorColliculus'))
const BrainInferiorColliculus = lazy(() => import('../components/BrainInferiorColliculus'))
const BrainCranialNerves = lazy(() => import('../components/BrainCranialNerves'))
const BrainReticularFormation = lazy(() => import('../components/BrainReticularFormation'))
const BrainPons = lazy(() => import('../components/BrainPons'))
const BrainMedullaOblongata = lazy(() => import('../components/BrainMedullaOblongata'))
const BrainBrainstem = lazy(() => import('../components/BrainBrainstem'))
const BrainCerebellumDetailed = lazy(() => import('../components/BrainCerebellumDetailed'))
const BrainFastigialNucleus = lazy(() => import('../components/BrainFastigialNucleus'))
const BrainDentateNucleus = lazy(() => import('../components/BrainDentateNucleus'))
const BrainCerebellumFunctions = lazy(() => import('../components/BrainCerebellumFunctions'))
const BrainOlfactoryBulb = lazy(() => import('../components/BrainOlfactoryBulb'))
const BrainOlfactoryPathway = lazy(() => import('../components/BrainOlfactoryPathway'))
const BrainOpticChiasm = lazy(() => import('../components/BrainOpticChiasm'))
const BrainVisualPathway = lazy(() => import('../components/BrainVisualPathway'))
const BrainAuditoryPathway = lazy(() => import('../components/BrainAuditoryPathway'))
const BrainPainPathway = lazy(() => import('../components/BrainPainPathway'))
const BrainSensoryPathways = lazy(() => import('../components/BrainSensoryPathways'))
const BrainMeninges = lazy(() => import('../components/BrainMeninges'))
const BrainVentricles = lazy(() => import('../components/BrainVentricles'))
const BrainCerebrospinalFluid = lazy(() => import('../components/BrainCerebrospinalFluid'))
const BrainBloodBrainBarrier = lazy(() => import('../components/BrainBloodBrainBarrier'))
const BrainBloodSupply = lazy(() => import('../components/BrainBloodSupply'))
const BrainPrefrontalCortex = lazy(() => import('../components/BrainPrefrontalCortex'))
const BrainMotorCortex = lazy(() => import('../components/BrainMotorCortex'))
const BrainSomatosensoryCortex = lazy(() => import('../components/BrainSomatosensoryCortex'))
const BrainParietalCortex = lazy(() => import('../components/BrainParietalCortex'))
const BrainTemporalCortex = lazy(() => import('../components/BrainTemporalCortex'))
const BrainOccipitalCortex = lazy(() => import('../components/BrainOccipitalCortex'))
const BrainInsula = lazy(() => import('../components/BrainInsula'))
const BrainCingulateCortex = lazy(() => import('../components/BrainCingulateCortex'))
const BrainEntorhinalCortex = lazy(() => import('../components/BrainEntorhinalCortex'))
const BrainBrocaArea = lazy(() => import('../components/BrainBrocaArea'))
const BrainWernickeArea = lazy(() => import('../components/BrainWernickeArea'))
const BrainSeptalNuclei = lazy(() => import('../components/BrainSeptalNuclei'))
const BrainDiagonalBandOfBroca = lazy(() => import('../components/BrainDiagonalBandOfBroca'))
const BrainNucleusBasalis = lazy(() => import('../components/BrainNucleusBasalis'))
const BrainSubiculum = lazy(() => import('../components/BrainSubiculum'))
const BrainDentateGyrus = lazy(() => import('../components/BrainDentateGyrus'))
const BrainHabenula = lazy(() => import('../components/BrainHabenula'))
const BrainVentralTegmentalArea = lazy(() => import('../components/BrainVentralTegmentalArea'))
const BrainVagusNerve = lazy(() => import('../components/BrainVagusNerve'))
const BrainHippocampusProper = lazy(() => import('../components/BrainHippocampusProper'))
const BrainChoroidPlexus = lazy(() => import('../components/BrainChoroidPlexus'))
const BrainCircleOfWillis = lazy(() => import('../components/BrainCircleOfWillis'))
const BrainGracileCuneate = lazy(() => import('../components/BrainGracileCuneate'))
const BrainSuperiorOlivary = lazy(() => import('../components/BrainSuperiorOlivary'))
const BrainPerirhinalCortex = lazy(() => import('../components/BrainPerirhinalCortex'))
const BrainFimbria = lazy(() => import('../components/BrainFimbria'))
const BrainStriaTerminalis = lazy(() => import('../components/BrainStriaTerminalis'))
const BrainMedialLemniscus = lazy(() => import('../components/BrainMedialLemniscus'))
const BrainMedialForebrainBundle = lazy(() => import('../components/BrainMedialForebrainBundle'))
const BrainPulvinar = lazy(() => import('../components/BrainPulvinar'))
const BrainVentromedialHypothalamus = lazy(() => import('../components/BrainVentromedialHypothalamus'))
const BrainDorsomedialHypothalamus = lazy(() => import('../components/BrainDorsomedialHypothalamus'))
const BrainTectumTegmentum = lazy(() => import('../components/BrainTectumTegmentum'))
const BrainFacialColliculus = lazy(() => import('../components/BrainFacialColliculus'))
const BrainPrecuneus = lazy(() => import('../components/BrainPrecuneus'))
const BrainAngularGyrus = lazy(() => import('../components/BrainAngularGyrus'))
const BrainSupramarginalGyrus = lazy(() => import('../components/BrainSupramarginalGyrus'))
const BrainTemporoparietalJunction = lazy(() => import('../components/BrainTemporoparietalJunction'))
const BrainFusiformGyrus = lazy(() => import('../components/BrainFusiformGyrus'))
const BrainCalcarineSulcus = lazy(() => import('../components/BrainCalcarineSulcus'))
const BrainCuneus = lazy(() => import('../components/BrainCuneus'))
const BrainLingualGyrus = lazy(() => import('../components/BrainLingualGyrus'))
const BrainInterpeduncularNucleus = lazy(() => import('../components/BrainInterpeduncularNucleus'))
const BrainNucleusAmbiguus = lazy(() => import('../components/BrainNucleusAmbiguus'))
const BrainParacentralLobule = lazy(() => import('../components/BrainParacentralLobule'))
const BrainOrexin = lazy(() => import('../components/BrainOrexin'))
const BrainEndocannabinoids = lazy(() => import('../components/BrainEndocannabinoids'))
const BrainMelatonin = lazy(() => import('../components/BrainMelatonin'))
const BrainNitricOxide = lazy(() => import('../components/BrainNitricOxide'))
const BrainSubstantiaNigraCompacta = lazy(() => import('../components/BrainSubstantiaNigraCompacta'))
const BrainVentralHorn = lazy(() => import('../components/BrainVentralHorn'))
const BrainDorsalHorn = lazy(() => import('../components/BrainDorsalHorn'))
const BrainCentralCanal = lazy(() => import('../components/BrainCentralCanal'))
const BrainCerebralPeduncles = lazy(() => import('../components/BrainCerebralPeduncles'))
const BrainGrayWhiteMatter = lazy(() => import('../components/BrainGrayWhiteMatter'))
const BrainTentoriumFalx = lazy(() => import('../components/BrainTentoriumFalx'))
const BrainPrecentralGyrus = lazy(() => import('../components/BrainPrecentralGyrus'))
const BrainPostcentralGyrus = lazy(() => import('../components/BrainPostcentralGyrus'))
const BrainOrbitofrontalCortex = lazy(() => import('../components/BrainOrbitofrontalCortex'))
const BrainTemporalPole = lazy(() => import('../components/BrainTemporalPole'))
const BrainConusMedullaris = lazy(() => import('../components/BrainConusMedullaris'))
const BrainCaudaEquina = lazy(() => import('../components/BrainCaudaEquina'))
const BrainLateralVentricles = lazy(() => import('../components/BrainLateralVentricles'))
const BrainThirdVentricle = lazy(() => import('../components/BrainThirdVentricle'))
const BrainFourthVentricle = lazy(() => import('../components/BrainFourthVentricle'))
import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import NeuralBackground from '../components/NeuralBackground'

/* All brain structure components */

const ALL_ENTRIES = [
  { id: 'overview', label: '׳¡׳§׳™׳¨׳” ׳›׳׳׳™׳×', icon: 'נ“–', desc: '׳׳‘׳˜ ׳¢׳ ׳›׳׳ ׳”׳׳ ׳¦׳™׳§׳׳•׳₪׳“׳™׳” ׳”׳׳•׳—׳™׳×' },
  { id: 'cortex', label: '׳§׳׳™׳₪׳× ׳”׳׳•׳—', icon: 'נ§ ', desc: '׳׳–׳•׳¨׳™ ׳§׳׳™׳₪׳”, ׳׳•׳‘׳™׳, ׳§׳׳™׳₪׳•׳× ׳׳•׳˜׳•׳¨׳™׳•׳× ׳•׳—׳™׳©׳×׳™׳•׳×' },
  { id: 'deep', label: '׳׳‘׳ ׳™׳ ׳¢׳׳•׳§׳™׳', icon: 'ג«', desc: '׳×׳×-׳׳¢׳¨׳›׳•׳×, ׳’׳¨׳¢׳™׳ ׳™׳, ׳’׳ ׳’׳׳™׳•׳ ׳™׳, ׳’׳©׳¨׳™׳ ׳׳‘׳ ׳™׳' },
  { id: 'brainstem', label: '׳’׳–׳¢ ׳”׳׳•׳—', icon: 'נ¿', desc: '׳׳•׳— ׳׳•׳©׳׳™׳×, ׳₪׳•׳ ׳¡, ׳׳“׳•׳׳”, ׳׳‘׳ ׳™׳ ׳¢׳׳•׳§׳™׳' },
  { id: 'cerebellum', label: '׳”׳׳•׳©׳׳™׳×', icon: 'נ³', desc: '׳×׳™׳׳•׳ ׳×׳ ׳•׳¢׳”, ׳׳׳™׳“׳” ׳׳•׳˜׳•׳¨׳™׳×, ׳’׳¨׳¢׳™׳ ׳™׳ ׳¢׳׳•׳§׳™׳' },
  { id: 'thalamus', label: '׳×׳׳׳•׳¡ ׳•׳”׳™׳₪׳•׳×׳׳׳•׳¡', icon: 'נ”€', desc: '׳׳׳¡׳¨׳™׳, ׳”׳•׳¨׳׳•׳ ׳™׳, ׳©׳¢׳•׳ ׳‘׳™׳•׳׳•׳’׳™, ׳×׳™׳׳‘׳•׳' },
  { id: 'limbic', label: '׳׳¢׳¨׳›׳× ׳׳™׳׳‘׳™׳×', icon: 'נ’—', desc: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡, ׳׳׳™׳’׳“׳׳”, ׳₪׳•׳¨׳ ׳™׳§׳¡, ׳¡׳₪׳˜׳•׳, ׳§׳׳•׳¡׳˜׳¨׳•׳' },
  { id: 'reward', label: '׳×׳’׳׳•׳ ׳•׳׳•׳˜׳™׳‘׳¦׳™׳”', icon: 'נ’°', desc: 'VTA, ׳ ׳§׳׳׳•׳¡ ׳׳§׳•׳׳‘׳ ׳¡, ׳”׳׳‘׳ ׳•׳׳”, ׳“׳•׳₪׳׳™׳' },
  { id: 'sensory', label: '׳׳¡׳׳•׳׳™׳ ׳—׳™׳©׳×׳™׳™׳', icon: 'נ‘ן¸', desc: '׳¨׳׳™׳™׳”, ׳©׳׳™׳¢׳”, ׳¨׳™׳—, ׳׳’׳¢, ׳›׳׳‘, ׳“׳¨׳›׳™׳ ׳¢׳¦׳‘׳™׳•׳×' },
  { id: 'nuclei', label: '׳’׳¨׳¢׳™׳ ׳™ ׳’׳–׳¢ ׳”׳׳•׳—', icon: 'נ”¬', desc: '׳¨׳₪׳”, ׳׳•׳§׳•׳¡ ׳§׳•׳¨׳•׳׳׳•׳¡, ׳–׳™׳× ׳×׳—׳×׳•׳, ׳׳₪׳•׳¨ ׳׳™׳' },
  { id: 'transmitters', label: '׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳', icon: 'ג¡', desc: '24 ׳׳•׳׳§׳•׳׳•׳× ׳׳¡׳¨ ג€” ׳׳“׳•׳₪׳׳™׳ ׳•׳¢׳“ BDNF' },
  { id: 'cells', label: '׳×׳׳™ ׳׳•׳—', icon: 'נ”¬', desc: '׳ ׳•׳™׳¨׳•׳ ׳™׳, ׳׳¡׳˜׳¨׳•׳¦׳™׳˜׳™׳, ׳׳™׳§׳¨׳•׳’׳׳™׳”, ׳׳•׳׳™׳’׳•׳“׳ ׳“׳¨׳•׳¦׳™׳˜׳™׳' },
  { id: 'plasticity', label: '׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×', icon: 'נ”„', desc: 'LTP, LTD, ׳ ׳•׳™׳¨׳•׳’׳ ׳–׳”, ׳₪׳׳¡׳˜׳™׳•׳× ׳׳‘׳ ׳™׳× ׳•׳₪׳•׳ ׳§׳¦׳™׳•׳ ׳׳™׳×' },
  { id: 'sleep', label: '׳©׳™׳ ׳”', icon: 'נ™', desc: '׳©׳׳‘׳™ ׳©׳™׳ ׳”, ׳—׳׳•׳׳•׳×, ׳׳ ׳’׳ ׳•׳ ׳™׳ ׳׳•׳׳§׳•׳׳¨׳™׳™׳' },
  { id: 'evolution', label: '׳׳‘׳•׳׳•׳¦׳™׳”', icon: 'נ³', desc: '׳׳•׳— ׳׳׳•׳¨׳ 500 ׳׳™׳׳™׳•׳ ׳©׳ ׳•׳× ׳׳‘׳•׳׳•׳¦׳™׳”' },
  { id: 'domains', label: '׳×׳—׳•׳׳™׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳™׳', icon: 'נ—÷ן¸', desc: '16 ׳™׳›׳•׳׳•׳× ׳׳ ׳˜׳׳™׳•׳× ׳׳¨׳›׳–׳™׳•׳×' },
  { id: 'support', label: '׳×׳•׳׳›׳™׳ ׳•׳”׳’׳ ׳”', icon: 'נ›¡ן¸', desc: '׳׳ ׳™׳ ׳’׳™׳, ׳—׳“׳¨׳™׳, ׳ ׳•׳–׳ ׳׳•׳—׳™, ׳׳—׳¡׳•׳ ׳“׳-׳׳•׳—' },
]

function Section({ id, label, icon, children }) {
  return (
    <section id={id} style={{ padding: '60px 24px', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <div style={{ fontSize: 36, marginBottom: 10 }}>{icon}</div>
        <h2 className="section-headline" style={{ marginBottom: 8 }}>{label}</h2>
        <div style={{ width: 60, height: 3, background: 'linear-gradient(90deg, var(--primary), var(--accent))', margin: '0 auto', borderRadius: 3 }} />
      </div>
      {children}
    </section>
  )
}

function CardGrid({ children }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
      {children}
    </div>
  )
}

export default function BrainEncyclopediaPage() {
  const [search, setSearch] = useState('')
  const [activeSection, setActiveSection] = useState('overview')

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const filtered = useMemo(() => {
    if (!search.trim()) return ALL_ENTRIES
    const q = search.toLowerCase()
    return ALL_ENTRIES.filter(e =>
      e.label.toLowerCase().includes(q) ||
      e.desc.toLowerCase().includes(q)
    )
  }, [search])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setActiveSection(id)
  }

  return (
    <div>
      <NeuralBackground />
      <section className="hero" style={{ minHeight: '55vh', padding: '140px 24px 60px', position: 'relative', overflow: 'hidden' }}>
        <BrainNetwork />
        <div className="aurora-bg" />
        <div className="floating-orb orb-1" />
        <div className="floating-orb orb-2" />
        <div className="floating-orb orb-3" />
        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳”׳׳§׳™׳£ ׳‘׳¢׳•׳׳</div>
        <h1 style={{ position: 'relative', zIndex: 2 }}>׳׳ ׳¦׳™׳§׳׳•׳₪׳“׳™׳×<br/><strong className="shimmer-text neon-glow">׳”׳׳•׳— ׳”׳׳ ׳•׳©׳™</strong></h1>
        <p className="hero-subtitle" style={{ maxWidth: 640, position: 'relative', zIndex: 2 }}>
          100+ ׳׳–׳•׳¨׳™׳, ׳׳¡׳׳•׳׳™׳, ׳’׳¨׳¢׳™׳ ׳™׳, ׳×׳׳™׳, ׳”׳•׳¨׳׳•׳ ׳™׳ ׳•׳׳•׳׳§׳•׳׳•׳× ג€” ׳”׳›׳ ׳‘׳׳§׳•׳ ׳׳—׳“ ׳¢׳ ׳—׳™׳₪׳•׳© ׳׳׳.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/atlas" className="hero-cta">׳׳׳˜׳׳¡ ׳”׳׳•׳— ג</Link>
          <Link to="/training" className="hero-cta" style={{ background: 'transparent', border: '1px solid var(--primary)' }}>׳׳׳™׳׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ ג</Link>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 24 }}>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="׳—׳₪׳© ׳׳–׳•׳¨, ׳׳¡׳׳•׳, ׳×׳, ׳”׳•׳¨׳׳•׳..."
            style={{
              background: 'rgba(255,255,255,0.06)', border: '1px solid var(--border)',
              borderRadius: 14, padding: '12px 20px', color: 'var(--text)',
              fontSize: 15, width: 'min(480px, 90vw)', fontFamily: 'inherit',
              backdropFilter: 'blur(12px)'
            }}
          />
        </div>
      </section>

      <nav style={{
        position: 'sticky', top: 80, zIndex: 50,
        background: 'rgba(10,10,20,0.88)', backdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border)', padding: '10px 16px',
        display: 'flex', gap: 6, overflowX: 'auto', scrollbarWidth: 'none'
      }}>
        {ALL_ENTRIES.map(s => (
          <button key={s.id} onClick={() => scrollTo(s.id)} style={{
            padding: '7px 12px', borderRadius: 18, border: 'none',
            background: activeSection === s.id ? 'var(--primary)' : 'transparent',
            color: activeSection === s.id ? '#000' : 'var(--text)',
            fontSize: 12, fontWeight: 600, cursor: 'pointer',
            whiteSpace: 'nowrap', transition: 'all 0.2s'
          }}>
            {s.icon} {s.label}
          </button>
        ))}
      </nav>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>׳׳ ׳ ׳׳¦׳׳• ׳×׳•׳¦׳׳•׳× נ˜•</div>
      )}

      <Section id="overview" label="׳¡׳§׳™׳¨׳” ׳›׳׳׳™׳×" icon="נ“–">
        <p className="section-lead" style={{ textAlign: 'center', marginBottom: 40 }}>
          ׳”׳׳•׳— ׳”׳׳ ׳•׳©׳™ ׳׳›׳™׳ ~86 ׳׳™׳׳™׳׳¨׳“ ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳•~85 ׳׳™׳׳™׳׳¨׳“ ׳×׳׳™ ׳’׳׳™׳”, ׳”׳׳—׳•׳‘׳¨׳™׳ ׳‘׳›~100 ׳˜׳¨׳™׳׳™׳•׳ ׳¡׳™׳ ׳₪׳¡׳•׳×.
          ׳›׳ ׳׳–׳•׳¨, ׳׳¡׳׳•׳ ׳•׳׳•׳׳§׳•׳׳” ׳›׳׳ ׳׳׳•׳•׳” ׳‘׳׳™׳“׳¢ ׳׳“׳¢׳™ ׳¢׳“׳›׳ ׳™.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, maxWidth: 900, margin: '0 auto 40px' }}>
          {[
            { n: '86B', l: '׳ ׳•׳™׳¨׳•׳ ׳™׳' },
            { n: '100T', l: '׳¡׳™׳ ׳₪׳¡׳•׳×' },
            { n: '1.4kg', l: '׳׳©׳§׳ ׳׳׳•׳¦׳¢' },
            { n: '20%', l: '׳¦׳¨׳™׳›׳× ׳׳ ׳¨׳’׳™׳”' },
            { n: '15cmֲ³', l: '׳ ׳₪׳— ׳§׳׳™׳₪׳”' },
            { n: '160km', l: '׳¡׳™׳‘׳™ ׳¢׳¦׳‘' },
          ].map(item => (
            <div key={item.l} className="glass-premium" style={{ padding: 20, textAlign: 'center', borderRadius: 16 }}>
              <div className="shimmer-text" style={{ fontSize: 28, fontWeight: 800 }}>{item.n}</div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 6 }}>{item.l}</div>
            </div>
          ))}
        </div>
        <BrainBrainLobesExplorer />
      </Section>

      <Section id="cortex" label="׳§׳׳™׳₪׳× ׳”׳׳•׳—" icon="נ§ ">
        <CardGrid>
          <BrainPrefrontalCortex />
          <BrainMotorCortex />
          <BrainSomatosensoryCortex />
          <BrainParietalCortex />
          <BrainTemporalCortex />
          <BrainOccipitalCortex />
          <BrainInsula />
          <BrainCingulateCortex />
          <BrainEntorhinalCortex />
          <BrainBrocaArea />
          <BrainWernickeArea />
          <BrainPerirhinalCortex />
          <BrainFusiformGyrus />
          <BrainAngularGyrus />
          <BrainSupramarginalGyrus />
          <BrainTemporoparietalJunction />
          <BrainPrecuneus />
          <BrainCalcarineSulcus />
          <BrainCuneus />
          <BrainLingualGyrus />
          <BrainParacentralLobule />
          <BrainPrecentralGyrus />
          <BrainPostcentralGyrus />
          <BrainOrbitofrontalCortex />
          <BrainTemporalPole />
          <BrainCerebralCortex />
          <BrainGrayWhiteMatter />
        </CardGrid>
      </Section>

      <Section id="deep" label="׳׳‘׳ ׳™׳ ׳¢׳׳•׳§׳™׳" icon="ג«">
        <CardGrid>
          <BrainCaudateNucleus />
          <BrainPutamen />
          <BrainGlobusPallidus />
          <BrainNucleusAccumbens />
          <BrainSubthalamicNucleus />
          <BrainSubstantiaNigra />
          <BrainRedNucleus />
          <BrainFornix />
          <BrainInternalCapsule />
          <BrainCorpusCallosum />
          <BrainAnteriorCommissure />
          <BrainCingulateGyrus />
          <BrainParahippocampalGyrus />
          <BrainSeptumPellucidum />
          <BrainClaustrum />
          <BrainSeptalNuclei />
          <BrainDiagonalBandOfBroca />
          <BrainNucleusBasalis />
          <BrainFimbria />
          <BrainStriaTerminalis />
          <BrainSubstantiaNigraCompacta />
          <BrainCerebralPeduncles />
        </CardGrid>
      </Section>

      <Section id="brainstem" label="׳’׳–׳¢ ׳”׳׳•׳—" icon="נ¿">
        <CardGrid>
          <BrainBrainstem />
          <BrainPons />
          <BrainMedullaOblongata />
          <BrainReticularFormation />
          <BrainSuperiorColliculus />
          <BrainInferiorColliculus />
          <BrainPeriaqueductalGray />
          <BrainCranialNerves />
          <BrainVagusNerve />
          <BrainTectumTegmentum />
          <BrainFacialColliculus />
          <BrainGracileCuneate />
          <BrainSuperiorOlivary />
          <BrainNucleusAmbiguus />
          <BrainInterpeduncularNucleus />
          <BrainVentralHorn />
          <BrainDorsalHorn />
          <BrainCentralCanal />
          <BrainConusMedullaris />
          <BrainCaudaEquina />
        </CardGrid>
      </Section>

      <Section id="cerebellum" label="׳”׳׳•׳©׳׳™׳×" icon="נ³">
        <CardGrid>
          <BrainCerebellumDetailed />
          <BrainCerebellumFunctions />
          <BrainFastigialNucleus />
          <BrainDentateNucleus />
          <BrainInferiorOlive />
        </CardGrid>
      </Section>

      <Section id="thalamus" label="׳×׳׳׳•׳¡ ׳•׳”׳™׳₪׳•׳×׳׳׳•׳¡" icon="נ”€">
        <CardGrid>
          <BrainThalamus />
          <BrainLateralGeniculateBody />
          <BrainMedialGeniculateBody />
          <BrainHypothalamus />
          <BrainSupraopticNucleus />
          <BrainParaventricularNucleus />
          <BrainArcuateNucleus />
          <BrainSuprachiasmatic />
          <BrainPinealGland />
          <BrainPituitaryGland />
          <BrainMammillaryBodies />
          <BrainPulvinar />
          <BrainVentromedialHypothalamus />
          <BrainDorsomedialHypothalamus />
          <BrainChoroidPlexus />
        </CardGrid>
      </Section>

      <Section id="limbic" label="׳׳¢׳¨׳›׳× ׳׳™׳׳‘׳™׳×" icon="נ’—">
        <CardGrid>
          <BrainHippocampusRole />
          <BrainAmygdalaRole />
          <BrainFornix />
          <BrainSeptalNuclei />
          <BrainCingulateGyrus />
          <BrainParahippocampalGyrus />
          <BrainEntorhinalCortex />
          <BrainSubiculum />
          <BrainDentateGyrus />
          <BrainMammillaryBodies />
          <BrainLimbicSystem />
          <BrainClaustrum />
          <BrainHippocampusProper />
          <BrainFimbria />
          <BrainStriaTerminalis />
        </CardGrid>
      </Section>

      <Section id="reward" label="׳×׳’׳׳•׳ ׳•׳׳•׳˜׳™׳‘׳¦׳™׳”" icon="נ’°">
        <CardGrid>
          <BrainNucleusAccumbens />
          <BrainVentralTegmentalArea />
          <BrainSubstantiaNigra />
          <BrainHabenula />
          <BrainSeptalNuclei />
          <BrainPleasureCircuit />
          <BrainRewardPathway />
          <BrainDopamineDetailed />
          <BrainMedialForebrainBundle />
          <BrainEndocannabinoids />
        </CardGrid>
      </Section>

      <Section id="sensory" label="׳׳¡׳׳•׳׳™׳ ׳—׳™׳©׳×׳™׳™׳" icon="נ‘ן¸">
        <CardGrid>
          <BrainOlfactoryBulb />
          <BrainOlfactoryPathway />
          <BrainOpticChiasm />
          <BrainVisualPathway />
          <BrainAuditoryPathway />
          <BrainCochlearNuclei />
          <BrainPainPathway />
          <BrainSolitaryNucleus />
          <BrainSensoryPathways />
          <BrainMedialLemniscus />
          <BrainSuperiorOlivary />
          <BrainOrexin />
          <BrainMelatonin />
          <BrainNitricOxide />
        </CardGrid>
      </Section>

      <Section id="nuclei" label="׳’׳¨׳¢׳™׳ ׳™ ׳’׳–׳¢ ׳”׳׳•׳—" icon="נ”¬">
        <CardGrid>
          <BrainRapheNuclei />
          <BrainLocusCoeruleus />
          <BrainPeriaqueductalGray />
          <BrainRedNucleus />
          <BrainInferiorOlive />
          <BrainCochlearNuclei />
          <BrainSolitaryNucleus />
          <BrainReticularFormation />
          <BrainAreaPostrema />
        </CardGrid>
      </Section>

      <Section id="transmitters" label="׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳" icon="ג¡">
        <BrainNeurotransmitters />
      </Section>

      <Section id="cells" label="׳×׳׳™ ׳׳•׳—" icon="נ”¬">
        <BrainCellTypes />
      </Section>

      <Section id="plasticity" label="׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×" icon="נ”„">
        <BrainPlasticity />
      </Section>

      <Section id="sleep" label="׳©׳™׳ ׳”" icon="נ™">
        <BrainSleep />
      </Section>

      <Section id="evolution" label="׳׳‘׳•׳׳•׳¦׳™׳”" icon="נ³">
        <BrainEvolutionTree />
      </Section>

      <Section id="domains" label="׳×׳—׳•׳׳™׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳™׳" icon="נ—÷ן¸">
        <BrainCognitiveDomains />
      </Section>

      <Section id="support" label="׳×׳•׳׳›׳™׳ ׳•׳”׳’׳ ׳”" icon="נ›¡ן¸">
        <CardGrid>
          <BrainMeninges />
          <BrainVentricles />
          <BrainLateralVentricles />
          <BrainThirdVentricle />
          <BrainFourthVentricle />
          <BrainCerebrospinalFluid />
          <BrainBloodBrainBarrier />
          <BrainBloodSupply />
          <BrainCircleOfWillis />
          <BrainChoroidPlexus />
          <BrainTentoriumFalx />
          <BrainGrayWhiteMatter />
        </CardGrid>
      </Section>

      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>׳‘׳“׳§׳× ׳׳× ׳”׳™׳“׳¢ ׳©׳׳?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24, maxWidth: 500, margin: '0 auto 24px' }}>
          ׳©׳—׳§ ׳׳× ׳”׳—׳™׳“׳•׳ ׳”׳׳§׳™׳£ ׳¢׳ ׳”׳׳•׳— ג€” 100+ ׳©׳׳׳•׳× ׳¢׳ ׳׳ ׳˜׳•׳׳™׳”, ׳₪׳™׳–׳™׳•׳׳•׳’׳™׳” ׳•׳ ׳•׳™׳¨׳•׳׳“׳¢.
        </p>
        <Link to="/brain-quiz" className="hero-cta hero-cta-large glow-pulse">׳׳—׳™׳“׳•׳ ׳”׳׳•׳— ׳”׳׳•׳׳˜׳™׳׳˜׳™׳‘׳™ נ§ </Link>
      </section>
    </div>
  )
}

