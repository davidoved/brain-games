import BrainCard from './BrainCard'

const PRINCIPLES = [
  { name: 'Intensity', desc: 'high dose', rule: 'more = better', icon: 'ג¡' },
  { name: 'Specificity', desc: 'task-specific training', result: 'functional gains', icon: 'נ¯' },
  { name: 'Repetition', desc: 'massed practice', mechanism: 'Hebbian learning', icon: 'נ”„' },
  { name: 'Salience', desc: 'meaningful tasks', effect: 'motivation, engagement', icon: 'ג₪ן¸' },
  { name: 'Transfer', desc: 'generalization', challenge: 'task ג†’ real life', icon: 'נ' },
]

export default function BrainRehabilitationPrinciples() {
  return (
    <BrainCard
      title="׳¢׳§׳¨׳•׳ ׳•׳× ׳©׳™׳§׳•׳"
      subtitle="׳׳” ׳¢׳•׳‘׳“ ג€” ׳•׳׳׳”"
      icon="נ¥"
      functions={PRINCIPLES}
      accent="success"
    />
  )
}
