import { useState, useEffect } from 'react'
import { isElectron, useOfflinePoints, useOfflineGames, useOfflineLicense } from '../hooks/useElectron'

export default function GameLockOverlay({ game, onUnlock, onPlay }) {
  const electron = isElectron()
  const { points } = useOfflinePoints()
  const { unlocked, unlockGame, isUnlocked } = useOfflineGames()
  const { premium, activate } = useOfflineLicense()
  const [isOpen, setIsOpen] = useState(false)
  const [alreadyUnlocked, setAlreadyUnlocked] = useState(false)
  const [licenseKey, setLicenseKey] = useState('')
  const [licenseResult, setLicenseResult] = useState(null)

  const cost = game.cost || 0
  const hasEnough = points >= cost
  const canPlay = cost === 0 || alreadyUnlocked || (electron && unlocked.includes(game.id)) || (electron && premium)

  useEffect(() => {
    if (electron && game.id) {
      isUnlocked(game.id).then(setAlreadyUnlocked)
    }
  }, [electron, game.id, isUnlocked, unlocked])

  if (canPlay) {
    return (
      <button onClick={onPlay} className="hero-cta" style={{ padding: '10px 20px', fontSize: 13 }}>
        ׳©׳—׳§ ׳¢׳›׳©׳™׳• ג
      </button>
    )
  }

  if (!isOpen) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-muted)', fontSize: 13 }}>
          <span>נ”’</span>
          <span>׳׳©׳—׳§ ׳ ׳¢׳•׳</span>
        </div>
        <button onClick={() => setIsOpen(true)} className="hero-cta" style={{ padding: '8px 16px', fontSize: 12, opacity: 0.8 }}>
          ׳₪׳×׳— ג€” {cost} ׳ ׳§׳•׳“׳•׳×
        </button>
      </div>
    )
  }

  return (
    <div className="glass-premium" style={{ padding: 16, borderRadius: 12, textAlign: 'center', minWidth: 220 }}>
      <div style={{ fontSize: 24, marginBottom: 8 }}>נ”’</div>
      <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{game.name}</div>
      <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 12 }}>
        ׳¢׳׳•׳×: <strong style={{ color: 'var(--primary)' }}>{cost}</strong> ׳ ׳§׳•׳“׳•׳×
      </div>
      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12 }}>
        ׳™׳© ׳׳: <strong>{points}</strong> ׳ ׳§׳•׳“׳•׳×
      </div>

      {hasEnough ? (
        <button
          onClick={async () => {
            if (electron) {
              const result = await unlockGame(game.id)
              if (result.includes(game.id)) {
                onUnlock && onUnlock(game.id)
              }
            }
          }}
          className="hero-cta"
          style={{ padding: '8px 16px', fontSize: 12, marginBottom: 8, width: '100%' }}
        >
          נ”“ ׳₪׳×׳— ׳‘-{cost} ׳ ׳§׳•׳“׳•׳×
        </button>
      ) : (
        <div style={{ fontSize: 12, color: '#ef4444', marginBottom: 8 }}>
          ׳—׳¡׳¨׳•׳× {cost - points} ׳ ׳§׳•׳“׳•׳×
        </div>
      )}

      <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12, marginTop: 8 }}>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8 }}>׳׳• ׳”׳–׳ ׳¨׳™׳©׳™׳•׳:</div>
        <input
          type="text"
          value={licenseKey}
          onChange={(e) => { setLicenseKey(e.target.value); setLicenseResult(null) }}
          placeholder="׳׳₪׳×׳— ׳¨׳™׳©׳™׳•׳"
          style={{
            width: '100%', padding: '6px 10px', borderRadius: 8, border: '1px solid var(--border)',
            background: 'var(--surface)', color: 'var(--text)', fontSize: 12, marginBottom: 8, textAlign: 'right'
          }}
        />
        <button
          onClick={async () => {
            if (!electron) { setLicenseResult({ success: false, error: '׳–׳׳™׳ ׳¨׳§ ׳‘׳׳₪׳׳™׳§׳¦׳™׳”' }); return }
            const result = await activate(licenseKey)
            setLicenseResult(result)
            if (result.success) onUnlock && onUnlock(game.id)
          }}
          className="hero-cta"
          style={{ padding: '6px 12px', fontSize: 11, width: '100%', background: 'var(--surface)', border: '1px solid var(--primary)' }}
        >
          ׳”׳₪׳¢׳ ׳¨׳™׳©׳™׳•׳
        </button>
        {licenseResult && (
          <div style={{
            fontSize: 11, marginTop: 6,
            color: licenseResult.success ? '#22c55e' : '#ef4444'
          }}>
            <LicenseMessage result={licenseResult} />
          </div>
        )}
      </div>

      <button onClick={() => setIsOpen(false)} style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 8, background: 'none', border: 'none', cursor: 'pointer' }}>
        ׳¡׳’׳•׳¨
      </button>
    </div>
  )
}

function LicenseMessage({ result }) {
  if (result.success) return '׳¨׳™׳©׳™׳•׳ ׳”׳•׳₪׳¢׳!'
  if (result.error === 'already_used') return '׳׳₪׳×׳— ׳›׳‘׳¨ ׳‘׳©׳™׳׳•׳©'
  if (result.error === 'invalid_key') return '׳׳₪׳×׳— ׳׳ ׳×׳§׳™׳'
  if (result.error === 'not_electron') return '׳–׳׳™׳ ׳¨׳§ ׳‘׳׳₪׳׳™׳§׳¦׳™׳”'
  return result.error || '׳©׳’׳™׳׳” ׳׳ ׳™׳“׳•׳¢׳”'
}
