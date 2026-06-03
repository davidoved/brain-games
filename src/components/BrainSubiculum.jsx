import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Output', desc: '׳₪׳׳˜ ג€” hippocampus gateway', role: 'main output region of hippocampus', icon: 'נ×' },
  { name: 'Memory', desc: '׳–׳™׳›׳¨׳•׳ ג€” retrieval', role: 'retrieval of contextual memories', icon: 'נ§ ' },
  { name: 'Stress', desc: '׳׳—׳¥ ג€” HPA axis', role: 'inhibits cortisol via glucocorticoids', icon: 'נ˜°' },
  { name: 'Spatial', desc: '׳׳¨׳—׳‘׳™ ג€” path integration', role: 'integrates self-motion signals', icon: 'נ§­' },
  { name: 'Seizures', desc: '׳₪׳¨׳›׳•׳¡׳™׳ ג€” epilepsy', role: 'highly excitable ג†’ seizure focus', icon: 'ג¡' },
]

export default function BrainSubiculum() {
  return (
    <BrainCard
      title="׳”׳¡׳•׳‘׳™׳§׳•׳׳•׳"
      subtitle="Subiculum ג€” ׳©׳¢׳¨ ׳”׳™׳¦׳™׳׳” ׳©׳ ׳”׳”׳™׳₪׳•׳§׳׳₪׳•׳¡."
      icon="נ—ן¸"
      functions={FUNCTIONS}
      accent="coral"
    />
  )
}
