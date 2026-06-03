import BrainCard from './BrainCard'

const FACTORS = [
  { name: '׳—׳“׳©׳ ׳•׳× ׳¡׳™׳ ׳₪׳˜׳™׳×', young: '׳’׳‘׳•׳”׳”', old: '׳™׳¨׳•׳“׳” ׳׳ ׳§׳™׳™׳׳×', icon: 'נ”—' },
  { name: '׳’׳׳™׳©׳•׳× ׳׳•׳—׳™׳×', young: '׳’׳‘׳•׳”׳” ג€” ׳”׳›׳ ׳׳₪׳©׳¨׳™', old: '׳ ׳׳•׳›׳” ׳׳ ׳׳×׳’׳׳׳×', icon: 'נ§˜' },
  { name: 'BDNF', young: '׳©׳™׳ ג€” ׳׳׳™׳“׳” ׳׳”׳™׳¨׳”', old: '׳™׳¨׳™׳“׳” ג€” ׳׳‘׳ ׳׳™׳¨׳•׳‘׳™ ׳׳’׳‘׳™׳¨', icon: 'נ±' },
  { name: 'myelination', young: '׳‘׳ ׳™׳™׳”', old: '׳”׳“׳¨׳’׳×׳™ ׳₪׳—׳•׳× ג€” ׳׳‘׳ ׳×׳—׳–׳•׳§׳”', icon: 'נ§¬' },
  { name: '׳“׳’׳ ׳׳•׳—׳™', young: '׳’׳׳™׳©', old: '׳™׳¦׳™׳‘ ׳™׳•׳×׳¨ ג€” ׳§׳©׳” ׳׳©׳ ׳•׳×', icon: 'נ“' },
]

export default function BrainNeuroplasticityAging() {
  return (
    <BrainCard
      title="׳₪׳׳¡׳˜׳™׳•׳× ׳‘׳”׳–׳“׳§׳ ׳•׳×"
      subtitle="׳”׳׳•׳— ׳׳©׳×׳ ׳” ׳׳ ׳¦׳— ג€” ׳’׳ ׳‘׳’׳™׳"
      icon="נ”„"
      functions={FACTORS}
      accent="coral"
    />
  )
}
