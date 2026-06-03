import BrainCard from './BrainCard'

const STRUCTURES = [
  { name: 'Medulla', desc: 'vital functions', functions: 'breathing, heart, blood pressure', icon: 'ג₪ן¸' },
  { name: 'Pons', desc: 'bridge ג€” cerebellum', functions: 'sleep, breathing, posture', icon: 'נ‰' },
  { name: 'Midbrain', desc: 'superior/inferior colliculi', functions: 'vision, hearing, movement', icon: 'נ‘ן¸' },
  { name: 'Reticular', desc: 'activating system ג€” RAS', functions: 'arousal, consciousness', icon: 'ג¡' },
  { name: 'Cranial Nerves', desc: '12 pairs ג€” head/neck', functions: 'sensory, motor, autonomic', icon: 'נ”—' },
]

export default function BrainBrainstemFunctions() {
  return (
    <BrainCard
      title="׳’׳–׳¢ ׳”׳׳•׳—"
      subtitle="׳”׳‘׳¡׳™׳¡ ג€” ׳—׳™׳™׳, ׳§׳©׳‘, ׳×׳ ׳•׳¢׳”"
      icon="נ§ "
      functions={STRUCTURES}
      accent="accent"
    />
  )
}
