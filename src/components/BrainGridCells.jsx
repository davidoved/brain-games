import BrainCard from './BrainCard'

const PROPERTIES = [
  { name: 'Hexagonal', desc: '6-fold symmetry', scale: 'multiple scales', icon: 'ג¬¡' },
  { name: 'Path Integration', desc: 'self-motion update', result: 'dead reckoning', icon: 'נ§­' },
  { name: 'Entorhinal', desc: 'MEC layer II', neighbor: 'place cells ג€” hippocampus', icon: 'נ§ ' },
  { name: 'Speed', desc: 'firing rate גˆ velocity', use: 'update position', icon: 'ג¡' },
  { name: 'Context', desc: 'remapping', result: 'new map = new grid', icon: 'נ—÷ן¸' },
]

export default function BrainGridCells() {
  return (
    <BrainCard
      title="׳×׳׳™ ׳¨׳©׳×"
      subtitle="GPS ׳₪׳ ׳™׳׳™ ג€” ׳§׳•׳׳•׳¨׳“׳™׳ ׳˜׳•׳× ׳׳©׳•׳©׳•׳×"
      icon="ג¬¡"
      functions={PROPERTIES}
      accent="accent"
    />
  )
}
