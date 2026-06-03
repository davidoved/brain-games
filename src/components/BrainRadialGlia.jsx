import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Role', desc: '׳×׳׳™׳ ׳¨׳“׳™׳׳׳™׳™׳', function: '׳ ׳“׳™׳“׳” + ׳×׳׳™׳›׳”', icon: 'נ§¬' },
  { name: 'Guide', desc: '׳”׳ ׳—׳™׳™׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳', mechanism: 'scaffold ג€” ׳§׳™׳¨ ׳׳˜׳™׳₪׳•׳¡', icon: 'נ×' },
  { name: 'Transformation', desc: '׳”׳×׳׳¨׳”', become: '׳׳¡׳˜׳¨׳•׳¦׳™׳˜׳™׳ + ependymal', icon: 'נ”„' },
  { name: 'Adult', desc: '׳‘׳׳‘׳•׳’׳¨׳™׳', location: 'hippocampus, SVZ', icon: 'נ‘₪' },
  { name: 'Neurogenesis', desc: '׳ ׳™׳•׳¨׳•׳’׳ ׳–׳”', role: 'progenitor cells', icon: 'נ§ ' },
]

export default function BrainRadialGlia() {
  return (
    <BrainCard
      title="׳×׳׳™׳ ׳¨׳“׳™׳׳׳™׳™׳"
      subtitle="׳”׳¡׳•׳׳׳•׳× ׳©׳ ׳”׳׳•׳— ׳”׳׳×׳₪׳×׳—"
      icon="נ§¬"
      functions={ASPECTS}
      accent="coral"
    />
  )
}
