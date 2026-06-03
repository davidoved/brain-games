import BrainCard from './BrainCard'

const APPROACHES = [
  { name: 'Neural Dust', desc: 'ultrasonic power', size: '1 mm3', icon: 'נ’' },
  { name: 'Mesh Electronics', desc: 'injection', feature: 'tissue-like flexibility', icon: 'נ•¸ן¸' },
  { name: 'Organic', desc: 'PEDOT:PSS', feature: 'biocompatible, soft', icon: 'נ¿' },
  { name: 'Closed Loop', desc: 'sense + stimulate', use: 'epilepsy, Parkinson', icon: 'נ”„' },
  { name: 'Decode', desc: 'population vectors', use: 'prosthetic control', icon: 'נ¯' },
]

export default function BrainNeuralEngineering() {
  return (
    <BrainCard
      title="׳”׳ ׳“׳¡׳” ׳ ׳•׳™׳¨׳׳™׳×"
      subtitle="׳—׳•׳׳¨׳” ׳©׳׳“׳‘׳¨׳× ׳¢׳ ׳׳•׳—"
      icon="ג™ן¸"
      functions={APPROACHES}
      accent="teal"
    />
  )
}
