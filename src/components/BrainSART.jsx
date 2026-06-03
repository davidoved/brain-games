import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Task', desc: '׳׳¡׳₪׳¨׳™׳ 1-9', rule: '׳׳—׳¥ ׳¢׳ ׳›׳ ׳׳¡׳₪׳¨ ׳׳׳‘׳“ 3', icon: 'נ”¢' },
  { name: 'Sustained', desc: '׳§׳©׳‘ ׳׳׳•׳©׳', duration: '15-30 ׳“׳§׳•׳×', icon: 'נ‘ן¸' },
  { name: 'Errors', desc: '׳©׳’׳™׳׳•׳× ׳-3', type: 'commission errors', icon: 'ג' },
  { name: 'Mind', desc: '׳׳—׳©׳‘׳•׳× ׳¡׳×׳™׳¨׳”', detection: 'SART ׳׳–׳”׳”', icon: 'נ’­' },
  { name: 'RT', desc: '׳–׳׳ ׳×׳’׳•׳‘׳” ׳׳©׳×׳ ׳”', finding: '׳™׳•׳×׳¨ ׳׳”׳™׳¨ = ׳™׳•׳×׳¨ ׳©׳’׳™׳׳•׳×', icon: 'ג±ן¸' },
]

export default function BrainSART() {
  return (
    <BrainCard
      title="SART"
      subtitle="׳§׳©׳‘ ׳׳׳•׳©׳ ג€” ׳׳ ׳×׳׳—׳¥ ׳¢׳ 3"
      icon="נ‘ן¸"
      functions={ASPECTS}
      accent="teal"
    />
  )
}
