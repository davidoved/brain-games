import BrainCard from './BrainCard'

const CONCEPTS = [
  { name: 'Prediction', desc: 'brain generates predictions', error: 'minimize surprise', icon: 'נ”®' },
  { name: 'Perception', desc: 'inference ג€” not reception', result: 'hallucination + sensory', icon: 'נ‘ן¸' },
  { name: 'Action', desc: 'change world to fit model', result: 'active inference', icon: 'ג‹' },
  { name: 'Precision', desc: 'confidence in prediction', role: 'attention = precision weighting', icon: 'ג–ן¸' },
  { name: 'Pathology', desc: 'broken predictions', disorders: 'autism, schizophrenia, depression', icon: 'ג ן¸' },
]

export default function BrainFreeEnergy() {
  return (
    <BrainCard
      title="Free Energy Principle"
      subtitle="Friston ג€” ׳”׳׳•׳— ׳׳׳–׳¢׳¨ ׳”׳₪׳×׳¢׳”"
      icon="נ“‰"
      functions={CONCEPTS}
      accent="secondary"
    />
  )
}
