import BrainCard from './BrainCard'

const MECHANISMS = [
  { name: 'Anti-inflammatory', desc: '׳׳¢׳›׳‘ COX-2, cytokines', effect: '׳׳₪׳—׳™׳× ׳“׳׳§׳× ׳׳•׳—׳™׳×', icon: 'נ”¥' },
  { name: 'Anti-oxidant', desc: '׳׳ ׳§׳” ROS ג€” ׳¨׳“׳™׳§׳׳™׳ ׳—׳•׳₪׳©׳™׳™׳', effect: '׳׳’׳ ׳¢׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳', icon: 'נ›¡ן¸' },
  { name: 'BDNF', desc: '׳׳’׳‘׳™׳¨ ׳™׳™׳¦׳•׳¨ ג€” neurogenesis', effect: '׳׳׳™׳“׳” ׳׳©׳•׳₪׳¨׳×', icon: 'נ±' },
  { name: 'Amyloid', desc: '׳׳₪׳¨׳§ plaques ג€” Alzheimer', effect: '׳׳₪׳—׳™׳× ׳¡׳™׳›׳•׳', icon: 'נ§¬' },
  { name: 'Mood', desc: 'serotonin, dopamine ג€” balance', effect: '׳׳¦׳‘ ׳¨׳•׳— ׳׳©׳•׳₪׳¨', icon: 'נ˜' },
]

export default function BrainCurcuminBrain() {
  return (
    <BrainCard
      title="׳›׳•׳¨׳›׳•׳ ׳•׳׳•׳—"
      subtitle="׳×׳‘׳׳™׳ ׳”׳•׳“׳™ ג€” ׳׳₪׳§׳˜ ׳ ׳•׳™׳¨׳•-׳׳’׳"
      icon="נ§¡"
      functions={MECHANISMS}
      accent="warning"
    />
  )
}
