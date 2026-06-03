import BrainCard from './BrainCard'

const FUNCTIONS = [
  { name: 'Cholinergic', desc: '׳›׳•׳׳™׳ ג€” largest source', role: 'largest cholinergic nucleus in brain', icon: 'נ§×' },
  { name: 'Cortex', desc: '׳§׳׳™׳₪׳” ג€” projection', role: 'diffuse projections to entire cortex', icon: 'נ§ ' },
  { name: 'Attention', desc: '׳§׳©׳‘ ג€” arousal', role: 'modulates cortical attention & arousal', icon: 'נ¯' },
  { name: 'Alzheimer', desc: '׳׳׳¦׳”׳™׳™׳׳¨ ג€” atrophy', role: 'severe degeneration in AD ג†’ dementia', icon: 'נ§¬' },
  { name: 'Sleep', desc: '׳©׳™׳ ׳” ג€” wakefulness', role: 'deactivates during sleep, fires in wake', icon: 'נ™' },
]

export default function BrainNucleusBasalis() {
  return (
    <BrainCard
      title="׳”׳’׳¨׳¢׳™׳ ׳”׳‘׳–׳׳™"
      subtitle="Nucleus Basalis of Meynert ג€” ׳׳₪׳¢׳ ׳”׳›׳•׳׳™׳ ׳©׳ ׳”׳׳•׳—."
      icon="נ›ן¸"
      functions={FUNCTIONS}
      accent="success"
    />
  )
}
