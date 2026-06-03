import BrainCard from './BrainCard'

const METHODS = [
  { name: 'scRNA-seq', desc: 'single-cell RNA', output: 'gene expression per cell', icon: 'נ§¬' },
  { name: 'Patch-seq', desc: 'electrophysiology + RNA', output: 'type + function', icon: 'ג¡' },
  { name: 'Spatial', desc: 'in situ', output: 'location in tissue', icon: 'נ“' },
  { name: 'Cell Types', desc: 'taxonomy', result: 'hundreds of types', icon: 'נ“' },
  { name: 'Allen', desc: 'Allen Brain Atlas', scale: 'whole mouse brain', icon: 'נ§ ' },
]

export default function BrainSingleCellTranscriptomics() {
  return (
    <BrainCard
      title="׳×׳™׳¢׳×׳•׳§ ׳×׳׳™ ׳™׳—׳™׳“"
      subtitle="׳׳™ ׳׳ ׳™? ג€” ׳’׳ ׳˜׳™׳§׳” ׳×׳׳™׳×"
      icon="נ§¬"
      functions={METHODS}
      accent="secondary"
    />
  )
}
