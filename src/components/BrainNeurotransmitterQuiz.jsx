import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Dopamine', desc: '׳×׳’׳׳•׳ ׳•׳׳•׳˜׳™׳‘׳¦׳™׳”', role: 'nucleus accumbens', icon: 'נ’' },
  { name: 'Serotonin', desc: '׳׳¦׳‘ ׳¨׳•׳— ׳•׳©׳™׳ ׳”', role: 'raphe nuclei', icon: 'נ' },
  { name: 'GABA', desc: '׳”׳‘׳׳׳” ׳¨׳׳©׳™׳×', role: 'anxiety reduction', icon: 'נ›‘' },
  { name: 'Glutamate', desc: '׳¢׳™׳¨׳•׳¨ ׳¨׳׳©׳™', role: 'learning & memory', icon: 'ג¡' }
]

export default function BrainNeurotransmitterQuiz() {
  return (
    <BrainCard
      title="׳—׳™׳“׳•׳ ׳ ׳•׳™׳¨׳•׳˜׳¨׳ ׳¡׳׳™׳˜׳¨׳™׳"
      subtitle="׳‘׳“׳•׳§ ׳™׳“׳¢ ׳¢׳ ׳›׳™׳׳™׳§׳׳™׳."
      icon="ג—ן¸"
      functions={ITEMS}
      accent="accent"
    />
  )
}
