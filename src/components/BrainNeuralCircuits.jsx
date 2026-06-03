import BrainCard from './BrainCard'

const CIRCUITS = [
  { name: 'Feedforward', desc: 'input ג†’ output', example: 'V1 ג†’ V2 ג†’ V4', icon: 'ג¡ן¸' },
  { name: 'Feedback', desc: 'top-down modulation', example: 'PFC ג†’ V1', icon: 'ג¬…ן¸' },
  { name: 'Lateral', desc: 'same-level inhibition', example: 'orientation columns', icon: 'ג†”ן¸' },
  { name: 'Recurrent', desc: 'loops within layer', example: 'working memory', icon: 'נ”„' },
  { name: 'Hierarchical', desc: 'levels of processing', example: 'what vs. where', icon: 'נ›ן¸' },
]

export default function BrainNeuralCircuits() {
  return (
    <BrainCard
      title="׳׳¢׳’׳׳™׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳™׳"
      subtitle="׳׳¨׳›׳™׳˜׳§׳˜׳•׳¨׳•׳× ׳—׳™׳‘׳•׳¨ ג€” 5 ׳¡׳•׳’׳™׳"
      icon="נ”—"
      functions={CIRCUITS}
      accent="success"
    />
  )
}
