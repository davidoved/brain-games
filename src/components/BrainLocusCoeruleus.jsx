import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'NE Source', desc: '׳ ׳•׳¨׳׳₪׳™׳ ׳₪׳¨׳™׳ ג€” 50% ׳׳”׳׳•׳—', role: '׳”׳׳§׳•׳¨ ׳”׳׳¨׳›׳–׳™ ׳©׳ NE', icon: 'נ”µ' },
  { name: 'Arousal', desc: '׳¢׳¨׳ ׳•׳× ג€” ׳§׳¦׳‘ ׳׳›׳•׳•׳', role: 'sleep/wake ג€” sustained attention', icon: 'נ‘ן¸' },
  { name: 'Stress', desc: '׳¡׳˜׳¨׳¡ ג€” HPA axis', role: 'CRH/ACTH/cortisol cascade', icon: 'נ“ˆ' },
  { name: 'Memory', desc: '׳—׳™׳–׳•׳§ ׳–׳™׳›׳¨׳•׳ ג€” emotional', role: 'beta-adrenergic ג€” amygdala', icon: 'נ“' },
  { name: 'Depression', desc: '׳“׳™׳›׳׳•׳ ג€” atrophy', role: 'chronic stress shrinks LC', icon: 'נ§ן¸' },
]

export default function BrainLocusCoeruleus() {
  return (
    <BrainCard
      title="׳”׳׳§׳•׳ ׳”׳›׳—׳•׳"
      subtitle="׳׳§׳•׳¨ ׳”׳ ׳•׳¨׳׳₪׳™׳ ׳₪׳¨׳™׳ ג€” ׳׳₪׳×׳— ׳׳¢׳¨׳ ׳•׳×."
      icon="נ”·"
      functions={FUNCTIONS}
      accent="accent"
    />
  )
}
