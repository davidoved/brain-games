import { useState, useEffect, useRef } from 'react'

const WORDS = ['׳׳“׳•׳', '׳›׳—׳•׳', '׳™׳¨׳•׳§', '׳¦׳”׳•׳‘', '׳¡׳’׳•׳']
const COLORS = ['#f44336', '#2196f3', '#00c853', '#ffc107', '#a855f7']

function BrainColorStroop() {
  const [phase, setPhase] = useState('idle')
  const [round, setRound] = useState(0)
  const [current, setCurrent] = useState({ word: '', color: '' })
  const [score, setScore] = useState(0)
  const [rtSum, setRtSum] = useState(0)
  const [startTime, setStartTime] = useState(0)
  const totalRounds = 10
  const timerRef = useRef(null)

  const nextRound = () => {
    const wordIdx = Math.floor(Math.random() * WORDS.length)
    let colorIdx = Math.floor(Math.random() * COLORS.length)
    if (Math.random() > 0.5) colorIdx = wordIdx
    else while (colorIdx === wordIdx) colorIdx = Math.floor(Math.random() * COLORS.length)
    setCurrent({ word: WORDS[wordIdx], color: COLORS[colorIdx] })
    setStartTime(Date.now())
  }

  const start = () => {
    setPhase('playing')
    setRound(0)
    setScore(0)
    setRtSum(0)
    nextRound()
  }

  const pick = (colorIdx) => {
    if (phase !== 'playing') return
    const rt = Date.now() - startTime
    const correct = COLORS[colorIdx] === current.color
    if (correct) {
      setScore(s => s + 1)
      setRtSum(r => r + rt)
    }
    const next = round + 1
    if (next >= totalRounds) {
      setPhase('done')
    } else {
      setRound(next)
      nextRound()
    }
  }

  const avgRT = score > 0 ? Math.round(rtSum / score) : 0

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div style={{ fontSize: 14, fontWeight: 700 }}>׳׳₪׳§׳˜ ׳¡׳˜׳¨׳•׳₪</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
          {phase === 'playing' ? `${round + 1}/${totalRounds}` : `׳ ׳›׳•׳: ${score}/${totalRounds}`}
        </div>
      </div>

      {phase === 'idle' && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 14 }}>
            ׳׳—׳¥ ׳¢׳ ׳¦׳‘׳¢ ׳”׳˜׳§׳¡׳˜, ׳׳ ׳¢׳ ׳”׳׳™׳׳”. ׳–׳” ׳§׳©׳” ׳›׳™ ׳”׳׳•׳— ׳§׳•׳¨׳ ׳׳•׳˜׳•׳׳˜׳™׳×!
          </div>
          <button onClick={start} className="restart-btn" style={{ fontSize: 13 }}>׳”׳×׳—׳</button>
        </div>
      )}

      {phase === 'playing' && (
        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontSize: 32, fontWeight: 800, color: current.color,
            marginBottom: 16, minHeight: 44,
            fontFamily: 'inherit',
          }}>
            {current.word}
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
            {COLORS.map((c, i) => (
              <button
                key={i}
                onClick={() => pick(i)}
                style={{
                  width: 44, height: 44, borderRadius: '50%',
                  background: c,
                  border: '2px solid rgba(255,255,255,0.2)',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              />
            ))}
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 8 }}>׳׳—׳¥ ׳¢׳ ׳¦׳‘׳¢ ׳”׳˜׳§׳¡׳˜</div>
        </div>
      )}

      {phase === 'done' && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>נ¨</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--primary)', marginBottom: 6 }}>
            {score}/{totalRounds} ׳ ׳›׳•׳ ׳•׳×
          </div>
          {score > 0 && (
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 8 }}>
              ׳–׳׳ ׳×׳’׳•׳‘׳” ׳׳׳•׳¦׳¢: {avgRT}ms
            </div>
          )}
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 12, lineHeight: 1.6 }}>
            {avgRT > 800 ? '׳׳₪׳§׳˜ ׳¡׳˜׳¨׳•׳₪ ׳—׳–׳§ ג€” ׳”׳׳•׳— ׳©׳׳ ׳§׳•׳¨׳ ׳׳•׳˜׳•׳׳˜׳™׳×!' : avgRT > 500 ? '׳“׳™ ׳˜׳•׳‘ ג€” ׳™׳© ׳׳ ׳©׳׳™׳˜׳” ׳—׳׳§׳™׳×' : '׳׳¦׳•׳™׳! ׳©׳׳™׳˜׳” ׳’׳‘׳•׳”׳” ׳¢׳ ׳”׳׳™׳ ׳”׳™׳‘׳™׳¦׳™׳”'}
          </div>
          <button onClick={start} className="restart-btn" style={{ fontSize: 12 }}>׳©׳—׳§ ׳©׳•׳‘</button>
        </div>
      )}
    </div>
  )
}

export default BrainColorStroop
