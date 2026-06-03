import BrainCard from './BrainCard'

const STAGES = [
  { name: 'Neural Tube', desc: 'week 3-4', process: 'neurulation', icon: 'נ§¬' },
  { name: 'Proliferation', desc: 'ventricular zone', result: '10^11 neurons', icon: 'נ“ˆ' },
  { name: 'Migration', desc: 'radial glia guides', layers: 'inside-out cortex', icon: 'נ¶' },
  { name: 'Differentiation', desc: 'axon + dendrite', identity: 'excitatory / inhibitory', icon: 'נ§ ' },
  { name: 'Synaptogenesis', desc: 'connection formation', peak: '2-3 years ג€” 2x adult', icon: 'נ”—' },
]

export default function BrainNeuralDevelopment() {
  return (
    <BrainCard
      title="׳”׳×׳₪׳×׳—׳•׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳×"
      subtitle="׳׳”׳¢׳•׳‘׳¨ ׳•׳¢׳“ ׳™׳׳“׳•׳×"
      icon="נ‘¶"
      functions={STAGES}
      accent="warning"
    />
  )
}
