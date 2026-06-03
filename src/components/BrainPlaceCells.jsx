import BrainCard from './BrainCard'

const PROPERTIES = [
  { name: 'Location', desc: 'fire at specific place', size: 'place field ג€” cm to m', icon: 'נ“' },
  { name: 'Remapping', desc: 'new environment', result: 'new place code', icon: 'נ—÷ן¸' },
  { name: 'Sequence', desc: 'theta phase precession', result: 'predict path', icon: 'ג¡ן¸' },
  { name: 'Replay', desc: 'compressed forward/back', context: 'sleep, decision', icon: 'נ”„' },
  { name: 'Context', desc: 'same place, different', result: 'different cells', icon: 'נ“' },
]

export default function BrainPlaceCells() {
  return (
    <BrainCard
      title="׳×׳׳™ ׳׳§׳•׳"
      subtitle="O׳³Keefe ג€” ׳›׳ ׳×׳ = ׳›׳×׳•׳‘׳× ׳׳—׳×"
      icon="נ“"
      functions={PROPERTIES}
      accent="teal"
    />
  )
}
