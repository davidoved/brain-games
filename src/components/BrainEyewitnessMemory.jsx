import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Testimony', desc: '׳¢׳“׳•׳× ׳¨׳׳™׳™׳”', importance: '75% ׳×׳‘׳™׳¢׳•׳× ׳©׳•׳•׳', icon: 'נ‘ן¸' },
  { name: 'Stress', desc: '׳׳—׳¥ ׳₪׳•׳’׳¢', effect: '׳–׳™׳›׳¨׳•׳ ׳’׳¨׳•׳¢ ׳™׳•׳×׳¨', icon: 'ג¡' },
  { name: 'Weapon', desc: '׳׳₪׳§׳˜ ׳”׳ ׳©׳§', focus: '׳ ׳©׳§ ג† ׳₪׳ ׳™׳', icon: 'נ”«' },
  { name: 'Lineup', desc: '׳׳‘׳—׳ ׳–׳™׳”׳•׳™', bias: '׳”׳¨׳׳–, ׳”׳–׳™׳”׳•׳™ ׳”׳¨׳׳©׳•׳', icon: 'נ¯' },
  { name: 'Reform', desc: '׳©׳™׳₪׳•׳¨׳™׳', methods: 'double-blind, sequential', icon: 'ג…' },
]

export default function BrainEyewitnessMemory() {
  return (
    <BrainCard
      title="Eyewitness Memory"
      subtitle="׳”׳¢׳™׳ ׳¨׳•׳׳” ג€” ׳”׳׳•׳— ׳˜׳•׳¢׳”"
      icon="נ‘ן¸"
      functions={ASPECTS}
      accent="primary"
    />
  )
}
