import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Sequence', desc: '׳—׳–׳¨׳” ׳¢׳ ׳¡׳“׳¨׳”', span: '5-7 ׳‘׳׳•׳§׳™׳', icon: 'נ”¢' },
  { name: 'Forward', desc: '׳§׳“׳™׳׳”', measure: '׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™', icon: 'ג¡ן¸' },
  { name: 'Backward', desc: '׳׳—׳•׳¨׳”', harder: '׳§׳©׳” ׳™׳•׳×׳¨', icon: 'ג¬…ן¸' },
  { name: 'Hippocampus', desc: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡ + PFC', role: '׳׳¨׳—׳‘ + ׳¢׳‘׳•׳“׳”', icon: 'נ§ ' },
  { name: 'ADHD', desc: '׳§׳©׳™׳™ ׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™', finding: '׳¡׳₪׳׳ ׳ ׳׳•׳ ׳™׳•׳×׳¨', icon: 'ג ן¸' },
]

export default function BrainCorsiBlocks() {
  return (
    <BrainCard
      title="Corsi Blocks"
      subtitle="׳–׳™׳›׳¨׳•׳ ׳׳¨׳—׳‘׳™ ג€” ׳—׳–׳•׳¨ ׳¢׳ ׳”׳¡׳“׳¨׳”"
      icon="נ§±"
      functions={ASPECTS}
      accent="coral"
    />
  )
}
