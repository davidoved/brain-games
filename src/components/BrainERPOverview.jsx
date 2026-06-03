import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'ERP', desc: 'Event-Related Potential', method: 'EEG average', icon: 'נ“' },
  { name: 'Components', desc: 'P1, N1, P2, N2, P3', naming: 'polarity + latency', icon: 'ג¡' },
  { name: 'Average', desc: '׳׳׳•׳¦׳¢ ׳¢׳ ׳’׳™׳¨׳•׳™', need: '100+ trials', icon: 'נ”¢' },
  { name: 'Temporal', desc: '׳¨׳–׳•׳׳•׳¦׳™׳” ׳–׳׳ ׳™׳×', precision: '1ms', icon: 'ג±ן¸' },
  { name: 'Spatial', desc: '׳׳™׳§׳•׳ ׳¢׳ ׳”׳§׳¨׳§׳₪׳×', system: '10-20', icon: 'נ¯' },
]

export default function BrainERPOverview() {
  return (
    <BrainCard
      title="ERP ג€” ׳¡׳§׳™׳¨׳”"
      subtitle="׳’׳׳™ ׳׳•׳— ׳׳¢׳•׳¨׳¨׳™׳ ג€” ׳×׳–׳׳•׳ ׳׳“׳•׳™׳§"
      icon="נ“"
      functions={ASPECTS}
      accent="primary"
    />
  )
}
