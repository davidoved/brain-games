import BrainCard from './BrainCard'

const MECHANISMS = [
  { name: 'Synaptic', desc: 'Hebb ג€” cells fire together', result: 'wire together', icon: 'נ”—' },
  { name: 'Homeostatic', desc: 'maintain firing rate', result: 'global scaling', icon: 'ג–ן¸' },
  { name: 'Structural', desc: 'spine formation/pruning', result: 'physical rewiring', icon: 'נ§¬' },
  { name: 'Intrinsic', desc: 'excitability changes', result: 'ion channel plasticity', icon: 'ג¡' },
  { name: 'Metaplasticity', desc: 'plasticity threshold', result: 'sliding BCM rule', icon: 'נ“' },
]

export default function BrainNeuralSelection() {
  return (
    <BrainCard
      title="׳‘׳¨׳™׳¨׳” ׳ ׳•׳™׳¨׳•׳ ׳™׳×"
      subtitle="5 ׳׳ ׳’׳ ׳•׳ ׳™ ׳‘׳¨׳™׳¨׳” ׳¡׳™׳ ׳₪׳˜׳™׳×"
      icon="ג…"
      functions={MECHANISMS}
      accent="warning"
    />
  )
}
