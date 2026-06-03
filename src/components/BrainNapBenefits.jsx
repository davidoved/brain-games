import BrainCard from './BrainCard'

const TYPES = [
  { name: 'Power', duration: '10-20 min', benefit: 'alertness, no grogginess', icon: 'ג¡' },
  { name: 'Full', duration: '60 min', benefit: 'memory consolidation', risk: 'sleep inertia', icon: 'נ§ ' },
  { name: '90-min', duration: '1.5 hours', benefit: 'full cycle, creativity', icon: 'נ”„' },
  { name: 'Siesta', desc: 'cultural practice', regions: 'Mediterranean, Latin', icon: 'נ´' },
  { name: 'Napping', desc: 'compensatory', when: 'sleep deprived', icon: 'נ˜´' },
]

export default function BrainNapBenefits() {
  return (
    <BrainCard
      title="׳×׳ ׳•׳׳•׳× ג€” ׳™׳×׳¨׳•׳ ׳•׳×"
      subtitle="׳׳™׳©׳•׳ ׳§׳¦׳× ג€” ׳׳¨׳•׳•׳— ׳”׳¨׳‘׳”"
      icon="נ˜´"
      functions={TYPES}
      accent="success"
    />
  )
}
