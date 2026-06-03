import { useState } from 'react'

function ShareResult({ game, score, accuracy, level }) {
  const [copied, setCopied] = useState(false)

  const text = `׳©׳—׳§׳×׳™ ${game} ׳‘׳“׳¢ ׳•׳§׳™׳‘׳׳×׳™ ${score} ׳ ׳§׳•׳“׳•׳×! נ§  ${accuracy ? `׳“׳™׳•׳§: ${accuracy}%` : ''} ${level ? `׳¨׳׳”: ${level}` : ''}\n\n׳‘׳•׳׳• ׳×׳ ׳¡׳•: https://da-brain.com`

  const handleShare = async () => {
    const shareData = {
      title: '׳×׳•׳¦׳׳” ׳׳“׳¢ ג€” ׳“׳¢',
      text,
      url: window.location.href,
    }
    if (navigator.share) {
      try { await navigator.share(shareData) } catch {}
    } else {
      try {
        await navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      } catch {}
    }
  }

  return (
    <button
      onClick={handleShare}
      className="glass-premium hover-lift"
      style={{
        padding: '10px 20px',
        borderRadius: 12,
        border: '1px solid rgba(255,255,255,0.1)',
        background: 'rgba(255,255,255,0.03)',
        color: 'var(--text)',
        fontFamily: 'inherit',
        fontSize: 14,
        fontWeight: 600,
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        transition: 'all 0.2s',
      }}
    >
      {copied ? (
        <>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5"/>
          </svg>
          <span style={{ color: '#10b981' }}>׳”׳•׳¢׳×׳§!</span>
        </>
      ) : (
        <>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
          </svg>
          ׳©׳×׳£ ׳×׳•׳¦׳׳”
        </>
      )}
    </button>
  )
}

export default ShareResult
