import BrainCard from './BrainCard'

const ROLES = [
  { name: 'myelination', desc: '׳׳™׳׳׳™׳ ג€” insulation ׳¡׳™׳‘׳™׳', speed: '100x faster ג€” saltatory', icon: 'נ§¬' },
  { name: 'Metabolic', desc: '׳׳§׳˜׳˜ ג€” ׳׳ ׳¨׳’׳™׳” ׳׳¡׳™׳‘׳™׳', supply: 'lactate shuttle', icon: 'ג¡' },
  { name: 'Plasticity', desc: 'remyelination ג€” ׳×׳™׳§׳•׳', trigger: 'learning, injury', icon: 'נ”„' },
  { name: 'MS', desc: 'demyelination ג€” ׳₪׳’׳™׳¢׳”', result: 'slowing, block of conduction', icon: 'ג ן¸' },
  { name: 'Aging', desc: 'myelin thinning ג€” ׳™׳¨׳™׳“׳”', result: 'cognitive slowing', icon: 'נ‘´' },
]

export default function BrainOligodendrocytes() {
  return (
    <BrainCard
      title="׳׳•׳׳™׳’׳•׳“׳ ׳“׳¨׳•׳¦׳™׳˜׳™׳"
      subtitle="׳׳™׳׳׳™׳ ג€” ׳”׳׳‘׳•׳“׳“׳™׳ ׳©׳ ׳”׳׳•׳—"
      icon="נ§¬"
      functions={ROLES}
      accent="primary"
    />
  )
}
