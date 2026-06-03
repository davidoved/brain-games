import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Dopamine', desc: '׳×׳’׳׳•׳', role: 'substantia nigra', icon: 'נ’' },
  { name: 'Serotonin', desc: '׳׳¦׳‘ ׳¨׳•׳—', role: 'raphe nuclei', icon: 'נ' },
  { name: 'Acetylcholine', desc: '׳׳׳™׳“׳”', role: 'basal forebrain', icon: 'נ“' },
  { name: 'Norepinephrine', desc: '׳¢׳•׳¨׳¨׳•׳×', role: 'locus coeruleus', icon: 'ג¡' }
]

export default function BrainNeurotransmittersQuiz() {
  return (
    <BrainCard
      title="׳—׳™׳“׳•׳ ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨׳™׳"
      subtitle="׳‘׳“׳•׳§ ׳™׳“׳¢ ׳¢׳ ׳׳•׳׳™׳›׳™׳."
      icon="ג—ן¸"
      functions={ITEMS}
      accent="warning"
    />
  )
}
