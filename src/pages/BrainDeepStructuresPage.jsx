import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import BrainSubstantiaNigra from '../components/BrainSubstantiaNigra'
import BrainLocusCoeruleus from '../components/BrainLocusCoeruleus'
import BrainVentralTegmentalArea from '../components/BrainVentralTegmentalArea'
import BrainHabenula from '../components/BrainHabenula'
import BrainDentateGyrus from '../components/BrainDentateGyrus'
import BrainBasalGanglia from '../components/BrainBasalGanglia'
import BrainBasalGangliaDetailed from '../components/BrainBasalGangliaDetailed'
import BrainThalamus from '../components/BrainThalamus'
import BrainThalamusFunctions from '../components/BrainThalamusFunctions'
import BrainHypothalamus from '../components/BrainHypothalamus'
import BrainHypothalamusFunctions from '../components/BrainHypothalamusFunctions'
import BrainAmygdalaRole from '../components/BrainAmygdalaRole'
import BrainHippocampusRole from '../components/BrainHippocampusRole'
import BrainCerebellumDetailed from '../components/BrainCerebellumDetailed'
import BrainCerebellumFunctions from '../components/BrainCerebellumFunctions'
import BrainBrainstem from '../components/BrainBrainstem'
import BrainBrainstemFunctions from '../components/BrainBrainstemFunctions'
import BrainPinealGland from '../components/BrainPinealGland'
import BrainPinealDetailed from '../components/BrainPinealDetailed'
import BrainPituitaryGland from '../components/BrainPituitaryGland'
import BrainCaudateNucleus from '../components/BrainCaudateNucleus'
import BrainPutamen from '../components/BrainPutamen'
import BrainGlobusPallidus from '../components/BrainGlobusPallidus'
import BrainInternalCapsule from '../components/BrainInternalCapsule'
import BrainOpticChiasm from '../components/BrainOpticChiasm'
import NeuralBackground from '../components/NeuralBackground'
import TiltCard from '../components/TiltCard'
import GlowText from '../components/GlowText'

