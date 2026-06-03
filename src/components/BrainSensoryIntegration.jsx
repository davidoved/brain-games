import BrainCard from './BrainCard'

const SENSES = [
  { name: '׳¨׳׳™׳™׳”', icon: 'נ‘ן¸', score: 8 },
  { name: '׳©׳׳™׳¢׳”', icon: 'נ‘‚', score: 7 },
  { name: '׳׳™׳©׳•׳©', icon: 'ג‹', score: 6 },
  { name: '׳˜׳¢׳', icon: 'נ‘…', score: 5 },
  { name: '׳¨׳™׳—', icon: 'נ‘ƒ', score: 7 },
  { name: ' proprioception', icon: 'ג–ן¸', score: 6 },
]

export default function BrainSensoryIntegration() {
  return (
    <BrainCard
      title="׳׳™׳ ׳˜׳’׳¨׳¦׳™׳” ׳—׳•׳©׳™׳×"
      subtitle=""
      icon="נ€"
      functions={SENSES}
      accent="coral"
    />
  )
}
