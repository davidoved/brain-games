import BrainCard from './BrainCard'

const METHODS = [
  { name: 'PCA', desc: 'linear, variance', use: 'find principal axes', icon: 'נ“' },
  { name: 't-SNE', desc: 'nonlinear, local', use: 'clusters visualization', icon: 'נ”' },
  { name: 'UMAP', desc: 'fast, global+local', use: 'large neural datasets', icon: 'ג¡' },
  { name: 'ICA', desc: 'independent sources', use: 'separate signals', icon: 'נ”„' },
  { name: 'Autoencoder', desc: 'neural network', use: 'nonlinear compression', icon: 'נ§ ' },
]

export default function BrainDimensionalityReduction() {
  return (
    <BrainCard
      title="Dimensionality Reduction"
      subtitle="׳”׳₪׳—׳×׳× ׳׳׳“׳™׳ ג€” ׳׳¨׳׳•׳× ׳׳× ׳”׳׳‘׳ ׳”"
      icon="נ“‰"
      functions={METHODS}
      accent="accent"
    />
  )
}
