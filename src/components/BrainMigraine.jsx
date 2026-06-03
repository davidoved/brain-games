import BrainCard from './BrainCard'

const PHASES = [
  { name: 'Prodrome', desc: '׳©׳¢׳•׳×-׳™׳׳™׳ ׳׳₪׳ ׳™: ׳©׳™׳ ׳•׳™ ׳‘׳׳¦׳‘ ׳¨׳•׳—, ׳¢׳™׳™׳₪׳•׳×, ׳¦׳׳.', icon: 'ג³' },
  { name: 'Aura', desc: '15-60 ׳“׳§׳•׳×: aura ׳—׳–׳•׳×׳™׳×, ׳—׳•׳©׳™׳× ׳׳• ׳׳•׳˜׳•׳¨׳™׳×.', icon: 'נ‘ן¸' },
  { name: 'Headache', desc: '4-72 ׳©׳¢׳•׳×: ׳“׳•׳₪׳§, ׳—׳“-׳¦׳“׳“׳™, ׳¨׳’׳™׳©׳•׳× ׳׳׳•׳¨/׳¦׳׳™׳.', icon: 'נ˜£' },
  { name: 'Postdrome', desc: '׳׳™׳’׳¨׳ ׳” hangover ג€” ׳¢׳™׳™׳₪׳•׳×, ׳‘׳׳‘׳•׳, ׳¨׳’׳™׳©׳•׳×.', icon: 'נ˜´' },
]

export default function BrainMigraine() {
  return (
    <BrainCard
      title="׳׳™׳’׳¨׳ ׳”"
      subtitle="1 ׳׳™׳׳™׳׳¨׳“ ׳׳™׳©. ׳׳ ׳’׳ ׳•׳ ׳™׳, ׳©׳׳‘׳™׳ ׳•׳˜׳™׳₪׳•׳׳™׳ ׳—׳“׳©׳™׳."
      icon="נ₪•"
      functions={PHASES}
      accent="coral"
    />
  )
}
