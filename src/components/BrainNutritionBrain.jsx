import BrainCard from './BrainCard'

const FOODS = [
  { name: '׳“׳’׳™ ׳¡׳׳׳•׳', benefit: '׳׳•׳׳’׳” 3 ג€” ׳׳™׳׳׳™׳ ׳•׳¡׳™׳ ׳₪׳¡׳•׳×', score: 5 },
  { name: '׳׳’׳•׳–׳™ ׳׳׳', benefit: '׳׳•׳׳’׳” 3 + ׳ ׳•׳’׳“ ׳—׳׳¦׳•׳', score: 5 },
  { name: '׳×׳¨׳“', benefit: '׳‘׳¨׳–׳ + ׳—׳•׳׳¦׳” ׳₪׳•׳׳™׳×', score: 4 },
  { name: '׳‘׳™׳¦׳™׳', benefit: '׳›׳•׳׳™׳ ג€” ׳׳¦׳˜׳™׳׳›׳•׳׳™׳', score: 5 },
  { name: '׳×׳•׳×׳™׳', benefit: '׳ ׳•׳’׳“׳™ ׳—׳׳¦׳•׳ ג€” ׳–׳™׳›׳¨׳•׳', score: 4 },
  { name: '׳§׳™׳ ׳•׳׳”', benefit: '׳—׳׳‘׳•׳ ׳׳׳ + ׳׳’׳ ׳–׳™׳•׳', score: 4 },
  { name: '׳©׳•׳§׳•׳׳“ ׳׳¨׳™׳¨', benefit: '׳₪׳׳‘׳ ׳•׳׳™׳ ג€” ׳–׳¨׳™׳׳× ׳“׳', score: 4 },
  { name: '׳›׳¨׳•׳‘׳™׳×', benefit: '׳›׳•׳׳™׳ + ׳•׳™׳˜׳׳™׳ K', score: 3 },
]

export default function BrainNutritionBrain() {
  return (
    <BrainCard
      title="׳×׳–׳•׳ ׳” ׳׳•׳—׳™׳×"
      subtitle=""
      icon="נ¥—"
      functions={FOODS}
      accent="success"
    />
  )
}
