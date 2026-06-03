import BrainCard from './BrainCard'

const TYPES = [
  { name: 'Synaptic', desc: '׳—׳™׳–׳•׳§ ׳׳• ׳—׳׳©׳•׳× ׳©׳ ׳§׳©׳¨׳™׳ ׳§׳™׳™׳׳™׳', example: 'LTP, LTD', icon: 'נ”—' },
  { name: 'Structural', desc: '׳¦׳׳™׳—׳× ׳¡׳¢׳™׳₪׳™׳ ׳•׳¡׳™׳ ׳₪׳¡׳•׳× ׳—׳“׳©׳•׳×', example: '׳“׳ ׳“׳¨׳™׳˜׳™׳ ׳—׳“׳©׳™׳', icon: 'נ¿' },
  { name: 'Functional', desc: '׳×׳₪׳§׳•׳“ ׳—׳“׳© ׳‘׳׳–׳•׳¨ ׳©׳ ׳₪׳’׳¢', example: '׳©׳™׳§׳•׳ ׳׳—׳¨׳™ ׳©׳‘׳¥', icon: 'נ”„' },
  { name: 'Systemic', desc: '׳©׳™׳ ׳•׳™ ׳‘׳¨׳©׳×׳•׳× ׳׳•׳—׳™׳•׳× ׳’׳“׳•׳׳•׳×', example: '׳׳׳™׳“׳” ׳׳•׳¨׳›׳‘׳×', icon: 'נ•¸ן¸' },
]

export default function BrainNeuroplasticityTypes() {
  return (
    <BrainCard
      title="׳¡׳•׳’׳™ ׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×"
      subtitle="׳”׳׳•׳— ׳׳©׳×׳ ׳” ׳‘׳›׳ ׳”׳¨׳׳•׳×"
      icon="נ”„"
      functions={TYPES}
      accent="warning"
    />
  )
}
