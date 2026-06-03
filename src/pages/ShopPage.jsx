import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import { miniGames } from '../data/miniGamesData'
import { PayPalButtons } from '@paypal/react-paypal-js'
import BrainNetwork from '../components/BrainNetwork'

const SHOP_ITEMS = [
  {
    id: 'proMode',
    name: '׳׳¦׳‘ ׳׳§׳¦׳•׳¢׳™',
    desc: '׳׳©׳—׳§׳™׳ ׳‘׳׳¦׳‘ ׳§׳©׳” ׳™׳•׳×׳¨ ׳¢׳ ׳ ׳§׳•׳“׳•׳× ׳‘׳•׳ ׳•׳¡',
    cost: 500,
    icon: 'נ†',
    color: 'var(--warning)',
  },
  {
    id: 'extraTime',
    name: '׳–׳׳ ׳ ׳•׳¡׳£',
    desc: '+10 ׳©׳ ׳™׳•׳× ׳‘׳›׳ ׳׳©׳—׳§ ׳¢׳ ׳”׳’׳‘׳׳× ׳–׳׳',
    cost: 300,
    icon: 'ג±ן¸',
    color: 'var(--secondary)',
  },
  {
    id: 'themeNeon',
    name: '׳¢׳¨׳›׳× ׳ ׳™׳׳•׳',
    desc: '׳¦׳‘׳¢׳™׳ ׳–׳•׳”׳¨׳™׳ ׳•׳׳₪׳§׳˜׳™׳ ׳׳™׳•׳—׳“׳™׳ ׳׳׳©׳—׳§׳™׳',
    cost: 800,
    icon: 'נˆ',
    color: '#E040FB',
  },
  {
    id: 'hints',
    name: '׳¨׳׳–׳™׳',
    desc: '׳§׳‘׳ ׳¨׳׳– ׳׳—׳“ ׳‘׳›׳ ׳©׳׳‘ ׳‘׳׳©׳—׳§׳™ ׳–׳™׳›׳¨׳•׳',
    cost: 400,
    icon: 'נ’¡',
    color: '#FFD600',
  },
  {
    id: 'gameTyping',
    name: '׳׳©׳—׳§ ׳”׳§׳׳“׳” ׳׳”׳™׳¨׳”',
    desc: '׳₪׳×׳— ׳׳©׳—׳§ ׳—׳“׳© ג€” ׳”׳§׳׳“ ׳׳™׳׳™׳ ׳‘׳׳”׳™׳¨׳•׳×',
    cost: 600,
    icon: 'ג¨ן¸',
    color: '#00E5FF',
  },
  {
    id: 'gameGridRecall',
    name: '׳׳©׳—׳§ ׳–׳™׳›׳¨׳•׳ ׳¨׳©׳×',
    desc: '׳₪׳×׳— ׳׳©׳—׳§ ׳—׳“׳© ג€” ׳–׳›׳•׳¨ ׳×׳׳™׳ ׳‘׳”׳™׳¨׳™׳ ׳‘׳¨׳©׳×',
    cost: 600,
    icon: 'נ“',
    color: '#69F0AE',
  },
  {
    id: 'gameColorMatch',
    name: '׳׳©׳—׳§ ׳”׳×׳׳׳× ׳¦׳‘׳¢׳™׳',
    desc: '׳₪׳×׳— ׳׳©׳—׳§ ׳—׳“׳© ג€” ׳׳—׳¥ ׳›׳©׳¦׳‘׳¢ ׳”׳׳™׳׳” ׳×׳•׳׳',
    cost: 500,
    icon: 'נ¨',
    color: '#FF4081',
  },
  {
    id: 'gameAimTrainer',
    name: '׳׳™׳׳•׳ ׳׳™׳§׳•׳“',
    desc: '׳₪׳×׳— ׳׳©׳—׳§ ׳—׳“׳© ג€” ׳׳—׳¥ ׳¢׳ ׳׳˜׳¨׳•׳× ׳ ׳¢׳•׳× ׳‘׳׳”׳™׳¨׳•׳×',
    cost: 700,
    icon: 'נ¯',
    color: '#FF6B35',
  },
  {
    id: 'gameWordScramble',
    name: '׳₪׳™׳¢׳ ׳•׳— ׳׳™׳׳™׳',
    desc: '׳₪׳×׳— ׳׳©׳—׳§ ׳—׳“׳© ג€” ׳¡׳“׳¨ ׳׳•׳×׳™׳•׳× ׳׳‘׳•׳׳‘׳׳•׳× ׳׳׳™׳׳™׳ ׳ ׳›׳•׳ ׳•׳×',
    cost: 600,
    icon: 'נ“',
    color: '#AB47BC',
  },
  {
    id: 'gameNBack',
    name: 'N-Back',
    desc: '׳₪׳×׳— ׳׳©׳—׳§ ׳—׳“׳© ג€” ׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳” ׳׳—׳§׳¨׳™ ׳§׳׳׳¡׳™',
    cost: 800,
    icon: 'נ”„',
    color: '#00897B',
  },
  {
    id: 'gameChimpTest',
    name: '׳׳‘׳—׳ ׳”׳©׳™׳׳₪׳ ׳–׳”',
    desc: '׳₪׳×׳— ׳׳©׳—׳§ ׳—׳“׳© ג€” ׳–׳›׳•׳¨ ׳׳™׳§׳•׳׳™ ׳׳¡׳₪׳¨׳™׳ ׳©׳ ׳¢׳׳׳™׳',
    cost: 750,
    icon: 'נµ',
    color: '#6D4C41',
  },
  {
    id: 'gameOddOneOut',
    name: '׳׳¦׳ ׳׳× ׳”׳©׳•׳ ׳”',
    desc: '׳₪׳×׳— ׳׳©׳—׳§ ׳—׳“׳© ג€” ׳–׳”׳” ׳׳× ׳”׳¦׳‘׳¢ ׳”׳©׳•׳ ׳” ׳‘׳¨׳©׳×',
    cost: 550,
    icon: 'נ”',
    color: '#C62828',
  },
  {
    id: 'gameFocusGrid',
    name: '׳¨׳©׳× ׳”׳§׳©׳‘',
    desc: '׳₪׳×׳— ׳׳©׳—׳§ ׳—׳“׳© ג€” ׳–׳›׳•׳¨ ׳×׳׳™׳ ׳‘׳”׳™׳¨׳™׳ ׳•׳׳—׳¥ ׳¨׳§ ׳¢׳׳™׳”׳',
    cost: 650,
    icon: 'נ”µ',
    color: '#1565C0',
  },
  {
    id: 'gameReflexChallenge',
    name: '׳׳×׳’׳¨ ׳”׳¨׳₪׳׳§׳¡׳™׳',
    desc: '׳₪׳×׳— ׳׳©׳—׳§ ׳—׳“׳© ג€” ׳”׳—׳׳˜ ׳‘׳׳”׳™׳¨׳•׳× ׳׳ ׳¦׳‘׳¢ ׳–׳”׳” ׳׳׳˜׳¨׳”',
    cost: 500,
    icon: 'ג¡',
    color: '#F57F17',
  },
  {
    id: 'gameSpeedMatch',
    name: '׳”׳×׳׳׳” ׳׳”׳™׳¨׳”',
    desc: '׳₪׳×׳— ׳׳©׳—׳§ ׳—׳“׳© ג€” ׳”׳׳ ׳”׳¦׳•׳¨׳” ׳”׳ ׳•׳›׳—׳™׳× ׳–׳”׳” ׳׳§׳•׳“׳׳×?',
    cost: 550,
    icon: 'נ´',
    color: '#AD1457',
  },
]

