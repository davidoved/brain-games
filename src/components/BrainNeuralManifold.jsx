import BrainCard from './BrainCard'

const CONCEPTS = [
  { name: 'Manifold', desc: 'low-D surface in high-D', analogy: 'sheet in 3D space', icon: 'נ“' },
  { name: 'Embedding', desc: 'PCA, t-SNE, UMAP', use: 'visualize neural activity', icon: 'נ”' },
  { name: 'Dynamics', desc: 'trajectory over time', analogy: 'ball rolling on surface', icon: 'ג¡ן¸' },
  { name: 'Stable', desc: 'attractor = decision', example: 'motor planning', icon: 'נ¯' },
  { name: 'Topology', desc: 'shape encodes task', example: 'ring = periodic', icon: 'ג­•' },
]

export default function BrainNeuralManifold() {
  return (
    <BrainCard
      title="Neural Manifold"
      subtitle="׳׳‘׳ ׳” ׳’׳™׳׳•׳׳˜׳¨׳™ ׳©׳ ׳₪׳¢׳™׳׳•׳×"
      icon="נ"
      functions={CONCEPTS}
      accent="warning"
    />
  )
}
