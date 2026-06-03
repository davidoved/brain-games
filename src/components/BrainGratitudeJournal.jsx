import { useState } from 'react'

function getData() {
  try {
    return JSON.parse(localStorage.getItem('brain_gratitude') || '[]')
  } catch {
    return []
  }
}

function BrainGratitudeJournal() {
  const [entries, setEntries] = useState(() => getData())
  const [input, setInput] = useState('')
  const [showAll, setShowAll] = useState(false)

  const today = new Date().toISOString().split('T')[0]
  const todayEntries = entries.filter(e => e.date === today)

  const addEntry = () => {
    if (!input.trim()) return
    const next = [{ text: input.trim(), date: today, time: Date.now() }, ...entries]
    setEntries(next)
    localStorage.setItem('brain_gratitude', JSON.stringify(next))
    setInput('')
  }

  const displayed = showAll ? entries : entries.slice(0, 5)

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>׳™׳•׳׳ ׳”׳›׳¨׳× ׳×׳•׳“׳”</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{todayEntries.length} ׳”׳™׳•׳ ֲ· {entries.length} ׳¡׳ ׳”׳›׳</div>
        </div>
        <div style={{ fontSize: 20 }}>נ™</div>
      </div>

      <div style={{ marginBottom: 12 }}>
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addEntry()}
          placeholder="׳׳׳” ׳׳×׳” ׳׳•׳“׳” ׳”׳™׳•׳?"
          style={{
            width: '100%',
            padding: '10px 14px',
            borderRadius: 10,
            border: '1px solid rgba(255,255,255,0.1)',
            background: 'rgba(255,255,255,0.03)',
            color: 'var(--text)',
            fontFamily: 'inherit',
            fontSize: 14,
            outline: 'none',
            boxSizing: 'border-box',
          }}
        />
        <button onClick={addEntry} className="restart-btn" style={{ marginTop: 8, width: '100%', fontSize: 12 }}>
          ׳”׳•׳¡׳£ ג
        </button>
      </div>

      {displayed.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {displayed.map((entry, i) => (
            <div
              key={entry.time}
              style={{
                padding: '8px 12px',
                borderRadius: 10,
                background: entry.date === today ? 'rgba(0,200,83,0.06)' : 'rgba(255,255,255,0.02)',
                border: `1px solid ${entry.date === today ? 'rgba(0,200,83,0.15)' : 'rgba(255,255,255,0.05)'}`,
                fontSize: 13,
                color: 'var(--text-secondary)',
              }}
            >
              <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{entry.date}</span>
              <span style={{ margin: '0 6px' }}>ֲ·</span>
              {entry.text}
            </div>
          ))}
          {entries.length > 5 && (
            <button
              onClick={() => setShowAll(!showAll)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                fontSize: 11,
                textAlign: 'center',
                fontFamily: 'inherit',
              }}
            >
              {showAll ? '׳”׳¦׳’ ׳₪׳—׳•׳×' : `׳”׳¦׳’ ׳¢׳•׳“ ${entries.length - 5}`}
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default BrainGratitudeJournal
