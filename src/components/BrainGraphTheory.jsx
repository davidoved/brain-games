import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Graph', desc: '׳×׳•׳¨׳× ׳”׳’׳¨׳₪׳™׳', application: '׳¨׳©׳×׳•׳× ׳׳•׳—׳™׳•׳×', icon: 'נ•¸ן¸' },
  { name: 'Nodes', desc: '׳¦׳׳×׳™׳ = ׳׳–׳•׳¨׳™׳', edges: '׳§׳©׳×׳•׳× = tracts', icon: 'נ”µ' },
  { name: 'Degree', desc: '׳“׳¨׳’׳”', meaning: '׳›׳׳” ׳§׳©׳¨׳™׳ ׳׳׳–׳•׳¨', icon: 'נ“ˆ' },
  { name: 'PathLength', desc: '׳׳•׳¨׳ ׳׳¡׳׳•׳', efficiency: 'global efficiency', icon: 'נ“' },
  { name: 'Clustering', desc: '׳¦׳‘׳™׳¨׳”', meaning: '׳—׳‘׳¨׳™׳ ׳©׳ ׳—׳‘׳¨׳™׳ = ׳—׳‘׳¨׳™׳', icon: 'נ”÷' },
]

export default function BrainGraphTheory() {
  return (
    <BrainCard
      title="׳×׳•׳¨׳× ׳”׳’׳¨׳₪׳™׳"
      subtitle="׳”׳׳•׳— ׳›׳¨׳©׳×"
      icon="נ•¸ן¸"
      functions={ASPECTS}
      accent="accent"
    />
  )
}
