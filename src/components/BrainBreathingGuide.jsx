import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Box', desc: '׳ ׳©׳™׳׳× ׳§׳•׳₪׳¡׳” 4-4-4-4', role: 'reduces stress', icon: 'נ“¦' },
  { name: '4-7-8', desc: '׳”׳¨׳’׳¢׳” ׳¢׳׳•׳§׳”', role: 'activates parasympathetic', icon: 'נ˜´' },
  { name: 'Coherent', desc: '5.5 ׳ ׳©׳™׳׳•׳×/׳“׳§׳”', role: 'HRV optimization', icon: 'ג™¥ן¸' },
  { name: 'Wim Hof', desc: '׳©׳™׳˜׳× ׳•׳™׳ ׳”׳•׳£', role: 'immune boost', icon: 'ג„ן¸' }
]

export default function BrainBreathingGuide() {
  return (
    <BrainCard
      title="׳׳“׳¨׳™׳ ׳ ׳©׳™׳׳•׳×"
      subtitle="׳ ׳©׳™׳׳•׳× ׳׳•׳“׳¢׳•׳× ׳׳¨׳’׳™׳¢׳”."
      icon="נ«"
      functions={ITEMS}
      accent="accent"
    />
  )
}
