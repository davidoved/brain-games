import BrainCard from './BrainCard'

const TYPES = [
  { name: 'Explicit ג€” declarative', subtype: '׳׳₪׳™׳–׳•׳“׳™ + ׳¡׳׳ ׳˜׳™', desc: '׳–׳™׳›׳¨׳•׳ ׳׳•׳“׳¢ ׳©׳ ׳¢׳•׳‘׳“׳•׳× ׳•׳׳™׳¨׳•׳¢׳™׳', where: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡, ׳§׳׳™׳₪׳”', icon: 'נ“–' },
  { name: 'Implicit ג€” procedural', subtype: '׳׳™׳•׳׳ ׳•׳™׳•׳× ׳•׳¨׳₪׳׳§׳¡׳™׳', desc: '"׳™׳“׳¢ ׳׳™׳" ג€” ׳¨׳›׳™׳‘׳”, ׳ ׳’׳™׳ ׳”', where: 'basal ganglia, ׳׳•׳— ׳§׳˜׳', icon: 'נ¹' },
  { name: 'Short-term', subtype: '׳©׳ ׳™׳•׳×-׳“׳§׳•׳×', desc: '׳–׳™׳›׳¨׳•׳ ׳¢׳‘׳•׳“׳” ׳–׳׳ ׳™', where: 'prefrontal cortex', icon: 'ג±ן¸' },
  { name: 'Long-term', subtype: '׳©׳¢׳•׳×-׳©׳ ׳™׳', desc: '׳§׳•׳ ׳¡׳•׳׳™׳“׳¦׳™׳” ׳“׳¨׳ ׳©׳™׳ ׳”', where: 'hippocampus ג†’ cortex', icon: 'נ“' },
  { name: 'Sensory', subtype: '׳—׳•׳©׳™ ׳׳™׳™׳“׳™', desc: '׳׳™׳™׳§׳•׳ ׳™ (׳¨׳׳™׳™׳”), ׳׳§׳•׳¡׳˜׳™ (׳©׳׳™׳¢׳”)', where: '׳§׳׳™׳₪׳•׳× ׳—׳•׳©׳™׳•׳×', icon: 'נ‘ן¸' },
]

export default function BrainMemoryTypesDetailed() {
  return (
    <BrainCard
      title="׳¡׳•׳’׳™ ׳–׳™׳›׳¨׳•׳"
      subtitle="׳׳¢׳¨׳›׳•׳× ׳–׳™׳›׳¨׳•׳ ׳©׳•׳ ׳•׳× ׳‘׳׳•׳—"
      icon="נ—ƒן¸"
      functions={TYPES}
      accent="warning"
    />
  )
}
