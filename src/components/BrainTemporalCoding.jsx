import BrainCard from './BrainCard'

const SCHEMES = [
  { name: 'First Spike', desc: 'latency encodes', example: 'fast = bright, strong', icon: 'ג¡' },
  { name: 'Spike Interval', desc: 'ISI pattern', example: 'burst vs. regular', icon: 'נ“' },
  { name: 'Phase', desc: 'relative to oscillation', example: 'theta phase precession', icon: 'נ”„' },
  { name: 'Synchrony', desc: 'coincidence = binding', example: 'feature binding', icon: 'נ”—' },
  { name: 'Order', desc: 'sequence of spikes', example: 'synfire chains', icon: 'נ“‹' },
]

export default function BrainTemporalCoding() {
  return (
    <BrainCard
      title="Temporal Coding"
      subtitle="׳§׳™׳“׳•׳“ ׳׳₪׳™ ׳–׳׳"
      icon="ג±ן¸"
      functions={SCHEMES}
      accent="teal"
    />
  )
}
