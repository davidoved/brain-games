import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Syllogism', desc: '׳¡׳™׳׳•׳’׳™׳–׳', role: 'Aristotle deductive', icon: 'נ“' },
  { name: 'Knights', desc: '׳׳‘׳™׳¨׳™׳ ׳•׳©׳§׳¨׳ ׳™׳', role: 'truth-table analysis', icon: 'ג”ן¸' },
  { name: 'Einstein', desc: '׳—׳™׳“׳× ׳׳™׳™׳ ׳©׳˜׳™׳™׳', role: 'constraint satisfaction', icon: 'נ ' },
  { name: 'Monty Hall', desc: '׳׳•׳ ׳˜׳™ ׳”׳•׳', role: '2/3 probability', icon: 'נ×' }
]

export default function BrainLogicPuzzle() {
  return (
    <BrainCard
      title="׳—׳™׳“׳•׳× ׳׳•׳’׳™׳§׳”"
      subtitle="׳׳׳ ׳׳•׳’׳™׳§׳” ׳•׳“׳“׳•׳§׳¦׳™׳”."
      icon="נ§©"
      functions={ITEMS}
      accent="coral"
    />
  )
}
