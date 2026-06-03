import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'MeanField', desc: '׳×׳•׳¨׳× ׳”׳©׳“׳” ׳”׳׳׳•׳¦׳¢', approach: '׳”׳׳•׳ ג†’ ׳׳׳•׳¦׳¢', icon: 'נ“' },
  { name: 'FiringRate', desc: '׳§׳¦׳‘ ׳™׳¨׳™', variable: 'r(t) ג€” population rate', icon: 'ג¡' },
  { name: 'Connectivity', desc: '׳§׳™׳©׳•׳¨׳™׳•׳×', matrix: 'Jij ג€” synaptic weights', icon: 'נ•¸ן¸' },
  { name: 'Stability', desc: '׳™׳¦׳™׳‘׳•׳×', analysis: 'fixed points, oscillations', icon: 'ג–ן¸' },
  { name: 'Application', desc: '׳™׳™׳©׳•׳', use: 'working memory, decision', icon: 'נ¯' },
]

export default function BrainMeanField() {
  return (
    <BrainCard
      title="׳×׳•׳¨׳× ׳”׳©׳“׳” ׳”׳׳׳•׳¦׳¢"
      subtitle="׳׳׳•׳¦׳¢ ׳©׳ ׳”׳׳•׳ ׳ ׳•׳™׳¨׳•׳ ׳™׳"
      icon="נ“"
      functions={ASPECTS}
      accent="coral"
    />
  )
}
