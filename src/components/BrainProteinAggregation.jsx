import BrainCard from './BrainCard'

const PROTEINS = [
  { name: 'Amyloid-־²', disease: 'Alzheimer', form: 'plaques', icon: 'נ§±' },
  { name: 'Tau', disease: 'Alzheimer, FTD', form: 'tangles', icon: 'נ€' },
  { name: '־±-Synuclein', disease: 'Parkinson, DLB', form: 'Lewy bodies', icon: 'ג«' },
  { name: 'TDP-43', disease: 'ALS, FTD', form: 'cytoplasmic', icon: 'נ”¬' },
  { name: 'Huntingtin', disease: 'Huntington', form: 'nuclear inclusions', icon: 'נ§¬' },
]

export default function BrainProteinAggregation() {
  return (
    <BrainCard
      title="׳¦׳‘׳™׳¨׳× ׳—׳׳‘׳•׳ ׳™׳"
      subtitle="׳—׳׳‘׳•׳ ׳™׳ ׳׳§׳•׳₪׳׳™׳ = ׳׳—׳׳”"
      icon="נ§¬"
      functions={PROTEINS}
      accent="secondary"
    />
  )
}
