import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Passion', desc: '׳×׳©׳•׳§׳” ׳׳˜׳•׳•׳— ׳׳¨׳•׳', role: 'sustained interest', icon: 'נ”¥' },
  { name: 'Perseverance', desc: '׳׳ ׳׳•׳•׳×׳¨', role: 'despite setbacks', icon: 'נ”ן¸' },
  { name: 'Growth Mindset', desc: '׳׳—׳©׳‘׳× ׳¦׳׳™׳—׳”', role: 'effort creates ability', icon: 'נ±' },
  { name: 'Practice', desc: '׳×׳¨׳’׳•׳ ׳׳›׳•׳•׳', role: 'focused improvement', icon: 'ג±ן¸' }
]

export default function BrainGritScale() {
  return (
    <BrainCard
      title="׳¡׳•׳׳ ׳”׳—׳•׳–׳§׳”"
      subtitle="׳¢׳“ ׳›׳׳” ׳׳×׳” ׳¢׳§׳©׳?"
      icon="נ’×"
      functions={ITEMS}
      accent="success"
    />
  )
}
