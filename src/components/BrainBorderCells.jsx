import BrainCard from './BrainCard'

const PROPERTIES = [
  { name: 'Boundary', desc: 'fire at borders', orientation: 'perpendicular', icon: 'נ§±' },
  { name: 'Distance', desc: 'fire at specific distance', use: 'measure to wall', icon: 'נ“' },
  { name: 'Geometry', desc: 'shape of environment', result: 'map boundaries', icon: 'נ“' },
  { name: 'MEC', desc: 'medial entorhinal cortex', neighbor: 'grid cells', icon: 'נ§ ' },
  { name: 'Subiculum', desc: 'also present', role: 'path integration reset', icon: 'נ”„' },
]

export default function BrainBorderCells() {
  return (
    <BrainCard
      title="׳×׳׳™ ׳’׳‘׳•׳"
      subtitle="׳–׳™׳”׳•׳™ ׳§׳™׳¨׳•׳× ג€” ׳׳™׳₪׳•׳™ ׳—׳“׳¨"
      icon="נ§±"
      functions={PROPERTIES}
      accent="success"
    />
  )
}
