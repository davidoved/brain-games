import BrainCard from './BrainCard'

const STAGES = [
  { name: '׳׳₪׳™׳×׳ ׳¨׳™׳—', what: '׳§׳•׳׳˜׳ ׳™׳ ׳׳–׳”׳™׳ 10,000 ׳¨׳™׳—׳•׳×', icon: 'נ‘ƒ' },
  { name: 'bulb ׳׳•׳׳₪׳§׳˜׳™׳‘׳™', what: '׳¢׳™׳‘׳•׳“ ׳¨׳׳©׳•׳ ׳™ ׳•׳׳™׳•׳', icon: 'נ§ ' },
  { name: 'piriform cortex', what: '׳–׳™׳”׳•׳™ ׳¨׳™׳— ׳¡׳₪׳¦׳™׳₪׳™', icon: 'נ”' },
  { name: '׳׳׳™׳’׳“׳׳”', what: '׳§׳™׳©׳•׳¨ ׳¨׳™׳— ׳׳¨׳’׳©', icon: 'ג₪ן¸' },
  { name: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', what: '׳–׳™׳›׳¨׳•׳ ׳©׳ ׳¨׳™׳— + ׳׳™׳¨׳•׳¢', icon: 'נ“–' },
]

export default function BrainOlfactoryPathway() {
  return (
    <BrainCard
      title="׳׳¡׳׳•׳ ׳”׳¨׳™׳—"
      subtitle="׳”׳“׳¨׳ ׳”׳™׳©׳™׳¨׳” ׳‘׳™׳•׳×׳¨ ׳׳׳•׳—"
      icon="נ‘ƒ"
      functions={STAGES}
      accent="coral"
    />
  )
}
