import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Dopamine', desc: '׳“׳•׳₪׳׳™׳ ג€” production', role: 'largest dopaminergic nucleus in brain', icon: 'ג¡' },
  { name: 'Parkinson', desc: '׳₪׳¨׳§׳™׳ ׳¡׳•׳ ג€” degeneration', role: 'cell death here causes Parkinson disease', icon: 'ג«' },
  { name: 'Movement', desc: '׳×׳ ׳•׳¢׳” ג€” initiation', role: 'facilitates movement initiation', icon: 'נƒ' },
  { name: 'Pars', desc: 'pars ג€” compacta', role: 'dorsal tier of substantia nigra', icon: 'נ”²' },
  { name: 'Lewy', desc: '׳’׳•׳₪׳™׳₪׳™ ׳׳•׳™ ג€” bodies', role: 'Lewy bodies form in these neurons', icon: 'נ§¬' },
]

export default function BrainSubstantiaNigraCompacta() {
  return (
    <BrainCard
      title="׳”׳—׳•׳׳¨׳” ׳”׳©׳—׳•׳¨׳” ׳”׳“׳—׳•׳¡׳”"
      subtitle="SNc ג€” ׳׳₪׳¢׳ ׳”׳“׳•׳₪׳׳™׳ ׳©׳ ׳”׳׳•׳—."
      icon="ג«"
      functions={FUNCTIONS}
      accent="teal"
    />
  )
}
