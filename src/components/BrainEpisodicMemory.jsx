import BrainCard from './BrainCard'

const COMPONENTS = [
  { name: '׳׳”', desc: '׳”׳׳™׳¨׳•׳¢ ׳¢׳¦׳׳• ג€” ׳×׳•׳›׳', brain: 'hippocampus', icon: 'נ“–' },
  { name: '׳׳™׳₪׳”', desc: '׳”׳§׳©׳¨ ׳”׳׳¨׳—׳‘׳™', brain: 'hippocampus (place cells)', icon: 'נ—÷ן¸' },
  { name: '׳׳×׳™', desc: '׳”׳§׳©׳¨ ׳”׳–׳׳ ׳™', brain: 'hippocampus (time cells)', icon: 'ג±ן¸' },
  { name: '׳¨׳’׳©', desc: '׳”׳×׳—׳•׳©׳” ׳‘׳׳•׳×׳• ׳¨׳’׳¢', brain: 'amygdala', icon: 'ג₪ן¸' },
  { name: '׳§׳•׳ ׳¡׳•׳׳™׳“׳¦׳™׳”', desc: '׳ hippocampus ׳׳§׳׳™׳₪׳”', brain: 'sleep replay', icon: 'נ˜´' },
]

export default function BrainEpisodicMemory() {
  return (
    <BrainCard
      title="׳–׳™׳›׳¨׳•׳ ׳׳₪׳™׳–׳•׳“׳™"
      subtitle="׳–׳™׳›׳¨׳•׳ ׳׳™׳¨׳•׳¢׳™׳ ג€” ׳׳™׳₪׳” ׳”׳™׳™׳×׳™ ׳›׳©..."
      icon="נ“…"
      functions={COMPONENTS}
      accent="teal"
    />
  )
}
