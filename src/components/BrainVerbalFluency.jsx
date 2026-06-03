import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Phonemic', desc: '׳¦׳׳™׳׳™ ג€” ׳׳•׳× ׳₪׳•׳×׳—׳×', role: 'FAS test ג€” executive', icon: 'נ”₪' },
  { name: 'Semantic', desc: '׳¡׳׳ ׳˜׳™ ג€” ׳§׳˜׳’׳•׳¨׳™׳”', role: 'animals in 1 min', icon: 'נ•' },
  { name: 'Switching', desc: '׳׳™׳×׳•׳’ ג€” ׳׳©׳ ׳•׳× ׳§׳˜׳’׳•׳¨׳™׳”', role: 'cognitive flexibility', icon: 'נ”„' },
  { name: 'Speed', desc: '׳׳”׳™׳¨׳•׳× ג€” ׳׳™׳׳™׳/׳“׳§׳”', role: 'processing efficiency', icon: 'ג¡' }
]

export default function BrainVerbalFluency() {
  return (
    <BrainCard
      title="׳©׳˜׳£ ׳׳™׳׳•׳׳™"
      subtitle="׳׳™׳™׳¦׳¨ ׳׳™׳׳™׳ ׳‘׳׳”׳™׳¨׳•׳×."
      icon="נ—£ן¸"
      functions={ITEMS}
      accent="warning"
    />
  )
}
