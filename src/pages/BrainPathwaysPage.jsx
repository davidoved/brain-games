import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import BrainNetwork from '../components/BrainNetwork'
import NeuralBackground from '../components/NeuralBackground'
import BrainCorticospinalTract from '../components/BrainCorticospinalTract'
import BrainSpinothalamicTract from '../components/BrainSpinothalamicTract'
import BrainDorsalColumn from '../components/BrainDorsalColumn'
import BrainOpticRadiation from '../components/BrainOpticRadiation'
import BrainRubrospinalTract from '../components/BrainRubrospinalTract'
import BrainCorticobulbarTract from '../components/BrainCorticobulbarTract'
import BrainInternalCapsule from '../components/BrainInternalCapsule'
import BrainCorpusCallosum from '../components/BrainCorpusCallosum'
import BrainAnteriorCommissure from '../components/BrainAnteriorCommissure'
import BrainFornix from '../components/BrainFornix'
import BrainOpticChiasm from '../components/BrainOpticChiasm'
import BrainVisualPathway from '../components/BrainVisualPathway'
import BrainAuditoryPathway from '../components/BrainAuditoryPathway'
import BrainPainPathway from '../components/BrainPainPathway'
import BrainOlfactoryPathway from '../components/BrainOlfactoryPathway'
import BrainSensoryPathways from '../components/BrainSensoryPathways'

