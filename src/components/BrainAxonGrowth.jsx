import BrainCard from './BrainCard'

const FACTORS = [
    { name: 'BDNF', desc: '׳₪׳§׳˜׳•׳¨ ׳¦׳׳™׳—׳” ׳׳•׳—׳™' },
    { name: 'NGF', desc: '׳₪׳§׳˜׳•׳¨ ׳¦׳׳™׳—׳× ׳¢׳¦׳‘' },
    { name: 'NT-3', desc: '׳˜׳¨׳•׳₪׳™׳ ׳ ׳•׳™׳¨׳•׳ ׳™ 3' },
  ]

export default function BrainAxonGrowth() {
  return (
    <BrainCard
      title="׳¦׳׳™׳—׳× ׳׳§׳¡׳•׳ ׳™׳"
      subtitle="׳₪׳§׳˜׳•׳¨׳™ ׳¦׳׳™׳—׳” ׳׳׳¨׳™׳›׳™׳ ׳׳× ׳”׳׳§׳¡׳•׳ ׳™׳"
      icon="נ±"
      functions={FACTORS}
      accent="secondary"
    />
  )
}
