import BrainCard from './BrainCard'

const ASPECTS = [
  { name: 'Spatial', desc: 'shift to location', mechanism: 'superior parietal', icon: 'נ¯' },
  { name: 'Object', desc: 'shift to feature', mechanism: 'temporal ג€” what', icon: 'נ‘ן¸' },
  { name: 'Disengage', desc: 'leave current', deficit: 'parietal lesion', icon: 'ג¡ן¸' },
  { name: 'Move', desc: 'shift to new', deficit: 'midbrain lesion', icon: 'נ¶' },
  { name: 'Engage', desc: 'focus on new', deficit: 'thalamic lesion', icon: 'נ”’' },
]

export default function BrainOrientingNetwork() {
  return (
    <BrainCard
      title="׳¨׳©׳× ׳”׳›׳™׳•׳•׳ ׳•׳"
      subtitle="Orienting ג€” ׳׳›׳•׳•׳ ׳׳× ׳”׳§׳©׳‘"
      icon="נ¯"
      functions={ASPECTS}
      accent="teal"
    />
  )
}
