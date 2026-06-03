import BrainCard from './BrainCard'

const FACTORS = [
  { name: '׳׳׳™׳“׳” ׳׳×׳׳“׳×', impact: 'ג… ׳׳’׳', icon: 'נ“' },
  { name: '׳—׳‘׳¨׳×׳™׳•׳×', impact: 'ג… ׳׳’׳', icon: 'נ‘¥' },
  { name: '׳₪׳¢׳™׳׳•׳× ׳’׳•׳₪׳ ׳™׳×', impact: 'ג… ׳׳’׳', icon: 'נƒ' },
  { name: '׳×׳–׳•׳ ׳” ׳‘׳¨׳™׳׳”', impact: 'ג… ׳׳’׳', icon: 'נ¥—' },
  { name: '׳©׳™׳ ׳” ׳׳™׳›׳•׳×׳™׳×', impact: 'ג… ׳׳’׳', icon: 'נ˜´' },
  { name: '׳׳—׳•׳× ׳›׳¨׳•׳ ׳™', impact: 'ג ׳׳–׳™׳§', icon: 'נ˜°' },
  { name: '׳‘׳™׳“׳•׳“ ׳—׳‘׳¨׳×׳™', impact: 'ג ׳׳–׳™׳§', icon: 'נ ' },
  { name: '׳—׳•׳¡׳¨ ׳₪׳¢׳™׳׳•׳×', impact: 'ג ׳׳–׳™׳§', icon: 'נ›‹ן¸' },
]

export default function BrainAgingBrain() {
  return (
    <BrainCard
      title="׳”׳׳•׳— ׳”׳׳×׳‘׳’׳¨"
      subtitle=""
      icon="נ§“"
      functions={FACTORS}
      accent="coral"
    />
  )
}
