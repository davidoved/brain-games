import BrainCard from './BrainCard'

const PROPERTIES = [
  { name: 'Dimension', desc: 'number of neurons', reality: 'tens of thousands', icon: 'נ“' },
  { name: 'Structure', desc: 'manifold, clusters', method: 'PCA, UMAP, t-SNE', icon: 'נ›ן¸' },
  { name: 'Dynamics', desc: 'equations of motion', type: 'attractors, chaos', icon: 'ג™ן¸' },
  { name: 'Linearity', desc: 'mostly nonlinear', consequence: 'unpredictable', icon: 'נ€' },
  { name: 'Control', desc: 'input ג†’ state change', application: 'BCI, stimulation', icon: 'נ›ן¸' },
]

export default function BrainStateSpace() {
  return (
    <BrainCard
      title="׳׳¨׳—׳‘ ׳”׳׳¦׳‘׳™׳ ׳”׳׳•׳—׳™"
      subtitle="׳›׳ ׳ ׳•׳™׳¨׳•׳ = ׳¦׳™׳¨ ׳׳—׳“"
      icon="נ"
      functions={PROPERTIES}
      accent="primary"
    />
  )
}
