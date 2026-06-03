import BrainCard from './BrainCard'

const COMPONENTS = [
  { name: 'Phonological Loop', role: '׳§׳•׳׳™-׳׳™׳׳•׳׳™', icon: 'נ”', color: '#2ec4b6' },
  { name: 'Visuospatial Sketchpad', role: '׳—׳–׳•׳×׳™-׳׳¨׳—׳‘׳™', icon: 'נ¨', color: '#a855f7' },
  { name: 'Episodic Buffer', role: '׳׳§׳©׳¨ ׳•׳׳׳—׳“', icon: 'נ”—', color: '#f59e0b' },
  { name: 'Central Executive', role: '׳׳ ׳”׳ ׳•׳׳₪׳§׳—', icon: 'נ¯', color: '#10b981' },
]

export default function BrainWorkingMemoryModel() {
  return (
    <BrainCard
      title="׳“׳’׳ ׳–׳™׳›׳¨׳•׳ ׳”׳¢׳‘׳•׳“׳”"
      subtitle="׳‘׳׳“׳׳™ ג€” 4 ׳¨׳›׳™׳‘׳™׳ ׳¢׳™׳§׳¨׳™׳™׳"
      icon="נ§ "
      functions={COMPONENTS}
      accent="success"
    />
  )
}
