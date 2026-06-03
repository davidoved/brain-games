import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Neuromorphic', desc: '׳׳—׳©׳•׳‘ ׳ ׳•׳™׳¨׳•׳׳•׳¨׳₪׳™', goal: '׳׳•׳— ׳¢׳ ׳©׳‘׳‘', icon: 'נ”' },
  { name: 'VonNeumann', desc: '׳‘׳¢׳™׳™׳× ׳₪׳•׳ ׳ ׳•׳™׳׳', bottleneck: 'CPU vs. memory', icon: 'ג ן¸' },
  { name: 'Spikes', desc: '׳’׳™׳¨׳•׳™ ׳¡׳₪׳™׳™׳§׳™', efficiency: 'events ג€” ׳׳ clock', icon: 'ג¡' },
  { name: 'IntelLoihi', desc: 'Intel Loihi', chips: '128 neuromorphic cores', icon: 'נ’»' },
  { name: 'BrainScaleS', desc: 'BrainScaleS', feature: '׳׳™׳׳™׳•׳ ׳₪׳¢׳׳™׳ ׳׳”׳™׳¨ ׳™׳•׳×׳¨', icon: 'נ€' },
]

export default function BrainNeuromorphic() {
  return (
    <BrainCard
      title="׳׳—׳©׳•׳‘ ׳ ׳•׳™׳¨׳•׳׳•׳¨׳₪׳™"
      subtitle="׳׳•׳— ׳¢׳ ׳©׳‘׳‘"
      icon="נ”"
      functions={ASPECTS}
      accent="coral"
    />
  )
}
