import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Prior', desc: 'existing beliefs', update: 'shaped by experience', icon: 'נ“' },
  { name: 'Likelihood', desc: 'sensory evidence', update: 'noisy, uncertain', icon: 'נ‘ן¸' },
  { name: 'Posterior', desc: 'updated belief', result: 'perception = inference', icon: 'נ§ ' },
  { name: 'Precision', desc: 'reliability weighting', role: 'attention modulates', icon: 'ג–ן¸' },
  { name: 'Hierarchical', desc: 'multiple levels', result: 'predictions at all scales', icon: 'נ›ן¸' },
]

export default function BrainBayesianBrain() {
  return (
    <BrainCard
      title="Bayesian Brain"
      subtitle="׳”׳׳•׳— ׳›׳׳ ׳•׳¢ ׳”׳¡׳×׳‘׳¨׳•׳×׳™"
      icon="נ²"
      functions={ASPECTS}
      accent="primary"
    />
  )
}
