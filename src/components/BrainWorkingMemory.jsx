import { useState, useCallback } from 'react'

function BrainWorkingMemory() {
  const [phase, setPhase] = useState('idle')
  const [sequence, setSequence] = useState([])
  const [userInput, setUserInput] = useState([])
  const [level, setLevel] = useState(3)
  const [bestLevel, setBestLevel] = useState(() => {
    try { return Number.parseInt(localStorage.getItem('brain_wm_best') || '3') } catch { return 3 }
  })

  const generateSequence = (len) => {
    const seq = []
    for (let i = 0; i < len; i++) {
      seq.push(Math.floor(Math.random() * 10))
    }
    return seq
  }

  const start = useCallback(() => {
    const seq = generateSequence(level)
    setSequence(seq)
    setUserInput([])
    setPhase('show')
    let i = 0
    const id = setInterval(() => {
      i++
      if (i >= seq.length) {
        clearInterval(id)
        setPhase('input')
      }
    }, 800)
  }, [level])

  const handleDigit = (d) => {
    if (phase !== 'input') return
    const next = [...userInput, d]
    setUserInput(next)
    if (next.length === sequence.length) {
      const correct = next.every((v, i) => v === sequence[i])
      if (correct) {
        setPhase('correct')
        const newLevel = level + 1
        setLevel(newLevel)
        if (newLevel > bestLevel) {
          setBestLevel(newLevel)
          localStorage.setItem('brain_wm_best', String(newLevel))
        }
      } else {
        setPhase('wrong')
      }
    }
  }

  const reset = () => {
    setPhase('idle')
    setSequence([])
    setUserInput([])
    setLevel(3)
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>׳׳™׳׳•׳ ׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>׳¨׳׳” {level} ֲ· ׳©׳™׳: {bestLevel}</div>
        </div>
        <div style={{ fontSize: 20 }}>נ§ </div>
      </div>

      {phase === 'idle' && (
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 14 }}>
            ׳–׳›׳•׳¨ ׳׳× ׳”׳¡׳“׳¨׳” ׳©׳ ׳¡׳₪׳¨׳•׳× ׳©׳×׳•׳¦׳’, ׳•׳”׳§׳׳“ ׳׳•׳×׳” ׳‘׳¡׳“׳¨ ׳”׳ ׳›׳•׳.
          </div>
          <button onClick={start} className="restart-btn" style={{ fontSize: 13 }}>׳”׳×׳—׳</button>
        </div>
      )}

      {phase === 'show' && (
        <div style={{ textAlign: 'center', padding: '30px 0' }}>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 10 }}>׳–׳›׳•׳¨ ׳׳× ׳”׳¡׳“׳¨׳”:</div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
            {sequence.map((d, i) => (
              <div
                key={`seq-${d}-${i}`}
                style={{
                  width: 44, height: 44, borderRadius: 10,
                  background: 'rgba(46, 196, 182,0.1)',
                  border: '1px solid rgba(46, 196, 182,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 22, fontWeight: 800, color: 'var(--primary)',
                  animation: `fadeIn 0.3s ease ${i * 0.1}s both`,
                }}
              >
                {d}
              </div>
            ))}
          </div>
        </div>
      )}

      {phase === 'input' && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 10 }}>׳”׳§׳׳“ ׳׳× ׳”׳¡׳“׳¨׳”:</div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 16, minHeight: 44 }}>
            {sequence.map((_, i) => {
              const hasValue = userInput[i] != null
              return (
              <div
                key={`slot-${i}`}
                style={{
                  width: 40, height: 44, borderRadius: 10,
                  background: hasValue ? 'rgba(46, 196, 182,0.15)' : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${hasValue ? 'rgba(46, 196, 182,0.4)' : 'rgba(255,255,255,0.1)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 20, fontWeight: 700, color: 'var(--primary)',
                }}
              >
                {hasValue ? userInput[i] : ''}
              </div>
              )
            })}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6, maxWidth: 220, margin: '0 auto' }}>
            {[1,2,3,4,5,6,7,8,9,0].map(d => (
              <button
                key={d}
                onClick={() => handleDigit(d)}
                className="restart-btn"
                style={{ padding: '10px 0', fontSize: 16, minWidth: 0 }}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      )}

      {phase === 'correct' && (
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>ג…</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#00c853', marginBottom: 6 }}>׳ ׳›׳•׳!</div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>׳”׳¡׳“׳¨׳” ׳”׳™׳™׳×׳”: {sequence.join(' ')}</div>
          <button onClick={start} className="restart-btn" style={{ fontSize: 13 }}>׳¨׳׳” ׳”׳‘׳׳” ({level}) ג</button>
        </div>
      )}

      {phase === 'wrong' && (
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>ג</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: '#f44336', marginBottom: 6 }}>׳˜׳¢׳•׳×</div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 4 }}>׳”׳¡׳“׳¨׳” ׳”׳™׳™׳×׳”: {sequence.join(' ')}</div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>׳”׳§׳׳“׳×: {userInput.join(' ')}</div>
          <button onClick={reset} className="restart-btn" style={{ fontSize: 13 }}>׳”׳×׳—׳ ׳׳—׳“׳©</button>
        </div>
      )}
    </div>
  )
}

export default BrainWorkingMemory
