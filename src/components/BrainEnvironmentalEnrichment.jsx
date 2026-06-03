import BrainCard from './BrainCard'

const ELEMENTS = [
  { name: 'Physical', desc: 'space, toys', effect: 'motor, exploration', icon: 'נƒ' },
  { name: 'Social', desc: 'group housing', effect: 'stress reduction', icon: 'נ‘¥' },
  { name: 'Cognitive', desc: 'puzzles, learning', effect: 'synaptic growth', icon: 'נ§©' },
  { name: 'Sensory', desc: 'varied stimuli', effect: 'cortical expansion', icon: 'נˆ' },
  { name: 'Molecular', desc: 'BDNF, IGF-1', result: 'neurogenesis, LTP', icon: 'נ§¬' },
]

export default function BrainEnvironmentalEnrichment() {
  return (
    <BrainCard
      title="׳”׳¢׳©׳¨׳” ׳¡׳‘׳™׳‘׳×׳™׳×"
      subtitle="׳¢׳•׳׳ ׳¢׳©׳™׳¨ = ׳׳•׳— ׳¢׳©׳™׳¨"
      icon="נ¨"
      functions={ELEMENTS}
      accent="secondary"
    />
  )
}
