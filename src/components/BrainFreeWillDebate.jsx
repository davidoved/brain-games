import BrainCard from './BrainCard'

const POSITIONS = [
  { name: 'Libet', desc: ' readiness potential ג€” 300ms ׳׳₪׳ ׳™ ׳”׳—׳׳˜׳”', implication: 'brain decides first', icon: 'ג±ן¸' },
  { name: 'Compatibilism', desc: '׳—׳•׳₪׳© = lack of coercion', implication: 'determinism + responsibility', icon: 'ג–ן¸' },
  { name: 'Hard Determinism', desc: 'causal chain ג€” no free will', implication: 'no moral responsibility', icon: 'נ”—' },
  { name: 'Quantum', desc: 'indeterminacy at micro', implication: 'randomness ג€” not freedom', icon: 'נ²' },
  { name: 'Emergent', desc: 'complexity creates freedom', implication: 'top-down causation', icon: 'נ' },
]

export default function BrainFreeWillDebate() {
  return (
    <BrainCard
      title="׳—׳•׳₪׳© ׳”׳‘׳—׳™׳¨׳” ׳•׳׳•׳—"
      subtitle="׳”׳“׳™׳•׳ ׳”׳ ׳•׳™׳¨׳•-׳₪׳™׳׳•׳¡׳•׳₪׳™"
      icon="נ₪”"
      functions={POSITIONS}
      accent="warning"
    />
  )
}
