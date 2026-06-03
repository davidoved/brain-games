import BrainCard from './BrainCard'

const NCCS = [
  { name: 'Content', desc: 'specific experience', example: 'red = V4 activation', icon: 'נ‘ן¸' },
  { name: 'Level', desc: 'arousal ג€” wakefulness', measure: 'global activity, complexity', icon: 'ג¡' },
  { name: 'P3b', desc: 'ERP component ג€” 300ms', correlate: 'conscious detection', icon: 'נ“' },
  { name: 'Gamma', desc: '40 Hz synchronization', correlate: 'binding, awareness', icon: 'ד€°ן¸' },
  { name: 'Challenge', desc: 'correlation ג‰  causation', need: 'intervention needed', icon: 'ג ן¸' },
]

export default function BrainNeuralCorrelates() {
  return (
    <BrainCard
      title="NCC ג€” ׳׳×׳׳׳™׳ ׳ ׳•׳™׳¨׳׳™׳™׳"
      subtitle="׳׳” ׳§׳•׳¨׳” ׳‘׳׳•׳— ׳›׳©׳׳ ׳—׳ ׳• ׳׳•׳“׳¢׳™׳?"
      icon="נ”"
      functions={NCCS}
      accent="warning"
    />
  )
}
