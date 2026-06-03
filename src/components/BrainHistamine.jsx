import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Histamine', desc: '׳”׳™׳¡׳˜׳׳™׳', source: 'tuberomammillary nucleus', icon: 'נ’' },
  { name: 'Wakefulness', desc: '׳¢׳¨׳ ׳•׳×', role: 'promotes wakefulness', icon: 'ג˜€ן¸' },
  { name: 'Antihistamine', desc: '׳׳ ׳˜׳™׳”׳™׳¡׳˜׳׳™׳', effect: '׳׳¨׳“׳™׳ ג€” H1 blockers', icon: 'נ’₪' },
  { name: 'Memory', desc: '׳–׳™׳›׳¨׳•׳', finding: 'H3 autoreceptors ג€” modulate', icon: 'נ§ ' },
  { name: 'Food', desc: '׳§׳©׳‘ ׳׳׳–׳•׳', role: 'incentive salience', icon: 'נ' },
]

export default function BrainHistamine() {
  return (
    <BrainCard
      title="׳”׳™׳¡׳˜׳׳™׳"
      subtitle="׳”׳©׳•׳׳¨ ׳©׳ ׳”׳¢׳¨׳ ׳•׳×"
      icon="נ’"
      functions={ASPECTS}
      accent="teal"
    />
  )
}
