import { useState } from 'react'

const NOOTS = [
  { id: 'omega3', name: '׳׳•׳׳’׳”-3', emoji: 'נ', desc: 'DHA/EPA ג€” ׳׳‘׳ ׳” ׳׳׳‘׳¨׳ ׳•׳× ׳¢׳¦׳‘׳™׳•׳×', tags: ['׳×׳׳™׳›׳” ׳׳‘׳ ׳™׳×'] },
  { id: 'caffeine', name: '׳§׳₪׳׳™׳ + L-Theanine', emoji: 'ג˜•', desc: '׳¢׳™׳¨׳ ׳•׳× ׳׳׳ ׳—׳¨׳“׳”', tags: ['׳׳ ׳¨׳’׳™׳”'] },
  { id: 'creatine', name: '׳§׳¨׳™׳׳˜׳™׳', emoji: 'נ’×', desc: 'ATP ׳׳•׳—׳™ ג€” ׳–׳™׳›׳¨׳•׳ ׳•׳׳”׳™׳¨׳•׳×', tags: ['׳׳ ׳¨׳’׳™׳”', '׳–׳™׳›׳¨׳•׳'] },
  { id: 'bacopa', name: '׳‘׳§׳•׳₪׳” ׳׳•׳ ׳™׳™׳¨׳™', emoji: 'נ¿', desc: '׳׳¦׳˜׳™׳׳›׳•׳׳™׳ ג€” ׳–׳™׳›׳¨׳•׳ ׳׳¨׳•׳ ׳˜׳•׳•׳—', tags: ['׳–׳™׳›׳¨׳•׳'] },
  { id: 'rhodiola', name: '׳¨׳•׳“׳™׳•׳׳” ׳¨׳•׳–׳™׳׳”', emoji: 'נ¸', desc: '׳¢׳׳™׳“׳•׳× ׳׳׳—׳¥ ׳•׳¢׳™׳™׳₪׳•׳×', tags: ['׳¢׳׳™׳“׳•׳×'] },
  { id: 'lion', name: 'Lions Mane', emoji: 'נ„', desc: 'NGF ג€” ׳¦׳׳™׳—׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳', tags: ['׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×'] },
  { id: 'magnesium', name: '׳׳’׳ ׳–׳™׳•׳ ׳×reonate', emoji: 'ג¡', desc: '׳—׳“׳™׳¨׳•׳× ׳׳׳•׳— ג€” ׳¨׳™׳›׳•׳– ׳•׳©׳™׳ ׳”', tags: ['׳¨׳™׳›׳•׳–', '׳©׳™׳ ׳”'] },
  { id: 'ginkgo', name: '׳’׳™׳ ׳§׳• ׳‘׳™׳׳•׳‘׳”', emoji: 'נ³', desc: '׳–׳¨׳™׳׳× ׳“׳ ׳׳•׳—׳™׳×', tags: ['׳–׳¨׳™׳׳”'] },
]

function BrainNootropicStack() {
  const [stack, setStack] = useState(() => {
    try { return JSON.parse(localStorage.getItem('brain_noot_stack') || '[]') } catch { return [] }
  })
  const [view, setView] = useState('build')

  const toggle = (id) => {
    const next = stack.includes(id) ? stack.filter(x => x !== id) : [...stack, id]
    setStack(next)
    localStorage.setItem('brain_noot_stack', JSON.stringify(next))
  }

  const selected = NOOTS.filter(n => stack.includes(n.id))
  const tags = [...new Set(selected.flatMap(n => n.tags))]

  return (
    <div>
      <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
        <button onClick={() => setView('build')} className="restart-btn" style={{
          flex: 1, fontSize: 12,
          background: view === 'build' ? 'rgba(46, 196, 182,0.15)' : undefined,
          color: view === 'build' ? 'var(--primary)' : undefined,
        }}>׳‘׳ ׳” ׳¡׳˜׳׳§</button>
        <button onClick={() => setView('review')} className="restart-btn" style={{
          flex: 1, fontSize: 12,
          background: view === 'review' ? 'rgba(46, 196, 182,0.15)' : undefined,
          color: view === 'review' ? 'var(--primary)' : undefined,
        }}>׳”׳¡׳˜׳׳§ ׳©׳׳™ ({selected.length})</button>
      </div>

      {view === 'build' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {NOOTS.map(n => {
            const active = stack.includes(n.id)
            return (
              <button
                key={n.id}
                onClick={() => toggle(n.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '10px 12px',
                  borderRadius: 10,
                  border: `1px solid ${active ? 'rgba(46, 196, 182,0.3)' : 'rgba(255,255,255,0.08)'}`,
                  fontFamily: 'inherit',
                  cursor: 'pointer',
                  background: active ? 'rgba(46, 196, 182,0.06)' : 'rgba(255,255,255,0.02)',
                  color: 'var(--text)',
                  outline: 'none',
                  textAlign: 'right',
                  direction: 'rtl',
                }}
              >
                <span style={{ fontSize: 20 }}>{n.emoji}</span>
                <div style={{ flex: 1, textAlign: 'right' }}>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{n.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{n.desc}</div>
                </div>
                <span style={{
                  width: 22, height: 22, borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: active ? 'var(--primary)' : 'rgba(255,255,255,0.08)',
                  color: active ? '#000' : 'var(--text-muted)',
                  fontSize: 12, fontWeight: 700,
                }}>{active ? 'ג“' : ''}</span>
              </button>
            )
          })}
        </div>
      )}

      {view === 'review' && (
        <div style={{ textAlign: 'center' }}>
          {selected.length === 0 ? (
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', padding: '20px 0' }}>
              ׳¢׳“׳™׳™׳ ׳׳ ׳‘׳—׳¨׳× ׳ ׳•׳˜׳¨׳•׳₪׳™׳. ׳¢׳‘׳•׳¨ ׳׳׳©׳•׳ ׳™׳× "׳‘׳ ׳” ׳¡׳˜׳׳§".
            </div>
          ) : (
            <>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10 }}>׳”׳¡׳˜׳׳§ ׳©׳׳:</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 14 }}>
                {selected.map(n => (
                  <div key={n.id} style={{
                    display: 'flex', alignItems: 'center', gap: 6,
                    padding: '6px 12px',
                    borderRadius: 20,
                    background: 'rgba(46, 196, 182,0.1)',
                    border: '1px solid rgba(46, 196, 182,0.2)',
                    fontSize: 12,
                  }}>
                    <span>{n.emoji}</span>
                    <span>{n.name}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center', marginBottom: 14 }}>
                {tags.map(t => (
                  <span key={t} style={{ fontSize: 11, padding: '3px 8px', borderRadius: 8, background: 'rgba(255,255,255,0.06)', color: 'var(--text-muted)' }}>{t}</span>
                ))}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 10 }}>
                ג ן¸ ׳×׳׳™׳“ ׳”׳×׳™׳™׳¢׳¥ ׳¢׳ ׳¨׳•׳₪׳ ׳׳₪׳ ׳™ ׳¦׳¨׳™׳›׳× ׳×׳•׳¡׳₪׳™׳. ׳”׳׳™׳“׳¢ ׳›׳׳ ׳׳—׳™׳ ׳•׳›׳™ ׳‘׳׳‘׳“.
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}

export default BrainNootropicStack
