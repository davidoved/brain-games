import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: '׳׳¨׳—׳‘ ׳•׳ ׳™׳•׳•׳˜', desc: '׳׳₪׳×׳— ׳׳₪׳” ׳׳ ׳˜׳׳™׳× ׳©׳ ׳”׳¡׳‘׳™׳‘׳”', icon: 'נ—÷ן¸' },
  { name: '׳×׳©׳•׳׳× ׳׳‘ ׳׳¨׳—׳‘׳™׳×', desc: '׳׳׳§׳“ ׳׳× ׳”׳׳‘׳˜ ׳•׳”׳§׳©׳‘', icon: 'נ‘ן¸' },
  { name: '׳©׳™׳׳•׳‘ ׳—׳•׳©׳™', desc: '׳׳׳—׳“ ׳׳’׳¢, ׳¨׳׳™׳™׳” ׳•׳©׳׳™׳¢׳”', icon: 'נ§©' },
  { name: '׳—׳©׳‘׳•׳ ׳•׳׳¡׳₪׳¨׳™׳', desc: '׳¢׳™׳‘׳•׳“ ׳›׳׳•׳×׳™ ׳•׳™׳—׳¡׳™׳ ׳׳¨׳—׳‘׳™׳™׳', icon: 'נ”¢' },
]

export default function BrainParietalCortex() {
  return (
    <BrainCard
      title="׳§׳•׳¨׳˜׳§׳¡ ׳₪׳¨׳™׳׳˜׳׳™"
      subtitle="׳׳¨׳—׳‘, ׳×׳©׳•׳׳× ׳׳‘ ׳•׳©׳™׳׳•׳‘ ׳—׳•׳©׳™"
      icon="נ—÷ן¸"
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
