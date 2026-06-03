import BrainCard from './BrainCard'

const HABITS = [
  { name: 'Regularity', desc: 'same time', benefit: 'stabilize circadian', icon: 'ג°' },
  { name: 'Darkness', desc: 'blackout curtains', mechanism: 'melatonin rise', icon: 'נ™' },
  { name: 'Cool', desc: '18-20ֲ°C', mechanism: 'core temp drop', icon: 'ג„ן¸' },
  { name: 'No Screens', desc: 'blue light', effect: 'suppress melatonin', icon: 'נ“±' },
  { name: 'Caffeine', desc: 'half-life 5-6h', limit: 'none after 2 PM', icon: 'ג˜•' },
]

export default function BrainSleepHygiene() {
  return (
    <BrainCard
      title="׳”׳™׳’׳™׳™׳ ׳× ׳©׳™׳ ׳”"
      subtitle="׳”׳×׳ ׳”׳’׳•׳™׳•׳× ׳©׳׳§׳“׳׳•׳× ׳©׳™׳ ׳” ׳˜׳•׳‘׳”"
      icon="נ›ן¸"
      functions={HABITS}
      accent="warning"
    />
  )
}
