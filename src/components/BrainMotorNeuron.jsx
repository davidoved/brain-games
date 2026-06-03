import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Neuron', desc: '׳×׳ ׳׳•׳˜׳•׳¨׳™', function: '׳₪׳§׳•׳“׳” ׳׳©׳¨׳™׳¨', icon: 'ג¡' },
  { name: 'Upper', desc: '׳×׳ ׳¢׳׳™׳•׳', origin: '׳§׳•׳¨׳˜׳§׳¡ ג†’ ׳¢׳׳•׳“ ׳”׳©׳“׳¨׳”', icon: 'ג¬†ן¸' },
  { name: 'Lower', desc: '׳×׳ ׳×׳—׳×׳•׳', origin: '׳¢׳׳•׳“ ׳”׳©׳“׳¨׳” ג†’ ׳©׳¨׳™׳¨', icon: 'ג¬‡ן¸' },
  { name: 'ALS', desc: 'Amyotrophic Lateral Sclerosis', result: 'both degenerate', icon: 'ג ן¸' },
  { name: 'Hawking', desc: 'Stephen Hawking', lived: '55 ׳©׳ ׳™׳ ׳¢׳ ALS', icon: 'ג­' },
]

export default function BrainMotorNeuron() {
  return (
    <BrainCard
      title="׳×׳׳™ ׳¢׳¦׳‘ ׳׳•׳˜׳•׳¨׳™׳™׳"
      subtitle="׳”׳₪׳§׳•׳“׳” ׳”׳׳—׳¨׳•׳ ׳” ׳׳©׳¨׳™׳¨"
      icon="ג¡"
      functions={ASPECTS}
      accent="teal"
    />
  )
}
