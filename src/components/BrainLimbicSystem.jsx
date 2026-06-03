import BrainCard from './BrainCard'

const PARTS = [
  { name: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', role: '׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™ ׳•׳׳₪׳™׳–׳•׳“׳™', icon: 'נ—÷ן¸' },
  { name: '׳׳׳™׳’׳“׳׳”', role: '׳₪׳—׳“, ׳¨׳’׳©, ׳–׳™׳›׳¨׳•׳ ׳¨׳’׳©׳™', icon: 'נ˜°' },
  { name: '׳”׳™׳₪׳•׳×׳׳׳•׳¡', role: '׳”׳•׳¨׳׳•׳ ׳™׳, ׳“׳—׳₪׳™׳, ׳‘׳§׳¨׳”', icon: 'ג–ן¸' },
  { name: 'cingulate', role: '׳׳•׳˜׳™׳‘׳¦׳™׳”, ׳‘׳§׳¨׳” ׳¨׳’׳©׳™׳×', icon: 'נ¯' },
  { name: 'septum', role: '׳×׳’׳׳•׳, ׳”׳ ׳׳”, ׳¨׳’׳™׳¢׳”', icon: 'נ˜' },
]

export default function BrainLimbicSystem() {
  return (
    <BrainCard
      title="׳׳¢׳¨׳›׳× ׳׳™׳׳‘׳™׳×"
      subtitle="׳”׳׳•׳— ׳”׳¨׳’׳©׳™ ׳•׳”׳–׳™׳›׳¨׳•׳ ׳™"
      icon="ג₪ן¸"
      functions={PARTS}
      accent="success"
    />
  )
}
