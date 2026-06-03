import BrainCard from './BrainCard'

const FACTORS = [
  { name: 'Exercise', desc: 'BDNF ג†‘ ג€” neurogenesis', effect: 'hippocampus grows', icon: 'נƒ' },
  { name: 'Enrichment', desc: 'stimulating environment', effect: 'more neurons, connections', icon: 'נ§©' },
  { name: 'Sleep', desc: 'NREM ג€” growth hormone', effect: 'synaptic homeostasis', icon: 'נ˜´' },
  { name: 'Stress', desc: 'cortisol ג†“ neurogenesis', effect: 'hippocampus shrinks', icon: 'ג ן¸' },
  { name: 'Aging', desc: 'decline after 60', effect: 'fewer new neurons', icon: 'נ‘´' },
]

export default function BrainNeurogenesisMechanisms() {
  return (
    <BrainCard
      title="׳׳ ׳’׳ ׳•׳ ׳™ ׳ ׳•׳™׳¨׳•׳’׳ ׳–׳™׳¡"
      subtitle="׳׳™׳ ׳׳”׳’׳“׳™׳ ׳×׳׳™ ׳׳•׳— ׳—׳“׳©׳™׳"
      icon="נ±"
      functions={FACTORS}
      accent="coral"
    />
  )
}
