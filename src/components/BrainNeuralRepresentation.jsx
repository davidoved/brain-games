import BrainCard from './BrainCard'

const TYPES = [
  { name: 'Localist', desc: 'grandmother cell', criticism: 'too specific, fragile', icon: 'נ‘µ' },
  { name: 'Distributed', desc: 'pattern across many', advantage: 'robust, graceful', icon: 'נ' },
  { name: 'Sparse', desc: 'few active', example: 'V1 edge detectors', icon: 'נ¯' },
  { name: 'Hierarchical', desc: 'levels of abstraction', example: 'V1 ג†’ IT ג†’ PFC', icon: 'נ›ן¸' },
  { name: 'Invariant', desc: 'same despite change', example: 'face = any angle', icon: 'נ”„' },
]

export default function BrainNeuralRepresentation() {
  return (
    <BrainCard
      title="׳™׳™׳¦׳•׳’׳™׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳™׳"
      subtitle="׳׳™׳ ׳׳™׳“׳¢ ׳׳׳•׳—׳¡׳ ׳‘׳׳•׳—?"
      icon="נ§ "
      functions={TYPES}
      accent="coral"
    />
  )
}
