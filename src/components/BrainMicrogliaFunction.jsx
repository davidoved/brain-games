import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Surveillance', desc: 'constantly monitor', process: 'extend/retract processes', icon: 'נ‘ן¸' },
  { name: 'Phagocytosis', desc: 'eat debris', targets: 'dead cells, synapses', icon: 'נ½ן¸' },
  { name: 'Synapse', desc: 'pruning + support', role: 'activity-dependent', icon: 'ג‚ן¸' },
  { name: 'Inflammation', desc: 'cytokine release', state: 'M1 pro-inflammatory', icon: 'נ”¥' },
  { name: 'Resolution', desc: 'anti-inflammatory', state: 'M2 repair', icon: 'נ©¹' },
]

export default function BrainMicrogliaFunction() {
  return (
    <BrainCard
      title="׳×׳₪׳§׳™׳“׳™ ׳׳™׳§׳¨׳•׳’׳׳™׳”"
      subtitle="׳©׳•׳׳¨׳™׳ ׳©׳ ׳”׳׳•׳— ג€” ׳׳ ׳¨׳§ ׳—׳™׳¡׳•׳"
      icon="נ›¡ן¸"
      functions={FUNCTIONS}
      accent="secondary"
    />
  )
}
