import BrainCard from './BrainCard'

const THEORIES = [
  { name: 'Orchestration', desc: 'microtubules ג€” quantum', proponent: 'Penrose-Hameroff', icon: 'נ”¬' },
  { name: 'Decoherence', desc: 'too warm ג€” 10^-13s', criticism: 'brain is too hot', icon: 'נ”¥' },
  { name: 'Free Will', desc: 'indeterminacy ג€” choice', criticism: 'random ג‰  free', icon: 'נ²' },
  { name: 'Binding', desc: 'quantum coherence', criticism: 'no evidence', icon: 'נ”—' },
  { name: 'Skepticism', desc: 'classical suffices', proponent: 'most neuroscientists', icon: 'נ₪”' },
]

export default function BrainQuantumConsciousness() {
  return (
    <BrainCard
      title="׳§׳•׳•׳ ׳˜׳•׳ ׳•׳×׳•׳“׳¢׳”"
      subtitle="׳”׳׳ ׳”׳׳•׳— ׳׳—׳©׳‘ ׳§׳•׳•׳ ׳˜׳™׳×?"
      icon="ג›ן¸"
      functions={THEORIES}
      accent="teal"
    />
  )
}
