import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Models', desc: '׳׳•׳“׳׳™׳ ׳׳ ׳˜׳׳™׳™׳', definition: '׳™׳™׳¦׳•׳’׳™׳ ׳₪׳ ׳™׳׳™׳™׳ ׳©׳ ׳¢׳•׳׳', icon: 'נ§ ' },
  { name: 'Craik', desc: 'Kenneth Craik 1943', idea: '׳׳•׳— ׳›׳׳›׳•׳ ׳” ׳©׳׳“׳׳”', icon: 'נ“' },
  { name: 'JohnsonLaird', desc: 'Philip Johnson-Laird', theory: '׳׳•׳“׳׳™׳ = ׳”׳¡׳‘׳¨׳™׳', icon: 'נ’¡' },
  { name: 'Naive', desc: '׳×׳™׳׳•׳¨׳™׳•׳× ׳ ׳׳™׳‘׳™׳•׳×', example: '׳₪׳™׳–׳™׳§׳” ׳ ׳׳™׳‘׳™׳× ג€” ׳›׳“׳•׳¨׳™׳ ׳ ׳•׳₪׳׳™׳ ׳™׳©׳¨', icon: 'ג½' },
  { name: 'Update', desc: '׳¢׳“׳›׳•׳ ׳׳•׳“׳׳™׳', mechanism: '׳×׳™׳׳•׳¨׳™׳” ג†’ ׳—׳™׳–׳•׳™ ג†’ ׳×׳™׳§׳•׳', icon: 'נ”„' },
]

export default function BrainMentalModels() {
  return (
    <BrainCard
      title="׳׳•׳“׳׳™׳ ׳׳ ׳˜׳׳™׳™׳"
      subtitle="׳”׳׳•׳— ׳׳“׳׳” ׳׳× ׳”׳¢׳•׳׳"
      icon="נ§ "
      functions={ASPECTS}
      accent="success"
    />
  )
}
