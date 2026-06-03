import BrainCard from './BrainCard'

const PROPERTIES = [
  { name: 'Tuning', desc: 'preferred direction', range: '0-360 degrees', icon: 'נ§­' },
  { name: 'Rotation', desc: 'all cells rotate together', cue: 'landmark anchor', icon: 'נ”„' },
  { name: 'Integration', desc: 'angular velocity', result: 'update heading', icon: 'ג¡' },
  { name: 'Anatomy', desc: 'anterior thalamus, PoS', connection: 'grid + place cells', icon: 'נ§ ' },
  { name: 'Disruption', desc: 'vestibular damage', result: 'spatial disorientation', icon: 'ג ן¸' },
]

export default function BrainHeadDirectionCells() {
  return (
    <BrainCard
      title="׳×׳׳™ ׳›׳™׳•׳•׳ ׳¨׳׳©"
      subtitle="׳׳¦׳₪׳ ׳₪׳ ׳™׳׳™ ג€” ׳׳ ׳׳’׳ ׳˜׳™"
      icon="נ§­"
      functions={PROPERTIES}
      accent="teal"
    />
  )
}
