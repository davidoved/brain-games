import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import NeuralBackground from '../components/NeuralBackground'

function AnimatedCounter({ end, duration = 2000, suffix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        let start = 0
        const step = (timestamp) => {
          if (!start) start = timestamp
          const progress = Math.min((timestamp - start) / duration, 1)
          setCount(Math.floor(progress * end))
          if (progress < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
        observer.disconnect()
      }
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [end, duration])

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>
}

const STATS = [
  { value: 86000000000, suffix: '', label: '׳ ׳•׳™׳¨׳•׳ ׳™׳', desc: '׳‘׳׳׳•׳¦׳¢ ׳‘׳׳•׳— ׳׳ ׳•׳©׳™', icon: 'נ§ ' },
  { value: 100000000000000, suffix: '', label: '׳¡׳™׳ ׳₪׳¡׳•׳×', desc: '׳—׳™׳‘׳•׳¨׳™׳ ׳‘׳™׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳', icon: 'נ”—' },
  { value: 150000, suffix: ' ׳§"׳', label: 'axons', desc: '׳׳•׳¨׳ ׳›׳ ׳”׳¡׳™׳‘׳™׳ ׳™׳—׳“', icon: 'נ§µ' },
  { value: 20, suffix: '', label: '׳•׳•׳׳˜', desc: '׳₪׳•׳˜׳ ׳¦׳™׳׳ ׳—׳©׳׳׳™ ׳©׳ ׳ ׳•׳™׳¨׳•׳', icon: 'ג¡' },
  { value: 100, suffix: ' ׳׳˜׳¨/׳©׳ ', label: '׳׳”׳™׳¨׳•׳× ׳׳•׳×', desc: '׳”׳׳”׳™׳¨׳•׳× ׳©׳‘׳” ׳ ׳¢ ׳׳•׳× ׳¢׳¦׳‘׳™', icon: 'נ€' },
  { value: 1000, suffix: ' ׳₪׳¢׳•׳׳•׳×/׳©׳ ', label: '׳§׳¦׳‘ ׳™׳¨׳™', desc: '׳₪׳•׳˜׳ ׳¦׳™׳׳׳™ ׳₪׳¢׳•׳׳” ׳׳§׳¡׳™׳׳׳™', icon: 'נ”¥' },
  { value: 20, suffix: '%', label: '׳¦׳¨׳™׳›׳× ׳׳ ׳¨׳’׳™׳”', desc: '׳׳”׳׳ ׳¨׳’׳™׳” ׳”׳›׳•׳׳׳× ׳©׳ ׳”׳’׳•׳£', icon: 'נ”‹' },
  { value: 2, suffix: '%', label: '׳׳¡׳× ׳”׳׳•׳—', desc: '׳׳׳©׳§׳ ׳”׳’׳•׳£ ׳”׳›׳•׳׳', icon: 'ג–ן¸' },
  { value: 1500, suffix: ' ׳’׳¨׳', label: '׳׳©׳§׳ ׳׳•׳—', desc: '׳‘׳׳׳•׳¦׳¢ ׳׳¦׳ ׳’׳‘׳¨׳™׳', icon: 'נ‹ן¸' },
  { value: 1300, suffix: ' ׳’׳¨׳', label: '׳׳©׳§׳ ׳׳•׳— ׳ ׳©׳™', desc: '׳‘׳׳׳•׳¦׳¢ ׳׳¦׳ ׳ ׳©׳™׳', icon: 'ג–ן¸' },
  { value: 86, suffix: ' ׳׳™׳׳™׳׳¨׳“', label: '׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳’׳׳™׳׳׳™׳™׳', desc: '׳×׳׳™ ׳×׳׳™׳›׳” ׳‘׳׳•׳—', icon: 'נ›¡ן¸' },
  { value: 2500000, suffix: ' ׳’׳™׳’׳”׳‘׳™׳™׳˜', label: '׳§׳™׳‘׳•׳׳× ׳׳—׳¡׳•׳', desc: '׳׳•׳׳“׳ ׳©׳ ׳§׳™׳‘׳•׳׳× ׳”׳–׳™׳›׳¨׳•׳', icon: 'נ’¾' },
]

const COMPARISONS = [
  { feature: '׳ ׳•׳™׳¨׳•׳ ׳™׳', human: '86 ׳׳™׳׳™׳׳¨׳“', dolphin: '5.8 ׳׳™׳׳™׳׳¨׳“', elephant: '257 ׳׳™׳׳™׳׳¨׳“', ant: '250,000', unit: '׳ ׳•׳™׳¨׳•׳ ׳™׳' },
  { feature: '׳׳¡׳× ׳׳•׳—', human: '1,400', dolphin: '1,600', elephant: '5,000', ant: '0.0003', unit: '׳’׳¨׳' },
  { feature: '׳׳•׳—/׳’׳•׳£', human: '2.1%', dolphin: '0.9%', elephant: '0.1%', ant: '15%', unit: '%' },
  { feature: '׳§׳׳™׳₪׳”', human: '16 ׳׳™׳׳™׳׳¨׳“', dolphin: '2 ׳׳™׳׳™׳׳¨׳“', elephant: '5.6 ׳׳™׳׳™׳׳¨׳“', ant: 'ג€”', unit: '׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳§׳׳™׳₪׳”' },
]

const FACTS = [
  { icon: 'ג¡', fact: '׳”׳׳•׳— ׳׳™׳™׳¦׳¨ 20 ׳•׳•׳׳˜ ג€” ׳׳¡׳₪׳™׳§ ׳׳”׳“׳׳™׳§ ׳ ׳•׳¨׳” LED.' },
  { icon: 'נ§ ', fact: '׳׳ ׳”׳™׳™׳× ׳׳¡׳“׳¨ ׳׳× ׳›׳ axons ׳‘׳©׳•׳¨׳” ג€” ׳”׳ ׳”׳™׳• ׳׳§׳™׳₪׳™׳ ׳׳× ׳›׳“׳•׳¨ ׳”׳׳¨׳¥ 4 ׳₪׳¢׳׳™׳.' },
  { icon: 'נ’₪', fact: '׳”׳׳•׳— ׳¦׳•׳¨׳ 20% ׳׳”׳׳ ׳¨׳’׳™׳” ׳©׳ ׳”׳’׳•׳£ ׳׳ ׳”׳•׳ ׳¨׳§ 2% ׳׳׳©׳§׳׳•.' },
  { icon: 'נ”„', fact: '׳›׳ ׳©׳¢׳” ׳׳×׳™׳ ׳›-1,000 ׳ ׳•׳™׳¨׳•׳ ׳™׳ ג€” ׳׳ ׳ ׳•׳™׳¨׳•׳’׳ ׳–׳” ׳׳™׳™׳¦׳¨׳× ׳—׳“׳©׳™׳ ׳‘׳”׳™׳₪׳•׳§׳׳₪׳•׳¡.' },
  { icon: 'נ§µ', fact: '׳¡׳ ׳›׳ ׳”׳¡׳™׳ ׳₪׳¡׳•׳× ׳‘׳׳•׳— ג€” ׳™׳•׳×׳¨ ׳׳›׳•׳›׳‘׳™׳ ׳‘׳’׳׳§׳¡׳™׳” ׳©׳׳ ׳• (100 ׳˜׳¨׳™׳׳™׳•׳ vs 100-400 ׳׳™׳׳™׳׳¨׳“).' },
  { icon: 'ג¡', fact: '׳”׳׳•׳× ׳”׳¢׳¦׳‘׳™ ׳¢׳•׳‘׳¨ 100 ׳׳˜׳¨/׳©׳  ג€” ׳׳™׳˜׳™ ׳׳׳—׳©׳‘, ׳׳ ׳¢׳•׳©׳” 1,000 ׳₪׳¢׳•׳׳•׳× ׳‘׳׳§׳‘׳™׳.' },
  { icon: 'נ›¡ן¸', fact: '׳™׳© 86 ׳׳™׳׳™׳׳¨׳“ ׳×׳׳™ ׳×׳׳™׳›׳” (׳’׳׳™׳׳׳™׳™׳) ג€” ׳™׳•׳×׳¨ ׳׳”׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳¢׳¦׳׳.' },
  { icon: 'נ’¾', fact: '׳§׳™׳‘׳•׳׳× ׳”׳–׳™׳›׳¨׳•׳ ׳׳•׳¢׳¨׳›׳× ׳‘-2.5 ׳₪׳˜׳”׳‘׳™׳™׳˜ ג€” ׳©׳•׳•׳” ׳¢׳¨׳ ׳-3 ׳׳™׳׳™׳•׳ ׳©׳¢׳•׳× ׳˜׳׳•׳•׳™׳–׳™׳”.' },
  { icon: 'נ”¥', fact: '׳ ׳•׳™׳¨׳•׳ ׳™׳—׳™׳“ ׳™׳›׳•׳ ׳׳—׳‘׳¨ ׳׳¢׳“ 10,000 ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳׳—׳¨׳™׳.' },
  { icon: 'נ§¬', fact: '׳”׳’׳ ׳•׳ ׳”׳׳ ׳•׳©׳™ ׳׳›׳™׳ 20,000-25,000 ׳’׳ ׳™׳ ג€” ׳׳ ׳¨׳§ ׳—׳׳§ ׳§׳˜׳ ׳׳™׳•׳¢׳“ ׳׳׳•׳—.' },
]

export default function BrainStatisticsPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div>
      <NeuralBackground />
      <section className="hero" style={{ minHeight: '50vh', padding: '160px 24px 80px', position: 'relative', overflow: 'hidden' }}>
        <div className="aurora-bg" />
        <div className="floating-orb orb-1" />
        <div className="floating-orb orb-2" />
        <div style={{ position: 'relative', zIndex: 2 }}>
          <div className="section-label">׳׳¡׳₪׳¨׳™׳ ׳׳”׳׳׳™׳</div>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 700 }}>
            <strong className="shimmer-text neon-glow">׳”׳׳•׳— ׳‘׳׳¡׳₪׳¨׳™׳</strong>
          </h1>
          <p className="hero-subtitle" style={{ maxWidth: 700 }}>
            86 ׳׳™׳׳™׳׳¨׳“ ׳ ׳•׳™׳¨׳•׳ ׳™׳, 100 ׳˜׳¨׳™׳׳™׳•׳ ׳¡׳™׳ ׳₪׳¡׳•׳×, 150,000 ׳§"׳ ׳©׳ axons ג€” ׳”׳׳•׳— ׳”׳•׳ ׳”׳׳›׳•׳ ׳” ׳”׳׳•׳¨׳›׳‘׳× ׳‘׳™׳•׳×׳¨ ׳‘׳™׳§׳•׳.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div className="section-label">12 ׳ ׳×׳•׳ ׳™׳ ׳׳“׳”׳™׳׳™׳</div>
          <h2 className="section-headline">׳”׳׳•׳— ׳‘׳§׳ ׳” ׳׳™׳“׳”</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16, maxWidth: 1200, margin: '0 auto' }}>
          {STATS.map((s) => (
            <div key={s.label} className="glass-premium hover-lift" style={{ padding: 28, borderRadius: 20, textAlign: 'center' }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>{s.icon}</div>
              <div style={{ fontSize: 36, fontWeight: 800, color: 'var(--primary)', marginBottom: 4 }}>
                <AnimatedCounter end={s.value} suffix={s.suffix} />
              </div>
              <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>{s.label}</div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="section-header">
          <div className="section-label">׳”׳©׳•׳•׳׳” ׳‘׳™׳ ׳׳™׳ ׳™׳</div>
          <h2 className="section-headline">׳׳™ ׳”׳›׳™ ׳—׳›׳?</h2>
          <p className="section-lead">׳׳•׳— ׳׳ ׳•׳©׳™ ׳׳¢׳•׳׳× ׳“׳•׳׳₪׳™׳, ׳₪׳™׳ ׳•׳ ׳׳׳” ג€” ׳׳” ׳©׳—׳©׳•׳‘ ׳–׳” ׳׳ ׳¨׳§ ׳”׳’׳•׳“׳.</p>
        </div>
        <div style={{ maxWidth: 1000, margin: '0 auto', overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--primary)' }}>
                <th style={{ padding: '12px 16px', textAlign: 'right', color: 'var(--text-muted)', fontWeight: 600 }}>׳׳׳₪׳™׳™׳</th>
                <th style={{ padding: '12px 16px', textAlign: 'center', color: 'var(--primary)', fontWeight: 700 }}>׳׳“׳ נ§ </th>
                <th style={{ padding: '12px 16px', textAlign: 'center', color: 'var(--secondary)', fontWeight: 700 }}>׳“׳•׳׳₪׳™׳ נ¬</th>
                <th style={{ padding: '12px 16px', textAlign: 'center', color: 'var(--accent)', fontWeight: 700 }}>׳₪׳™׳ נ˜</th>
                <th style={{ padding: '12px 16px', textAlign: 'center', color: 'var(--success)', fontWeight: 700 }}>׳ ׳׳׳” נ</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISONS.map((c, i) => (
                <tr key={c.feature} style={{ borderBottom: '1px solid var(--border)', background: i % 2 === 0 ? 'var(--surface)' : 'transparent' }}>
                  <td style={{ padding: '14px 16px', fontWeight: 600 }}>{c.feature}</td>
                  <td style={{ padding: '14px 16px', textAlign: 'center', color: 'var(--primary)' }}>{c.human}</td>
                  <td style={{ padding: '14px 16px', textAlign: 'center', color: 'var(--secondary)' }}>{c.dolphin}</td>
                  <td style={{ padding: '14px 16px', textAlign: 'center', color: 'var(--accent)' }}>{c.elephant}</td>
                  <td style={{ padding: '14px 16px', textAlign: 'center', color: 'var(--success)' }}>{c.ant}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="section-header">
          <div className="section-label">10 ׳¢׳•׳‘׳“׳•׳× ׳׳“׳”׳™׳׳•׳×</div>
          <h2 className="section-headline">׳”׳׳ ׳™׳“׳¢׳×?</h2>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 16 }}>
          {FACTS.map((f, i) => (
            <div key={i} className="glass-premium" style={{ padding: 20, borderRadius: 16, display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <div style={{ fontSize: 28, flexShrink: 0 }}>{f.icon}</div>
              <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>{f.fact}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>׳¨׳•׳¦׳” ׳׳—׳§׳•׳¨ ׳׳× ׳”׳׳‘׳ ׳™׳ ׳¢׳¦׳׳?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24, maxWidth: 500, margin: '0 auto 24px' }}>
          ׳”׳׳ ׳¦׳™׳§׳׳•׳₪׳“׳™׳” ׳׳›׳™׳׳” ׳›׳ ׳׳–׳•׳¨ ׳׳•׳—׳™ ׳¢׳ ׳׳™׳“׳¢ ׳׳₪׳•׳¨׳˜, ׳׳™׳ ׳˜׳¨׳׳§׳˜׳™׳‘׳™ ׳•׳׳“׳¢׳™.
        </p>
        <Link to="/encyclopedia" className="hero-cta hero-cta-large glow-pulse">׳׳׳ ׳¦׳™׳§׳׳•׳₪׳“׳™׳” נ“–</Link>
      </section>
    </div>
  )
}
