import BrainCard from './BrainCard'

const OSCILLATIONS = [
  { name: 'Delta', freq: '0.5-4 Hz', role: 'deep sleep, healing', icon: 'נ' },
  { name: 'Theta', freq: '4-8 Hz', role: 'memory, navigation', icon: 'נ€' },
  { name: 'Alpha', freq: '8-12 Hz', role: 'inhibition, idling', icon: 'נ˜' },
  { name: 'Beta', freq: '12-30 Hz', role: 'active engagement', icon: 'ג¡' },
  { name: 'Gamma', freq: '30-100 Hz', role: 'binding, consciousness', icon: 'ג¨' },
]

export default function BrainNeuralOscillationsDetailed() {
  return (
    <BrainCard
      title="׳×׳ ׳•׳“׳•׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳•׳×"
      subtitle="5 ׳×׳“׳¨׳™׳ ג€” 5 ׳׳¦׳‘׳™ ׳׳•׳—"
      icon="ד€°ן¸"
      functions={OSCILLATIONS}
      accent="secondary"
    />
  )
}