const PATHWAY_SECTIONS = [
  { id: 'motor', label: '׳׳¡׳׳•׳׳™׳ ׳׳•׳˜׳•׳¨׳™׳™׳', icon: 'נ‹ן¸' },
  { id: 'sensory', label: '׳׳¡׳׳•׳׳™׳ ׳—׳™׳©׳×׳™׳™׳', icon: 'נ‘ן¸' },
  { id: 'commissural', label: '׳׳¡׳׳•׳׳™׳ ׳§׳•׳׳™׳¡׳•׳¨׳׳™׳™׳', icon: 'נ”—' },
  { id: 'limbic', label: '׳׳¡׳׳•׳׳™׳ ׳׳™׳׳‘׳™׳™׳', icon: 'נ’—' },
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

export default function BrainPathwaysPage() {
  const [activeSection, setActiveSection] = useState('motor')

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setActiveSection(id)
  }

  return (
    <div>
      <NeuralBackground />
      <section className="hero" style={{ minHeight: '50vh', padding: '140px 24px 60px', position: 'relative', overflow: 'hidden' }}>
        <BrainNetwork />
        <div className="aurora-bg" />
        <div className="floating-orb orb-1" />
        <div className="floating-orb orb-2" />
        <div className="section-label" style={{ position: 'relative', zIndex: 2 }}>׳׳ ׳˜׳•׳׳™׳” ׳׳•׳—׳™׳×</div>
        <h1 style={{ position: 'relative', zIndex: 2 }}>׳׳¡׳׳•׳׳™ ׳—׳•׳׳¨׳” ׳׳‘׳ ׳”<br/><strong className="shimmer-text neon-glow">׳•׳”׳¢׳‘׳¨׳× ׳׳™׳“׳¢ ׳‘׳׳•׳—</strong></h1>
        <p className="hero-subtitle" style={{ maxWidth: 640, position: 'relative', zIndex: 2 }}>
          ׳”׳׳•׳— ׳׳›׳™׳ ׳׳׳₪׳™ ׳׳¡׳׳•׳׳™׳ ׳׳‘׳ ׳™׳ ׳”׳׳—׳‘׳¨׳™׳ ׳‘׳™׳ ׳׳–׳•׳¨׳™׳ ג€” ׳׳׳¡׳׳•׳׳™׳ ׳׳•׳˜׳•׳¨׳™׳™׳ ׳•׳¢׳“ ׳—׳™׳©׳×׳™׳™׳, ׳§׳•׳׳™׳¡׳•׳¨׳׳™׳™׳ ׳•׳׳™׳׳‘׳™׳™׳.
        </p>
        <div style={{ position: 'relative', zIndex: 2, marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/encyclopedia" className="hero-cta">׳׳׳ ׳¦׳™׳§׳׳•׳₪׳“׳™׳” ג</Link>
          <Link to="/atlas" className="hero-cta" style={{ background: 'transparent', border: '1px solid var(--primary)' }}>׳׳׳˜׳׳¡ ג</Link>
        </div>
      </section>

      <nav style={{
        position: 'sticky', top: 80, zIndex: 50,
        background: 'rgba(10,10,20,0.88)', backdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border)', padding: '10px 16px',
        display: 'flex', gap: 6, overflowX: 'auto', scrollbarWidth: 'none'
      }}>
        {PATHWAY_SECTIONS.map(s => (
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

      <Section id="motor" label="׳׳¡׳׳•׳׳™׳ ׳׳•׳˜׳•׳¨׳™׳™׳" icon="נ‹ן¸">
        <p className="section-lead" style={{ textAlign: 'center', marginBottom: 40 }}>
          ׳׳¡׳׳•׳׳™׳ ׳™׳•׳¨׳“׳™׳ ׳׳©׳׳™׳˜׳™׳ ׳‘׳×׳ ׳•׳¢׳” ׳¨׳¦׳•׳ ׳™׳× ג€” ׳׳”׳§׳׳™׳₪׳” ׳”׳׳•׳˜׳•׳¨׳™׳× ׳“׳¨׳ ׳’׳–׳¢ ׳”׳׳•׳— ׳׳ ׳—׳•׳˜ ׳”׳©׳“׳¨׳” ׳•׳”׳©׳¨׳™׳¨׳™׳.
        </p>
        <CardGrid>
          <BrainCorticospinalTract />
          <BrainCorticobulbarTract />
          <BrainRubrospinalTract />
          <BrainInternalCapsule />
        </CardGrid>
      </Section>

      <Section id="sensory" label="׳׳¡׳׳•׳׳™׳ ׳—׳™׳©׳×׳™׳™׳" icon="נ‘ן¸">
        <p className="section-lead" style={{ textAlign: 'center', marginBottom: 40 }}>
          ׳׳¡׳׳•׳׳™׳ ׳¢׳•׳׳™׳ ׳׳¢׳‘׳™׳¨׳™׳ ׳׳™׳“׳¢ ׳—׳•׳©׳™ ג€” ׳׳›׳׳‘ ׳•׳˜׳׳₪׳¨׳˜׳•׳¨׳” ׳•׳¢׳“ ׳׳’׳¢ ׳¢׳“׳™׳, ׳¨׳׳™׳™׳”, ׳©׳׳™׳¢׳” ׳•׳¨׳™׳—.
        </p>
        <CardGrid>
          <BrainSpinothalamicTract />
          <BrainDorsalColumn />
          <BrainOpticRadiation />
          <BrainVisualPathway />
          <BrainAuditoryPathway />
          <BrainPainPathway />
          <BrainOlfactoryPathway />
          <BrainSensoryPathways />
        </CardGrid>
      </Section>

      <Section id="commissural" label="׳׳¡׳׳•׳׳™׳ ׳§׳•׳׳™׳¡׳•׳¨׳׳™׳™׳" icon="נ”—">
        <p className="section-lead" style={{ textAlign: 'center', marginBottom: 40 }}>
          ׳¡׳™׳‘׳™ ׳—׳™׳‘׳•׳¨ ׳‘׳™׳ ׳”׳׳™׳¡׳₪׳™׳¨׳•׳× ׳”׳™׳׳ ׳™׳× ׳•׳”׳©׳׳׳׳™׳× ג€” ׳׳׳₪׳©׳¨׳™׳ ׳×׳™׳׳•׳, ׳”׳¢׳‘׳¨׳× ׳׳™׳“׳¢ ׳•׳¢׳™׳‘׳•׳“ ׳׳©׳•׳׳‘.
        </p>
        <CardGrid>
          <BrainCorpusCallosum />
          <BrainAnteriorCommissure />
          <BrainOpticChiasm />
        </CardGrid>
      </Section>

      <Section id="limbic" label="׳׳¡׳׳•׳׳™׳ ׳׳™׳׳‘׳™׳™׳" icon="נ’—">
        <p className="section-lead" style={{ textAlign: 'center', marginBottom: 40 }}>
          ׳׳¡׳׳•׳׳™׳ ׳”׳׳—׳‘׳¨׳™׳ ׳׳× ׳”׳׳¢׳¨׳›׳× ׳”׳׳™׳׳‘׳™׳× ג€” ׳”׳™׳₪׳•׳§׳׳₪׳•׳¡, ׳׳׳™׳’׳“׳׳”, ׳”׳™׳₪׳•׳×׳׳׳•׳¡ ׳•׳§׳׳™׳₪׳” ׳§׳“׳-׳׳¦׳—׳™׳×.
        </p>
        <CardGrid>
          <BrainFornix />
        </CardGrid>
      </Section>

      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>׳¨׳•׳¦׳” ׳׳—׳§׳•׳¨ ׳׳× ׳”׳׳–׳•׳¨׳™׳ ׳¢׳¦׳׳?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24, maxWidth: 500, margin: '0 auto 24px' }}>
          ׳”׳׳ ׳¦׳™׳§׳׳•׳₪׳“׳™׳” ׳”׳׳•׳—׳™׳× ׳׳›׳™׳׳” 100+ ׳׳–׳•׳¨׳™׳, ׳׳¡׳׳•׳׳™׳ ׳•׳×׳׳™׳ ג€” ׳”׳›׳ ׳‘׳׳§׳•׳ ׳׳—׳“.
        </p>
        <Link to="/encyclopedia" className="hero-cta hero-cta-large glow-pulse">׳׳׳ ׳¦׳™׳§׳׳•׳₪׳“׳™׳” נ“–</Link>
      </section>
    </div>
  )
}
