import BrainCard from './BrainCard'

const ROLES = [
  { name: 'Relay', desc: 'sensory ג€” all except smell', exception: 'olfaction ג†’ cortex direct', icon: 'נ”€' },
  { name: 'Filter', desc: 'attentional gate', mechanism: 'burst vs. tonic firing', icon: 'נ×' },
  { name: 'Sleep', desc: 'thalamic reticular nucleus', mechanism: 'spindle oscillations', icon: 'נ˜´' },
  { name: 'Consciousness', desc: 'global workspace', mechanism: 'information integration', icon: 'ג¨' },
  { name: 'Motor', desc: 'cerebellar, basal ganglia', mechanism: 'loops through thalamus', icon: 'ג™ן¸' },
]

export default function BrainThalamusFunctions() {
  return (
    <BrainCard
      title="׳×׳׳׳•׳¡ ג€” ׳©׳¢׳¨ ׳”׳׳•׳—"
      subtitle="Relay, filter, consciousness"
      icon="נ“¡"
      functions={ROLES}
      accent="warning"
    />
  )
}
