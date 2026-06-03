import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Savant', desc: '׳™׳›׳•׳׳× ׳™׳•׳¦׳׳× ׳“׳•׳₪׳', domain: '׳—׳™׳©׳•׳‘, ׳׳׳ ׳•׳×, ׳–׳™׳›׳¨׳•׳', icon: 'ג­' },
  { name: 'Autism', desc: '׳׳¢׳™׳×׳™׳ ׳¢׳ ׳׳•׳˜׳™׳–׳', rate: '10% ׳׳׳•׳˜׳™׳¡׳˜׳™׳', icon: 'נ§©' },
  { name: 'Acquired', desc: '׳¡׳‘׳׳ ׳˜ ׳¨׳›׳•׳©', cause: 'TBI, ׳©׳‘׳¥', icon: 'נ§ ' },
  { name: 'Memory', desc: '׳–׳™׳›׳¨׳•׳ ׳׳™׳“׳™׳׳•׳’׳¨׳₪׳™', example: 'Kim Peek ג€” 12,000 ׳¡׳₪׳¨׳™׳', icon: 'נ“' },
  { name: 'Calendar', desc: '׳—׳™׳©׳•׳‘ ׳׳•׳— ׳©׳ ׳”', ability: '׳™׳•׳ ׳׳›׳ ׳×׳׳¨׳™׳', icon: 'נ“…' },
]

export default function BrainSavantSyndrome() {
  return (
    <BrainCard
      title="׳×׳¡׳׳•׳ ׳× ׳¡׳‘׳׳ ׳˜"
      subtitle="׳’׳׳•׳ ׳•׳× ׳‘׳§׳•׳₪׳¡׳” ׳׳—׳×"
      icon="ג­"
      functions={ASPECTS}
      accent="warning"
    />
  )
}
