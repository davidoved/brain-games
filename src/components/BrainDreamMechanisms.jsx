import BrainCard from './BrainCard'

const THEORIES = [
  { name: 'Freud', desc: 'wish fulfillment', manifest: 'surface', latent: 'hidden', icon: 'נ›‹ן¸' },
  { name: 'Activation', desc: 'random firing', result: 'brain makes story', icon: 'ג¡' },
  { name: 'Continuity', desc: 'daily concerns', source: 'waking life', icon: 'נ“…' },
  { name: 'Threat', desc: 'simulation', function: 'prepare for danger', icon: 'ג”ן¸' },
  { name: 'Creativity', desc: 'problem solving', result: 'novel combinations', icon: 'נ’¡' },
]

export default function BrainDreamMechanisms() {
  return (
    <BrainCard
      title="׳׳ ׳’׳ ׳•׳ ׳™ ׳—׳׳™׳׳”"
      subtitle="׳׳׳” ׳׳ ׳—׳ ׳• ׳—׳•׳׳׳™׳?"
      icon="נ’­"
      functions={THEORIES}
      accent="accent"
    />
  )
}
