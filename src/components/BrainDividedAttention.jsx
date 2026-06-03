import BrainCard from './BrainCard'

const PRINCIPLES = [
  { name: 'Bottleneck', desc: 'single channel', model: 'Broadbent', icon: 'נ”’' },
  { name: 'Capacity', desc: 'limited resources', theory: 'Kahneman', icon: 'נ“' },
  { name: 'Practice', desc: 'automaticity', result: 'reduced load', icon: 'נ”„' },
  { name: 'Dual-task', desc: 'two tasks', cost: 'performance drop', icon: 'נ­' },
  { name: 'Driving', desc: 'phone = danger', risk: '4x crash', icon: 'נ—' },
]

export default function BrainDividedAttention() {
  return (
    <BrainCard
      title="׳§׳©׳‘ ׳׳—׳•׳׳§"
      subtitle="Divided ג€” ׳©׳×׳™ ׳“׳‘׳¨׳™׳ ׳‘׳™׳—׳“?"
      icon="נ­"
      functions={PRINCIPLES}
      accent="secondary"
    />
  )
}