function BrainDeepStructuresPage() {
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

        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳׳ ׳˜׳•׳׳™׳” ׳׳•׳—׳™׳×</div>
        <GlowText text="׳׳‘׳ ׳™׳ ׳¢׳׳•׳§׳™׳" style={{ position: 'relative', zIndex: 2, fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }} />
        <h1 style={{ position: 'relative', zIndex: 2 }}><strong className="shimmer-text neon-glow">׳‘׳׳•׳—</strong></h1>
        <p className="hero-subtitle" style={{ maxWidth: 560, position: 'relative', zIndex: 2 }}>
          ׳׳”׳—׳•׳׳¨׳” ׳”׳©׳—׳•׳¨׳” ׳•׳¢׳“ ׳”׳”׳™׳₪׳•׳×׳׳׳•׳¡ ג€” ׳’׳׳” ׳׳× ׳”׳׳‘׳ ׳™׳ ׳”׳¢׳׳•׳§׳™׳ ׳©׳׳₪׳¢׳™׳׳™׳ ׳׳× ׳›׳ ׳׳” ׳©׳׳×׳” ׳¢׳•׳©׳”, ׳׳¨׳’׳™׳© ׳•׳—׳•׳©׳‘.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24 }}>
          <Link to="/atlas" className="hero-cta">׳׳׳˜׳׳¡ ׳”׳׳•׳— ג</Link>
        </div>
      </section>

      {/* DOPAMINE & REWARD */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳“׳•׳₪׳׳™׳ ׳•׳×׳’׳׳•׳</div>
          <h2 className="section-headline">׳׳§׳•׳¨׳•׳× ׳”׳׳¡׳׳•׳ ׳”׳׳–׳•׳׳™׳ ׳‘׳™</h2>
          <p className="section-lead">׳”׳׳‘׳ ׳™׳ ׳©׳׳™׳™׳¦׳¨׳™׳ ׳׳× ׳”׳“׳•׳₪׳׳™׳ ׳©׳׳ ׳™׳¢ ׳׳•׳˜׳™׳‘׳¦׳™׳”, ׳”׳ ׳׳” ׳•׳׳׳™׳“׳”.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳”׳—׳•׳׳¨׳” ׳”׳©׳—׳•׳¨׳”', '׳׳§׳•׳¨ ׳”׳“׳•׳₪׳׳™׳ ג€” ׳׳₪׳×׳— ׳׳×׳ ׳•׳¢׳”.', BrainSubstantiaNigra)}
          {gridItem('VTA', '׳׳§׳•׳¨ ׳”׳“׳•׳₪׳׳™׳ ׳©׳ ׳”׳×׳’׳׳•׳.', BrainVentralTegmentalArea)}
          {gridItem('׳”׳‘׳ ׳•׳׳”', '׳”׳׳×׳’ ׳©׳׳™׳׳™ ׳©׳ ׳×׳’׳׳•׳.', BrainHabenula)}
          {gridItem('׳‘׳–׳ ׳’׳ ׳’׳׳™׳”', '׳׳•׳׳׳•׳× ׳×׳ ׳•׳¢׳” ׳•׳×׳’׳׳•׳.', BrainBasalGanglia)}
          {gridItem('׳‘׳–׳ ׳’׳ ׳’׳׳™׳” ג€” ׳₪׳™׳¨׳•׳˜', '׳׳ ׳˜׳•׳׳™׳” ׳•׳₪׳™׳–׳™׳•׳׳•׳’׳™׳” ׳׳₪׳•׳¨׳˜׳×.', BrainBasalGangliaDetailed)}
        </div>
      </section>

      {/* BASAL GANGLIA NUCLEI */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳’׳¨׳¢׳™׳ ׳™ ׳”׳‘׳–׳ ׳’׳ ׳’׳׳™׳”</div>
          <h2 className="section-headline">׳”׳׳‘׳ ׳™׳ ׳”׳₪׳ ׳™׳׳™׳™׳ ׳©׳ ׳”׳‘׳–׳ ׳’׳ ׳’׳׳™׳”</h2>
          <p className="section-lead">׳’׳¨׳¢׳™׳ ׳”׳–׳ ׳‘, ׳”-Putamen, ׳”-Globus Pallidus ׳•׳”׳›׳₪׳¡׳•׳׳” ׳”׳₪׳ ׳™׳׳™׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳’׳¨׳¢׳™׳ ׳”׳–׳ ׳‘', '׳׳׳™׳“׳”, ׳§׳•׳’׳ ׳™׳¦׳™׳”, ׳×׳’׳׳•׳ ג€” ׳׳•׳׳׳•׳× ׳׳•׳—׳™׳•׳×.', BrainCaudateNucleus)}
          {gridItem('׳₪׳•׳˜׳׳׳', '׳×׳ ׳•׳¢׳” ׳•׳׳׳™׳“׳× ׳”׳¨׳’׳׳™׳ ג€” input ׳׳§׳׳™׳₪׳× ׳׳•׳—.', BrainPutamen)}
          {gridItem('׳’׳׳•׳‘׳•׳¡ ׳₪׳׳™׳“׳•׳¡', 'output ׳¨׳׳©׳™ ג€” ׳×׳™׳׳•׳ ׳×׳ ׳•׳¢׳”.', BrainGlobusPallidus)}
          {gridItem('׳”׳›׳₪׳¡׳•׳׳” ׳”׳₪׳ ׳™׳׳™׳×', '׳©׳¢׳¨ ׳׳¨׳›׳–׳™ ג€” ׳׳•׳×׳•׳× ׳׳•׳˜׳•׳¨׳™׳™׳ ׳•׳×׳—׳•׳©׳×׳™׳™׳.', BrainInternalCapsule)}
        </div>
      </section>

      {/* AROUSAL & STRESS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳¢׳¨׳ ׳•׳× ׳•׳׳—׳¥</div>
          <h2 className="section-headline">׳׳¢׳¨׳›׳•׳× ׳”׳¢׳¨׳ ׳•׳× ׳•׳”׳×׳’׳•׳‘׳” ׳׳¡׳˜׳¨׳¡</h2>
          <p className="section-lead">׳”׳׳‘׳ ׳™׳ ׳©׳§׳•׳‘׳¢׳™׳ ׳׳ ׳׳×׳” ׳¢׳¨ ׳•׳׳׳•׳§׳“, ׳׳• ׳¢׳™׳™׳£ ׳•׳׳—׳•׳¥.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳”׳׳§׳•׳ ׳”׳›׳—׳•׳', '׳׳§׳•׳¨ ׳”׳ ׳•׳¨׳׳₪׳™׳ ׳₪׳¨׳™׳ ג€” ׳׳₪׳×׳— ׳׳¢׳¨׳ ׳•׳×.', BrainLocusCoeruleus)}
          {gridItem('׳”׳×׳׳׳•׳¡', '׳©׳¢׳¨ ׳”׳—׳•׳©׳™׳ ׳©׳ ׳”׳׳•׳—.', BrainThalamus)}
          {gridItem('׳”׳×׳׳׳•׳¡ ג€” ׳×׳₪׳§׳•׳“׳™׳', '׳׳׳¡׳¨, ׳§׳©׳‘ ׳•׳×׳™׳׳•׳.', BrainThalamusFunctions)}
          {gridItem('׳”׳”׳™׳₪׳•׳×׳׳׳•׳¡', '׳׳¨׳›׳– ׳”׳‘׳§׳¨׳” ׳”׳•׳¨׳׳•׳ ׳׳™.', BrainHypothalamus)}
          {gridItem('׳”׳”׳™׳₪׳•׳×׳׳׳•׳¡ ג€” ׳×׳₪׳§׳•׳“׳™׳', '׳¨׳¢׳‘, ׳¦׳׳, ׳©׳™׳ ׳”, ׳˜׳׳₪׳¨׳˜׳•׳¨׳”.', BrainHypothalamusFunctions)}
          {gridItem('׳¦׳™׳׳–׳׳” ׳¢׳™׳ ׳™׳×', '׳¦׳•׳׳× ׳¢׳¦׳‘׳™ ג€” ׳׳™׳“׳¢ ׳—׳–׳•׳×׳™ ׳׳©׳ ׳™ ׳”׳¢׳™׳ ׳™׳™׳.', BrainOpticChiasm)}
        </div>
      </section>

      {/* MEMORY & EMOTION */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳–׳™׳›׳¨׳•׳ ׳•׳¨׳’׳©</div>
          <h2 className="section-headline">׳”׳׳™׳׳‘׳™׳§׳” ׳•׳”׳™׳₪׳•׳§׳׳₪׳•׳¡</h2>
          <p className="section-lead">׳”׳׳‘׳ ׳™׳ ׳©׳׳׳—׳¡׳ ׳™׳ ׳–׳™׳›׳¨׳•׳ ׳•׳× ׳•׳׳¢׳‘׳“׳™׳ ׳¨׳’׳©׳•׳×.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', '׳׳₪׳×׳— ׳׳–׳™׳›׳¨׳•׳ ׳•׳ ׳™׳•׳•׳˜ ׳׳¨׳—׳‘׳™.', BrainHippocampusRole)}
          {gridItem('׳”׳’׳¨׳¢׳™׳ ׳”׳©׳™׳ ׳™', '׳©׳¢׳¨ ׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ג€” ׳ ׳•׳™׳¨׳•׳’׳ ׳–׳”.', BrainDentateGyrus)}
          {gridItem('׳”׳׳׳™׳’׳“׳׳”', '׳׳¨׳›׳– ׳”׳₪׳—׳“ ׳•׳”׳¨׳’׳©׳•׳×.', BrainAmygdalaRole)}
        </div>
      </section>

      {/* CEREBELLUM & BRAINSTEM */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳•׳— ׳§׳˜׳ ׳•׳’׳–׳¢</div>
          <h2 className="section-headline">׳×׳™׳׳•׳, ׳‘׳§׳¨׳” ׳•׳₪׳§׳•׳“׳•׳× ׳—׳™׳•׳ ׳™׳•׳×</h2>
          <p className="section-lead">׳”׳׳‘׳ ׳™׳ ׳©׳©׳•׳׳¨׳™׳ ׳¢׳׳™׳ ׳‘׳—׳™׳™׳ ׳•׳׳‘׳¦׳¢׳™׳ ׳›׳ ׳×׳ ׳•׳¢׳”.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳׳•׳— ׳§׳˜׳‘ ג€” ׳₪׳™׳¨׳•׳˜', '׳׳ ׳˜׳•׳׳™׳” ׳•׳×׳₪׳§׳•׳“׳™׳ ׳׳•׳¨׳—׳‘׳™׳.', BrainCerebellumDetailed)}
          {gridItem('׳׳•׳— ׳§׳˜׳‘ ג€” ׳×׳₪׳§׳•׳“׳™׳', '׳×׳™׳׳•׳, ׳׳™׳–׳•׳ ׳•׳©׳₪׳”.', BrainCerebellumFunctions)}
          {gridItem('׳’׳–׳¢ ׳”׳׳•׳—', '׳”׳׳‘׳ ׳” ׳”׳׳—׳‘׳¨ ׳’׳•׳£ ׳•׳׳•׳—.', BrainBrainstem)}
          {gridItem('׳’׳–׳¢ ׳”׳׳•׳— ג€” ׳×׳₪׳§׳•׳“׳™׳', '׳ ׳©׳™׳׳”, ׳“׳•׳₪׳§, ׳¢׳¨׳ ׳•׳×.', BrainBrainstemFunctions)}
        </div>
      </section>

      {/* GLANDS */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳‘׳׳•׳˜׳•׳×</div>
          <h2 className="section-headline">׳‘׳׳•׳˜׳•׳× ׳”׳׳•׳— ׳•׳”׳•׳¨׳׳•׳ ׳™׳</h2>
          <p className="section-lead">׳”׳‘׳׳•׳˜׳•׳× ׳”׳§׳˜׳ ׳•׳× ׳©׳©׳•׳׳˜׳•׳× ׳‘׳’׳•׳£ ׳›׳•׳׳•.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto 40px' }}>
          {gridItem('׳‘׳׳•׳˜׳× ׳”׳׳¦׳˜׳¨׳•׳‘׳', '׳׳׳˜׳•׳ ׳™׳ ׳•׳׳—׳–׳•׳¨ ׳©׳™׳ ׳”.', BrainPinealGland)}
          {gridItem('׳‘׳׳•׳˜׳× ׳”׳׳¦׳˜׳¨׳•׳‘׳ ג€” ׳₪׳™׳¨׳•׳˜', '׳₪׳™׳–׳™׳•׳׳•׳’׳™׳” ׳•׳×׳₪׳§׳•׳“׳™׳.', BrainPinealDetailed)}
          {gridItem('׳‘׳׳•׳˜׳× ׳™׳•׳×׳¨׳× ׳”׳׳•׳—', '׳©׳׳™׳˜׳” ׳”׳•׳¨׳׳•׳ ׳׳™׳× ׳¢׳ ׳”׳’׳•׳£.', BrainPituitaryGland)}
        </div>
      </section>

      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>׳¨׳•׳¦׳” ׳׳—׳§׳•׳¨ ׳¢׳•׳“?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24, maxWidth: 500, margin: '0 auto 24px' }}>
          ׳”׳›׳ ׳¡ ׳׳׳˜׳׳¡ ׳”׳׳•׳— ׳”׳׳§׳™׳£ ג€” ׳׳–׳•׳¨׳™׳, ׳×׳׳™׳, ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳•׳¨׳™׳ ׳•׳¢׳•׳“.
        </p>
        <Link to="/atlas" className="hero-cta">׳׳׳˜׳׳¡ ׳”׳׳•׳— ג</Link>
      </section>
    </div>
  )
}

export default BrainDeepStructuresPage
