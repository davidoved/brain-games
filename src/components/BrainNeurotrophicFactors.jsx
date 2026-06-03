import BrainCard from './BrainCard'

const FACTORS = [
  { name: 'BDNF', desc: 'brain fertilizer ג€” Val66Met', role: 'LTP, survival, plasticity', icon: 'נ±' },
  { name: 'NGF', desc: 'nerve growth ג€” basal forebrain', role: 'cholinergic neurons', icon: 'נ”—' },
  { name: 'NT-3', desc: ' proprioception ג€” spinal', role: 'sensory neurons', icon: 'נ¦¶' },
  { name: 'NT-4', desc: 'motor neurons', role: 'survival, development', icon: 'נƒ' },
  { name: 'GDNF', desc: 'glial-derived ג€” dopamine', role: 'Parkinson protection', icon: 'נ˜' },
]

export default function BrainNeurotrophicFactors() {
  return (
    <BrainCard
      title="׳’׳•׳¨׳׳™ ׳ ׳•׳™׳¨׳•׳˜׳¨׳•׳₪׳™׳™׳"
      subtitle="׳—׳׳‘׳•׳ ׳™ ׳¦׳׳™׳—׳” ׳¢׳¦׳‘׳™׳× ג€” ׳׳©׳₪׳—׳× NT"
      icon="נ’"
      functions={FACTORS}
      accent="warning"
    />
  )
}
