import BrainCard from './BrainCard'

const ROLES = [
  { name: 'neuroprotection', desc: '׳׳•׳ ׳¢ ׳ ׳™׳•׳•׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳', risk: '׳׳—׳¡׳•׳¨ = ׳¡׳™׳›׳•׳ ׳’׳‘׳•׳” ׳™׳•׳×׳¨ ׳-MS', icon: 'נ›¡ן¸' },
  { name: '׳“׳•׳₪׳׳™׳', desc: 'synthesis ג€” ׳׳ ׳™׳¢ Parkinson', risk: '׳׳—׳¡׳•׳¨ = ׳¨׳˜׳˜, ׳§׳•׳©׳™ ׳‘׳×׳ ׳•׳¢׳”', icon: 'נ˜' },
  { name: 'serotonin', desc: 'synthesis ג€” ׳׳¦׳‘ ׳¨׳•׳—', risk: '׳׳—׳¡׳•׳¨ = ׳“׳™׳›׳׳•׳ ׳¢׳•׳ ׳×׳™', icon: 'נ' },
  { name: 'neuroplasticity', desc: 'BDNF expression ג€” ׳׳׳™׳“׳”', risk: '׳׳—׳¡׳•׳¨ = ׳™׳¨׳™׳“׳” ׳‘׳§׳•׳’׳ ׳™׳¦׳™׳”', icon: 'נ±' },
  { name: ' inflammation', desc: '׳׳¢׳›׳‘ cytokines ג€” ׳“׳׳§׳×', risk: '׳׳—׳¡׳•׳¨ = ׳“׳׳§׳× ׳׳•׳—׳™׳×', icon: 'נ”¥' },
]

export default function BrainVitaminDBrain() {
  return (
    <BrainCard
      title="׳•׳™׳˜׳׳™׳ D ׳•׳׳•׳—"
      subtitle="׳”׳•׳¨׳׳•׳-׳•׳™׳˜׳׳™׳ ׳§׳¨׳™׳˜׳™"
      icon="ג˜€ן¸"
      functions={ROLES}
      accent="accent"
    />
  )
}
