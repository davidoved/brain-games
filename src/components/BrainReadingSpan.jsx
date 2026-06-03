import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Reading', desc: '׳§׳¨׳ ׳׳©׳₪׳˜', task: '׳–׳›׳•׳¨ ׳׳™׳׳” ׳׳—׳¨׳•׳ ׳”', icon: 'נ“–' },
  { name: 'Span', desc: '׳§׳™׳‘׳•׳׳× ׳׳•׳¨׳—׳‘׳×', measure: '׳׳¡׳₪׳¨ ׳׳©׳₪׳˜׳™׳', icon: 'נ“' },
  { name: 'Daneman', desc: 'Daneman & Carpenter', year: '1980', icon: 'נ”¬' },
  { name: 'Comprehension', desc: '׳ correlated ׳¢׳ ׳”׳‘׳ ׳”', finding: '׳™׳•׳×׳¨ ׳˜׳•׳‘ ׳-digit span', icon: 'נ§ ' },
  { name: 'WM', desc: '׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳” + ׳©׳₪׳”', role: 'storage + processing', icon: 'ג¡' },
]

export default function BrainReadingSpan() {
  return (
    <BrainCard
      title="Reading Span"
      subtitle="׳§׳¨׳, ׳”׳‘׳, ׳–׳›׳•׳¨"
      icon="נ“–"
      functions={ASPECTS}
      accent="coral"
    />
  )
}
