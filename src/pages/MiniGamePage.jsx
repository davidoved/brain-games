import { useParams, Link } from 'react-router-dom'
import { useState, useCallback } from 'react'
import { miniGames, MINI_GAME_IDS } from '../data/miniGamesData'
import { useUser } from '../context/UserContext'
import { useKeyboardRestart } from '../hooks/useEffects'
import ShareResult from '../components/ShareResult'
import {
  MG, MDG, MCG, RG, PG, WG, CCG, LG, CG, AG, TG, FG, SG,
  CMP, NBG, CSG, TSG, VSG, GNG, DTG, MRG, STG, FLG, KTG
} from '../components/gameTemplates'

function getHS(id) { try { return JSON.parse(localStorage.getItem('mini_hs') || '{}')[id] || 0 } catch { return 0 } }
function setHS(id, val) { try { const a = JSON.parse(localStorage.getItem('mini_hs') || '{}'); a[id] = val; localStorage.setItem('mini_hs', JSON.stringify(a)) } catch { } }
function getPlays(id) { try { return JSON.parse(localStorage.getItem('mini_plays') || '{}')[id] || 0 } catch { return 0 } }
function addPlays(id) { try { const a = JSON.parse(localStorage.getItem('mini_plays') || '{}'); a[id] = (a[id] || 0) + 1; localStorage.setItem('mini_plays', JSON.stringify(a)) } catch { } }

const TEMPLATE_MAP = {
  math: MG, memoryDigits: MDG, memoryColors: MCG, reaction: RG, pattern: PG,
  word: WG, colorChallenge: CCG, logic: LG, counting: CG, aim: AG, typing: TG,
  focusFind: FG, sequence: SG, comparison: CMP, nback: NBG, corsi: CSG,
  taskSwitch: TSG, visualSearch: VSG, goNoGo: GNG, dualTask: DTG,
  mentalRotation: MRG, stopSignal: STG, flanker: FLG, keepTrack: KTG
}

export default function MiniGamePage() {
  const { gameId } = useParams()
  const game = miniGames.find(g => g.id === gameId)
  const [finished, setFinished] = useState(false)
  const [sc, setSc] = useState(0)
  const [ms, setMs] = useState(0)
  const restartGame = useCallback(() => { setFinished(false); setSc(0); setMs(0) }, [])
  useKeyboardRestart(restartGame, finished ? 'over' : 'playing')

  if (!game || !MINI_GAME_IDS.has(gameId)) {
    return <div style={{ textAlign: 'center', padding: 40 }}><h2>משחק לא נמצא</h2><Link to="/games">חזרה למשחקים</Link></div>
  }
  if (finished) {
    return <R sc={sc} ms={ms} gid={gameId} on={() => { setFinished(false); setSc(0); setMs(0) }} />
  }
  const Template = TEMPLATE_MAP[game.template]
  if (!Template) {
    return <div style={{ textAlign: 'center', padding: 40 }}><h2>תבנית לא נמצאה</h2></div>
  }
  return (
    <div className="minigame-wrapper" style={{ paddingTop: 24 }}>
      <Template c={game.config} on={(s, m) => { addPlays(gameId); setSc(s); setMs(m); setFinished(true) }} />
    </div>
  )
}

function R({ sc, ms, gid, on }) {
  const { isLoggedIn } = useUser()
  const pct = ms > 0 ? Math.round((sc / ms) * 100) : 0
  const prev = getHS(gid)
  const isNew = sc > prev
  if (isNew) setHS(gid, sc)
  const labels = ['מתחיל', 'בינוני', 'מתקדם', 'מומחה', 'אלוף']
  const rank = Math.min(labels.length - 1, Math.floor(pct / 25))
  return (
    <div className="game-result-screen" style={{ textAlign: 'center', padding: 40 }}>
      <h2>סיום!</h2>
      <div style={{ fontSize: 48, fontWeight: 800, margin: '24px 0', color: pct >= 80 ? '#22c55e' : pct >= 50 ? '#eab308' : '#ef4444' }}>{pct}%</div>
      <p style={{ fontSize: 18, marginBottom: 8 }}>נקודות: {sc} / {ms}</p>
      {isNew && <p style={{ color: '#eab308', fontWeight: 700 }}>שיא חדש!</p>}
      <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>דירוג: {labels[rank]}</p>
      <ShareResult game={gid} score={sc} max={ms} />
      <div style={{ marginTop: 24, display: 'flex', gap: 12, justifyContent: 'center' }}>
        <button className="restart-btn" onClick={on}>שחק שוב</button>
      </div>
    </div>
  )
}