import BrainCard from './BrainCard'

const BOOSTERS = [
  { name: '׳₪׳¢׳™׳׳•׳× ׳׳™׳¨׳•׳‘׳™׳×', level: 3, desc: '׳”׳›׳™ ׳™׳¢׳™׳ ׳׳”׳’׳‘׳¨׳× BDNF' },
  { name: '׳©׳™׳ ׳” ׳˜׳•׳‘׳”', level: 3, desc: '׳׳§׳¡׳™׳׳•׳ BDNF ׳‘׳©׳™׳ ׳” ׳¢׳׳•׳§׳”' },
  { name: '׳¦׳•׳ ׳׳¡׳™׳¨׳•׳’׳™׳', level: 2, desc: '׳׳’׳‘׳™׳¨ ׳™׳™׳¦׳•׳¨ ׳ ׳•׳™׳¨׳•׳ ׳™׳' },
  { name: '׳׳׳™׳“׳” ׳—׳“׳©׳”', level: 2, desc: 'BDNF ׳¢׳•׳׳” ׳›׳©׳”׳׳•׳— ׳׳׳×׳’׳¨' },
  { name: '׳—׳©׳™׳₪׳” ׳׳©׳׳©', level: 1, desc: '׳•׳™׳˜׳׳™׳ D ׳§׳©׳•׳¨ ׳-BDNF' },
  { name: '׳׳“׳™׳˜׳¦׳™׳”', level: 1, desc: '׳׳₪׳—׳™׳× ׳׳—׳¥ ׳•׳׳’׳‘׳™׳¨ BDNF' },
]

export default function BrainBDNF() {
  return (
    <BrainCard
      title="BDNF"
      subtitle="׳—׳׳‘׳•׳ ׳©׳׳“׳©׳ ׳׳× ׳”׳׳•׳—"
      icon="נ±"
      functions={BOOSTERS}
      accent="teal"
    />
  )
}
