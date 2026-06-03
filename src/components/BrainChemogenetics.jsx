import BrainCard from './BrainCard'

const ELEMENTS = [
  { name: 'DREADDs', desc: 'designer receptors', mechanism: 'actuated by CNO', icon: 'נ”¬' },
  { name: 'hM3Dq', desc: 'Gq ג€” excitatory', effect: 'neuron ON', icon: 'ג¡' },
  { name: 'hM4Di', desc: 'Gi ג€” inhibitory', effect: 'neuron OFF', icon: 'נ›‘' },
  { name: 'AAV', desc: 'viral delivery', target: 'cell-type specific', icon: 'נ¦ ' },
  { name: 'Behavior', desc: 'causal manipulation', result: 'link circuit to behavior', icon: 'נ§ ' },
]

export default function BrainChemogenetics() {
  return (
    <BrainCard
      title="׳›׳™׳׳•׳’׳ ׳˜׳™׳§׳”"
      subtitle="׳›׳™׳׳™׳§׳׳™׳ ׳©׳•׳׳˜׳™׳ ׳‘׳ ׳•׳™׳¨׳•׳ ׳™׳"
      icon="נ§×"
      functions={ELEMENTS}
      accent="accent"
    />
  )
}
