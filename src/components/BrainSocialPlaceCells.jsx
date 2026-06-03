import BrainCard from './BrainCard'

const FINDINGS = [
  { name: 'Social', desc: 'encode others location', area: 'hippocampus CA1', icon: 'נ‘¥' },
  { name: 'Self', desc: 'self-place + other-place', result: 'parallel maps', icon: 'נ“' },
  { name: 'Hierarchy', desc: 'rank-aware', example: 'dominant = priority', icon: 'נ†' },
  { name: 'Memory', desc: 'social episodes', link: 'who, where, when', icon: 'נ§ ' },
  { name: 'Autism', desc: 'social place impaired', implication: 'social navigation', icon: 'ג ן¸' },
]

export default function BrainSocialPlaceCells() {
  return (
    <BrainCard
      title="׳×׳׳™ ׳׳§׳•׳ ׳—׳‘׳¨׳×׳™׳™׳"
      subtitle="׳׳™׳₪׳•׳™ ׳׳ ׳¨׳§ ׳׳§׳•׳ ג€” ׳׳׳ ׳’׳ ׳׳ ׳©׳™׳"
      icon="נ‘¥"
      functions={FINDINGS}
      accent="teal"
    />
  )
}
