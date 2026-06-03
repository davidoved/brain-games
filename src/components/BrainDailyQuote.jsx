import { useEffect, useState } from 'react'

const QUOTES = [
  { text: '׳”׳׳•׳— ׳”׳•׳ ׳׳ ׳׳›׳•׳ ׳” ג€” ׳”׳•׳ ׳’׳ ׳©׳¦׳¨׳™׳ ׳׳˜׳₪׳ ׳‘׳•.', author: '׳“"׳¨ ׳¡׳ ׳’׳•׳₪׳˜׳”' },
  { text: '׳›׳ ׳׳™׳׳•׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™ ׳”׳•׳ ׳”׳©׳§׳¢׳” ׳‘׳¢׳×׳™׳“ ׳”׳‘׳¨׳™׳ ׳©׳׳.', author: '׳׳•׳ ׳™׳‘׳¨׳¡׳™׳˜׳× ׳”׳¨׳•׳•׳׳¨׳“' },
  { text: '׳”׳׳•׳— ׳™׳›׳•׳ ׳׳©׳ ׳•׳× ׳׳× ׳¢׳¦׳׳• ׳‘׳›׳ ׳’׳™׳.', author: '׳ ׳•׳¨׳׳ ׳“׳•׳™׳“׳’' },
  { text: '׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳” ׳”׳•׳ ׳”׳–׳™׳›׳¨׳•׳ ׳”׳›׳™ ׳—׳©׳•׳‘ ׳©׳׳ ׳•.', author: '׳׳׳ ׳‘׳׳“׳׳™' },
  { text: '׳×׳©׳•׳׳× ׳׳‘ ׳”׳™׳ ׳”׳׳˜׳‘׳¢ ׳”׳›׳™ ׳™׳§׳¨ ׳©׳ ׳”׳׳׳” ׳”-21.', author: '׳§׳׳׳‘ ׳§׳׳¨' },
  { text: '׳©׳™׳ ׳” ׳”׳™׳ ׳”׳–׳׳ ׳©׳‘׳• ׳”׳׳•׳— ׳׳—׳“׳© ׳׳× ׳¢׳¦׳׳•.', author: '׳׳׳˜ ׳•׳•׳§׳¨' },
  { text: '׳₪׳¢׳™׳׳•׳× ׳’׳•׳₪׳ ׳™׳× ׳׳—׳“׳©׳” ׳׳× ׳×׳׳™ ׳”׳׳•׳—.', author: '׳•׳•׳ ׳“׳™ ׳¡׳•׳–׳•׳§׳™' },
  { text: '׳׳׳™׳“׳” ׳׳›׳ ׳”׳—׳™׳™׳ ׳”׳™׳ ׳”׳׳₪׳×׳— ׳׳¢׳׳™׳“׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×.', author: '׳¨׳™׳¦׳¨׳“ ׳¨׳¡׳˜׳§' },
]

export default function BrainDailyQuote() {
  const [index, setIndex] = useState(0)
  const q = QUOTES[index]

  useEffect(() => {
    const today = new Date().getDate()
    setIndex(today % QUOTES.length)
  }, [])

  return (
    <div className="glass" style={{ padding: 20, borderRadius: 16, textAlign: 'center', maxWidth: 520, margin: '0 auto', position: 'relative' }}>
      <div style={{ fontSize: 28, opacity: 0.3, position: 'absolute', top: 8, right: 16 }}>ג</div>
      <p style={{ fontSize: 15, lineHeight: 1.7, fontStyle: 'italic', marginBottom: 10, direction: 'rtl' }}>{q.text}</p>
      <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 700 }}>ג€” {q.author}</div>
    </div>
  )
}
