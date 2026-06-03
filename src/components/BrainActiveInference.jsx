import BrainCard from './BrainCard'

const CYCLES = [
  { name: 'Predict', desc: 'generate sensory consequences', level: 'perceptual', icon: 'נ”®' },
  { name: 'Compare', desc: 'prediction vs. sensation', level: 'error signal', icon: 'ג–ן¸' },
  { name: 'Update', desc: 'change model or world', level: 'perception or action', icon: 'נ”„' },
  { name: 'Act', desc: 'sample to confirm prediction', level: 'active', icon: 'ג‹' },
  { name: 'Learn', desc: 'reduce free energy', level: 'plasticity', icon: 'נ“' },
]

export default function BrainActiveInference() {
  return (
    <BrainCard
      title="Active Inference"
      subtitle="׳׳₪׳¢׳•׳ ׳›׳“׳™ ׳׳׳׳•׳“ ג€” ׳׳ ׳¨׳§ ׳׳”׳¨׳’׳™׳©"
      icon="נ”„"
      functions={CYCLES}
      accent="accent"
    />
  )
}
