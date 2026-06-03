import BrainCard from './BrainCard'

const EFFECTS = [
  { name: 'BDNF', desc: 'brain fertilizer ג€” ג†‘30%', result: 'neurogenesis, plasticity', icon: 'נ±' },
  { name: 'Angiogenesis', desc: 'new blood vessels', result: 'better blood flow', icon: 'נ©¸' },
  { name: 'Hippocampus', desc: 'volume increase', result: 'memory improvement', icon: 'נ—÷ן¸' },
  { name: 'Dopamine', desc: 'reward system boost', result: 'motivation, mood', icon: 'נ˜' },
  { name: 'Executive', desc: 'prefrontal function', result: 'planning, inhibition', icon: 'נ§ ' },
]

export default function BrainExerciseNeuroscience() {
  return (
    <BrainCard
      title="׳׳™׳׳•׳ ׳’׳•׳₪׳ ׳™ ׳•׳׳•׳—"
      subtitle="׳”׳׳•׳— ׳”׳׳™׳¨׳•׳‘׳™ ג€” ׳×׳¨׳’׳™׳ = ׳—׳•׳›׳׳”"
      icon="נƒ"
      functions={EFFECTS}
      accent="accent"
    />
  )
}
