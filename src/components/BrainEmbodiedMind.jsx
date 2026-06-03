import BrainCard from './BrainCard'

const THEORIES = [
  { name: 'Embodied', desc: 'cognition shaped by body', example: 'warm cup ג†’ social warmth', icon: 'נ¦¶' },
  { name: 'Extended', desc: 'tools = part of mind', example: 'smartphone = memory', icon: 'נ“±' },
  { name: 'Enacted', desc: 'cognition = action', example: 'we perceive to act', icon: 'ג‹' },
  { name: 'Embedded', desc: 'cognition in environment', example: 'we use world to think', icon: 'נ' },
  { name: 'Affective', desc: 'emotion = core cognition', example: 'gut feelings guide', icon: 'ג₪ן¸' },
]

export default function BrainEmbodiedMind() {
  return (
    <BrainCard
      title="׳×׳™׳׳•׳¨׳™׳•׳× ׳׳•׳— ׳׳’׳•׳£"
      subtitle="4E ג€” embodied, extended, enacted, embedded"
      icon="נ§"
      functions={THEORIES}
      accent="secondary"
    />
  )
}
