import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Forward', desc: '׳—׳–׳¨׳” ׳§׳“׳™׳׳”', span: '7ֲ±2', icon: 'ג¡ן¸' },
  { name: 'Backward', desc: '׳—׳–׳¨׳” ׳׳—׳•׳¨׳”', span: '5ֲ±2', icon: 'ג¬…ן¸' },
  { name: 'WM', desc: '׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”', role: 'manipulation + storage', icon: 'נ§ ' },
  { name: 'Phone', desc: '׳׳¡׳₪׳¨ ׳˜׳׳₪׳•׳', example: '7 ׳¡׳₪׳¨׳•׳×', icon: 'נ“' },
  { name: 'Chunking', desc: '׳§׳™׳‘׳•׳¥', result: '׳׳¨׳—׳™׳‘ ׳§׳™׳‘׳•׳׳×', icon: 'נ“¦' },
]

export default function BrainDigitSpan() {
  return (
    <BrainCard
      title="Digit Span"
      subtitle="׳›׳׳” ׳¡׳₪׳¨׳•׳× ׳×׳–׳›׳•׳¨?"
      icon="נ“"
      functions={ASPECTS}
      accent="warning"
    />
  )
}
