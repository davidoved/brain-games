import BrainCard from './BrainCard'

const SHAPES = [
  { name: 'L', up: 'ג”˜', right: 'ג””', down: 'ג”', left: 'ג”' },
  { name: 'T', up: 'ג”¬', right: 'ג”', down: 'ג”´', left: 'ג”₪' },
  { name: 'Z', up: 'ג•ג•¦', right: 'ג• ג•', down: 'ג•©ג•', left: 'ג•ג•£' },
]

export default function BrainSpatialRotation() {
  return (
    <BrainCard
      title="׳¡׳™׳‘׳•׳‘ ׳׳¨׳—׳‘׳™"
      subtitle=""
      icon="נ”„"
      functions={SHAPES}
      accent="warning"
    />
  )
}
