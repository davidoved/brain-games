import BrainCard from './BrainCard'

const ASPECTS = [
  { name: ' tonic', desc: 'vigilance', mechanism: 'locus coeruleus ג€” NE', icon: 'נ‘ן¸' },
  { name: 'Phasic', desc: 'reaction to cue', speed: 'faster RT', icon: 'ג¡' },
  { name: 'Caffeine', desc: 'boosts alerting', mechanism: 'adenosine antagonist', icon: 'ג˜•' },
  { name: 'Fatigue', desc: 'alerting decline', time: 'afternoon dip', icon: 'נ“‰' },
  { name: 'Thalamic', desc: 'thalamic gating', role: 'sensory filter', icon: 'נ§ ' },
]

export default function BrainAlertingNetwork() {
  return (
    <BrainCard
      title="׳¨׳©׳× ׳”׳¢׳¨׳ ׳•׳×"
      subtitle="Alerting ג€” ׳׳”׳™׳•׳× ׳¢׳¨, ׳׳•׳›׳"
      icon="ג¡"
      functions={ASPECTS}
      accent="primary"
    />
  )
}
