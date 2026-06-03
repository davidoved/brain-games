import BrainCard from './BrainCard'

const FACTORS = [
  { name: 'Vigilance', desc: 'maintain over time', decline: '30+ min ג€” decrement', icon: 'נ‘ן¸' },
  { name: 'Arousal', desc: 'optimal level', curve: 'Yerkes-Dodson', icon: 'ג¡' },
  { name: 'Mind Wandering', desc: 'task-unrelated thoughts', detection: 'SART', icon: 'נ’­' },
  { name: 'Signal', desc: 'rare target', challenge: 'low frequency', icon: 'נ””' },
  { name: 'Training', desc: 'meditation, games', result: 'improved vigilance', icon: 'נ¯' },
]

export default function BrainSustainedAttention() {
  return (
    <BrainCard
      title="׳§׳©׳‘ ׳׳׳•׳©׳"
      subtitle="Sustained ג€” ׳׳׳•׳¨׳ ׳–׳׳"
      icon="נ‘ן¸"
      functions={FACTORS}
      accent="success"
    />
  )
}
