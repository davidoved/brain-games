import BrainCard from './BrainCard'

const MECHANISMS = [
  { name: 'Competitive', desc: 'survival of fittest', rule: 'Hebb ג€” active survives', icon: 'ג”ן¸' },
  { name: 'Apoptosis', desc: 'programmed death', trigger: 'no trophic factor', icon: 'נ’€' },
  { name: 'Microglia', desc: 'immune cells prune', target: 'weak synapses', icon: 'נ›¡ן¸' },
  { name: 'Adolescence', desc: 'PFC pruning', result: 'mature circuits', icon: 'נ§‘' },
  { name: 'Experience', desc: 'use it or lose it', outcome: 'specialization', icon: 'ג‚ן¸' },
]

export default function BrainNeuralPruning() {
  return (
    <BrainCard
      title="׳’׳™׳–׳•׳ ׳ ׳•׳™׳¨׳•׳ ׳™"
      subtitle="׳₪׳—׳•׳× ׳–׳” ׳™׳•׳×׳¨ ג€” ׳”׳×׳׳—׳•׳×"
      icon="ג‚ן¸"
      functions={MECHANISMS}
      accent="teal"
    />
  )
}