const POINT_PACKAGES = [
  { id: 'points-500', points: 500, price: 'ג‚×7', paypalValue: '7.00', popular: false },
  { id: 'points-1000', points: 1000, price: 'ג‚×12', paypalValue: '12.00', popular: true },
  { id: 'points-2500', points: 2500, price: 'ג‚×25', paypalValue: '25.00', popular: false },
  { id: 'points-5000', points: 5000, price: 'ג‚×45', paypalValue: '45.00', popular: false },
]

function PointsStore({ userData, setMessage }) {
  const [selectedPkg, setSelectedPkg] = useState(null)
  const { addPoints } = useUser()
  const hasPayPal = !!import.meta.env.VITE_PAYPAL_CLIENT_ID

  const handleSuccess = async (pkg) => {
    if (!userData) return
    await addPoints(pkg.points, 'purchase', 0)
    setMessage(`׳§׳ ׳™׳× ${pkg.points} ׳ ׳§׳•׳“׳•׳× ׳‘׳”׳¦׳׳—׳”! נ‰`)
    setSelectedPkg(null)
  }

  return (
    <div style={{ marginBottom: 48 }}>
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <h3 style={{ fontSize: 26, fontWeight: 800, marginBottom: 8 }}>נ’ ׳—׳ ׳•׳× ׳ ׳§׳•׳“׳•׳×</h3>
        <p style={{ color: 'var(--text-secondary)' }}>׳§׳ ׳” ׳ ׳§׳•׳“׳•׳× ׳‘׳›׳¡׳£ ׳׳׳™׳×׳™ ׳•׳₪׳×׳— ׳׳©׳—׳§׳™׳ ׳׳™׳™׳“׳™׳×</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
        {POINT_PACKAGES.map(pkg => (
          <div
            key={pkg.id}
            onClick={() => setSelectedPkg(selectedPkg?.id === pkg.id ? null : pkg)}
            style={{
              background: selectedPkg?.id === pkg.id
                ? 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.15))'
                : 'var(--surface)',
              borderRadius: 16,
              border: pkg.popular ? '2px solid var(--accent)' : selectedPkg?.id === pkg.id ? '2px solid var(--primary)' : '1px solid var(--border)',
              padding: 24,
              cursor: 'pointer',
              transition: 'all 0.2s',
              position: 'relative',
            }}
          >
            {pkg.popular && (
              <div style={{
                position: 'absolute',
                top: -10,
                left: '50%',
                transform: 'translateX(-50%)',
                background: 'linear-gradient(135deg, var(--accent), var(--accent-light))',
                color: 'white',
                padding: '4px 14px',
                borderRadius: 20,
                fontSize: 12,
                fontWeight: 700,
              }}>׳”׳›׳™ ׳ ׳׳›׳¨</div>
            )}
            <div style={{ fontSize: 40, marginBottom: 12, textAlign: 'center' }}>ג­</div>
            <h4 style={{ fontSize: 20, fontWeight: 800, textAlign: 'center', marginBottom: 6 }}>{pkg.points.toLocaleString()}</h4>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', textAlign: 'center', marginBottom: 16 }}>׳ ׳§׳•׳“׳•׳×</p>
            <div style={{
              textAlign: 'center',
              fontSize: 24,
              fontWeight: 800,
              color: 'var(--primary)',
            }}>{pkg.price}</div>
          </div>
        ))}
      </div>

      {selectedPkg && (
        <div style={{
          marginTop: 24,
          background: 'var(--surface)',
          borderRadius: 16,
          border: '1px solid var(--border)',
          padding: 32,
          textAlign: 'center',
        }}>
          <h4 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>׳§׳ ׳™׳™׳× {selectedPkg.points.toLocaleString()} ׳ ׳§׳•׳“׳•׳×</h4>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>׳×׳©׳׳•׳: {selectedPkg.price}</p>
          {hasPayPal ? (
            <div style={{ maxWidth: 400, margin: '0 auto' }}>
              <PayPalButtons
                style={{ layout: 'vertical', shape: 'rect', color: 'gold', label: 'pay' }}
                createOrder={(data, actions) => {
                  return actions.order.create({
                    purchase_units: [{
                      amount: { value: selectedPkg.paypalValue, currency_code: 'ILS' },
                      description: `${selectedPkg.points} Brain Game Points`,
                    }],
                  })
                }}
                onApprove={async (data, actions) => {
                  await actions.order.capture()
                  await handleSuccess(selectedPkg)
                }}
                onError={(err) => {
                  console.error('PayPal error:', err)
                  setMessage('׳©׳’׳™׳׳” ׳‘׳×׳©׳׳•׳ ג€” ׳ ׳¡׳” ׳©׳•׳‘')
                }}
              />
            </div>
          ) : (
            <div style={{ color: 'var(--text-secondary)', padding: 16 }}>
              <p>נ”§ PayPal Client ID ׳׳ ׳׳•׳’׳“׳¨</p>
              <p style={{ fontSize: 13, marginTop: 8 }}>׳”׳•׳¡׳£ VITE_PAYPAL_CLIENT_ID ׳׳§׳•׳‘׳¥ .env.local ׳›׳“׳™ ׳׳׳₪׳©׳¨ ׳×׳©׳׳•׳׳™׳</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function ShopPage() {
  const { userData, purchase } = useUser()
  const [message, setMessage] = useState('')

  if (!userData) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 64px)' }}>
        <p style={{ color: 'var(--text-secondary)' }}>׳˜׳•׳¢׳...</p>
      </div>
    )
  }

  const handlePurchase = async (item) => {
    const unlocks = userData.unlocks || {}
    const points = userData.points ?? 0
    if (unlocks[item.id]) {
      setMessage(`${item.name} ׳›׳‘׳¨ ׳¨׳›׳•׳©׳×!`)
      return
    }
    if (points < item.cost) {
      setMessage('׳׳™׳ ׳׳¡׳₪׳™׳§ ׳ ׳§׳•׳“׳•׳× ג€” ׳©׳—׳§ ׳›׳“׳™ ׳׳¦׳‘׳•׳¨ ׳¢׳•׳“!')
      return
    }
    const ok = await purchase(item.id, item.cost)
    if (ok) {
      setMessage(`׳¨׳›׳©׳× ׳‘׳”׳¦׳׳—׳”: ${item.name}!`)
    } else {
      setMessage('׳”׳¨׳›׳™׳©׳” ׳ ׳›׳©׳׳”. ׳ ׳¡׳” ׳©׳•׳‘.')
    }
  }

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '40px 24px' }}>
      <section className="hero" style={{ minHeight: '45vh', padding: '120px 24px 60px', margin: '-40px -24px 40px', position: 'relative', overflow: 'hidden' }}>
        <BrainNetwork />
        <div className="aurora-bg" />
        <div className="floating-orb orb-1" />

        <h1 style={{ fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 300, position: 'relative', zIndex: 2 }}>׳—׳ ׳•׳×<br/><strong className="shimmer-text neon-glow" style={{ fontWeight: 500 }}>׳”׳ ׳§׳•׳“׳•׳×</strong></h1>
        <p className="hero-subtitle" style={{ maxWidth: 480, position: 'relative', zIndex: 2 }}>
          ׳¦׳‘׳•׳¨ ׳ ׳§׳•׳“׳•׳× ׳‘׳׳©׳—׳§׳™׳ ׳•׳₪׳×׳— ׳׳©׳—׳§׳™׳ ׳—׳“׳©׳™׳
        </p>
      </section>

      <section className="reveal" style={{ padding: '40px 24px', maxWidth: 800, margin: '0 auto' }}>
        <div style={{ textAlign: 'center' }}>
          <div className="section-label">׳׳¢׳¨׳›׳× ׳”׳ ׳§׳•׳“׳•׳×</div>
          <h2 className="section-headline" style={{ marginBottom: 20 }}>׳׳” ׳¢׳•׳©׳•׳× ׳”׳ ׳§׳•׳“׳•׳×?</h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: 16 }}>
            ׳”׳ ׳§׳•׳“׳•׳× ׳”׳ ׳׳˜׳‘׳¢ ׳”׳§׳•׳’׳ ׳™׳¦׳™׳” ׳©׳׳. ׳׳×׳” ׳¦׳•׳‘׳¨ ׳׳•׳×׳ ׳¢׳ ׳™׳“׳™ ׳׳™׳׳•׳ ׳™׳•׳׳™׳•׳׳™ ג€” ׳•׳׳©׳×׳׳© ׳‘׳”׳ ׳›׳“׳™ ׳׳₪׳×׳•׳— ׳׳©׳—׳§׳™׳ ׳׳×׳§׳“׳׳™׳ ׳™׳•׳×׳¨. ׳›׳›׳ ׳©׳׳×׳” ׳׳×׳§׳“׳, ׳›׳ ׳”׳׳©׳—׳§׳™׳ ׳׳׳×׳’׳¨׳™׳ ׳™׳•׳×׳¨ ג€” ׳•׳”׳×׳•׳¦׳׳•׳× ׳׳©׳׳¢׳•׳×׳™׳•׳× ׳™׳•׳×׳¨.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20, marginTop: 40 }}>
          {[
            { icon: 'ג¡', title: '׳׳׳ ׳•׳¦׳‘׳•׳¨', desc: '׳›׳ ׳׳©׳—׳§ ׳׳¢׳ ׳™׳§ ׳ ׳§׳•׳“׳•׳× ׳׳₪׳™ ׳”׳‘׳™׳¦׳•׳¢. ׳׳™׳׳•׳ ׳§׳‘׳•׳¢ = ׳¦׳‘׳™׳¨׳” ׳׳”׳™׳¨׳”.' },
            { icon: 'נ”“', title: '׳₪׳×׳— ׳׳©׳—׳§׳™׳', desc: '140+ ׳׳©׳—׳§׳™׳ ׳׳—׳›׳™׳ ׳׳. ׳”׳×׳—׳ ׳—׳™׳ ׳ ׳•׳₪׳×׳— ׳׳× ׳”׳©׳׳¨ ׳¢׳ ׳”׳ ׳§׳•׳“׳•׳× ׳©׳¦׳‘׳¨׳×.' },
            { icon: 'נ§ ', title: '׳”׳×׳§׳“׳ ׳׳“׳¢׳™׳×', desc: '׳›׳ ׳׳©׳—׳§ ׳—׳“׳© ׳׳₪׳×׳— ׳׳–׳•׳¨ ׳׳—׳¨ ׳‘׳׳•׳— ג€” ׳–׳™׳›׳¨׳•׳, ׳§׳©׳‘, ׳׳”׳™׳¨׳•׳×, ׳—׳™׳©׳•׳‘.' },
            { icon: 'נ’', title: '׳¨׳›׳•׳© ׳׳”׳¨', desc: '׳¨׳•׳¦׳” ׳׳“׳׳’ ׳§׳“׳™׳׳”? ׳¨׳›׳•׳© ׳—׳‘׳™׳׳× ׳ ׳§׳•׳“׳•׳× ׳‘׳‘׳˜׳—׳” ׳“׳¨׳ PayPal.' },
            { icon: 'נ¯', title: '׳׳×׳’׳¨ ׳”׳•׳׳ ׳•׳’׳“׳', desc: '׳›׳ ׳׳©׳—׳§ ׳׳×׳§׳©׳” ׳›׳›׳ ׳©׳׳×׳” ׳׳©׳×׳₪׳¨. ׳׳¢׳¨׳›׳× ׳”׳×׳’׳׳•׳ ׳‘׳׳•׳— ׳“׳•׳₪׳׳™׳ = ׳׳•׳˜׳™׳‘׳¦׳™׳”.' },
            { icon: 'נ“', title: '׳׳¢׳§׳‘ ׳”׳×׳§׳“׳׳•׳×', desc: '׳¨׳׳” ׳›׳ ׳ ׳§׳•׳“׳”, ׳›׳ ׳©׳™׳, ׳›׳ ׳”׳™׳©׳’ ג€” ׳•׳×׳×׳׳™׳“ ׳¢׳ ׳”׳“׳•׳₪׳׳™׳ ׳©׳ ׳”׳”׳×׳§׳“׳׳•׳×.' },
          ].map((item) => (
            <div key={item.title} className="glass-premium hover-lift" style={{ padding: 24, borderRadius: 16, textAlign: 'center' }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>{item.icon}</div>
              <h4 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{item.title}</h4>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: 14 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BRAIN SCIENCE OF REWARDS */}
      <section style={{ padding: '40px 24px', background: 'linear-gradient(180deg, rgba(15,23,42,0.3) 0%, transparent 100%)', marginBottom: 32 }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <div className="section-label">׳׳“׳¢ ׳”׳×׳’׳׳•׳</div>
            <h2 className="section-headline" style={{ marginBottom: 12 }}>׳׳׳” ׳ ׳§׳•׳“׳•׳× ׳•"׳₪׳×׳™׳—׳•׳×" ׳׳—׳–׳§׳•׳× ׳׳× ׳”׳׳•׳—</h2>
          </div>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>׳“׳•׳₪׳׳™׳ ׳•׳׳¢׳¨׳›׳× ׳”׳×׳’׳׳•׳</h3>
            <p>׳›׳©׳׳×׳” ׳׳©׳׳™׳ ׳׳©׳™׳׳”, ׳׳§׳‘׳ ׳ ׳§׳•׳“׳”, ׳׳• ׳₪׳•׳×׳— ׳׳©׳—׳§ ׳—׳“׳© ג€” ׳”׳•׳•׳¡׳˜׳¨׳•׳ ׳”׳˜׳’׳׳•׳׳™ (Nucleus Accumbens) ׳׳©׳—׳¨׳¨ ׳“׳•׳₪׳׳™׳. ׳–׳” ׳׳ ׳¨׳§ "׳›׳™׳£" ג€” ׳–׳” ׳—׳™׳–׳•׳§ ׳¡׳™׳ ׳₪׳˜׳™ ׳׳׳™׳×׳™. ׳“׳•׳₪׳׳™׳ ׳׳—׳–׳§ ׳׳× ׳”׳§׳©׳¨ ׳‘׳™׳ ׳”׳₪׳¢׳•׳׳” ׳׳×׳•׳¦׳׳”, ׳•׳׳’׳‘׳™׳¨ ׳׳× ׳”׳¡׳™׳›׳•׳™ ׳©׳×׳—׳–׳•׳¨ ׳¢׳ ׳”׳₪׳¢׳•׳׳”. ׳–׳• ׳”׳¡׳™׳‘׳” ׳©׳׳¢׳¨׳›׳× ׳”׳ ׳§׳•׳“׳•׳× ׳›׳׳ ׳¢׳•׳‘׳“׳× ג€” ׳”׳™׳ ׳׳—׳§׳” ׳׳× ׳”׳׳ ׳’׳ ׳•׳ ׳”׳˜׳‘׳¢׳™ ׳©׳ ׳”׳׳•׳— ׳׳׳׳™׳“׳”.</p>
          </div>
          <div className="blog-post" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12 }}>Variable Reward ג€” ׳”׳›׳™ ׳׳׳›׳¨</h3>
            <p>׳׳—׳§׳¨׳™׳ ׳׳¨׳׳™׳ ׳©׳×׳’׳׳•׳ ׳׳©׳×׳ ׳” (variable reward) ג€” ׳›׳׳• ׳›׳©׳׳×׳” ׳׳ ׳™׳•׳“׳¢ ׳›׳׳” ׳ ׳§׳•׳“׳•׳× ׳×׳§׳‘׳ ג€” ׳׳₪׳¢׳™׳ ׳™׳•׳×׳¨ ׳“׳•׳₪׳׳™׳ ׳׳×׳’׳׳•׳ ׳§׳‘׳•׳¢. ׳–׳” ׳׳•׳×׳• ׳׳ ׳’׳ ׳•׳ ׳©׳׳׳—׳•׳¨׳™ ׳׳›׳•׳ ׳•׳× ׳׳–׳ ׳•׳¨׳©׳×׳•׳× ׳—׳‘׳¨׳×׳™׳•׳×. ׳›׳׳ ׳”׳•׳ ׳׳ ׳•׳¦׳ ׳׳˜׳•׳‘׳”: ׳”׳׳•׳— ׳׳—׳₪׳© ׳׳× ׳”"׳”׳₪׳×׳¢׳”" ׳©׳ ׳”׳ ׳§׳•׳“׳•׳×, ׳•׳ ׳©׳׳¨ ׳׳¢׳•׳¨׳‘ ׳™׳•׳×׳¨.</p>
          </div>
          <div className="blog-post">
            <h3 style={{ marginBottom: 12 }}>Progress Principle ג€” ׳”׳”׳×׳§׳“׳׳•׳× ׳¢׳¦׳׳” ׳”׳™׳ ׳”׳×׳’׳׳•׳</h3>
            <p>׳׳—׳§׳¨ ׳©׳ Teresa Amabile ׳-Harvard ׳”׳¨׳׳” ׳©"׳×׳—׳•׳©׳× ׳”׳×׳§׳“׳׳•׳×" (progress principle) ׳”׳™׳ ׳”׳׳ ׳™׳¢ ׳”׳—׳–׳§ ׳‘׳™׳•׳×׳¨ ׳׳‘׳™׳¦׳•׳¢ ג€” ׳—׳–׳§ ׳™׳•׳×׳¨ ׳׳×׳’׳׳•׳ ׳—׳™׳¦׳•׳ ׳™. ׳›׳©׳׳×׳” ׳¨׳•׳׳” ׳׳× ׳”׳ ׳§׳•׳“׳•׳× ׳¢׳•׳׳•׳×, ׳׳× ׳”׳©׳™׳׳™׳ ׳׳©׳×׳₪׳¨׳™׳, ׳•׳׳× ׳”׳”׳™׳©׳’׳™׳ ׳ ׳₪׳×׳—׳™׳ ג€” ׳”׳׳•׳— ׳©׳׳ ׳׳§׳‘׳ "׳׳•׳× ׳”׳×׳§׳“׳׳•׳×" ׳©׳׳—׳–׳§ ׳׳× ׳”׳׳•׳˜׳™׳‘׳¦׳™׳” ׳™׳•׳×׳¨ ׳׳›׳ ׳₪׳¨׳¡ ׳—׳™׳¦׳•׳ ׳™.</p>
          </div>
        </div>
      </section>

      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <div className="glass-premium" style={{ display: 'inline-block', padding: '12px 28px', borderRadius: 14 }}>
          <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>׳ ׳§׳•׳“׳•׳× ׳–׳׳™׳ ׳•׳×: </span>
          <span className="shimmer-text" style={{ fontSize: 24, fontWeight: 800, background: 'linear-gradient(135deg, #2ec4b6, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{userData.points ?? 0}</span>
        </div>
      </div>

      {message && (
        <div
          style={{
            background: message.includes('׳¨׳›׳©׳×') ? 'rgba(0,200,83,0.15)' : 'rgba(255,214,0,0.15)',
            border: `1px solid ${message.includes('׳¨׳›׳©׳×') ? 'rgba(0,200,83,0.3)' : 'rgba(255,214,0,0.3)'}`,
            borderRadius: 12,
            padding: '12px 16px',
            marginBottom: 24,
            textAlign: 'center',
            color: message.includes('׳¨׳›׳©׳×') ? '#69f0ae' : '#FFD600',
          }}
        >
          {message}
        </div>
      )}

      <PointsStore userData={userData} setMessage={setMessage} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
        {SHOP_ITEMS.map(item => {
          const unlocks = userData.unlocks || {}
          const points = userData.points ?? 0
          const unlocked = unlocks[item.id]
          const canAfford = points >= item.cost
          return (
            <div
              key={item.id}
              style={{
                background: 'var(--surface)',
                borderRadius: 16,
                border: unlocked ? '2px solid var(--success)' : '1px solid var(--border)',
                padding: 24,
                opacity: unlocked ? 0.7 : 1,
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ fontSize: 40, marginBottom: 12 }}>{item.icon}</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>{item.name}</h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16, flex: 1 }}>{item.desc}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 20, fontWeight: 800, color: item.color }}>{item.cost} ג­</span>
                <button
                  onClick={() => handlePurchase(item)}
                  disabled={unlocked || !canAfford}
                  style={{
                    padding: '8px 20px',
                    borderRadius: 10,
                    border: 'none',
                    background: unlocked ? 'var(--success)' : canAfford ? 'linear-gradient(135deg, var(--primary), var(--primary-dark))' : 'var(--surface-solid)',
                    color: 'white',
                    fontFamily: 'inherit',
                    fontWeight: 600,
                    fontSize: 14,
                    cursor: unlocked || !canAfford ? 'not-allowed' : 'pointer',
                    opacity: unlocked || !canAfford ? 0.6 : 1,
                  }}
                >
                  {unlocked ? '׳ ׳¨׳›׳©' : canAfford ? '׳¨׳›׳•׳©' : '׳—׳¡׳¨׳•׳× ׳ ׳§׳•׳“׳•׳×'}
                </button>
              </div>
            </div>
          )
        })}
      </div>

      <div style={{ margin: '48px 0 24px', textAlign: 'center' }}>
        <h3 style={{ fontSize: 22, fontWeight: 700 }}>נ® ׳׳©׳—׳§׳™׳ ׳׳™׳ ׳™</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginTop: 6 }}>׳₪׳×׳— ׳׳©׳—׳§׳™׳ ׳—׳“׳©׳™׳ ׳•׳¦׳‘׳•׳¨ ׳¢׳•׳“ ׳ ׳§׳•׳“׳•׳×</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
        {miniGames.map(game => {
          const unlocks = userData.unlocks || {}
          const points = userData.points ?? 0
          const unlocked = unlocks[game.unlockKey]
          const canAfford = points >= game.cost
          return (
            <div
              key={game.id}
              style={{
                background: 'var(--surface)',
                borderRadius: 16,
                border: unlocked ? '2px solid var(--success)' : '1px solid var(--border)',
                padding: 24,
                opacity: unlocked ? 0.7 : 1,
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ fontSize: 40, marginBottom: 12 }}>{game.icon}</div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>{game.name}</h3>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16, flex: 1 }}>{game.desc}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 20, fontWeight: 800, color: 'var(--primary)' }}>{game.cost} ג­</span>
                <button
                  onClick={() => handlePurchase({ id: game.unlockKey, name: game.name, cost: game.cost })}
                  disabled={unlocked || !canAfford}
                  style={{
                    padding: '8px 20px',
                    borderRadius: 10,
                    border: 'none',
                    background: unlocked ? 'var(--success)' : canAfford ? 'linear-gradient(135deg, var(--primary), var(--primary-dark))' : 'var(--surface-solid)',
                    color: 'white',
                    fontFamily: 'inherit',
                    fontWeight: 600,
                    fontSize: 14,
                    cursor: unlocked || !canAfford ? 'not-allowed' : 'pointer',
                    opacity: unlocked || !canAfford ? 0.6 : 1,
                  }}
                >
                  {unlocked ? '׳ ׳¨׳›׳©' : canAfford ? '׳¨׳›׳•׳©' : '׳—׳¡׳¨׳•׳× ׳ ׳§׳•׳“׳•׳×'}
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* GAMIFICATION & BRAIN */}
      <section className="section" style={{ background: 'linear-gradient(180deg, rgba(245,158,11,0.03), transparent)' }}>
        <div className="section-header">
          <div className="section-label">׳’׳׳™׳₪׳™׳§׳¦׳™׳” ׳•׳׳•׳—</div>
          <h2 className="section-headline">׳׳׳” ׳ ׳§׳•׳“׳•׳×, ׳¨׳׳•׳×, ׳•׳¨׳¦׳£ ׳¢׳•׳‘׳“׳™׳</h2>
          <p className="section-lead">׳›׳ ׳₪׳¨׳™׳˜ ׳©׳׳×׳” ׳¨׳•׳›׳© ׳•׳›׳ ׳׳©׳—׳§ ׳©׳׳×׳” ׳₪׳•׳×׳— ג€” ׳–׳” ׳׳ ׳¨׳§ "׳›׳™׳£". ׳–׳” ׳׳ ׳’׳ ׳•׳ ׳‘׳™׳•׳׳•׳’׳™ ׳׳׳™׳×׳™ ׳‘׳׳•׳—.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {[
              { mech: 'Dopamine Loop', desc: '׳›׳ ׳¨׳›׳™׳©׳” = "hit" ׳“׳•׳₪׳׳™׳. ׳”׳׳•׳— ׳¨׳•׳¦׳” ׳¢׳•׳“. ׳–׳• ׳”׳¡׳™׳‘׳” ׳©׳”׳§׳•׳׳§׳¦׳™׳” ׳›׳ ׳›׳ ׳׳׳›׳¨׳× ג€” ׳‘׳¦׳•׳¨׳” ׳‘׳¨׳™׳׳”.', brain: 'Nucleus accumbens = reward center. Purchase = anticipation + acquisition. Variable reward = most addictive pattern.', icon: 'נ¯' },
              { mech: 'Progression = Identity', desc: '׳›׳›׳ ׳©׳¨׳׳×׳ ׳¢׳•׳׳”, ׳”׳׳•׳— "׳׳–׳”׳”" ׳׳•׳×׳ ׳™׳•׳×׳¨ ׳›"׳©׳—׳§׳ ׳׳§׳¦׳•׳¢׳™". ׳–׳” ׳׳©׳ ׳” ׳”׳×׳ ׳”׳’׳•׳×.', brain: 'Self-concept theory. Identity-based habits = strongest. "I am a player" = automatic behavior.', icon: 'נ†™' },
              { mech: 'Loss Aversion', desc: '׳”׳׳•׳— ׳©׳•׳ ׳ ׳׳׳‘׳“ ׳™׳•׳×׳¨ ׳׳׳©׳¨ ׳”׳•׳ ׳׳•׳”׳‘ ׳׳–׳›׳•׳×. ׳¨׳¦׳£ ׳©׳׳ ׳ ׳©׳‘׳¨ = ׳—׳©׳•׳‘ ׳׳›׳ ׳₪׳¨׳¡.', brain: 'Kahneman ג€” loss aversion = 2.25x stronger than gain. Streak = social + psychological commitment.', icon: 'נ”’' },
              { mech: 'Sunk Cost Fallacy', desc: '׳›׳›׳ ׳©׳”׳©׳§׳¢׳× ׳™׳•׳×׳¨ ג€” ׳›׳ ׳§׳©׳” ׳™׳•׳×׳¨ ׳׳”׳₪׳¡׳™׳§. ׳–׳” ׳¢׳•׳‘׳“ ׳׳˜׳•׳‘׳× ׳”׳׳™׳׳•׳ ׳©׳׳.', brain: 'Escalation of commitment. More invested = more motivated. Gamification exploits this for good.', icon: 'נ’°' },
              { mech: 'Variable Rewards', desc: '׳₪׳¨׳¡ ׳‘׳׳×׳™ ׳¦׳₪׳•׳™ (loot box, ׳ ׳§׳•׳“׳•׳× ׳‘׳•׳ ׳•׳¡) ׳׳₪׳׳™׳˜ ׳™׳•׳×׳¨ ׳“׳•׳₪׳׳™׳ ׳׳₪׳¨׳¡ ׳§׳‘׳•׳¢.', brain: 'Skinner ג€” variable ratio reinforcement = most powerful schedule. Unpredictability = dopamine spike.', icon: 'נ°' },
              { mech: 'Social Proof', desc: '׳¨׳׳™׳™׳× ׳׳—׳¨׳™׳ ׳¢׳ ׳₪׳¨׳™׳˜׳™׳ ׳ ׳“׳™׳¨׳™׳ ׳׳₪׳¢׳™׳׳” FOMO. ׳”׳׳•׳— ׳¨׳•׳¦׳” "׳׳”׳©׳×׳™׳™׳".', brain: 'Social comparison = calibration mechanism. FOMO = fear of social exclusion. Collection = status signal.', icon: 'נ‘¥' },
            ].map((item) => (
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

      {/* POINTS STRATEGY */}
      <section className="section">
        <div className="section-header">
          <div className="section-label">׳׳¡׳˜׳¨׳˜׳’׳™׳™׳× ׳ ׳§׳•׳“׳•׳×</div>
          <h2 className="section-headline">׳׳™׳ ׳׳ ׳¦׳ ׳׳× ׳”׳ ׳§׳•׳“׳•׳× ׳‘׳¦׳•׳¨׳” ׳—׳›׳׳”</h2>
          <p className="section-lead">׳׳ ׳›׳ ׳¨׳›׳™׳©׳” ׳©׳•׳•׳”. ׳”׳ ׳” ׳׳™׳ ׳׳×׳¢׳“׳£ ׳›׳“׳™ ׳׳׳§׳¡׳ ׳׳× ׳”׳×׳•׳¦׳׳•׳× ׳”׳׳•׳—׳™׳•׳×.</p>
        </div>
        <div style={{ maxWidth: 900, margin: '0 auto 40px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {[
              { strat: '׳₪׳×׳— ׳׳’׳•׳•׳ ׳׳©׳—׳§׳™׳', desc: '׳׳©׳—׳§׳™׳ ׳©׳•׳ ׳™׳ = ׳׳–׳•׳¨׳™׳ ׳©׳•׳ ׳™׳ ׳‘׳׳•׳—. N-Back (׳–׳™׳›׳¨׳•׳) + Stroop (׳§׳©׳‘) + Mental Rotation (׳׳¨׳—׳‘׳™) = ׳׳™׳׳•׳ ׳׳׳.', brain: 'Multiple domain training = cognitive reserve. Variety = broader brain activation. Most effective.', icon: 'נ²' },
              { strat: '׳׳¦׳‘ ׳׳§׳¦׳•׳¢׳™ ׳¨׳׳©׳•׳', desc: '׳׳¦׳‘ ׳׳§׳¦׳•׳¢׳™ ׳׳¢׳׳” ׳׳× ׳”׳§׳•׳©׳™ ׳•׳׳›׳₪׳™׳ ׳׳× ׳”׳“׳•׳₪׳׳™׳ ׳•׳”-BDNF. ׳׳ ׳×׳™׳©׳׳¨ ׳‘׳¨׳׳” ׳§׳׳”.', brain: 'Optimal challenge = 80% success rate. Too easy = boredom = no plasticity. Hard = stress = no learning.', icon: 'נ†' },
              { strat: '׳¨׳¦׳£ ׳™׳•׳׳™ ׳§׳•׳“׳', desc: '׳׳₪׳ ׳™ ׳¨׳›׳™׳©׳•׳× ג€” ׳©׳׳•׳¨ ׳¢׳ ׳¨׳¦׳£. ׳”׳¨׳¦׳£ ׳¢׳¦׳׳• ׳©׳•׳•׳” ׳™׳•׳×׳¨ ׳׳›׳ ׳₪׳¨׳™׳˜.', brain: 'Streak = habit formation. Basal ganglia = automaticity. Daily = Hebbian strengthening.', icon: 'נ”¥' },
              { strat: '׳¢׳™׳¦׳•׳‘׳™׳ = ׳׳•׳˜׳™׳‘׳¦׳™׳”', desc: '׳¢׳¨׳›׳•׳× ׳ ׳•׳©׳ ׳׳©׳ ׳•׳× ׳׳× ׳”׳—׳•׳•׳™׳”. ׳׳•׳˜׳™׳‘׳¦׳™׳” ׳’׳‘׳•׳”׳” = ׳׳™׳׳•׳ ׳׳¨׳•׳ ׳™׳•׳×׳¨ = ׳×׳•׳¦׳׳•׳× ׳˜׳•׳‘׳•׳× ׳™׳•׳×׳¨.', brain: 'Novelty = dopamine. Aesthetic pleasure = reward. Environment = behavior. Change = engagement.', icon: 'נ¨' },
              { strat: '׳׳ ׳×׳‘׳–׳‘׳– ׳¢׳ ׳§׳׳•׳×', desc: '׳–׳׳ ׳ ׳•׳¡׳£ ׳•׳¨׳׳–׳™׳ = ׳׳₪׳—׳™׳×׳™׳ ׳׳× ׳”׳׳×׳’׳¨. ׳׳×׳’׳¨ = ׳₪׳׳¡׳˜׳™׳•׳×. ׳§׳ ׳” ׳¨׳§ ׳›׳©׳¦׳¨׳™׳.', brain: 'Effort = learning. Ease = no growth. Scaffold = temporary. Independence = goal.', icon: 'ג ן¸' },
              { strat: '׳×׳—׳¨׳•׳× = ׳—׳™׳–׳•׳§', desc: '׳׳•׳— ׳”׳׳ ׳”׳™׳’׳™׳ ׳׳₪׳¢׳™׳ ׳ ׳•׳™׳¨׳•׳ ׳™ ׳׳¨׳׳” ׳•׳“׳•׳₪׳׳™׳ ׳—׳‘׳¨׳×׳™. ׳”׳©׳×׳׳© ׳‘׳–׳” ׳›׳׳ ׳•׳£.', brain: 'Mirror neurons + social dopamine = motivation amplifier. Public commitment = stronger follow-through.', icon: 'נ“' },
            ].map((item) => (
              <div key={item.strat} className="card hover-lift" style={{ padding: 20, borderRadius: 16 }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{item.icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>{item.strat}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 8 }}>{item.desc}</p>
                <p style={{ fontSize: 12, color: 'var(--primary)' }}>נ§  {item.brain}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div style={{ textAlign: 'center', marginTop: 32 }}>
        <Link to="/profile" className="restart-btn" style={{ textDecoration: 'none', display: 'inline-block', textAlign: 'center' }}>׳׳₪׳¨׳•׳₪׳™׳</Link>
      </div>
    </div>
  )
}

export default ShopPage
