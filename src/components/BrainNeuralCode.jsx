import BrainCard from './BrainCard'

const SCHEMES = [
  { name: 'Rate', desc: 'frequency = intensity', example: '100 Hz = strong', icon: 'נ“' },
  { name: 'Temporal', desc: 'timing = information', example: 'spike at exact ms', icon: 'ג±ן¸' },
  { name: 'Population', desc: 'pattern across neurons', example: 'distributed code', icon: 'נ‘¥' },
  { name: 'Sparse', desc: 'few neurons active', example: '1% ג€” efficient', icon: 'נ¯' },
  { name: 'Synchronous', desc: 'timing coincidence', example: 'binding problem', icon: 'נ”—' },
]

export default function BrainNeuralCode() {
  return (
    <BrainCard
      title="׳§׳•׳“ ׳ ׳•׳™׳¨׳•׳ ׳׳™"
      subtitle="5 ׳¡׳›׳׳•׳× ׳§׳™׳“׳•׳“ ׳׳™׳“׳¢"
      icon="נ’»"
      functions={SCHEMES}
      accent="primary"
    />
  )
}
