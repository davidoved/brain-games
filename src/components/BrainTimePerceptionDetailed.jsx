import BrainCard from './BrainCard'

const THEORIES = [
  { name: 'Dopamine Clock', desc: '׳“׳•׳₪׳׳™׳ = ׳©׳¢׳•׳ ׳₪׳ ׳™׳׳™', evidence: 'Parkinson ג€” ׳–׳׳ ׳׳™׳˜׳™', icon: 'ג±ן¸' },
  { name: 'Striatum Beat', desc: 'basal ganglia ג€” ׳׳¡׳₪׳¨ ׳₪׳•׳׳¡׳™׳', evidence: 'interval timing', icon: 'נ¥' },
  { name: 'Hippocampus', desc: '׳–׳™׳›׳¨׳•׳ ׳׳™׳¨׳•׳¢׳™ ג€” context', evidence: '׳§׳©׳•׳¨׳™׳ ׳׳¨׳¦׳£ ׳׳™׳¨׳•׳¢׳™׳', icon: 'נ—÷ן¸' },
  { name: 'Prefrontal', desc: '׳§׳©׳‘ ׳•׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳”', evidence: '"׳¢׳›׳©׳™׳•" vs. "׳׳–"', icon: 'נ§ ' },
  { name: 'Illusions', desc: '׳–׳׳ ׳ ׳׳×׳—/׳׳×׳›׳•׳•׳¥', evidence: '׳₪׳—׳“ = ׳׳™׳˜׳™, ׳›׳™׳£ = ׳׳”׳™׳¨', icon: 'נ˜µ' },
]

export default function BrainTimePerceptionDetailed() {
  return (
    <BrainCard
      title="׳×׳₪׳™׳¡׳× ׳–׳׳"
      subtitle="׳׳™׳ ׳”׳׳•׳— ׳׳•׳“׳“ ׳–׳׳?"
      icon="ג³"
      functions={THEORIES}
      accent="coral"
    />
  )
}
