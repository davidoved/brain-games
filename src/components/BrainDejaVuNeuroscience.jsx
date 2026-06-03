import BrainCard from './BrainCard'

const THEORIES = [
  { name: 'Dual Processing', desc: '׳¢׳™׳‘׳•׳“ ׳׳•׳©׳”׳” ג€” ׳×׳—׳•׳©׳× familiarity', evidence: '׳₪׳¨׳“׳•׳§׳¡ ג€” ׳–׳•׳›׳¨׳™׳ ׳׳₪׳ ׳™', icon: 'ג¡' },
  { name: 'Hippocampus Error', desc: 'confusion ג€” past/present', evidence: 'seizures ג€” deja vu ׳×׳›׳•׳£', icon: 'נ—÷ן¸' },
  { name: 'Recognition', desc: 'familiarity ׳׳‘׳׳™ source', evidence: 'false familiarity ג€” "׳¨׳׳™׳×׳™"', icon: 'נ‘ן¸' },
  { name: 'Memory Mismatch', desc: 'similarity ׳׳–׳™׳›׳¨׳•׳ ׳§׳•׳“׳', evidence: 'context ג€” "׳›׳׳" = "׳©׳"', icon: 'נ”„' },
  { name: 'Brain Fatigue', desc: '׳¢׳™׳™׳₪׳•׳× ג€” ׳¢׳™׳‘׳•׳“ ׳׳•׳©׳₪׳¢', evidence: '׳™׳•׳×׳¨ ׳›׳©׳¢׳™׳™׳₪׳™׳', icon: 'נ˜´' },
]

export default function BrainDejaVuNeuroscience() {
  return (
    <BrainCard
      title="׳“׳–׳³׳” ׳•׳•"
      subtitle="׳›׳‘׳¨ ׳”׳™׳” ׳›׳׳ ג€” ׳ ׳•׳™׳¨׳•׳׳“׳¢"
      icon="נ€"
      functions={THEORIES}
      accent="secondary"
    />
  )
}
