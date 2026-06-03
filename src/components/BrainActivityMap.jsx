import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Frontal', desc: '׳§׳•׳¨׳˜׳§׳¡ ׳§׳“׳׳™', role: 'executive functions', icon: 'נ§ ' },
  { name: 'Parietal', desc: '׳§׳•׳¨׳˜׳§׳¡ ׳§׳•׳“׳§׳•׳“׳™', role: 'sensory integration', icon: 'ג‹' },
  { name: 'Temporal', desc: '׳§׳•׳¨׳˜׳§׳¡ ׳¨׳§׳×׳™', role: 'auditory & memory', icon: 'נ‘‚' },
  { name: 'Occipital', desc: '׳§׳•׳¨׳˜׳§׳¡ ׳¢׳•׳¨׳₪׳™', role: 'visual processing', icon: 'נ‘ן¸' }
]

export default function BrainActivityMap() {
  return (
    <BrainCard
      title="׳׳₪׳× ׳₪׳¢׳™׳׳•׳× ׳׳•׳—׳™׳×"
      subtitle="׳׳–׳•׳¨׳™׳ ׳׳•׳—׳™׳™׳ ׳•׳₪׳•׳ ׳§׳¦׳™׳•׳×."
      icon="נ§ "
      functions={ITEMS}
      accent="warning"
    />
  )
}
