import BrainCard from './BrainCard'

const ITEMS = [
  { name: 'Cue', desc: '׳¨׳׳–', role: 'time, location, emotion', icon: 'נ””' },
  { name: 'Routine', desc: '׳©׳’׳¨׳”', role: 'small repeatable action', icon: 'נ”„' },
  { name: 'Reward', desc: '׳×׳’׳׳•׳', role: 'dopamine reinforcement', icon: 'נ†' },
  { name: 'Stacking', desc: '׳׳—׳¡׳ ׳™׳×', role: 'after X, I will Y', icon: 'ג›“ן¸' }
]

export default function BrainHabitStack() {
  return (
    <BrainCard
      title="׳׳—׳¡׳ ׳™׳× ׳”׳¨׳’׳׳™׳"
      subtitle="׳§׳©׳¨ ׳”׳¨׳’׳׳™׳ ׳§׳™׳™׳׳™׳ ׳׳—׳“׳©׳™׳."
      icon="נ”—"
      functions={ITEMS}
      accent="accent"
    />
  )
}
