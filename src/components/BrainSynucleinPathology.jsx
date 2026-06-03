import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Structure', desc: 'presynaptic protein', function: 'vesicle trafficking', icon: 'נ”¬' },
  { name: 'Misfolding', desc: '־²-sheet aggregates', trigger: 'mutation, environment', icon: 'נ€' },
  { name: 'Lewy Bodies', desc: 'intracellular inclusions', marker: 'Parkinson', icon: 'נ§±' },
  { name: 'Spread', desc: 'prion-like', route: 'gut ג†’ vagus ג†’ brain', icon: 'נ' },
  { name: 'DLB', desc: 'dementia with Lewy bodies', feature: 'fluctuating cognition', icon: 'נ§ ' },
]

export default function BrainSynucleinPathology() {
  return (
    <BrainCard
      title="׳₪׳×׳•׳׳•׳’׳™׳™׳× ־±-synuclein"
      subtitle="׳—׳׳‘׳•׳ ׳©׳׳§׳•׳₪׳ ג€” ׳”׳•׳₪׳ ׳׳׳¡׳•׳›׳"
      icon="נ§±"
      functions={ASPECTS}
      accent="teal"
    />
  )
}
