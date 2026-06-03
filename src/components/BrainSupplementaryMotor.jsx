import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Location', desc: 'medial frontal', area: 'Brodmann 6', icon: 'נ§ ' },
  { name: 'Initiation', desc: '׳™׳–׳•׳ ׳×׳ ׳•׳¢׳”', function: 'self-generated action', icon: 'נ€' },
  { name: 'Sequence', desc: '׳¡׳“׳¨ ׳₪׳¢׳•׳׳•׳×', example: '׳׳‘׳©׳, ׳׳”׳×׳׳‘׳©', icon: 'נ”¢' },
  { name: 'Inhibition', desc: '׳¢׳™׳›׳•׳‘ ׳×׳ ׳•׳¢׳”', role: 'No-Go decisions', icon: 'נ›‘' },
  { name: 'Lesion', desc: '׳₪׳’׳™׳¢׳”', result: 'akinetic mutism', icon: 'ג ן¸' },
]

export default function BrainSupplementaryMotor() {
  return (
    <BrainCard
      title="SMA"
      subtitle="׳׳–׳•׳¨ ׳׳•׳˜׳•׳¨׳™ ׳׳©׳׳™׳"
      icon="נ§ "
      functions={ASPECTS}
      accent="teal"
    />
  )
}
