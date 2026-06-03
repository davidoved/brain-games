import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'ERN', desc: 'Error Related Negativity', latency: '0-100ms', icon: 'ג' },
  { name: 'ACC', desc: 'cingulate cortex ׳§׳“׳׳™', role: 'monitoring + detection', icon: 'נ§ ' },
  { name: 'Pe', desc: 'Error Positivity', latency: '200-500ms', icon: 'ג•' },
  { name: 'Aware', desc: 'Pe = ׳׳•׳“׳¢׳•׳× ׳׳©׳’׳™׳׳”', relation: 'Pe ׳’׳“׳•׳ = ׳™׳•׳“׳¢', icon: 'נ‘ן¸' },
  { name: 'Anxiety', desc: '׳—׳¨׳“׳” ׳’׳‘׳•׳”׳”', finding: 'ERN ׳’׳“׳•׳ ׳™׳•׳×׳¨', icon: 'ג ן¸' },
]

export default function BrainERN() {
  return (
    <BrainCard
      title="ERN"
      subtitle="׳”׳׳•׳— ׳׳¨׳’׳™׳© ׳©׳’׳™׳׳” ׳×׳•׳ 100ms"
      icon="ג"
      functions={ASPECTS}
      accent="accent"
    />
  )
}
