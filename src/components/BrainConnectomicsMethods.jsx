import BrainCard from './BrainCard'

const METHODS = [
  { name: 'EM', desc: 'electron microscopy', resolution: 'synapse level', icon: 'נ”¬' },
  { name: 'ExM', desc: 'expansion microscopy', trick: 'swell tissue 4x', icon: 'נ”' },
  { name: 'Barcoding', desc: 'MAPseq, BRICseq', output: 'projection mapping', icon: 'נ§¬' },
  { name: 'Functional', desc: 'fMRI, Ca imaging', output: 'activity correlation', icon: 'ג¡' },
  { name: 'Modeling', desc: 'graph theory', metrics: 'small-world, hubs', icon: 'נ“' },
]

export default function BrainConnectomicsMethods() {
  return (
    <BrainCard
      title="׳©׳™׳˜׳•׳× ׳§׳•׳ ׳§׳˜׳•׳׳™׳§׳”"
      subtitle="׳׳™׳₪׳•׳™ ׳—׳™׳‘׳•׳¨׳™׳ ג€” ׳׳¡׳•׳’׳׳•׳™׳•׳×"
      icon="נ”—"
      functions={METHODS}
      accent="coral"
    />
  )
}
