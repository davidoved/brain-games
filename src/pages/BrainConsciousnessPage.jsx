import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import BrainConsciousness from '../components/BrainConsciousness'
import BrainConsciousnessTheories from '../components/BrainConsciousnessTheories'
import BrainGlobalWorkspace from '../components/BrainGlobalWorkspace'
import BrainIntegratedInformation from '../components/BrainIntegratedInformation'
import BrainHigherOrderThought from '../components/BrainHigherOrderThought'
import BrainRecurrentProcessing from '../components/BrainRecurrentProcessing'
import BrainFreeWillDebate from '../components/BrainFreeWillDebate'
import BrainPanpsychism from '../components/BrainPanpsychism'
import BrainQuantumConsciousness from '../components/BrainQuantumConsciousness'
import BrainDefaultModeNetwork from '../components/BrainDefaultModeNetwork'
import BrainDefaultModeFunctions from '../components/BrainDefaultModeFunctions'
import BrainDefaultModeDetailed from '../components/BrainDefaultModeDetailed'
import BrainNeuroethics from '../components/BrainNeuroethics'
import BrainNeuroeconomics from '../components/BrainNeuroeconomics'
import BrainNeuromarketing from '../components/BrainNeuromarketing'
import BrainNeurolaw from '../components/BrainNeurolaw'
import BrainAIEthics from '../components/BrainAIEthics'
import BrainDreams from '../components/BrainDreams'
import BrainDreamFunctions from '../components/BrainDreamFunctions'
import BrainDreamMechanisms from '../components/BrainDreamMechanisms'
import BrainLucidDreaming from '../components/BrainLucidDreaming'
import BrainHypnagogia from '../components/BrainHypnagogia'
import BrainDejaVu from '../components/BrainDejaVu'
import BrainDejaVuNeuroscience from '../components/BrainDejaVuNeuroscience'
import BrainNeuroethicsDilemmas from '../components/BrainNeuroethicsDilemmas'
import BrainDefaultModeNetworkDetailed from '../components/BrainDefaultModeNetworkDetailed'
import NeuralBackground from '../components/NeuralBackground'
import TiltCard from '../components/TiltCard'
import GlowText from '../components/GlowText'

