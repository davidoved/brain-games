import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Motor', desc: '׳×׳ ׳•׳¢׳” ג€” flexor', role: 'facilitates flexor muscle tone', icon: 'נ‹ן¸' },
  { name: 'Red', desc: '׳’׳¨׳¢׳™׳ ׳׳“׳•׳ ג€” origin', role: 'originates from red nucleus', icon: 'נ”´' },
  { name: 'Cross', desc: '׳—׳¦׳™׳™׳” ג€” ventral', role: 'crosses ventral tegmental decussation', icon: 'ג‚ן¸' },
  { name: 'Cerebellar', desc: '׳׳•׳©׳׳™׳× ג€” linked', role: 'works with cerebellum for coordination', icon: 'נ³' },
  { name: 'Humans', desc: '׳‘׳ ׳™ ׳׳“׳ ג€” minor', role: 'less prominent in humans vs animals', icon: 'נ§‘' },
]

export default function BrainRubrospinalTract() {
  return (
    <BrainCard
      title="׳׳¡׳׳•׳ ׳”׳¨׳•׳‘׳¨׳•-׳¡׳₪׳™׳ ׳׳™"
      subtitle="Rubrospinal Tract ג€” ׳×׳™׳׳•׳ ׳×׳ ׳•׳¢׳” ׳©׳ ׳”׳’׳₪׳™׳™׳."
      icon="נ”÷"
      functions={FUNCTIONS}
      accent="success"
    />
  )
}
