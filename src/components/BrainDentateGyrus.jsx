import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Neurogenesis', desc: '׳×׳׳™ ׳¢׳¦׳‘ ׳—׳“׳©׳™׳ ג€” hippocampus', role: '׳׳¦׳˜׳‘׳•׳׳™ ג€” pattern separation', icon: 'נ±' },
  { name: 'Pattern Sep', desc: '׳”׳₪׳¨׳“׳” ג€” ׳“׳•׳׳•׳× ׳׳‘׳ ׳©׳•׳ ׳•׳×', role: 'mossy fibers ג€” granule cells', icon: 'ג‚ן¸' },
  { name: 'Memory Gate', desc: '׳©׳¢׳¨ ג€” input filtering', role: 'controls CA3/CA1 throughput', icon: 'נ×' },
  { name: 'Spatial', desc: '׳׳§׳•׳ ג€” cognitive map', role: 'grid + place cell integration', icon: 'נ—÷ן¸' },
  { name: 'Stress', desc: '׳¡׳˜׳¨׳¡ ג€” cortisol shrinks', role: 'chronic stress ג†“ neurogenesis', icon: 'נ“‰' },
]

export default function BrainDentateGyrus() {
  return (
    <BrainCard
      title="׳”׳’׳¨׳¢׳™׳ ׳”׳©׳™׳ ׳™"
      subtitle="׳©׳¢׳¨ ׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ ג€” ׳ ׳•׳™׳¨׳•׳’׳ ׳–׳”."
      icon="נ¦·"
      functions={FUNCTIONS}
      accent="primary"
    />
  )
}
