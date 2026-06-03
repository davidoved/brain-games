import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Part A', desc: '׳—׳™׳‘׳•׳¨ ׳׳¡׳₪׳¨׳™׳', measure: '׳׳”׳™׳¨׳•׳× ׳¢׳™׳‘׳•׳“', icon: '1ן¸גƒ£' },
  { name: 'Part B', desc: '׳׳¡׳₪׳¨ + ׳׳•׳×', measure: '׳’׳׳™׳©׳•׳× ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳×', icon: 'נ”₪' },
  { name: 'Difference', desc: 'B-A = switching', meaning: '׳¢׳׳•׳× ׳”׳—׳׳₪׳× ׳׳©׳™׳׳•׳×', icon: 'ג—' },
  { name: 'Age', desc: '׳׳׳˜ ׳¢׳ ׳”׳’׳™׳', norm: '׳˜׳‘׳׳׳•׳× ׳’׳™׳', icon: 'נ‘´' },
  { name: 'Dementia', desc: '׳׳¢׳§׳‘ ׳׳™׳•׳', finding: 'B-A ׳׳•׳’׳“׳', icon: 'ג ן¸' },
]

export default function BrainTrailMaking() {
  return (
    <BrainCard
      title="Trail Making Test"
      subtitle="׳—׳‘׳¨ ׳׳× ׳”׳ ׳§׳•׳“׳•׳×"
      icon="נ”¢"
      functions={ASPECTS}
      accent="teal"
    />
  )
}
