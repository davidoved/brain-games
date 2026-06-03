import BrainCard from './BrainCard'

const CONDITIONS = [
  { name: 'Congruent', desc: 'flankers = target', result: 'fast RT', icon: 'ג…' },
  { name: 'Incongruent', desc: 'flankers ג‰  target', result: 'slow RT', icon: 'ג' },
  { name: 'Neutral', desc: 'no flankers', baseline: 'average RT', icon: 'ג¬' },
  { name: 'Eriksen', desc: 'Eriksen & Eriksen', finding: 'interference', icon: 'נ”¬' },
  { name: 'Gratton', desc: 'conflict adaptation', effect: 'after conflict ג†’ faster', icon: 'נ“ˆ' },
]

export default function BrainFlankerEffect() {
  return (
    <BrainCard
      title="׳׳₪׳§׳˜ Flanker"
      subtitle="׳›׳©׳”׳©׳›׳ ׳™׳ ׳׳₪׳¨׳™׳¢׳™׳"
      icon="ג¬…ן¸ג¡ן¸"
      functions={CONDITIONS}
      accent="primary"
    />
  )
}
