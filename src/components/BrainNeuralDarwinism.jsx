import BrainCard from './BrainCard'

const PRINCIPLES = [
  { name: 'Variation', desc: 'neural patterns differ', mechanism: 'synaptic stochasticity', icon: 'נ§¬' },
  { name: 'Selection', desc: 'some patterns persist', mechanism: 'value systems ג€” dopamine', icon: 'ג…' },
  { name: 'Degeneration', desc: 'unused connections prune', mechanism: 'competition for targets', icon: 'ג‚ן¸' },
  { name: 'Reentry', desc: 'reentrant signaling', mechanism: 'feedback loops bind', icon: 'נ”„' },
  { name: 'Consciousness', desc: 'emerges from selection', result: 'adaptive behavior', icon: 'ג¨' },
]

export default function BrainNeuralDarwinism() {
  return (
    <BrainCard
      title="׳“׳׳¨׳•׳•׳™׳ ׳™׳–׳ ׳ ׳•׳™׳¨׳•׳ ׳™"
      subtitle="Edelman ג€” ׳׳•׳— ׳›׳׳‘׳•׳׳•׳¦׳™׳”"
      icon="נ§¬"
      functions={PRINCIPLES}
      accent="success"
    />
  )
}
