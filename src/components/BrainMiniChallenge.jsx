import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Speed', desc: '׳׳”׳™׳¨׳•׳×', role: 'reaction time', icon: 'ג¡' },
  { name: 'Accuracy', desc: '׳“׳™׳•׳§', role: 'precision', icon: 'נ¯' },
  { name: 'Flexibility', desc: '׳’׳׳™׳©׳•׳×', role: 'task switching', icon: 'נ”„' },
  { name: 'Endurance', desc: '׳¡׳™׳‘׳•׳׳×', role: 'sustained attention', icon: 'ג±ן¸' }
]

export default function BrainMiniChallenge() {
  return (
    <BrainCard
      title="׳׳×׳’׳¨ ׳׳™׳ ׳™ ׳™׳•׳׳™"
      subtitle="׳—׳™׳“׳•׳“ ׳”׳׳•׳— ׳›׳ ׳™׳•׳."
      icon="נ¯"
      functions={ITEMS}
      accent="accent"
    />
  )
}
