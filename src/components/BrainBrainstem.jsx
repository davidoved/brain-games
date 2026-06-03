import BrainCard from './BrainCard'

const PARTS = [
  { name: '׳׳–׳ ׳ ׳₪׳׳•׳', desc: '׳ ׳©׳™׳׳”, ׳§׳¦׳‘ ׳׳‘, ׳׳—׳¥ ׳“׳', icon: 'נ’“' },
  { name: '׳₪׳•׳ ׳¡', desc: '׳×׳ ׳•׳¢׳•׳× ׳¢׳™׳, ׳©׳׳™׳¢׳”, ׳˜׳¢׳', icon: 'נ‘ן¸' },
  { name: '׳×׳׳׳•׳¡', desc: '׳׳׳¡׳¨ ׳—׳•׳©׳™׳ ׳׳§׳׳™׳₪׳”', icon: 'נ‰' },
]

export default function BrainBrainstem() {
  return (
    <BrainCard
      title="׳’׳–׳¢ ׳”׳׳•׳—"
      subtitle="׳₪׳•׳ ׳§׳¦׳™׳•׳× ׳—׳™׳•׳ ׳™׳•׳× ׳׳—׳™׳™׳"
      icon="נ¿"
      functions={PARTS}
      accent="success"
    />
  )
}
