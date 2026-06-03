import BrainCard from './BrainCard'

const FACTORS = [
  { name: '׳—׳‘׳¨׳×׳™׳•׳×', score: 0, max: 10 },
  { name: '׳₪׳¢׳™׳׳•׳× ׳’׳•׳₪׳ ׳™׳×', score: 0, max: 10 },
  { name: '׳©׳™׳ ׳” ׳˜׳•׳‘׳”', score: 0, max: 10 },
  { name: '׳׳“׳™׳˜׳¦׳™׳”', score: 0, max: 10 },
  { name: '׳—׳‘׳¨׳™׳ ׳×׳•׳׳›׳™׳', score: 0, max: 10 },
  { name: '׳™׳¢׳“׳™׳ ׳‘׳¨׳•׳¨׳™׳', score: 0, max: 10 },
]

export default function BrainResilience() {
  return (
    <BrainCard
      title="׳¨׳–׳™׳׳™׳׳ ׳¡ ׳׳•׳—׳™"
      subtitle=""
      icon="נ³"
      functions={FACTORS}
      accent="coral"
    />
  )
}
