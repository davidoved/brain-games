import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Hormone', desc: '׳”׳•׳¨׳׳•׳ ׳¡׳˜׳¨׳¡', type: 'glucocorticoid', icon: 'נ”¥' },
  { name: 'Morning', desc: '׳©׳™׳ ׳‘׳‘׳•׳§׳¨', pattern: 'CAR ג€” Cortisol Awakening Response', icon: 'נ…' },
  { name: 'Memory', desc: '׳׳₪׳§׳˜ ׳¢׳ ׳–׳™׳›׳¨׳•׳', acute: '׳׳—׳–׳§, chronic = ׳₪׳•׳’׳¢', icon: 'נ§ ' },
  { name: 'Hippocampus', desc: '׳¨׳¦׳₪׳˜׳•׳¨׳™׳ ׳‘׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', finding: '׳™׳•׳×׳¨ ׳¨׳¦׳₪׳˜׳•׳¨׳™׳ = ׳¨׳’׳™׳©׳•׳×', icon: 'נ¯' },
  { name: 'Sleep', desc: '׳₪׳•׳’׳¢ ׳‘׳©׳™׳ ׳”', effect: '׳§׳©׳” ׳׳”׳™׳¨׳“׳, ׳§׳ ׳׳”׳×׳¢׳•׳¨׳¨', icon: 'נ™' },
]

export default function BrainCortisol() {
  return (
    <BrainCard
      title="׳§׳•׳¨׳˜׳™׳–׳•׳"
      subtitle="׳”׳•׳¨׳׳•׳ ׳”׳¡׳˜׳¨׳¡"
      icon="נ”¥"
      functions={ASPECTS}
      accent="teal"
    />
  )
}
