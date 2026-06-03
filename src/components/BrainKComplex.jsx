import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'K-Complex', desc: '׳’׳ K', shape: 'negative + positive wave', icon: 'נ“ˆ' },
  { name: 'Stage', desc: '׳©׳׳‘ N2', occurrence: '׳‘׳×׳’׳•׳‘׳” ׳׳’׳™׳¨׳•׳™', icon: 'נ’₪' },
  { name: 'Function', desc: '׳”׳’׳ ׳” ׳¢׳ ׳©׳™׳ ׳”', mechanism: '׳“׳™׳›׳•׳™ arousal', icon: 'נ›¡ן¸' },
  { name: 'Memory', desc: '׳§׳™׳“׳•׳“ ׳׳™׳“׳¢', finding: '׳׳׳—׳¨ K-complex ג€” ׳׳ ׳׳×׳¢׳•׳¨׳¨׳™׳', icon: 'נ§©' },
  { name: 'Aging', desc: '׳™׳¨׳™׳“׳” ׳‘׳’׳™׳', effect: '׳₪׳—׳•׳× K-complex = ׳©׳™׳ ׳” ׳¨׳’׳™׳©׳”', icon: 'נ‘´' },
]

export default function BrainKComplex() {
  return (
    <BrainCard
      title="K-Complex"
      subtitle="׳”׳©׳•׳׳¨׳™׳ ׳©׳ ׳”׳©׳™׳ ׳” ׳”׳¢׳׳•׳§׳”"
      icon="נ“ˆ"
      functions={ASPECTS}
      accent="primary"
    />
  )
}