function BrainConsciousnessPage() {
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

        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳×׳•׳“׳¢׳”</div>
        <GlowText text="׳×׳¢׳׳•׳׳× ׳”׳×׳•׳“׳¢׳”" style={{ position: 'relative', zIndex: 2, fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }} />
        <h1 style={{ position: 'relative', zIndex: 2 }}><strong className="shimmer-text neon-glow">׳”׳§׳©׳” ׳‘׳ ׳•׳™׳¨׳•׳׳“׳¢</strong></h1>
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          ׳׳”׳™ ׳×׳•׳“׳¢׳”? ׳׳” ׳–׳” ׳—׳•׳₪׳© ׳”׳¨׳¦׳•׳? ׳׳” ׳§׳•׳¨׳” ׳›׳©׳׳ ׳• ׳—׳•׳׳׳™׳? ׳©׳׳׳•׳× ׳₪׳™׳׳•׳¡׳•׳₪׳™׳•׳× ׳¢׳ ׳×׳©׳•׳‘׳•׳× ׳ ׳•׳™׳¨׳•׳׳•׳’׳™׳•׳×.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24 }}>
          <Link to="/atlas" className="hero-cta">׳׳׳˜׳׳¡ ׳”׳׳•׳— ג</Link>
        </div>
      </section>

      {/* CONSCIOUSNESS THEORIES */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳×׳™׳׳•׳¨׳™׳•׳× ׳×׳•׳“׳¢׳”</div>
          <h2 className="section-headline">׳׳”׳™ ׳×׳•׳“׳¢׳”?</h2>
          <p className="section-lead">׳”׳×׳™׳׳•׳¨׳™׳•׳× ׳”׳׳•׳‘׳™׳׳•׳× ׳©׳׳ ׳¡׳•׳× ׳׳”׳¡׳‘׳™׳¨ ׳׳× ׳”׳×׳•׳“׳¢׳” ג€” ׳-Global Workspace ׳•׳¢׳“ Integrated Information Theory.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳×׳•׳“׳¢׳”', '׳”׳‘׳¢׳™׳” ׳”׳§׳©׳” ג€” ׳׳”׳™ ׳—׳•׳•׳™׳” ׳¡׳•׳‘׳™׳™׳§׳˜׳™׳‘׳™׳×?', BrainConsciousness)}
          {gridItem('׳×׳™׳׳•׳¨׳™׳•׳× ׳×׳•׳“׳¢׳”', 'GWT, IIT, ORCH-OR ג€” ׳›׳ ׳”׳“׳’׳׳™׳.', BrainConsciousnessTheories)}
          {gridItem('Global Workspace', 'Baars ג€” ׳×׳™׳׳•׳¨׳™׳× ׳”׳‘׳׳” ׳”׳’׳׳•׳‘׳׳™׳×.', BrainGlobalWorkspace)}
          {gridItem('Integrated Information', 'Tononi ג€” Phi ׳•-consciousness as information integration.', BrainIntegratedInformation)}
          {gridItem('Higher-Order Thought', '׳×׳•׳“׳¢׳” = ׳׳—׳©׳‘׳” ׳¢׳ ׳׳—׳©׳‘׳”.', BrainHigherOrderThought)}
          {gridItem('Recurrent Processing', '׳×׳•׳“׳¢׳” ׳“׳•׳¨׳©׳× ׳׳©׳•׳‘ ׳—׳•׳–׳¨.', BrainRecurrentProcessing)}
        </div>
      </section>

      {/* FREE WILL & PHILOSOPHY */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳₪׳™׳׳•׳¡׳•׳₪׳™׳”</div>
          <h2 className="section-headline">׳—׳•׳₪׳© ׳”׳¨׳¦׳•׳ ׳•׳”׳–׳”׳•׳×</h2>
          <p className="section-lead">׳”׳©׳׳׳•׳× ׳”׳¢׳×׳™׳§׳•׳× ׳‘׳™׳•׳×׳¨ ג€” ׳¢׳›׳©׳™׳• ׳¢׳ ׳ ׳×׳•׳ ׳™׳ ׳׳—׳§׳¨׳™׳™׳.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳—׳•׳₪׳© ׳”׳¨׳¦׳•׳', 'Libet, Harris, compatibilism ג€” ׳”׳•׳•׳™׳›׳•׳—.', BrainFreeWillDebate)}
          {gridItem('׳₪׳ ׳₪׳¡׳™׳›׳™׳–׳', '׳”׳׳ ׳×׳•׳“׳¢׳” ׳§׳™׳™׳׳× ׳‘׳›׳ ׳“׳‘׳¨?', BrainPanpsychism)}
          {gridItem('׳×׳•׳“׳¢׳” ׳§׳•׳•׳ ׳˜׳™׳×', 'Penrose-Hameroff ORCH-OR ג€” ׳׳•׳“׳ ׳׳•׳—-׳§׳•׳•׳ ׳˜׳™.', BrainQuantumConsciousness)}
        </div>
      </section>

      {/* DREAMS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳—׳׳•׳׳•׳×</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳©׳—׳•׳׳</h2>
          <p className="section-lead">׳׳” ׳§׳•׳¨׳” ׳‘׳׳•׳— ׳‘׳–׳׳ ׳—׳׳•׳? ׳׳׳” ׳׳ ׳• ׳—׳•׳׳׳™׳? ׳•׳׳™׳ ׳׳©׳׳•׳˜ ׳‘׳—׳׳•׳׳•׳×?</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳—׳׳•׳׳•׳×', '׳׳” ׳”׳ ׳—׳׳•׳׳•׳× ׳•׳׳׳” ׳׳ ׳• ׳—׳•׳׳׳™׳?', BrainDreams)}
          {gridItem('׳×׳₪׳§׳•׳“׳™ ׳—׳׳•׳׳•׳×', 'Memory consolidation, problem solving, threat simulation.', BrainDreamFunctions)}
          {gridItem('׳׳ ׳’׳ ׳•׳ ׳™ ׳—׳׳•׳׳•׳×', 'REM, pons-geniculate-occipital spikes, activation-synthesis.', BrainDreamMechanisms)}
          {gridItem('׳—׳׳•׳׳•׳× ׳¦׳׳•׳׳™׳', 'Lucid dreaming ג€” ׳׳•׳“׳¢׳•׳× ׳‘׳×׳•׳ ׳”׳—׳׳•׳.', BrainLucidDreaming)}
          {gridItem('׳”׳™׳₪׳ ׳’׳•׳’׳™׳”', '׳”׳׳¢׳‘׳¨ ׳׳¢׳¨׳•׳× ׳׳©׳™׳ ׳” ג€” ׳”׳–׳™׳•׳×.', BrainHypnagogia)}
          {gridItem('׳“׳–׳³׳” ׳•׳•', '"׳›׳‘׳¨ ׳”׳™׳” ׳›׳׳" ג€” ׳ ׳•׳™׳¨׳•׳׳“׳¢.', BrainDejaVu)}
          {gridItem('׳“׳–׳³׳” ׳•׳• ג€” ׳₪׳™׳¨׳•׳˜', 'Hippocampal pattern completion.', BrainDejaVuNeuroscience)}
        </div>
      </section>

      {/* DEFAULT MODE */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¨׳©׳× ׳‘׳¨׳™׳¨׳× ׳׳—׳“׳</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳‘׳׳ ׳•׳—׳”</h2>
          <p className="section-lead">׳›׳©׳׳™׳ ׳ ׳¢׳•׳©׳” ׳›׳׳•׳ ג€” ׳”׳׳•׳— ׳¢׳•׳‘׳“ ׳”׳›׳™ ׳§׳©׳”. ׳’׳׳” ׳׳× ׳”-Default Mode Network.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('DMN', '׳”׳¨׳©׳× ׳”׳₪׳¢׳™׳׳” ׳›׳©׳׳™׳ ׳ ׳¢׳•׳©׳” ׳›׳׳•׳.', BrainDefaultModeNetwork)}
          {gridItem('DMN ג€” ׳×׳₪׳§׳•׳“׳™׳', 'Autobiographical memory, mind-wandering, self-reflection.', BrainDefaultModeFunctions)}
          {gridItem('DMN ג€” ׳₪׳™׳¨׳•׳˜', '׳׳‘׳ ׳”, ׳—׳™׳‘׳•׳¨׳™׳ ׳•׳׳—׳׳•׳×.', BrainDefaultModeDetailed)}
        </div>
      </section>

      {/* NEURO-ETHICS & APPLICATIONS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳ ׳•׳™׳¨׳•-׳׳×׳™׳§׳”</div>
          <h2 className="section-headline">׳›׳©׳”׳׳•׳— ׳₪׳•׳’׳© ׳׳× ׳”׳—׳‘׳¨׳”</h2>
          <p className="section-lead">׳׳×׳™׳§׳”, ׳׳©׳₪׳˜, ׳›׳׳›׳׳”, ׳©׳™׳•׳•׳§ ג€” ׳׳” ׳§׳•׳¨׳” ׳›׳©׳”׳ ׳•׳™׳¨׳•׳׳“׳¢ ׳₪׳•׳’׳© ׳׳× ׳”׳¢׳•׳׳ ׳”׳׳׳™׳×׳™.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳ ׳•׳™׳¨׳•׳׳×׳™׳§׳”', 'Enhancement, privacy, identity ג€” ׳”׳©׳׳׳•׳×.', BrainNeuroethics)}
          {gridItem('׳ ׳•׳™׳¨׳•-׳›׳׳›׳׳”', '׳׳™׳ ׳”׳׳•׳— ׳§׳•׳‘׳¢ ׳”׳—׳׳˜׳•׳× ׳›׳׳›׳׳™׳•׳×.', BrainNeuroeconomics)}
          {gridItem('׳ ׳•׳™׳¨׳•-׳©׳™׳•׳•׳§', 'fMRI ׳‘׳׳“׳¢׳™ ׳”׳₪׳¨׳¡׳•׳.', BrainNeuromarketing)}
          {gridItem('׳ ׳•׳™׳¨׳•-׳׳©׳₪׳˜', 'Evidence from the brain in court.', BrainNeurolaw)}
          {gridItem('׳׳×׳™׳§׳× AI', 'Neural networks, consciousness, responsibility.', BrainAIEthics)}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳“׳™׳׳׳•׳×</div>
          <h2 className="section-headline">8 ׳“׳™׳׳׳•׳× ׳ ׳•׳™׳¨׳•׳׳×׳™׳•׳× ׳׳¨׳×׳§׳•׳×</h2>
          <p className="section-lead">Brain privacy, cognitive enhancement, Neuralink, AI decoding, psychedelics, memory manipulation ׳•׳¢׳•׳“.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <BrainNeuroethicsDilemmas />
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¨׳©׳×׳•׳×</div>
          <h2 className="section-headline">׳¨׳©׳× ׳”׳׳¦׳‘ ׳”׳׳•׳’׳“׳¨ (DMN) ג€” ׳₪׳™׳¨׳•׳˜ ׳׳׳</h2>
          <p className="section-lead">6 ׳׳–׳•׳¨׳™׳, 6 ׳₪׳•׳ ׳§׳¦׳™׳•׳×, ׳•׳”׳§׳©׳¨ ׳׳”׳₪׳¨׳¢׳•׳× ג€” ׳”׳׳•׳— ׳©׳₪׳¢׳™׳ ׳›׳©׳׳×׳” ׳׳ ׳¢׳•׳©׳” ׳›׳׳•׳.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <BrainDefaultModeNetworkDetailed />
        </div>
      </section>

      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>׳¨׳•׳¦׳” ׳׳—׳§׳•׳¨ ׳¢׳•׳“?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24, maxWidth: 500, margin: '0 auto 24px' }}>
          ׳”׳›׳ ׳¡ ׳׳׳˜׳׳¡ ׳”׳׳•׳— ג€” ׳׳–׳•׳¨׳™׳, ׳×׳׳™׳, ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳ ׳•׳¢׳•׳“.
        </p>
        <Link to="/atlas" className="hero-cta">׳׳׳˜׳׳¡ ׳”׳׳•׳— ג</Link>
      </section>
    </div>
  )
}

export default BrainConsciousnessPage
