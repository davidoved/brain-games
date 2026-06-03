import BrainCard from './BrainCard'

const LOOP = [
  { name: '׳¨׳׳–', brain: 'striatum ׳׳–׳”׳” pattern', desc: '׳–׳׳, ׳׳§׳•׳, ׳׳ ׳©׳™׳ ג€” triggers', icon: 'נ””' },
  { name: '׳©׳’׳¨׳”', brain: 'basal ganglia ׳׳ ׳”׳', desc: '׳׳•׳˜׳•׳׳˜׳™ ג€” ׳׳ ׳¦׳¨׳™׳ ׳׳•׳“׳¢׳•׳×', icon: 'נ”„' },
  { name: '׳×׳’׳׳•׳', brain: 'dopamine ג†’ nucleus accumbens', desc: '׳”׳ ׳׳” ׳׳• ׳”׳§׳׳” ג€” ׳׳—׳–׳§ ׳׳× ׳”׳׳•׳׳׳”', icon: 'נ' },
  { name: '׳—׳™׳–׳•׳§', brain: 'myelination ׳©׳ ׳”׳׳¡׳׳•׳', desc: '׳›׳ ׳₪׳¢׳ ׳—׳–׳§ ׳™׳•׳×׳¨ ג€” harder to break', icon: 'נ’×' },
  { name: '׳©׳™׳ ׳•׳™', brain: 'prefrontal cortex ג€” top-down', desc: '׳©׳™׳ ׳•׳™ ׳¨׳׳–, ׳©׳׳™׳¨׳” ׳¢׳ ׳×׳’׳׳•׳', icon: 'נ”„' },
]

export default function BrainHabitFormationDetailed() {
  return (
    <BrainCard
      title="׳™׳¦׳™׳¨׳× ׳”׳¨׳’׳׳™׳"
      subtitle="׳”׳׳•׳׳׳” ׳•׳׳™׳ ׳׳©׳‘׳•׳¨ ׳׳•׳×׳”"
      icon="נ”„"
      functions={LOOP}
      accent="warning"
    />
  )
}
