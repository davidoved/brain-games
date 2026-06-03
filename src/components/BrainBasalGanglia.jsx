import BrainCard from './BrainCard'

const ROLES = [
  { name: '׳™׳–׳•׳ ׳×׳ ׳•׳¢׳”', desc: '׳׳₪׳¢׳™׳ ׳×׳ ׳•׳¢׳•׳× ׳•׳•׳׳•׳ ׳˜׳¨׳™׳•׳×', icon: 'נƒ' },
  { name: '׳׳׳™׳“׳× ׳”׳¨׳’׳', desc: '׳׳•׳˜׳•׳׳¦׳™׳” ׳©׳ ׳×׳ ׳•׳¢׳•׳× ׳—׳•׳–׳¨׳•׳×', icon: 'נ”„' },
  { name: '׳×׳’׳׳•׳ ׳•׳׳•׳˜׳™׳‘׳¦׳™׳”', desc: '׳‘׳—׳™׳¨׳× ׳₪׳¢׳•׳׳•׳× ׳¢׳ ׳×׳’׳׳•׳', icon: 'נ' },
  { name: '׳‘׳§׳¨׳” ׳׳•׳˜׳•׳¨׳™׳×', desc: '׳×׳™׳׳•׳ ׳׳×׳׳©׳ ׳©׳ ׳×׳ ׳•׳¢׳”', icon: 'ג™ן¸' },
]

export default function BrainBasalGanglia() {
  return (
    <BrainCard
      title="׳’׳ ׳’׳׳™׳•׳× ׳”׳‘׳¡׳™׳¡"
      subtitle="׳׳ ׳’׳ ׳•׳ ׳”׳×׳ ׳•׳¢׳” ׳•׳”׳”׳¨׳’׳"
      icon="נ”§"
      functions={ROLES}
      accent="secondary"
    />
  )
}
