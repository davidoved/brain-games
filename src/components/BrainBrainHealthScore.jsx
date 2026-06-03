import BrainCard from './BrainCard'

const CATEGORIES = [
  { name: '׳©׳™׳ ׳”', score: 0, max: 10, icon: 'נ˜´' },
  { name: '׳×׳–׳•׳ ׳”', score: 0, max: 10, icon: 'נ¥—' },
  { name: '׳₪׳¢׳™׳׳•׳× ׳’׳•׳₪׳ ׳™׳×', score: 0, max: 10, icon: 'נƒ' },
  { name: '׳—׳‘׳¨׳×׳™׳•׳×', score: 0, max: 10, icon: 'נ‘¥' },
  { name: '׳׳׳™׳“׳”', score: 0, max: 10, icon: 'נ“' },
  { name: '׳¨׳’׳™׳¢׳”', score: 0, max: 10, icon: 'נ§˜' },
]

export default function BrainBrainHealthScore() {
  return (
    <BrainCard
      title="׳¦׳™׳•׳ ׳‘׳¨׳™׳׳•׳× ׳׳•׳—׳™׳×"
      subtitle=""
      icon="נ¥"
      functions={CATEGORIES}
      accent="secondary"
    />
  )
}
