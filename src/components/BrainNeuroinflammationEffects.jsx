import BrainCard from './BrainCard'

const SOURCES = [
  { name: 'Infection', desc: 'bacteria, virus ג€” CNS', result: 'sickness behavior', icon: 'נ¦ ' },
  { name: 'Trauma', desc: 'TBI ג€” blood-brain breach', result: 'chronic microglia', icon: 'נ’¥' },
  { name: 'Autoimmune', desc: 'MS ג€” attacks myelin', result: 'demyelination', icon: 'נ›¡ן¸' },
  { name: 'Aging', desc: 'inflammaging ג€” low-grade', result: 'cognitive decline', icon: 'נ‘´' },
  { name: 'Diet', desc: 'high sugar, fat', result: 'neuroinflammation', icon: 'נ”' },
]

export default function BrainNeuroinflammationEffects() {
  return (
    <BrainCard
      title="׳“׳׳§׳× ׳ ׳•׳™׳¨׳•׳ ׳׳™׳×"
      subtitle="׳׳§׳•׳¨׳•׳× ׳•׳×׳•׳¦׳׳•׳× ג€” ׳”׳׳•׳— ׳‘׳•׳¢׳¨"
      icon="נ”¥"
      functions={SOURCES}
      accent="primary"
    />
  )
}
