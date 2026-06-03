import BrainCard from './BrainCard'

const TYPES = [
  { name: 'Phase', desc: 'same phase ג€” same time', function: 'communication', icon: 'נ”„' },
  { name: 'Amplitude', desc: 'envelope correlation', function: 'coordinated regions', icon: 'נ“' },
  { name: 'Cross-Freq', desc: 'theta-gamma coupling', function: 'hierarchy, memory', icon: 'נ”—' },
  { name: 'Inter-Brain', desc: 'two brains sync', context: 'conversation, music', icon: 'נ‘¥' },
  { name: 'Disruption', desc: 'desynchronization', disorder: 'schizophrenia, autism', icon: 'נ’”' },
]

export default function BrainNeuralSynchrony() {
  return (
    <BrainCard
      title="׳¡׳™׳ ׳›׳¨׳•׳ ׳™׳•׳× ׳ ׳•׳™׳¨׳•׳ ׳™׳×"
      subtitle="׳™׳—׳“ ׳‘׳–׳׳ ג€” ׳×׳§׳©׳•׳¨׳×"
      icon="נ”—"
      functions={TYPES}
      accent="primary"
    />
  )
}
