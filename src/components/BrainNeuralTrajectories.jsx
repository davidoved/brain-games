import BrainCard from './BrainCard'

const CONCEPTS = [
  { name: 'State Space', desc: 'neural activity as point', analogy: 'position in high-D', icon: 'נ“' },
  { name: 'Trajectory', desc: 'path over time', analogy: 'movement through space', icon: 'ג¡ן¸' },
  { name: 'Velocity', desc: 'rate of change', meaning: 'cognitive processing speed', icon: 'ג¡' },
  { name: 'Landmarks', desc: 'key points', example: 'stimulus onset, decision', icon: 'נ¯' },
  { name: 'Replays', desc: 'compressed sequences', example: 'hippocampus ג€” sleep', icon: 'נ”„' },
]

export default function BrainNeuralTrajectories() {
  return (
    <BrainCard
      title="׳׳¡׳׳•׳׳™׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳™׳"
      subtitle="׳׳•׳— ׳›׳׳¡׳¢ ׳‘׳׳¨׳—׳‘ ׳׳¦׳‘׳™׳"
      icon="נ›₪ן¸"
      functions={CONCEPTS}
      accent="primary"
    />
  )
}
